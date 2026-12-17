
from math import *
from fractions import Fraction as F
def digits(n): return [int(c) for c in str(n)][::-1]
def times11(n):
    d=digits(n); out=[]; carry=0
    for i in range(len(d)+1):
        s=(d[i] if i<len(d) else 0)+(d[i-1] if i>0 else 0)+carry
        out.append(s%10); carry=s//10
    if carry: out.append(carry)
    while len(out)>1 and out[-1]==0: out.pop()
    return int(''.join(map(str,out[::-1])))
def mulk(k,n):
    return {5:lambda:n*10/2, 9:lambda:n*10-n, 11:lambda:times11(n), 15:lambda:n*10+n*10/2, 25:lambda:n*100/4,
            50:lambda:n*100/2, 75:lambda:n*3/4*100, 99:lambda:n*100-n, 125:lambda:n*1000/8}[k]()
def near(a,b,base):
    d1=a-base; d2=b-base; return (a+d2)*base+d1*d2
def sq5(n):
    k=(n-5)//10; return k*(k+1)*100+25
def dsq(a,b):
    m=(a+b)//2; d=abs(b-a)//2; return m*m-d*d
def tens10(a,b):
    x=a//10; return x*(x+1)*100+(a%10)*(b%10)
def urdhva(a,b):
    A=digits(a); B=digits(b); c=[0]*(len(A)+len(B)-1)
    for i,x in enumerate(A):
        for j,y in enumerate(B): c[i+j]+=x*y
    return sum(v*10**k for k,v in enumerate(c))
def ekan(n): return (n-1)*100+(100-n)
def sq2(n):
    a,b=divmod(n,10); return a*a*100+2*a*b*10+b*b
def sqrt_ps(n):
    q=n//100; t=int(isqrt(q)); u=n%10
    cand={0:[0],1:[1,9],4:[2,8],5:[5],6:[4,6],9:[3,7]}[u]
    if len(cand)==1: c=cand[0]
    else: c=cand[0] if n<(t*10+5)**2 else cand[1]
    return t*10+c
def cbrt_ps(n):
    last={0:0,1:1,2:8,3:7,4:4,5:5,6:6,7:3,8:2,9:9}; inv={v:k for k,v in last.items()}
    q=n//1000; t=0
    while (t+1)**3<=q: t+=1
    return t*10+inv[n%10]
TECH=dict(times11=times11,mulk=mulk,near=near,sq5=sq5,dsq=dsq,tens10=tens10,urdhva=urdhva,ekan=ekan,sq2=sq2,sqrt_ps=sqrt_ps,cbrt_ps=cbrt_ps)
LS=[]
def L(id,sec,grp,title,ordinary,shortcut,cond,ex,lim,p,g=''):
    LS.append(dict(id=id,sec=sec,grp=grp,title=title,ordinary=ordinary,shortcut=shortcut,cond=cond,ex=[dict(q=e[0],st=e[1],a=e[2],chk=e[3]) for e in ex],lim=lim,p=[dict(q=x[0],e=x[1]) for x in p],g=g))

# ---------------- Multiplication
L('m_near','short','Multiplication','Multiplication near 10, 100 and 1000','Long multiplication of two numbers close to a power of 10.',
 'Take deviations from the base. Cross-add (number + other’s deviation), attach the product of the deviations.',
 'Both numbers within about 10% of the base 10, 100 or 1000.',
 [('96 × 103',['Base 100: deviations −4 and +3','Cross: 96 + 3 = 99 → 9900','Deviation product: −12','9900 − 12 = 9888'],'9888','TECH["near"](96,103,100)==96*103==9888'),
  ('1008 × 997',['Base 1000: +8 and −3','Cross: 1008 − 3 = 1005 → 1005000','Product: −24','1005000 − 24 = 1004976'],'1004976','TECH["near"](1008,997,1000)==1008*997==1004976'),
  ('9 × 7',['Base 10: −1 and −3','Cross: 9 − 3 = 6 → 60','Product: +3','63'],'63','TECH["near"](9,7,10)==63')],
 'Works for any numbers, but is only quicker when the deviations are small.',[('98 × 104','98*104'),('995 × 1012','995*1012'),('88 × 97','88*97')],'near:100')
