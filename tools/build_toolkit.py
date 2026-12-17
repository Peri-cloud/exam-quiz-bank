
# build_toolkit.py - generates toolkit data + validation report. Run: python tools/build_toolkit.py (from repo root)
import json, os, sys, random, math, datetime
from fractions import Fraction as F
from decimal import Decimal
HERE=os.path.dirname(os.path.abspath(__file__)) if '__file__' in globals() else 'C:/quiz/dist/tools'
ROOT=os.path.dirname(HERE)
G={}
exec(compile(open(HERE+'/tk_formulas.py',encoding='utf8').read(),'tk_formulas','exec'),G)
exec(compile(open(HERE+'/tk_lessons.py',encoding='utf8').read(),'tk_lessons','exec'),G)
REP=[]; FAIL=[]
def check(name,cond,n=1):
    REP.append((name,n,bool(cond)))
    if not cond: FAIL.append(name)

# ---------- numbers
tables={n:[n*m for m in range(1,21)] for n in range(1,31)}
for n,row in tables.items():
    acc=0
    for m,v in enumerate(row,1):
        acc+=n; check('table',acc==v)           # repeated addition
squares=[n*n for n in range(1,101)]
odd=0
for n,v in enumerate(squares,1):
    odd+=2*n-1; check('square',odd==v)           # sum of first n odd numbers
cubes=[n**3 for n in range(1,31)]
for n,v in enumerate(cubes,1):
    start=n*n-n+1; check('cube',sum(range(start,start+2*n,2))==v)   # n consecutive odds
for n in range(1,101): check('sqrt',math.isqrt(squares[n-1])==n and F(n)**2==squares[n-1])
for n in range(1,31): check('cbrt',round(cubes[n-1]**(1/3))==n and n**3==cubes[n-1])
BASES={2:20,3:12,4:10,5:10,6:8,7:8,9:8,10:9,11:6,12:6,15:4,25:4}
powers={}
for b,mx in BASES.items():
    row=[];v=1
    for e in range(1,mx+1):
        v*=b; row.append(v); check(f'pow{b}',v==pow(b,e))
        if b==2: check('pow2-bit',v==(1<<e))
    powers[str(b)]=row
fact=[];v=1
for n in range(0,16):
    v=v*n if n else 1; fact.append(v); check('factorial',v==math.factorial(n))
sieve=[True]*201; sieve[0]=sieve[1]=False
for i in range(2,15):
    if sieve[i]:
        for j in range(i*i,201,i): sieve[j]=False
