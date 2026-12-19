from unittest.mock import patch
import json
from pathlib import Path
import sys
from tempfile import TemporaryDirectory
import unittest
from urllib.error import HTTPError

sys.path.insert(0, str(Path(__file__).resolve().parents[1]/'scripts'))
import api
import sample


class ErrorHandling(unittest.TestCase):
    @patch("builtins.print")
    def test_secret_errors_never_overwrite_data(self, _):
        with TemporaryDirectory() as temp:
            root = Path(temp)
            web = root/'web'
            web.mkdir()
            token = 'dummy-value-for-test'
            self.assertEqual(api.run(token, root, lambda *_:dict(count=5)), 'ok')
            content = (web/'api-sample.json').read_bytes()
            for status, expected in [(401,'rejected'), (403,'rejected'), (429,'quota'),
                                     (503,'upstream'), (400,'invalid'), (0,'missing')]:
                def failure(*_):
                    raise HTTPError('test', status, token, None, None)
                self.assertEqual(api.run(token if status else '', root, failure), expected)
                self.assertEqual(content, (web/'api-sample.json').read_bytes())
                receipt = json.loads((web/'api-health.json').read_text())[0]
                self.assertEqual(receipt['lastSuccessAt'], json.loads(content)['checkedAt'])
                self.assertEqual(receipt['status'], expected)
                self.assertNotIn(token, str(receipt))
            self.assertEqual(api.run(token, root, lambda *_:dict(count=1, comment=token)), 'invalid')
            self.assertEqual(api.run(token, root, lambda *_:dict(count=3)), 'ok')

    def test_offsite_credentials_blocked(self):
        for url in ['https://elsewhere.invalid/', 'http://' + api.HOST, 'https://' + api.HOST + '@elsewhere.invalid/']:
            with self.assertRaises(ValueError):
                api.read(url, 'example')

    def test_require_entire_reviewed_set_and_unrestricted_metadata(self):
        r = {'naId':20,'title':'Winnipeg, Canada, October 1955',
             'accessRestriction':{'status':'Unrestricted'},'useRestriction':{'status':'Unrestricted'}}
        self.assertEqual(sample.normalize([{'_source':{'record':r}}],[20])['records'][0]['id'],20)
        for rows in [[], [r,r], [dict(r, naId=1)], [dict(r, title='Lacanada, California')],
                     [dict(r, accessRestriction={'status':'Unknown'})]]:
            with self.assertRaises(ValueError):
                sample.normalize(rows,[20])