for k,txt,ns in [(5,'Multiply by 10, then halve.',[68,347]),(9,'Multiply by 10, then subtract the number.',[47,126]),
  (11,'Write the digits, adding each digit to its neighbour from the right, carrying when needed.',[52,78]),
  (15,'Multiply by 10, then add half of that result (10n + 5n).',[36,84]),(25,'Multiply by 100, then divide by 4.',[48,132]),
  (50,'Multiply by 100, then halve.',[36,274]),(75,'Take three-quarters of the number, then multiply by 100.',[48,132]),
  (99,'Multiply by 100, then subtract the number.',[37,254]),(125,'Multiply by 1000, then divide by 8.',[64,216])]:
    exs=[(f'{n} × {k}',[f'Shortcut rule: {txt}',f'Result = {int(mulk(k,n))}'],str(n*k),f'TECH["mulk"]({k},{n})=={n}*{k}') for n in ns]
    L(f'm_{k}','short','Multiplication',f'Multiplication by {k}',f'{k} × n by long multiplication.',txt,'Works for every whole number n.',exs,
      'Pure arithmetic identity, no limits; choose it when it is easier than the long method.',[(f'{n} × {k}',f'{n}*{k}') for n in (24,59,137)],f'mulk:{k}')
L('m_sq5','short','Multiplication','Squaring numbers ending in 5','Multiply the number by itself.','For n = 10k + 5: write k(k+1) followed by 25.',
 'Number must end in 5.',[('85²',['k = 8, k+1 = 9, 8×9 = 72','Attach 25 → 7225'],'7225','TECH["sq5"](85)==85**2==7225'),('105²',['k = 10, 10×11 = 110','Attach 25 → 11025'],'11025','TECH["sq5"](105)==105**2')],
 'Only for numbers ending in 5.',[('35²','35**2'),('65²','65**2'),('145²','145**2')],'sq5')
L('m_dsq','short','Multiplication','Difference of squares','Long multiplication such as 47 × 53.','a × b = m² − d², where m is the middle number and d the distance from it.',
 'The two numbers must be equally spaced from a round middle (a + b even).',[('47 × 53',['Middle 50, distance 3','50² − 3² = 2500 − 9','2491'],'2491','TECH["dsq"](47,53)==47*53==2491'),('96 × 104',['Middle 100, distance 4','10000 − 16 = 9984'],'9984','TECH["dsq"](96,104)==96*104')],
 'Needs both numbers symmetric about a middle with an easy square.',[('48 × 52','48*52'),('93 × 107','93*107'),('37 × 43','37*43')],'dsq')
L('m_tens10','short','Multiplication','Same tens, units add to 10','Long multiplication such as 43 × 47.','Tens digit × (tens + 1), then attach (unit × unit) as two digits.',
 'Tens digits equal and units digits sum to 10.',[('43 × 47',['4 × 5 = 20','3 × 7 = 21','2021'],'2021','TECH["tens10"](43,47)==43*47==2021'),('68 × 62',['6 × 7 = 42','8 × 2 = 16 → 4216'],'4216','TECH["tens10"](68,62)==68*62')],
 'Only for that special pattern; the right part must be written with two digits (e.g., 09).',[('34 × 36','34*36'),('71 × 79','71*79'),('52 × 58','52*58')],'tens10')
L('m_half','short','Multiplication','Doubling and halving','Direct long multiplication.','Halve one even factor and double the other until easy.',
 'At least one factor even.',[('25 × 36',['Halve 36 → 18, double 25 → 50','50 × 18 = 900'],'900','25*36==50*18==900'),('35 × 18',['Halve 18 → 9, double 35 → 70','70 × 9 = 630'],'630','35*18==70*9==630')],
 'Stop when the product is easy; do not use for odd × odd.',[('45 × 14','45*14'),('125 × 24','125*24'),('15 × 28','15*28')],'')
