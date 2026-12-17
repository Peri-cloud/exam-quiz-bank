#!/usr/bin/env python3
'''Add questions to the app (or build the first packs).
Usage:  python tools/add_pack.py questions.json [--dry-run] [--no-dedupe]
Input (JSON list of objects, or CSV with the same column names):
  exam, year, category, test, question, a, b, c, d, answer, solution, hindi, tag
  - category: a name from CATS below (e.g. Maths) or its number
  - answer: A/B/C/D or 1/2/3/4 (1 = first option). Leave empty if unknown.
  - JSON may give "options": [4 strings] instead of a,b,c,d
Existing tests are only ever APPENDED to; permanent test IDs never change.'''
import sys, os, re, json, csv, gzip, base64, hashlib
CATS = ['Maths', 'Reasoning', 'English', 'Static GK', 'History', 'Economics', 'Polity', 'Geography', 'Science & Tech', 'Environment', 'Current Affairs', 'Computer']
PART = 25
def pack_name(m): return '%s-%s' % (m[5], m[1])
def sid_of(exam, year, name): return 't' + hashlib.sha1(('%s|%s|%s' % (exam, year, name)).encode('utf8')).hexdigest()[:8]
def norm(s): return re.sub(r'[\W_]+', '', (s or '').lower())
def load_manifest(root):
    t = open(root + '/data/manifest.js', encoding='utf8').read()
    return json.loads(t[t.index('=') + 1:].strip().rstrip(';'))
def save_manifest(root, B):
    open(root + '/data/manifest.js', 'w', encoding='utf8', newline='\n').write('window.BANK=' + json.dumps(B, ensure_ascii=False, separators=(',', ':')) + ';\n')
def load_pack(root, name):
    p = '%s/data/%s.js' % (root, name)
    if not os.path.exists(p): return {}
    t = open(p, encoding='utf8').read()
    return json.loads(t[t.index('"]=') + 3:].strip().rstrip(';'))
def save_pack(root, name, d):
    open('%s/data/%s.js' % (root, name), 'w', encoding='utf8', newline='\n').write('(window.QB_PACKS=window.QB_PACKS||{})["%s"]=%s;\n' % (name, json.dumps(d, separators=(',', ':'))))
def decode(b64): return json.loads(gzip.decompress(base64.b64decode(b64)).decode('utf8'))
def encode(rows): return base64.b64encode(gzip.compress(json.dumps(rows, ensure_ascii=False, separators=(',', ':')).encode('utf8'), 9, mtime=0)).decode()
def parts_of(rows):
    out = {}
    for r in rows: out[r[1]] = out.get(r[1], 0) + 1
    return [[k, v] for k, v in out.items()]
def qkey(q, opts): return norm(q) + '|' + '|'.join(sorted(norm(x) for x in opts))
def sync_sw(root):
    sw = open(root + '/sw.js', encoding='utf8').read()
    m = re.search(r"addAll\(\[(.*?)\]\)", sw, re.S)
    items = [x for x in re.findall(r"'([^']+)'", m.group(1)) if not x.startswith('data/')]
    B = load_manifest(root)
    packs = sorted({pack_name(x) for x in B['m']})
    items += ['data/manifest.js'] + ['data/%s.js' % p for p in packs]
    sw = sw[:m.start(1)] + ','.join("'%s'" % x for x in items) + sw[m.end(1):]
    h = hashlib.md5()
    for f in ['manifest'] + packs: h.update(open('%s/data/%s.js' % (root, f), 'rb').read())
    sw = re.sub(r"quizbank-[0-9a-f]+", 'quizbank-' + h.hexdigest()[:8], sw, count=1)
    open(root + '/sw.js', 'w', encoding='utf8', newline='\n').write(sw)
def read_rows(path):
    if path.lower().endswith('.csv'): return list(csv.DictReader(open(path, encoding='utf-8-sig')))
    return json.load(open(path, encoding='utf-8'))
