#!/usr/bin/env python3
"""Adds permanent test IDs to the question bank inside index.html. Safe to run twice. Usage: python tools/stable_ids.py [index.html]"""
import sys, json, hashlib, re
p = sys.argv[1] if len(sys.argv) > 1 else 'index.html'
t = open(p, encoding='utf8').read()
a = t.index('window.BANK=') + len('window.BANK='); b = t.index(';</script>', a)
raw = t[a:b]; B = json.loads(raw)
assert json.dumps(B, ensure_ascii=False, separators=(',', ':')) == raw, 'unexpected bank formatting'
def sid(m): return 't' + hashlib.sha1(('%s|%s|%s' % (m[5], m[1], m[0])).encode('utf8')).hexdigest()[:8]
added = 0
for m in B['m']:
    if len(m) < 7: m.append(sid(m)); added += 1
if 'lo' not in B: B['lo'] = [m[6] for m in B['m']]   # frozen original order: never edit
ids = [m[6] for m in B['m']]
assert len(set(ids)) == len(ids), 'duplicate test id'
open(p, 'w', encoding='utf8').write(t[:a] + json.dumps(B, ensure_ascii=False, separators=(',', ':')) + t[b:])
print('ids added:', added, '| tests:', len(ids), '| legacy order frozen:', len(B['lo']))