# ---------------- Division
L('d_div5','short','Division','Dividing by 5, 25, 50 and 125','Long division.','÷5: ×2 then ÷10.  ÷25: ×4 then ÷100.  ÷50: ×2 then ÷100.  ÷125: ×8 then ÷1000.',
 'Exact for any number (answer may be a decimal).',[('345 ÷ 5',['345 × 2 = 690','÷10 = 69'],'69','345*2/10==345/5==69'),('1350 ÷ 25',['×4 = 5400','÷100 = 54'],'54','1350*4/100==54'),('2000 ÷ 125',['×8 = 16000','÷1000 = 16'],'16','2000*8/1000==16')],
 'Check the decimal point.',[('475 ÷ 25','475/25'),('860 ÷ 5','860/5'),('3000 ÷ 125','3000/125')],'')
L('d_simp','short','Division','Fraction simplification','Dividing numerator and denominator step by step.','Find the HCF using divisibility rules, then divide both once.',
 'Numerator and denominator are integers.',[('Simplify 168/252',['HCF(168, 252) = 84','168 ÷ 84 = 2, 252 ÷ 84 = 3','2/3'],'2/3','gcd(168,252)==84 and F(168,252)==F(2,3)'),('Simplify 144/360',['HCF = 72','2/5'],'2/5','gcd(144,360)==72 and F(144,360)==F(2,5)')],
 'A fraction is simplified only when HCF = 1.',[('Simplify 225/375','F(225,375)'),('Simplify 91/143','F(91,143)'),('Simplify 108/162','F(108,162)')],'')
# ---------------- Addition / Subtraction
L('a_round','short','Addition','Round and adjust','Column addition.','Round one number to a nearby round value, add, then correct.',
 'One number is just below or above a round number.',[('497 + 386',['500 + 386 = 886','Subtract 3','883'],'883','500+386-3==497+386==883'),('1998 + 745',['2000 + 745 = 2745','−2 = 2743'],'2743','2000+745-2==1998+745')],
 'Do not forget the correction.',[('699 + 254','699+254'),('1002 + 389','1002+389'),('297 + 458','297+458')],'')
L('a_pair','short','Addition','Pairing to round numbers','Left-to-right addition.','Regroup numbers that sum to 10, 100 or 1000.','Numbers can be reordered (addition is commutative).',
 [('38 + 27 + 62 + 73',['38 + 62 = 100','27 + 73 = 100','200'],'200','38+62==100 and 27+73==100 and 38+27+62+73==200')],'None; always valid for addition.',[('45 + 36 + 55 + 64','45+36+55+64'),('17 + 83 + 29 + 71','17+83+29+71')],'')
L('s_comp','short','Subtraction','All from 9, last from 10','Borrowing subtraction.','To subtract from 1000, 10000, …: subtract each digit from 9 and the last from 10.',
 'Subtracting from a power of 10.',[('1000 − 367',['3→6, 6→3, 7→3','633'],'633','1000-367==633'),('10000 − 4582',['4→5, 5→4, 8→1, 2→8','5418'],'5418','10000-4582==5418')],
 'Only for subtraction from 10^n.',[('1000 − 628','1000-628'),('10000 − 3407','10000-3407')],'')
L('s_equal','short','Subtraction','Equal addition','Borrow digit by digit.','Add the same number to both terms to make the lower one round; the difference is unchanged.',
 'Always valid; useful when the lower term is just below a round number.',[('703 − 486',['Add 14 to both','717 − 500 = 217'],'217','703-486==717-500==217')],'None.',[('905 − 387','905-387'),('1204 − 698','1204-698')],'')
