"""Check the deployed path, controls, citations, downloads and narrow screens."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
import shutil
import tempfile
import threading

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def main():
    screenshots = ROOT / "browser-checks"
    screenshots.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory() as directory:
        shutil.copytree(ROOT / "dist", Path(directory) / "unexplainedfiles")
        server = ThreadingHTTPServer(("127.0.0.1", 0), partial(QuietHandler, directory=directory))
        threading.Thread(target=server.serve_forever, daemon=True).start()
        url = f"http://127.0.0.1:{server.server_port}/unexplainedfiles/"
        try:
            with sync_playwright() as p:
                browser = p.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
                page = browser.new_page(viewport={"width": 1366, "height": 1000})
                errors = []
                page.on("pageerror", lambda error: errors.append(str(error)))
                page.goto(url)
                page.wait_for_selector("#files a")
                total = page.locator("#files a").count()
                assert total >= 7
                assert page.locator("#case-title").inner_text() == "Shag Harbour"
                assert page.locator("#case-date").inner_text() == "4 October 1967"
                assert page.locator(".sources a[href$='#page=18']").count() == 1
                assert page.locator(".sources a[href$='43130']").count() == 1
                assert page.locator(".cite").first.get_attribute("href").endswith("#page=10")
                page.screenshot(path=str(screenshots / "desktop.png"))
                page.click("#jump")
                assert page.evaluate("document.activeElement.id") == "source-heading"
                page.click(".return")
                assert page.evaluate("document.activeElement.id") == "search"
                page.fill("#search", "Montreal")
                assert page.locator("#files a").count() == 1
                page.locator("#files a").click()
                assert page.locator("#case-title").inner_text() == "Montréal"
                page.select_option("#compare", "shag-harbour")
                assert page.url.endswith("#montreal/shag-harbour")
                assert "Shag Harbour" in page.locator("#comparison").inner_text()
                page.reload()
                page.wait_for_selector("#comparison")
                assert page.locator(".timeline").count() == 2
                with page.expect_download() as downloaded:
                    page.click("#save")
                content = Path(downloaded.value.path()).read_text()
                assert "#montreal/shag-harbour" in content and "UAR/N/116-125" in content
                assert "Montréal" in content and "4 October 1967" in content
                page.select_option("#compare", "")
                page.go_back()
                page.wait_for_selector("#comparison")
                page.fill("#search", "<script>alert(0)</script>")
                assert page.locator("#empty").is_visible() and page.locator("#dossier").is_hidden()
                assert "script" not in page.url
                page.click("#clear")
                assert page.locator("#files a").count() == total
                page.select_option("#era", "1990s")
                assert "Fox Lake" in page.locator("#files").inner_text()
                page.select_option("#kind", "Archive scan")
                assert page.locator("#empty").is_visible()
                page.click("#clear")
                for width in (390, 320, 768, 1024):
                    page.set_viewport_size({"width": width, "height": 844})
                    page.goto(url)
                    page.wait_for_selector("#files a")
                    assert page.locator("#case-title").bounding_box()["y"] < 844
                    if width == 390:
                        page.screenshot(path=str(screenshots / "mobile.png"))
                    assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth")
                    page.locator("#files a[href='#clarenville']").click()
                    assert page.locator("#case-title").inner_text() == "Clarenville"
                    page.select_option("#compare", "winnipeg-kenora")
                    assert page.locator("#comparison").is_visible()
                    assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth")
                page.goto(url + "#shag-harbour/falcon-lake")
                page.wait_for_selector("#comparison")
                assert "Falcon Lake" in page.locator("#comparison").inner_text()
                page.click('a[href="#blue-book"]')
                page.wait_for_selector("#book-list a")
                assert page.locator("#book-list a").count() == 74
                assert page.locator("#comparison").is_visible()
                page.fill("#book-search", "Halifax")
                assert page.locator("#book-list a").count() == 1
                assert page.locator("#book-list a").get_attribute("href") == "https://catalog.archives.gov/id/302537995"
                page.select_option("#book-era", "1947")
                assert page.locator("#book-list").is_hidden()
                page.click("#book-filters button")
                assert page.locator("#book-list a").count() == 74
                page.fill("#book-search", "302537995")
                assert "Halifax" in page.locator("#book-list").inner_text()
                assert page.url.endswith("#blue-book")
                page.emulate_media(media="print")
                assert page.locator("#blue-book").is_hidden()
                assert page.locator(".sources").is_visible()
                assert page.locator("#search").is_hidden()
                assert not errors, errors
                browser.close()
        finally:
            server.shutdown()
            server.server_close()


if __name__ == "__main__":
    main()
