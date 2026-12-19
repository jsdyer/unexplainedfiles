"""Read metadata only for reviewed Canadian titles in Blue Book series 597821."""
import json
import re
from urllib.parse import urlencode

KEY = 'NARA_API_KEY'
HOST = 'catalog.archives.gov'


def normalize(records, identifiers):
    out = {}
    for item in records:
        record = item.get('_source', item)
        row = record.get('record', record)
        ident = int(row['naId'])
        title = row['title']
        if (ident in out or ident not in identifiers or len(title) > 300 or
                not re.search(r'\bCanada\b', title, re.I) or
                any(row.get(k, {}).get('status') != 'Unrestricted'
                    for k in ('accessRestriction', 'useRestriction'))):
            raise ValueError
        out[ident] = dict(id=ident, title=title)
    if set(out) != set(identifiers) or len(out) != len(identifiers):
        raise ValueError
    return dict(series=597821, count=len(out), records=[out[i] for i in identifiers])


def collect(get, root):
    ids = json.loads((root / 'blue-book.json').read_text())['naIds']
    if not 0 < len(ids) <= 120 or not all(type(n) is int and n > 0 for n in ids):
        raise ValueError
    params = urlencode(dict(q='*', naId=','.join(map(str, ids)), ancestorNaId=597821,
                            limit=len(ids), sourceIncludes='naId,title,accessRestriction,useRestriction'))
    response = get('https://' + HOST + '/api/v2/records/search?' + params)
    hits = response.get('body', response)['hits']['hits']
    print('Records received:', len(hits))
    return normalize(hits, ids)