primes=[i for i in range(201) if sieve[i]]
for p in range(0,201): check('prime',(p in primes)==(p>1 and all(p%q for q in range(2,int(p**0.5)+1))))
dig=lambda n:[int(c) for c in str(n)]
RULES=[(2,'Last digit is 0, 2, 4, 6 or 8.','1234 ends in 4 → divisible',lambda n:n%10 in (0,2,4,6,8)),
(3,'Sum of digits divisible by 3.','2 + 7 + 3 = 12 → 273 divisible',lambda n:sum(dig(n))%3==0),
(4,'Last two digits divisible by 4.','3 7 2 → 72 ÷ 4 → divisible',lambda n:(n%100)%4==0),
(5,'Last digit 0 or 5.','1135 ends in 5',lambda n:n%10 in (0,5)),
(6,'Divisible by both 2 and 3.','324: even, digit sum 9',lambda n:n%2==0 and sum(dig(n))%3==0),
(7,'Double the last digit and subtract from the rest; repeat if needed.','343 → 34 − 6 = 28 → divisible',lambda n:((n//10)-2*(n%10))%7==0),
(8,'Last three digits divisible by 8.','5 120 → 120 ÷ 8 = 15',lambda n:(n%1000)%8==0),
(9,'Sum of digits divisible by 9.','4 + 8 + 6 + 0... 4860: 18 → divisible',lambda n:sum(dig(n))%9==0),
(10,'Last digit 0.','2370',lambda n:n%10==0),
(11,'Difference of alternate-digit sums is 0 or a multiple of 11.','2728: (2+2) − (7+8) = −11 → divisible',lambda n:(sum(dig(n)[::2])-sum(dig(n)[1::2]))%11==0),
(12,'Divisible by both 3 and 4.','528: digit sum 15, 28 ÷ 4',lambda n:sum(dig(n))%3==0 and (n%100)%4==0),
(13,'Add 4 × last digit to the rest; repeat if needed.','273 → 27 + 12 = 39 → divisible',lambda n:((n//10)+4*(n%10))%13==0)]
divis=[]
for d,rule,eg,fn in RULES:
    for n in range(1,50001): 
        if fn(n)!=(n%d==0): check(f'div{d}',False); break
    else: check(f'div{d}',True,50000)
    divis.append(dict(d=d,r=rule,eg=eg))
last=[]
for d in range(10):
    cyc=[];x=d
    for e in range(1,6):
        cyc.append(pow(d,e,10))
    k=1
    while pow(d,1+k,10)!=pow(d,1,10) or any(pow(d,e,10)!=pow(d,e+k,10) for e in range(1,9)): k+=1
    c=[pow(d,e,10) for e in range(1,k+1)]
    for e in range(1,60): check('lastdigit',pow(d,e,10)==c[(e-1)%k])
    last.append(dict(d=d,c=c))
IDS=[('Difference of consecutive squares','n² − (n−1)² = 2n − 1','50² − 49² = 99',50**2-49**2==99),
('Product of consecutive numbers is even','n(n+1) is always even','7 × 8 = 56',all(n*(n+1)%2==0 for n in range(1,500))),
('Sum of first n odd numbers','1 + 3 + 5 + … + (2n−1) = n²','1+3+5+7+9 = 25',sum(range(1,10,2))==25),
('Square ends only in 0, 1, 4, 5, 6, 9','No perfect square ends in 2, 3, 7, 8','',set(n*n%10 for n in range(1000))=={0,1,4,5,6,9}),
('Difference of squares','a² − b² = (a+b)(a−b)','101² − 99² = 200 × 2 = 400',101**2-99**2==400),
('Repunit squares','11² = 121, 111² = 12321, 1111² = 1234321','',11**2==121 and 111**2==12321 and 1111**2==1234321),
('Famous 1001','7 × 11 × 13 = 1001','',7*11*13==1001),
('37 and 111','37 × 3 = 111, 37 × 27 = 999','',37*3==111 and 37*27==999),
('Cyclic number 142857','142857 × 2 = 285714, × 3 = 428571, × 7 = 999999','',142857*2==285714 and 142857*3==428571 and 142857*7==999999),
('Square of a sum','(a + b)² = a² + 2ab + b²','102² = 10404',102**2==10404==100**2+2*100*2+2**2),
('Cube of a sum','(a + b)³ = a³ + 3a²b + 3ab² + b³','11³ = 1331',11**3==1331),
('Pythagorean triples','(3,4,5) (5,12,13) (8,15,17) (7,24,25) (20,21,29)','',all(a*a+b*b==c*c for a,b,c in [(3,4,5),(5,12,13),(8,15,17),(7,24,25),(20,21,29)]))]
for n,e,eg,ok in IDS: check('identity: '+n,ok)
idents=[dict(n=n,e=e,eg=eg) for n,e,eg,ok in IDS]

# ---------- fractions
TIPS={2:'Half = 50%.',3:'One third = 33⅓%, two thirds = 66⅔%.',4:'Each quarter is 25%.',5:'Each fifth is 20%.',6:'1/6 = 16⅔% (half of 1/3).',
7:'Remember 142857: 1/7 = 14.2857…, 2/7 = 28.5714…',8:'1/8 = 12.5%; add 12.5 for each step: 3/8 = 37.5%.',9:'n/9 = 0.nnn…: 1/9 = 11.11%.',10:'Each tenth is 10%.',
11:'n/11 = 0.(09 × n): 1/11 = 9.09%.',12:'1/12 = 8⅓% (one third of 1/4).',13:'Cycle 076923: 1/13 = 7.69…%.',14:'Half of 1/7: 7.14…%.',
15:'1/15 = 6⅔% (one third of 1/5).',16:'1/16 = 6.25% (half of 1/8).',17:'1/17 ≈ 5.88%.',18:'Half of 1/9: 5.55…%.',19:'1/19 ≈ 5.26%.',20:'1/20 = 5%.',25:'1/25 = 4%.'}
def longdiv(n,d):
    n%=d; seen={}; digs=[]
    while n and n not in seen:
        seen[n]=len(digs); n*=10; digs.append(n//d); n%=d
    if not n: return ''.join(map(str,digs)),''
    i=seen[n]; return ''.join(map(str,digs[:i])),''.join(map(str,digs[i:]))
def from_rec(nr,rp):
    a=F(int(nr),10**len(nr)) if nr else F(0)
    if not rp: return a
    return a+F(int(rp),(10**len(rp)-1)*10**len(nr))
def pct_str(p):
    w=p.numerator//p.denominator; r=p-w
    if r==0: return f'{w}%'
    dd=r.denominator
    while dd%2==0: dd//=2
    while dd%5==0: dd//=5
    if dd==1:
        s=format(Decimal(p.numerator)/Decimal(p.denominator),'f').rstrip('0').rstrip('.'); return s+'%'
    return (f'{w} ' if w else '')+f'{r.numerator}/{r.denominator}%'
def parse_pct(s):
    s=s.rstrip('%')
    if '/' in s:
        parts=s.split(' '); w=int(parts[0]) if len(parts)==2 else 0; fr=parts[-1].split('/'); return w+F(int(fr[0]),int(fr[1]))
    return F(Decimal(s))
fr=[]
for d in list(range(2,21))+[25]:
    for n in range(1,d):
        if math.gcd(n,d)!=1: continue
        p=F(n*100,d); ps=pct_str(p); nr,rp=longdiv(n,d)
        check('fraction-percent',parse_pct(ps)==p)
        check('fraction-decimal',from_rec(nr,rp)==F(n,d))
        check('fraction-float',abs(n/d-float(from_rec(nr,rp)))<1e-12)
        unit=pct_str(F(100,d))
        decs='0.'+nr+('('+rp+')' if rp else '') if (nr or rp) else '0'
        fr.append(dict(n=n,d=d,p=ps,dec=decs,per=len(rp),imp=d in (2,3,4,5,6,7,8,9,10,11,12,16),
          m=f'{n}/{d} × 100 = {n*100}/{d} = {ps}',t=TIPS.get(d,''),
          x=(f'{n}/{d}: {n} × {unit} = {ps}' if n>1 else f'1/{d} = {ps}')))

# ---------- lessons / formulas
def fmt(v):
    if isinstance(v,F): return str(v) if v.denominator!=1 else str(v.numerator)
    if isinstance(v,float):
        if abs(v-round(v))<1e-9: return str(int(round(v)))
        return str(round(v,4))
    return str(v)
LS=[]
for l in G['LS']:
    for e in l['ex']: check('lesson-example '+l['id'],eval(e['chk'],G))
    ps=[]
    for p in l['p']:
        v=eval(p['e'],G); ps.append(dict(q=p['q'],a=fmt(v)))
    d=dict(l); d['p']=ps; d['ex']=[dict(q=e['q'],st=e['st'],a=e['a']) for e in l['ex']]; LS.append(d)
random.seed(7); T=G['TECH']
for _ in range(20000):
    a=random.randint(1,1500); b=random.randint(1,1500)
    for base in (10,50,100,200,1000): check('near-base',T['near'](a,b,base)==a*b)
    check('urdhva',T['urdhva'](a,b)==a*b)
    n=random.randint(10,99); check('duplex',T['sq2'](n)==n*n)
    n=random.randint(0,5000)*10+5; check('sq5',T['sq5'](n)==n*n)
    n=random.randint(1,99); check('ekanyunena',T['ekan'](n)==n*99)
    n=random.randint(1,10**6)
    for k in (5,9,11,15,25,50,75,99,125): check(f'mul{k}',T['mulk'](k,n)==n*k)
    x=random.randint(1,9); u=random.randint(1,9); check('tens-units-10',T['tens10'](10*x+u,10*x+10-u)==(10*x+u)*(10*x+10-u))
    m=random.randint(30,900); dd=random.randint(0,29); check('diff-squares',T['dsq'](m-dd,m+dd)==(m-dd)*(m+dd))
for n in range(1,101):
    check('sqrt-last-digit',T['sqrt_ps'](n*n)==n); check('cbrt-last-digit',T['cbrt_ps'](n**3)==n)
FM=[]
for f in G['FM']:
    check('formula: '+f['n'],eval(f['chk'],G)); d=dict(f); d.pop('chk'); FM.append(d)
CH=[dict(id=a,n=b,kw=c) for a,b,c in G['CH']]
DATA=dict(v='1.0.0',ch=CH,fm=FM,ls=[l for l in LS if l['sec']!='pct'],pc=[l for l in LS if l['sec']=='pct'],fr=fr,
  num=dict(tables=[tables[n] for n in range(1,31)],sq=squares,cu=cubes,pow=powers,fact=fact,primes=primes,div=divis,last=last,ident=idents))
out=ROOT+'/toolkit'; os.makedirs(out+'/data',exist_ok=True)
for k,v in (('numbers',DATA['num']),('fractions',DATA['fr']),('lessons',DATA['ls']),('percent-lessons',DATA['pc']),('formulas',dict(chapters=CH,formulas=FM))):
    json.dump(v,open(f'{out}/data/{k}.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
open(out+'/tk-data.js','w',encoding='utf8').write('window.TK_DATA='+json.dumps(DATA,ensure_ascii=False,separators=(',',':'))+';\n')
# report
from collections import OrderedDict
agg=OrderedDict()
for name,n,ok in REP:
    key=name.split(':')[0] if name.startswith('formula') or name.startswith('lesson') or name.startswith('identity') else name
    a=agg.setdefault(key,[0,0]); a[0]+=n; a[1]+=0 if ok else n
lines=['# Mathematical validation report','',f'Generated {datetime.datetime.now():%Y-%m-%d %H:%M}.','',
 'Each value is produced programmatically and compared with an independent calculation (a different method from the one that generated it).','',
 '| Check | Cases | Failures |','|---|---|---|']
for k,(n,f) in agg.items(): lines.append(f'| {k} | {n} | {f} |')
lines+=['',f'**Total cases: {sum(a[0] for a in agg.values())}. Failures: {sum(a[1] for a in agg.values())}.**','',
 'Independent methods used: repeated addition (tables), sum of odd numbers (squares), consecutive-odd-number sums (cubes), math.isqrt/round(cbrt) (roots), bit shifts (powers of 2), math.factorial, trial division (primes), brute force over 1–50000 (divisibility), pow(d,e,10) (last digits), Fraction arithmetic and long division (fractions, percentages, recurring decimals), ordinary multiplication (every shortcut, 20000 random pairs per technique), and an executed Python check for each of the '+str(len(FM))+' formula examples.','',
 'The JavaScript implementation of the techniques (toolkit/tk-math.js) is checked in CI by tests/check.js against ordinary arithmetic.','']
open(ROOT+'/VALIDATION-REPORT.md','w',encoding='utf8').write('\n'.join(lines))
print('cases',sum(a[0] for a in agg.values()),'failures',FAIL[:5],len(FAIL))
print('fractions',len(fr),'formulas',len(FM),'lessons',len(DATA['ls']),'pct lessons',len(DATA['pc']),'tk-data KB',os.path.getsize(out+'/tk-data.js')//1024)