# ---------------- Approximation
L('ap_round','short','Approximation','Rounding for estimates','Exact decimal multiplication.','Round each number to the nearest easy value; compare options.',
 'Answer options differ widely.',[('49.8 × 20.1 ≈ ?',['≈ 50 × 20','1000 (exact 1000.98)'],'≈ 1000','abs(49.8*20.1-1000)<2')],'If options are close, rounding may pick the wrong one.',[('9.9 × 30.2','9.9*30.2')],'')
L('ap_frac','short','Approximation','Percent–fraction substitution','Multiply by the decimal.','Replace common percentages with fractions: 12.5% = 1/8, 37.5% = 3/8, 16⅔% = 1/6.',
 'Percentage matches a known fraction.',[('37.5% of 640',['37.5% = 3/8','640 ÷ 8 = 80, × 3','240'],'240','F(3,8)*640==240')],'Check the fraction is exact.',[('12.5% of 480','480/8'),('62.5% of 320','320*5/8')],'')
L('ap_sqrt','short','Approximation','Estimating square roots','Long-division square root.','Take the nearest perfect square p² and use √n ≈ p − (p² − n)/(2p).',
 'n close to p².',[('√778',['Nearest square 28² = 784','28 − 6/56 ≈ 27.89'],'≈ 27.89','abs(sqrt(778)-(28-6/56))<0.01')],'Error grows when n is far from p².',[('√ 1026 (≈)','1026**0.5')],'')
L('ap_root','short','Approximation','Roots of perfect squares and cubes','Prime factorisation.','Use the last digit and the leading digits. Squares: last digit gives two options, compare with the middle square. Cubes: each last digit has a unique cube-root digit.',
 'Number must be a perfect square or cube.',[('√7396',['Ends in 6 → 4 or 6','73 lies between 8² and 9² → tens digit 8','85² = 7225 < 7396 → 86'],'86','TECH["sqrt_ps"](7396)==86==isqrt(7396)'),('∛12167',['Ends in 7 → last digit 3','12 lies between 2³ and 3³ → tens digit 2','23'],'23','TECH["cbrt_ps"](12167)==23')],
 'Use only after confirming the number is a perfect square/cube.',[('√5929','isqrt(5929)'),('√2704','isqrt(2704)'),('∛6859','round(6859**(1/3))')],'sqrt')
# ---------------- Simplification
L('si_rat','short','Simplification','Rationalising a denominator','Decimal division.','1/(√a + √b) = (√a − √b)/(a − b).','Denominator is a sum or difference of square roots.',
 [('1/(√5 + √3)',['Multiply by (√5 − √3)/(√5 − √3)','(√5 − √3)/2'],'(√5 − √3)/2','abs(1/(sqrt(5)+sqrt(3))-(sqrt(5)-sqrt(3))/2)<1e-12')],'a ≠ b required.',[('1/(√7 − √5) ×2 (approx)','2/(7**0.5-5**0.5)')],'')
L('si_id','short','Simplification','Use identities on numbers','Direct squaring.','Write numbers as (round ± small) and use (a ± b)² or (a+b)(a−b).','Number close to a round value.',
 [('99²',['(100 − 1)² = 10000 − 200 + 1','9801'],'9801','99**2==(100-1)**2==9801'),('1005 × 995',['(1000+5)(1000−5) = 10⁶ − 25','999975'],'999975','1005*995==10**6-25')],'None.',[('102²','102**2'),('1003 × 997','1003*997')],'')
# ---------------- Vedic
L('v_nikh','vedic','Vedic','Nikhilam (base 10, 100, 1000)','Long multiplication.',
 'Nikhilam Navatashcaramam Dashatah — “all from 9, last from 10”. Deviations from the base; cross-add; multiply deviations.',
 'Both numbers close to a power of 10; right part must fit the digits of the base (carry otherwise).',
 [('97 × 94',['Deviations −3, −6','Cross: 97 − 6 = 91','Product: 18','9118'],'9118','TECH["near"](97,94,100)==97*94==9118'),('104 × 107',['+4, +7','111 | 28','11128'],'11128','TECH["near"](104,107,100)==104*107==11128'),('103² (squaring)',['+3, +3','106 | 09','10609'],'10609','TECH["near"](103,103,100)==103**2')],
 'Always arithmetically valid, but the “write side by side” form needs carrying when the right part exceeds the base digits.',[('99 × 96','99*96'),('108 × 112','108*112'),('992 × 996','992*996')],'near:100')
