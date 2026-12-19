"""Reproduce the reviewed NAIDs from the local, dated NARA bulk file."""
from hashlib import sha256
import json
from pathlib import Path
import re
import sys

from sample import normalize

HASH = "f5070879f0a55cfc07bdaf003d253e60315a11429aab51e9553fbf288cff429d"


def check(file):
    raw = Path(file).read_bytes()
    if sha256(raw).hexdigest() != HASH:
        raise ValueError("Different edition. Review the export separately.")
    # This edition lacks one comma between complete, top-level file units.
    text, repairs = re.subn(r"^  \}\n  \{", "  },\n  {", raw.decode().replace("\r\n", "\n"), flags=re.M)
    records = json.loads(text)
    if repairs != 1 or len(records) != 10622:
        raise ValueError("Unexpected bulk structure")
    selected = [r for r in records if re.search(r"\bCanada\b", r["title"], re.I)]
    for record in selected:
        if record["levelOfDescription"] != "fileUnit" or not any(
            a["naId"] == 597821 for a in record["ancestors"]
        ):
            raise ValueError("Unexpected series or description level")
    root = Path(__file__).resolve().parents[1]
    ids = json.loads((root / "blue-book.json").read_text())["naIds"]
    print("Reviewed Canadian catalogue titles:", normalize(selected, ids)["count"])


if __name__ == "__main__":
    check(sys.argv[1])