def clean(r, i, errs):
    r = {str(k).strip().lower(): v for k, v in r.items()}
    g = lambda *ks: next((str(r[k]).strip() for k in ks if r.get(k) is not None and str(r[k]).strip() != ''), '')
    exam, year, test, q = g('exam').upper(), g('year'), g('test', 'test_name'), g('question')
    cat = g('category', 'subject')
    opts = r['options'] if isinstance(r.get('options'), list) else [g('a', 'option_a'), g('b', 'option_b'), g('c', 'option_c'), g('d', 'option_d')]
    opts = [str(x).strip() for x in opts]
    ans = g('answer').upper()
    ci = int(cat) if cat.isdigit() and int(cat) < len(CATS) else next((k for k, c in enumerate(CATS) if c.lower() == cat.lower()), None)
    bad = None
    if not exam: bad = 'exam missing'
    elif not re.fullmatch(r'\d{4}', year): bad = 'year must be 4 digits'
    elif not test: bad = 'test missing'
    elif ci is None: bad = 'unknown category "%s" (use one of %s)' % (cat, CATS)
    elif not q: bad = 'question empty'
    elif len(opts) != 4 or not all(opts): bad = 'need exactly 4 non-empty options'
    elif ans not in ('', 'A', 'B', 'C', 'D', '1', '2', '3', '4'): bad = 'answer must be A-D or 1-4'
    if bad: errs.append('row %d: %s' % (i, bad)); return None
    a = None if ans == '' else ('ABCD'.index(ans) if ans in 'ABCD' else int(ans) - 1)
    return dict(exam=exam, year=year, test=test, cat=ci, q=q, o=opts, ans=a, sol=g('solution'), hi=g('hindi'), tag=g('tag'))
def main(argv):
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    args = [a for a in argv if not a.startswith('--')]
    if not args: print(__doc__); return 2
    dry, dd = '--dry-run' in argv, '--no-dedupe' not in argv
    errs = []; rows = [clean(r, i + 2, errs) for i, r in enumerate(read_rows(args[0]))]
    if errs:
        print('\n'.join(errs[:30])); print(len(errs), 'invalid rows. Nothing was changed.'); return 1
    B = load_manifest(root); M = B['m']; by = {m[6]: i for i, m in enumerate(M)}
    seen = set()
    if dd:
        for name in sorted({pack_name(m) for m in M}):
            P = load_pack(root, name)
            for sid, ch in P.items():
                for q in decode(ch): seen.add(qkey(q[3], q[4:8]))
    groups = {}
    for r in rows: groups.setdefault((r['exam'], r['year'], r['test'], r['cat']), []).append(r)
    dup = added = 0; touched = {}
    for (exam, year, test, cat), rs in groups.items():
        sid = sid_of(exam, year, test); name = '%s-%s' % (exam, year)
        if name not in touched: touched[name] = load_pack(root, name)
        P = touched[name]
        if sid in by:
            if M[by[sid]][2] != cat: print('category conflict for', test); return 1
            cur = decode(P[sid])
        else:
            if any(m[6] == sid for m in M): print('id clash', test); return 1
            cur = []
        for r in rs:
            k = qkey(r['q'], r['o'])
            if dd and k in seen: dup += 1; continue
            seen.add(k); n = len(cur) + 1
            cur.append([n, 'PART-%d' % ((n - 1) // PART + 1), r['tag'], r['q'], *r['o'], r['ans'], r['sol'], r['hi']]); added += 1
        if not cur: continue
        P[sid] = encode(cur); ent = [test, year, cat, len(cur), parts_of(cur), exam, sid]
        if sid in by: M[by[sid]] = ent
        else: M.append(ent); by[sid] = len(M) - 1
    print('new questions: %d | duplicates skipped: %d | packs touched: %s' % (added, dup, ', '.join(touched)))
    if dry or not added: print('(nothing written)'); return 0
    for name, P in touched.items(): save_pack(root, name, P)
    save_manifest(root, B); sync_sw(root)
    print('written. Total tests:', len(M), '| questions:', sum(m[3] for m in M)); return 0
if __name__ == '__main__': sys.exit(main(sys.argv[1:]))