L('v_wb','vedic','Vedic','Working base (50, 200, …)','Long multiplication.','Pick a convenient working base (a multiple of a power of 10). Result = (a + d2) × base + d1 × d2.',
 'Numbers close to a round base such as 50, 200, 500.',[('48 × 52',['Base 50: −2 and +2','Cross: 48 + 2 = 50 → 50 × 50 = 2500','Product −4','2496'],'2496','TECH["near"](48,52,50)==48*52==2496'),('197 × 204',['Base 200: −3, +4','(197+4)×200 = 40200','−12','40188'],'40188','TECH["near"](197,204,200)==197*204==40188')],
 'Working base must make deviations small; multiply by the base, do not simply write side by side.',[('46 × 53','46*53'),('196 × 203','196*203')],'near:50')
L('v_urd2','vedic','Vedic','Urdhva Tiryagbhyam (2-digit)','Partial products and adding.','“Vertically and crosswise”: ones × ones; cross products added; tens × tens; carry.',
 'Any two numbers (best for 2–3 digits).',[('23 × 14',['Ones: 3×4 = 12','Cross: 2×4 + 3×1 = 11','Tens: 2×1 = 2','2×100 + 11×10 + 12 = 322'],'322','TECH["urdhva"](23,14)==23*14==322'),('47 × 38',['7×8 = 56','4×8 + 7×3 = 53','4×3 = 12','1200 + 530 + 56 = 1786'],'1786','TECH["urdhva"](47,38)==47*38==1786')],
 'Works for all numbers; speed benefit is mainly for 2–3 digits with practice.',[('36 × 27','36*27'),('58 × 63','58*63'),('84 × 75','84*75')],'urd2')
L('v_urd3','vedic','Vedic','Urdhva Tiryagbhyam (3-digit)','Long multiplication.','Same pattern with five columns: 1×1, cross of two, cross of three, cross of two, last × last; add with place values.',
 'Any two 3-digit numbers.',[('123 × 231',['Columns: 3, 11, 13, 7, 2','3 + 110 + 1300 + 7000 + 20000','28413'],'28413','TECH["urdhva"](123,231)==123*231==28413')],'Easy to slip on carries; verify with digit sums.',[('112 × 213','112*213'),('234 × 112','234*112')],'urd3')
L('v_eka','vedic','Vedic','Ekadhikena Purvena (squaring ending in 5)','Direct squaring.','“By one more than the previous”: multiply the leading part by one more than itself, attach 25.',
 'Number must end in 5.',[('75²',['7 × 8 = 56','5625'],'5625','TECH["sq5"](75)==75**2==5625'),('115²',['11 × 12 = 132','13225'],'13225','TECH["sq5"](115)==115**2')],'Only for numbers ending in 5.',[('45²','45**2'),('95²','95**2'),('125²','125**2')],'sq5')
L('v_ekan','vedic','Vedic','Ekanyunena Purvena (× 99)','Multiplying by 99.','“By one less than the previous”: for 1 ≤ n ≤ 99: (n − 1) followed by (100 − n) as two digits.',
 '1 ≤ n ≤ 99 only.',[('37 × 99',['n − 1 = 36','100 − 37 = 63','3663'],'3663','TECH["ekan"](37)==37*99==3663'),('8 × 99',['7 | 92','792'],'792','TECH["ekan"](8)==8*99')],
 'Breaks for n ≥ 100 (use 100n − n).',[('45 × 99','45*99'),('72 × 99','72*99'),('9 × 99','9*99')],'ekan')
L('v_tens','vedic','Vedic','Antyayor Dasake’pi (units sum to 10)','Long multiplication.','Tens × (tens + 1) then units × units written in two digits.','Equal tens digits; units sum to 10.',
 [('56 × 54',['5 × 6 = 30','6 × 4 = 24','3024'],'3024','TECH["tens10"](56,54)==56*54==3024')],'Special pattern only.',[('23 × 27','23*27'),('88 × 82','88*82')],'tens10')
L('v_dup','vedic','Vedic','Duplex squaring (2-digit)','Square a two-digit number.','For ab: a² | 2ab | b² with carries.','Any two-digit number.',
 [('47²',['4² = 16, 2×4×7 = 56, 7² = 49','1600 + 560 + 49','2209'],'2209','TECH["sq2"](47)==47**2==2209')],'Carries needed at each stage.',[('36²','36**2'),('58²','58**2'),('73²','73**2')],'sq2')
L('v_nsub','vedic','Vedic','All from 9 and the last from 10','Subtract from a power of ten.','Subtract each digit from 9, last from 10.','Subtracting from 10, 100, 1000, …',
 [('1000 − 468',['4→5, 6→3, 8→2','532'],'532','1000-468==532')],'Only from powers of 10.',[('10000 − 7365','10000-7365'),('1000 − 123','1000-123')],'')
# ---------------- Percentage lessons
L('pc_inc','pct','Percentage','Increase and decrease by a percentage','Compute the increase, add or subtract.','Multiply by (1 ± r/100): +20% → ×1.2, −15% → ×0.85.',
 'Single change.',[('Increase 250 by 20%',['250 × 1.2 = 300'],'300','250*1.2==300'),('Decrease 480 by 12.5%',['12.5% = 1/8; 480 − 60 = 420'],'420','480-480/8==420')],'Base is the original value.',[('Increase 360 by 15%','360*1.15'),('Decrease 640 by 37.5%','640*(1-0.375)')],'')
L('pc_succ','pct','Percentage','Successive percentage changes','Apply each change in turn.','Net % = a + b + ab/100.','Changes one after another.',
 [('+20% then +10%',['20 + 10 + 2 = 32%'],'32%','20+10+20*10/100==32'),('+25% then −20%',['25 − 20 − 5 = 0%'],'0%','25-20+25*-20/100==0')],'Not a simple sum.',[('+30% then −10%','30-10+30*-10/100'),('−20% then −20%','-20-20+(-20*-20)/100')],'')
L('pc_cmp','pct','Percentage','Comparing fractions','Convert to decimals.','Cross-multiply: a/b > c/d iff ad > bc (positive denominators).','Positive denominators.',
 [('Which is larger: 7/9 or 5/7?',['7×7 = 49, 5×9 = 45','49 > 45 → 7/9'],'7/9','7*7>5*9')],'Check signs.',[('11/13 vs 9/11 (larger numerator cross?)','11*11>9*13')],'')
L('pc_pl','pct','Percentage','Profit–loss relationships','Compute profit then percent.','SP = CP × (100 ± P)/100; mark-up and discount combine as m − d − md/100.','Percent on CP; discount on MP.',
 [('CP 400, profit 25%: SP?',['400 × 1.25 = 500'],'500','400*1.25==500'),('CP 800, SP 680: loss %?',['120/800 = 15%'],'15%','(800-680)/800*100==15')],'Loss % is on CP.',[('CP 250, profit 12%','250*1.12'),('SP 900, profit 20%: CP','900/1.2')],'')
L('pc_of','pct','Percentage','x% of y = y% of x','Direct multiplication.','Swap numbers to get an easier calculation.','Any numbers.',
 [('8% of 25',['25% of 8 = 2'],'2','8/100*25==25/100*8==2'),('16% of 50',['50% of 16 = 8'],'8','16/100*50==50/100*16==8')],'None; always valid.',[('4% of 75','75*4/100'),('36% of 25','25*36/100')],'')
