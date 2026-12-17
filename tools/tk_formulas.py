
from math import *
from fractions import Fraction as F
CH=[('ns','Number System','number system'),('simp','Simplification','simplification'),('pct','Percentage','percentage'),
('ratio','Ratio and Proportion','ratio'),('avg','Average','average'),('pl','Profit and Loss','profit'),('disc','Discount','discount'),
('si','Simple Interest','simple interest'),('ci','Compound Interest','compound'),('part','Partnership','partnership'),
('mix','Mixture and Alligation','mixture'),('tw','Time and Work','time and work'),('pipe','Pipes and Cisterns','pipe'),
('tsd','Time and Distance','time speed'),('train','Trains','trains'),('boat','Boats and Streams','boat'),('alg','Algebra','algebra'),
('geo','Geometry','geometry'),('m2d','Mensuration 2D','mensuration (2d)'),('m3d','Mensuration 3D','mensuration (3d)'),
('trig','Trigonometry','trigonometry'),('hd','Height and Distance','height'),('cg','Coordinate Geometry','coordinate'),
('stat','Statistics','statistics'),('prob','Probability','probability'),('di','Data Interpretation','data interpretation')]
FM=[]
def fm(ch,n,e,v,c,s,k,x,a,chk,t='',r=''):
    FM.append(dict(ch=ch,n=n,e=e,v=v,c=c,s=s,k=k,x=x,a=a,r=r,t=t,chk=chk))
def nd(n): return sum(1 for i in range(1,n+1) if n%i==0)

fm('ns','Division algorithm','N = D × Q + R,  0 ≤ R < D','N dividend, D divisor, Q quotient, R remainder','D ≠ 0; R is always smaller than D',
 'Divide N by D to get Q and R, or rebuild N = D×Q + R to check.','Dividend − remainder is always a multiple of the divisor.',
 'Find Q and R when 107 is divided by 12.','12 × 8 = 96, 107 − 96 = 11, so Q = 8, R = 11','divmod(107,12)==(8,11)',
 'Remainder can never equal or exceed the divisor.','D = (N − R) ÷ Q;  N − R is divisible by D')
fm('ns','HCF and LCM of two numbers','HCF × LCM = a × b','a, b the two numbers','Valid for exactly two numbers',
 'Find HCF and LCM by prime factorisation, then multiply to check.','Missing number = (HCF × LCM) ÷ known number.',
 'HCF of two numbers is 6, LCM is 84 and one number is 12. Find the other.','Other = 6 × 84 ÷ 12 = 42','6*84//12==42',
 'Does NOT hold for three numbers. HCF always divides LCM.','b = HCF × LCM ÷ a')
fm('ns','Sum of first n natural numbers','1 + 2 + … + n = n(n+1)/2','n number of terms','n is a positive integer',
 'Add the numbers one by one.','Pair first and last: n/2 pairs each of sum (n+1).','Find 1 + 2 + … + 20.','20 × 21 ÷ 2 = 210','sum(range(1,21))==210',
 'Odd numbers: sum of first n odd numbers = n²; even numbers: n(n+1).','')
fm('ns','Sum of squares and cubes','Σn² = n(n+1)(2n+1)/6;  Σn³ = [n(n+1)/2]²','n number of terms','Consecutive from 1',
 'Square each term and add.','Σn³ is the square of Σn.','Find 1² + 2² + … + 10² and 1³ + … + 5³.','10×11×21÷6 = 385; (5×6÷2)² = 225',
 'sum(i*i for i in range(1,11))==385 and sum(i**3 for i in range(1,6))==225','Series must start from 1.','')
fm('ns','Number of divisors','If N = p^a · q^b · r^c then divisors = (a+1)(b+1)(c+1)','p, q, r distinct primes; a, b, c their powers','Use the prime factorisation',
 'List all factors and count.','Add 1 to each power and multiply.','How many divisors does 360 have?','360 = 2³ × 3² × 5, so (3+1)(2+1)(1+1) = 24','nd(360)==24 and (3+1)*(2+1)*(1+1)==24',
 'Count is for ALL divisors; perfect square iff every power is even.','')
fm('ns','Unit digit of a power','Reduce the exponent modulo the cycle length (4 for 2,3,7,8; 2 for 4,9; 1 for 0,1,5,6)','base last digit and exponent','Exponent ≥ 1',
 'Multiply repeatedly and read the last digit.','Exponent ÷ 4: remainder 0 means use the 4th position of the cycle.','Unit digit of 7^123?',
 '123 mod 4 = 3, cycle of 7 is 7, 9, 3, 1, so third = 3','(7**123)%10==3','A remainder of 0 means the last (4th) cycle member, not the first.','')
fm('ns','Divisibility by 11','(Sum of digits at odd places) − (sum at even places) is 0 or a multiple of 11','digits of the number','Any integer',
 'Divide by 11.','Alternate-digit sums; result 0, 11, 22… means divisible.','Is 918082 divisible by 11?','(9+8+8) − (1+0+2) = 22, so yes','918082%11==0 and (9+8+8)-(1+0+2)==22',
 'Remainder is NOT simply the difference unless it is between 0 and 10.','')

fm('simp','BODMAS order','Brackets → Orders → Division/Multiplication (left to right) → Addition/Subtraction (left to right)','—','Division and multiplication share one level',
 'Work innermost bracket outwards.','Do ÷ and × together as you read left to right.','8 + 12 ÷ 4 × 3 − 2 = ?','12÷4 = 3, 3×3 = 9, 8+9−2 = 15','abs(8+12/4*3-2-15)<1e-9',
 'Do not multiply before dividing when ÷ comes first.','')
fm('simp','Surd rules','√a × √b = √(ab);  (√a + √b)(√a − √b) = a − b','a, b positive numbers','a, b ≥ 0',
 'Expand the product.','Conjugate pair multiplies to a rational number.','Find (√7 + √3)(√7 − √3).','7 − 3 = 4','abs((sqrt(7)+sqrt(3))*(sqrt(7)-sqrt(3))-4)<1e-9',
 '√(a+b) is NOT √a + √b.','1/(√a + √b) = (√a − √b)/(a − b)')
fm('simp','Recurring decimal to fraction','0.\u0305ab = ab/99;  0.c\u0305 = (cd − c)/90 style: (whole − non-repeating part)/(9s then 0s)','digits of the decimal','Repeating block identified',
 'Let x = decimal, multiply by powers of 10 and subtract.','As many 9s as repeating digits, as many 0s as non-repeating digits.','Express 0.363636… and 0.1666… as fractions.','36/99 = 4/11;  (16 − 1)/90 = 1/6','F(36,99)==F(4,11) and F(16-1,90)==F(1,6)',
 'Reduce the fraction to lowest terms.','')
fm('simp','Laws of indices','a^m × a^n = a^(m+n);  a^m ÷ a^n = a^(m−n);  (a^m)^n = a^(mn);  a^0 = 1','a base, m n powers','a ≠ 0 for a^0',
 'Expand and count.','Add powers when multiplying same bases.','Find 2^5 × 2^3.','2^(5+3) = 2^8 = 256','2**5*2**3==256==2**8',
 'Bases must be the same to add powers: 2^3 × 3^3 ≠ 5^6.','')

fm('pct','Percentage of a quantity','x% of N = N × x/100;  a is what % of b = a/b × 100','x percent, N quantity','b ≠ 0',
 'Convert to fraction then multiply.','Use known fractions: 12.5% = 1/8, 16⅔% = 1/6.','45 is what percent of 180?','45/180 × 100 = 25%','45/180*100==25',
 'The base is the quantity after "of".','a = x×b/100')
fm('pct','Successive percentage change','Net % = a + b + ab/100  (use − sign for decrease)','a, b first and second change in %','Changes applied one after another',
 'Apply each change to the new value.','Add the two, then add their product ÷ 100.','Price +20% then −10%. Net change?','20 − 10 + (20×−10)/100 = 8% increase','abs((1.2*0.9-1)*100-8)<1e-9 and 20-10+(20*-10)/100==8',
 'A +x% then −x% never returns to the start (net loss x²/100 %).','')
fm('pct','Price up, consumption down','Reduction in consumption % = x/(100+x) × 100','x % rise in price','Expenditure kept constant',
 'Old spend = new spend, solve for new quantity.','Use fraction form: price +1/n means consumption −1/(n+1).','Price rises 25%. By how much should consumption fall to keep spending same?','25/125 × 100 = 20%','25/125*100==20',
 'Not 25%: the base changes.','Price fall x% → consumption rise x/(100−x) × 100')
fm('pct','Price down, consumption up','Increase in consumption % = x/(100−x) × 100','x % fall in price','Expenditure kept constant',
 'Equate old and new spending.','Price −1/n means consumption +1/(n−1).','Price falls 20%. By how much can consumption rise?','20/80 × 100 = 25%','20/80*100==25','Valid only for constant expenditure.','')
fm('pct','Growth and depreciation','Final = P (1 ± r/100)^n','P initial value, r rate %, n periods','Rate constant each period',
 'Apply the rate year by year.','For 2 years: P × (1 ± r/100)².','A town of 20000 grows 10% a year. Population after 2 years?','20000 × 1.1 × 1.1 = 24200','abs(20000*1.1**2-24200)<1e-6',
 'Use minus sign for depreciation.','P = Final ÷ (1 ± r/100)^n')

fm('ratio','Componendo and dividendo','a/b = c/d  ⇒  (a+b)/(a−b) = (c+d)/(c−d)','a, b, c, d proportional terms','a ≠ b, c ≠ d',
 'Cross-multiply and solve.','Add and subtract the terms of each ratio.','If a:b = 5:3 find (a+b)/(a−b).','(5+3)/(5−3) = 4','(5+3)/(5-3)==4','Check denominators are not zero.','')
fm('ratio','Proportionals','Mean proportional = √(ab);  third proportional = b²/a;  fourth proportional = bc/a','a, b, c given terms','Positive numbers',
 'Set up a:b = b:x or a:b = c:x.','Mean proportional is the geometric mean.','Mean proportional of 4 and 9; fourth proportional of 2, 3, 8.','√36 = 6;  3×8÷2 = 12','sqrt(4*9)==6 and 3*8/2==12',
 'Third proportional of a and b is b²/a, not a²/b.','')
fm('ratio','Dividing in a ratio','Part = (own ratio / sum of ratios) × total','ratio terms and total','Parts are in the stated ratio',
 'Find the value of one ratio unit.','Total ÷ sum of ratios = one unit.','Divide 840 in the ratio 3:4:5.','Unit = 840 ÷ 12 = 70 → 210, 280, 350','[840*i//12 for i in (3,4,5)]==[210,280,350]',
 'Ratios in the question may be of different quantities.','')
fm('ratio','Combining ratios','a:b and b:c ⇒ a:b:c by making b equal','ratios sharing a common term','Common term exists',
 'Scale ratios so the common term matches.','Multiply a:b by (b2) and b:c by (b1).','A:B = 2:3 and B:C = 4:5. Find A:B:C.','2×4 : 3×4 : 3×5 = 8 : 12 : 15','(2*4,3*4,3*5)==(8,12,15)','Do not just join 2:3 and 4:5.','')

fm('avg','Average and total','Average = Sum ÷ Count;  Sum = Average × Count','—','Count > 0',
 'Add all and divide.','Use deviations from a guessed average.','Average of 5 numbers is 24. What is the sum?','24 × 5 = 120','24*5==120','','')
fm('avg','Average of an arithmetic series','Average = (First + Last)/2','first and last terms','Equally spaced terms',
 'Add everything and divide.','Average equals the middle term.','Average of 1 to 50?','(1+50)/2 = 25.5','(1+50)/2==25.5==sum(range(1,51))/50','Terms must be equally spaced.','')
fm('avg','Replacement of a member','New member = Old member ± (change in average × number of members)','n members, change in average','One member replaced',
 'Compute totals before and after.','Total change = n × change in average.','8 persons: average weight rises 2.5 kg when a 65 kg person is replaced. New person’s weight?','65 + 8 × 2.5 = 85 kg','65+8*2.5==85','Sign: rise means the new member is heavier.','')
fm('avg','Average speed (equal distances)','Average speed = 2xy/(x+y)','x, y the two speeds','Same distance each way',
 'Total distance ÷ total time.','Harmonic mean of the speeds.','Go at 40 km/h, return at 60 km/h. Average speed?','2×40×60 ÷ 100 = 48 km/h','2*40*60/(40+60)==48',
 'For equal TIMES the average is (x+y)/2; for equal distances it is 2xy/(x+y).','')
fm('avg','Combined average','(n1·a1 + n2·a2)/(n1 + n2)','n sizes, a averages of the two groups','Groups do not overlap',
 'Add both totals, divide by total count.','Weighted mean; the result lies nearer the larger group.','30 students average 40 and 20 students average 60. Combined average?','(1200+1200)/50 = 48','(30*40+20*60)/50==48','Do not average the two averages directly.','')

fm('pl','Profit and loss percentage','P% = (SP − CP)/CP × 100;  SP = CP(100+P)/100;  CP = SP × 100/(100+P)','CP cost, SP selling price, P profit %','Percent always on CP unless stated',
 'Compute profit then divide by CP.','Multiply by (1 ± P/100).','CP ₹800, SP ₹920. Profit %?','120/800 × 100 = 15%','(920-800)/800*100==15',
 'Loss % uses (CP − SP)/CP.','CP = SP × 100/(100 − L) for loss')
fm('pl','Equal SP, one gain one loss','Net loss % = x²/100 (same x% gain and loss)','x gain and loss percent','Same selling price for both articles',
 'Find each CP then compare totals.','Always a loss.','Two articles sold at same price, one at 10% gain and one at 10% loss. Net result?','10²/100 = 1% loss','10**2/100==1','If the cost prices are equal the result is different.','')
fm('pl','False weight','Gain % = error/(true weight − error) × 100','error = true − false weight','Seller claims cost price per true weight',
 'Compare quantity paid for and given.','Error ÷ (actual weight given).','A shopkeeper uses 900 g for 1 kg. Gain %?','100/900 × 100 = 11 1/9 %','abs(100/900*100-100/9)<1e-9','Divide by the weight given, not by 1000.','')
fm('pl','Ratio of CP to SP','Profit % = (SP − CP)/CP × 100 = (b − a)/a × 100 when CP:SP = a:b','a:b the ratio','SP > CP for profit',
 'Assume CP = a, SP = b.','Take the ratio numbers as the prices.','CP:SP = 4:5. Profit %?','(5−4)/4 × 100 = 25%','(5-4)/4*100==25','','')

fm('disc','Discount basics','Discount = MP − SP;  D% = D/MP × 100;  SP = MP (100 − D)/100','MP marked price, SP selling price','Discount is always on MP',
 'Find the discount amount then SP.','Multiply MP by (1 − D/100).','MP ₹1500, discount 20%. SP?','1500 × 0.8 = ₹1200','1500*0.8==1200','Profit % is on CP, discount % is on MP.','MP = SP × 100/(100 − D)')
fm('disc','Successive discounts','Net discount = a + b − ab/100','a, b discounts in %','Applied one after another',
 'Apply each on the reduced price.','Add the two, subtract product ÷ 100.','Successive discounts 20% and 10%. Single equal discount?','20 + 10 − 2 = 28%','20+10-20*10/100==28 and abs((1-0.8*0.9)*100-28)<1e-9','Never just add the discounts.','')
fm('disc','Mark-up and discount to profit','Profit % = m − d − md/100','m mark-up % on CP, d discount % on MP','Marked price set above CP',
 'MP = CP(1+m/100); SP = MP(1−d/100).','Treat mark-up as +m, discount as −d in the successive formula.','Marked 40% above cost, 25% discount. Profit %?','40 − 25 − 10 = 5%','40-25-40*25/100==5','Negative result means a loss.','')
fm('disc','Buy x get y free','Discount % = y/(x + y) × 100','x bought, y free','Items equally priced',
 'Total items paid for versus received.','Free ÷ total received.','Buy 3 get 1 free. Discount?','1/4 × 100 = 25%','1/(3+1)*100==25','','')

fm('si','Simple interest','SI = P×R×T/100;  A = P + SI','P principal, R rate % per year, T years','Rate and principal constant',
 'Substitute directly.','SI per year = P×R/100.','SI on ₹5000 at 8% for 3 years?','5000×8×3/100 = ₹1200','5000*8*3/100==1200','T in years; convert months.','P = 100×SI/(RT)')
fm('si','Time to multiply','Time for money to become n times = (n − 1)×100/R','R rate %','Simple interest',
 'Set SI = (n−1)P.','Doubling time = 100/R.','At 8% SI, in how many years does a sum double and triple?','100/8 = 12.5 years; 200/8 = 25 years','100/8==12.5 and 200/8==25','Compound interest uses different timing.','')
fm('si','Principal from amount','P = A × 100/(100 + RT)','A amount, R, T','Simple interest',
 'A = P(1 + RT/100) rearranged.','Divide amount by (1 + RT/100).','A = ₹1240 after 4 years at 6%. P?','1240 × 100/124 = ₹1000','1240*100/(100+6*4)==1000','','')
fm('si','Borrow and lend gain','Gain = P (R2 − R1) T/100','R1 borrowing, R2 lending rate','Same P and T',
 'Compute both interests, subtract.','Use rate difference.','₹10000 borrowed at 8%, lent at 10%, 3 years. Gain?','10000×2×3/100 = ₹600','10000*(10-8)*3/100==600','','')

fm('ci','Compound interest','A = P(1 + R/100)^n;  CI = A − P','n number of years','Interest added each year',
 'Compute year by year.','Use multipliers like 1.1 for 10%.','CI on ₹10000 at 10% for 2 years?','10000 × 1.21 − 10000 = ₹2100','abs(10000*1.1**2-10000-2100)<1e-6','CI > SI for n > 1.','P = A/(1 + R/100)^n')
fm('ci','Half-yearly compounding','A = P(1 + R/200)^(2n)','R annual rate, n years','Compounded twice a year',
 'Halve the rate, double the periods.','Quarterly: R/4 and 4n.','₹8000 at 10% for 1 year compounded half-yearly. Amount?','8000 × 1.05² = ₹8820','abs(8000*1.05**2-8820)<1e-6','Do not use the annual formula unchanged.','')
fm('ci','CI − SI difference','2 years: P(R/100)²;  3 years: P(R/100)²(3 + R/100)','P principal, R rate','Same rate and time',
 'Find CI and SI separately.','Use the formula directly.','Difference between CI and SI on ₹5000 at 10% for 2 years?','5000 × 0.01 = ₹50','abs(5000*(10/100)**2-50)<1e-9','','')
fm('ci','Multiplication over time','If a sum becomes k times in n years it becomes k^m times in mn years','k, n, m','Compound interest',
 'Chain the growth factor.','Powers of the growth factor.','A sum doubles in 3 years. In how many years does it become 8 times?','8 = 2³ so 3 × 3 = 9 years','2**3==8 and 3*3==9','Does not apply to simple interest.','')

fm('part','Profit sharing','Profit ratio = (capital × time) of each partner','capital and months','Partners invest for different times',
 'Multiply each capital by months.','Reduce the products to lowest ratio.','A invests ₹5000 for 12 months, B ₹8000 for 6 months. Profit ratio?','60000 : 48000 = 5 : 4','(5000*12,8000*6)==(60000,48000) and F(60000,48000)==F(5,4)','Use equal units of time.','')
fm('part','One partner’s share','Share = (his ratio / total ratio) × total profit','ratio, total profit','Ratio known',
 'Value of one part first.','Total ÷ sum of ratios.','Profit ₹18000 in ratio 5:4. A’s share?','18000 × 5/9 = ₹10000','18000*5//9==10000','','')

fm('mix','Alligation rule','Cheaper qty : Dearer qty = (d − m) : (m − c)','c cheaper price, d dearer price, m mean price','Quantities mixed in one unit',
 'Set up weighted-average equation.','Draw cross: differences of mean from each price.','Rice at ₹20 and ₹30 per kg mixed to sell at ₹26 mean. Ratio?','(30−26):(26−20) = 4:6 = 2:3','F(30-26,26-20)==F(2,3)','Cross differences, not the prices themselves.','')
fm('mix','Repeated replacement','Remaining pure = V (1 − x/V)^n','V container volume, x removed each time, n times','Fully mixed before each removal',
 'Track pure quantity after each step.','Multiply by (1 − x/V) each round.','40 L of milk: remove 4 L, replace with water, twice. Milk left?','40 × 0.9² = 32.4 L','abs(40*0.9**2-32.4)<1e-9','Water is replacing; milk fraction falls by the same factor.','')
fm('mix','Concentration mixing','Weaker : Stronger = (S − M) : (M − W)','W, S strengths, M required strength','Same unit of measure',
 'Weighted average.','Alligation cross.','Mix 30% and 50% solutions to get 35%. Ratio?','(50−35):(35−30) = 15:5 = 3:1','F(50-35,35-30)==3','','')

fm('tw','Work and rate','Rate = 1/days;  A and B together = ab/(a+b) days','a, b days alone','Constant rate',
 'Add one-day work fractions.','Product ÷ sum.','A takes 12 days, B takes 6. Together?','12×6 ÷ 18 = 4 days','12*6/(12+6)==4','Do not add days.','')
fm('tw','Efficiency method','Total work = LCM of days; efficiency = work/days','days of each worker','Whole work = 1',
 'Fix total as LCM.','Add efficiencies, divide.','A: 10 days, B: 15 days. Together?','LCM 30; 3+2 = 5/day; 30/5 = 6 days','30//10+30//15==5 and 30//5==6','Keep units consistent.','')
fm('tw','Men-days-hours','M1 D1 H1 / W1 = M2 D2 H2 / W2','men, days, hours, work','Equal efficiency',
 'Equate work per man-hour.','Cross-multiply.','10 men do a job in 12 days. How many days for 15 men?','10×12 = 15×D → D = 8','10*12/15==8','Different efficiencies need weights.','')
fm('tw','Finding the other worker','B alone = a·t/(a − t)','a A alone, t together','A slower than together time',
 'Subtract rates.','Use the formula.','A alone 12 days; A+B together 4 days. B alone?','12×4/(12−4) = 6 days','12*4/(12-4)==6','','')

fm('pipe','Filling and emptying','Net rate = 1/a − 1/b','a fill time, b empty time','Constant flow',
 'Subtract rates then invert.','Use LCM capacity.','Fills in 12 h, leak empties in 20 h. Time to fill?','1/12 − 1/20 = 1/30 → 30 h','F(1,12)-F(1,20)==F(1,30)','If emptying is faster the tank never fills.','')
fm('pipe','Two inlet pipes','Time together = ab/(a+b)','a, b fill times','Both open',
 'Add rates.','Product ÷ sum.','Pipes fill in 6 h and 12 h. Together?','72/18 = 4 h','6*12/(6+12)==4','','')
fm('pipe','Leak time','Leak empties full tank in xy/(y − x)','x normal fill time, y fill time with leak','y > x',
 'Rate difference.','Use the formula.','A tank fills in 6 h; with a leak, 8 h. Leak empties it in?','6×8/(8−6) = 24 h','6*8/(8-6)==24','','')

fm('tsd','Speed, distance, time','S = D/T;  km/h → m/s: × 5/18;  m/s → km/h: × 18/5','S speed, D distance, T time','Uniform speed',
 'Substitute.','Use the 5/18 factor.','Convert 72 km/h to m/s.','72 × 5/18 = 20 m/s','72*5/18==20','Convert units before substituting.','')
fm('tsd','Average speed, equal distance','2xy/(x+y)','x, y speeds','Same distance each way',
 'Total distance ÷ total time.','Harmonic mean.','30 km/h and 60 km/h over equal distances.','2×30×60/90 = 40 km/h','2*30*60/(30+60)==40','Not 45.','')
fm('tsd','Relative speed','Opposite: S1 + S2;  same direction: S1 − S2','S1, S2 speeds','Along a line',
 'Add or subtract speeds.','Think of one object as still.','Cars at 60 and 40 km/h start 150 km apart towards each other. Meeting time?','150 ÷ 100 = 1.5 h','150/(60+40)==1.5','','')
fm('tsd','Speed and time inverse','Same distance: speed ratio a:b ⇒ time ratio b:a','a:b speed ratio','Distance constant',
 'Use D = S×T.','Invert the ratio.','Speeds 3:4. Time ratio?','4:3','F(4,3)==F(1,1)/F(3,4)','','')

fm('train','Train passing a pole','Time = Length ÷ Speed','L length, S speed in m/s','Pole has no length',
 'Convert speed then divide.','54 km/h = 15 m/s.','A 150 m train at 54 km/h passes a pole in?','150 ÷ 15 = 10 s','150/(54*5/18)==10','Convert km/h to m/s.','')
fm('train','Train crossing a platform','Time = (L + P) ÷ Speed','L train, P platform length','Cross entirely',
 'Add lengths.','Distance = L + P.','200 m train, 300 m platform, 20 m/s. Time?','500 ÷ 20 = 25 s','(200+300)/20==25','','')
fm('train','Two trains crossing','Opposite: (L1+L2)/(S1+S2);  same direction: (L1+L2)/(S1−S2)','L lengths, S speeds','Lengths in m, speeds in m/s',
 'Relative speed.','Add speeds when opposite.','120 m and 180 m at 54 and 36 km/h, opposite. Time?','300 ÷ (15+10) = 12 s','(120+180)/(54*5/18+36*5/18)==12','','')

fm('boat','Upstream and downstream','Down = u + v;  Up = u − v;  u = (D+U)/2;  v = (D−U)/2','u boat speed in still water, v stream speed','Constant current',
 'Add and subtract.','Half sum, half difference.','Down 15 km/h, up 9 km/h. Find u and v.','u = 12, v = 3 km/h','(15+9)/2==12 and (15-9)/2==3','','')
fm('boat','Round trip time','T = d/(u+v) + d/(u−v)','d one-way distance','u > v',
 'Add down and up times.','Use the formula.','u = 8, v = 2, d = 30 km. Total time?','30/10 + 30/6 = 8 h','30/(8+2)+30/(8-2)==8','','')

fm('alg','Square identities','(a ± b)² = a² ± 2ab + b²;  a² − b² = (a−b)(a+b)','a, b numbers','Always true',
 'Expand.','Split numbers near round values.','Find 103².','(100+3)² = 10000+600+9 = 10609','103**2==10609==100**2+2*100*3+3**2','','')
fm('alg','Cube identities','a³ + b³ = (a+b)(a² − ab + b²);  a³ − b³ = (a−b)(a² + ab + b²)','a, b numbers','Always true',
 'Expand.','Factor sums and differences.','5³ + 3³ = ?','(5+3)(25−15+9) = 8×19 = 152','5**3+3**3==152==(5+3)*(25-15+9)','Signs differ in the middle term.','')
fm('alg','Sum of three is zero','a + b + c = 0  ⇒  a³ + b³ + c³ = 3abc','a, b, c','Only when sum is zero',
 'Cube and add.','Use 3abc.','a = 2, b = 3, c = −5. Find a³ + b³ + c³.','3×2×3×(−5) = −90','2**3+3**3+(-5)**3==-90==3*2*3*(-5)','Valid only when a+b+c = 0.','')
fm('alg','x + 1/x identities','x² + 1/x² = k² − 2;  x³ + 1/x³ = k³ − 3k  where k = x + 1/x','k = x + 1/x','x ≠ 0',
 'Solve x then compute.','Square and cube k.','x + 1/x = 3. Find x² + 1/x² and x³ + 1/x³.','9 − 2 = 7;  27 − 9 = 18','3**2-2==7 and 3**3-3*3==18','','')
fm('alg','Quadratic equation','x = [−b ± √(b² − 4ac)]/2a;  sum = −b/a;  product = c/a','a, b, c coefficients of ax² + bx + c','a ≠ 0',
 'Factorise or use the formula.','Check sum and product.','x² − 5x + 6 = 0. Roots?','Roots 2 and 3, sum 5, product 6','(2*2-5*2+6==0) and (3*3-5*3+6==0) and 2+3==5 and 2*3==6','Discriminant < 0 means no real roots.','')
fm('alg','Three-variable identity','a³ + b³ + c³ − 3abc = (a+b+c)(a² + b² + c² − ab − bc − ca)','a, b, c','Always true',
 'Expand fully.','Factor with the second bracket.','a = 1, b = 2, c = 3.','1+8+27−18 = 18 = 6×3','1+8+27-18==18==(1+2+3)*(1+4+9-2-6-3)','','')

fm('geo','Polygon angles','Interior sum = (n − 2)×180°;  each regular interior = (n−2)180/n;  exterior = 360/n','n sides','Regular polygon for “each”',
 'Triangulate from one vertex.','Use exterior angle 360/n.','Each interior angle of a regular hexagon?','4×180/6 = 120°','(6-2)*180/6==120==180-360/6','','')
fm('geo','Triangle radii','Circumradius R = abc/4Δ;  inradius r = Δ/s','a, b, c sides, Δ area, s semi-perimeter','Triangle exists',
 'Find area first.','Right triangle: R = hypotenuse/2.','3-4-5 triangle: R and r?','Δ = 6, R = 60/24 = 2.5, s = 6, r = 1','3*4*5/(4*6)==2.5 and 6/6==1','','')
fm('geo','Circle tangent length','Tangent length = √(d² − r²)','d distance from centre, r radius','Point outside the circle',
 'Right triangle with radius.','Pythagoras.','Centre-to-point distance 13, radius 5. Tangent length?','√(169−25)… =√144 = 12','sqrt(13**2-5**2)==12','Two tangents from a point are equal.','Direct common tangent = √(d² − (R−r)²)')
fm('geo','Circle angle theorems','Angle at centre = 2 × angle at circumference;  angle in a semicircle = 90°;  cyclic quadrilateral opposite angles sum to 180°','angles','Same arc',
 'Draw radii.','Spot the arc.','Arc subtends 80° at the centre. Angle at circumference?','40°','80/2==40','Angles must stand on the same arc.','')
fm('geo','Similar triangles','Area ratio = (side ratio)²','side ratio a:b','Triangles similar',
 'Compute areas.','Square the ratio.','Sides in ratio 3:5. Area ratio?','9 : 25','F(3**2,5**2)==F(9,25)','','')

fm('m2d','Triangle area','½ × base × height;  Heron: √[s(s−a)(s−b)(s−c)];  equilateral = (√3/4)a²','b base, h height, s semi-perimeter','Valid triangle',
 'Choose base and height.','Triples such as 13-14-15 give 84.','Area of triangle with sides 13, 14, 15?','s = 21 → √(21×8×7×6) = 84','sqrt(21*8*7*6)==84','','')
fm('m2d','Quadrilaterals','Rhombus = ½ d1 d2;  trapezium = ½ (a+b) h;  parallelogram = base × height','d diagonals, a, b parallel sides','Correct shape',
 'Pick formula.','Rhombus side = ½√(d1² + d2²).','Rhombus diagonals 10 and 24. Area and side?','120; side 13','10*24/2==120 and sqrt(5**2+12**2)==13','Parallelogram uses perpendicular height.','')
fm('m2d','Circle, arc, sector','A = πr²;  C = 2πr;  arc = (θ/360)·2πr;  sector = (θ/360)·πr²','r radius, θ angle in degrees','π = 22/7 when r is a multiple of 7',
 'Fraction of the circle.','Use 22/7 for multiples of 7.','Arc of 90° in a circle of radius 7?','¼ × 2 × 22/7 × 7 = 11','90/360*2*22/7*7==11','','')
fm('m2d','Regular hexagon','Area = (3√3/2) a²','a side','Regular only',
 'Six equilateral triangles.','6 × (√3/4)a².','Side 2. Area?','6√3 ≈ 10.39','abs(3*sqrt(3)/2*4-6*sqrt(3))<1e-9','','')
fm('m2d','Ring area','π(R² − r²)','R outer, r inner radius','Concentric',
 'Subtract circles.','Use (R−r)(R+r).','R = 14, r = 7, π = 22/7.','22/7 × 147 = 462','22/7*(14**2-7**2)==462','','')

fm('m3d','Cuboid','V = lbh;  TSA = 2(lb + bh + hl);  diagonal = √(l² + b² + h²)','l, b, h','Rectangular box',
 'Substitute.','4-3-12 gives diagonal 13.','l = 4, b = 3, h = 12. Diagonal?','√(16+9+144) = 13','sqrt(4**2+3**2+12**2)==13','','')
fm('m3d','Cube','V = a³;  TSA = 6a²;  LSA = 4a²;  diagonal = a√3','a edge','—',
 'Substitute.','—','Cube of edge 5: volume and TSA?','125 and 150','5**3==125 and 6*5**2==150','','')
fm('m3d','Cylinder','V = πr²h;  CSA = 2πrh;  TSA = 2πr(r + h)','r, h','Right circular',
 'Substitute.','Use 22/7 for r multiple of 7.','r = 7, h = 10. Volume?','22/7×49×10 = 1540','22/7*49*10==1540','','')
fm('m3d','Cone','V = ⅓πr²h;  l = √(r² + h²);  CSA = πrl;  TSA = πr(r + l)','r, h, l','Right circular',
 'Slant height first.','Use 3-4-5.','r = 3, h = 4. Slant height and CSA?','l = 5, CSA = 15π','sqrt(3**2+4**2)==5 and 3*5==15','','')
fm('m3d','Sphere and hemisphere','V = (4/3)πr³;  SA = 4πr²;  hemisphere CSA = 2πr², TSA = 3πr²','r','—',
 'Substitute.','Use 22/7 for multiples of 7.','Sphere of radius 21: volume?','(4/3)(22/7)(9261) = 38808','4/3*22/7*9261==38808','','')
fm('m3d','Melting and recasting','Volume stays constant: n = V_big/V_small','volumes','No wastage',
 'Equate volumes.','For spheres n = (R/r)³.','A sphere of radius 6 is melted into spheres of radius 2. How many?','(6/2)³ = 27','(6/2)**3==27','Surface area is NOT conserved.','')

fm('trig','Ratios and identities','sinθ = P/H, cosθ = B/H, tanθ = P/B;  sin²θ + cos²θ = 1;  1 + tan²θ = sec²θ','P perpendicular, B base, H hypotenuse','Right triangle',
 'Draw the triangle.','3-4-5 triples.','sinθ = 3/5. Find cosθ and tanθ.','cosθ = 4/5, tanθ = 3/4','abs(sqrt(1-(3/5)**2)-4/5)<1e-12 and abs((3/5)/(4/5)-3/4)<1e-12','','')
fm('trig','Standard angle values','sin 0,30,45,60,90 = 0, ½, 1/√2, √3/2, 1;  cos reversed;  tan = 0, 1/√3, 1, √3, ∞','—','Memorise',
 'Use the √(0..4)/2 pattern for sine.','sin = √0/2 … √4/2.','sin 30° = ?','1/2','abs(sin(radians(30))-0.5)<1e-9','','')
fm('trig','Complementary angles','sin(90° − θ) = cosθ;  tan(90° − θ) = cotθ','θ angle','—',
 'Convert to complementary.','Replace big angles.','sin 65° equals cos of?','cos 25°','abs(sin(radians(65))-cos(radians(25)))<1e-12','','')
fm('trig','Sum formulas','sin(A+B) = sinA cosB + cosA sinB;  cos(A+B) = cosA cosB − sinA sinB','A, B','—',
 'Split an angle.','sin 75° = (√6 + √2)/4.','Find sin 75°.','sin(45+30) ≈ 0.9659','abs((sqrt(6)+sqrt(2))/4-sin(radians(75)))<1e-9','','')
fm('trig','Double angle','sin2θ = 2sinθcosθ;  cos2θ = 2cos²θ − 1;  tan2θ = 2tanθ/(1 − tan²θ)','θ','tanθ ≠ ±1',
 'Substitute.','Fractions only.','tanθ = ½. tan2θ?','1/(1 − ¼) = 4/3','F(2*F(1,2))/(1-F(1,2)**2)==F(4,3)','','')
fm('trig','Sin + cos trick','If sinθ + cosθ = k then sinθcosθ = (k² − 1)/2;  max of a sinθ + b cosθ = √(a² + b²)','k, a, b','—',
 'Square both sides.','Square the given.','3 sinθ + 4 cosθ has maximum?','5','sqrt(3**2+4**2)==5','','')

fm('hd','Basic height and distance','tanθ = height / horizontal distance','θ angle of elevation','Level ground',
 'Draw a right triangle.','Angle of elevation = angle of depression.','Elevation 45° at 30 m. Height?','tan45° = 1 → 30 m','abs(30*tan(radians(45))-30)<1e-9','Measure the angle from the horizontal.','')
fm('hd','Two observation points','h = d / (cotα − cotβ)  for points d apart on one line','α nearer angle, β farther angle','Same line as the base',
 'Two equations with common h.','Use cot differences.','Elevations 60° and 45° from points 20 m apart. Height?','h = 20/(1 − 1/√3) = 30 + 10√3 ≈ 47.32 m','abs(20/(1/tan(radians(45))-1/tan(radians(60)))-(30+10*sqrt(3)))<1e-9','The nearer point has the bigger angle.','')
fm('hd','Ladder problems','height = L sinθ;  foot distance = L cosθ','L ladder length','Wall vertical',
 'Right triangle.','30°: height = L/2.','Ladder 10 m at 30° to the ground. Height reached?','10 × ½ = 5 m','abs(10*sin(radians(30))-5)<1e-9','','')

fm('cg','Distance formula','d = √[(x2−x1)² + (y2−y1)²]','points (x1, y1), (x2, y2)','—',
 'Substitute.','3-4-5 pairs.','Distance between (1, 2) and (4, 6)?','√(9+16) = 5','sqrt((4-1)**2+(6-2)**2)==5','','')
fm('cg','Section formula','Point = ((m x2 + n x1)/(m+n), (m y2 + n y1)/(m+n)) dividing in ratio m:n internally','m:n ratio','Internal division',
 'Weighted average of coordinates.','Midpoint when m = n.','Divide (2,3) to (8,9) in ratio 1:2.','(4, 5)','(1*8+2*2)/3==4 and (1*9+2*3)/3==5','Ratio order matters.','')
fm('cg','Triangle area from coordinates','Area = ½ |x1(y2−y3) + x2(y3−y1) + x3(y1−y2)|','three vertices','—',
 'Substitute.','Zero means collinear.','(0,0), (4,0), (0,3). Area?','½ |0 + 4(3) + 0| = 6','abs(0*(0-3)+4*(3-0)+0*(0-0))/2==6','','')
fm('cg','Slope and lines','m = (y2 − y1)/(x2 − x1);  parallel: m1 = m2;  perpendicular: m1 m2 = −1','m slope','x2 ≠ x1',
 'Substitute.','Rise over run.','Slope between (1,2) and (3,8)?','6/2 = 3','(8-2)/(3-1)==3','Vertical lines have no slope.','')
fm('cg','Centroid','G = ((x1+x2+x3)/3, (y1+y2+y3)/3)','vertices','—',
 'Average coordinates.','—','Vertices (0,0), (6,0), (0,9).','(2, 3)','(0+6+0)/3==2 and (0+0+9)/3==3','','')
fm('cg','Distance of a point from a line','|a x1 + b y1 + c| / √(a² + b²)','line ax + by + c = 0','—',
 'Substitute.','—','Distance of (0,0) from 3x + 4y − 10 = 0?','10/5 = 2','abs(-10)/sqrt(3**2+4**2)==2','','')

fm('stat','Mean, median, mode','Mode = 3 Median − 2 Mean (empirical)','mean, median','Moderately skewed data',
 'Count frequencies.','Use the relation.','Mean 20, median 18. Mode?','54 − 40 = 14','3*18-2*20==14','Empirical relation, not exact.','')
fm('stat','Median','Odd n: middle value;  even n: average of two middle values','sorted data','Sort first',
 'Sort.','—','Median of 3, 7, 9, 12?','(7+9)/2 = 8','(7+9)/2==8','Always sort.','')
fm('stat','Variance and standard deviation','Variance = mean of squares − (mean)²;  SD = √variance','data','—',
 'Deviations method.','Use mean of squares.','Data 2,4,4,4,5,5,7,9. SD?','Mean 5, variance 4, SD 2','sum([2,4,4,4,5,5,7,9])/8==5 and sum(x*x for x in [2,4,4,4,5,5,7,9])/8-25==4','Adding a constant leaves SD unchanged.','')

fm('prob','Basic probability','P(E) = favourable/total;  P(not E) = 1 − P(E)','—','Equally likely outcomes',
 'Count outcomes.','Use complement.','Two dice, sum 7?','6/36 = 1/6','sum(1 for a in range(1,7) for b in range(1,7) if a+b==7)==6','','')
fm('prob','Addition rule','P(A∪B) = P(A) + P(B) − P(A∩B)','A, B events','—',
 'Avoid double counting.','—','Probability a card is a heart or a king?','13/52 + 4/52 − 1/52 = 4/13','F(13+4-1,52)==F(4,13)','','')
fm('prob','Independent events','P(A and B) = P(A) × P(B)','A, B independent','Independence',
 'Multiply.','—','Two coins both heads?','¼','F(1,2)*F(1,2)==F(1,4)','','')
fm('prob','Permutations and combinations','nPr = n!/(n−r)!;  nCr = n!/[r!(n−r)!]','n objects, r chosen','—',
 'Cancel factorials.','nCr = nC(n−r).','Find 8C3.','56','comb(8,3)==56','Order matters only for permutations.','')

fm('di','Percentage change','(New − Old)/Old × 100','old, new values','Old ≠ 0',
 'Subtract then divide.','—','240 → 300. Change?','60/240 × 100 = 25%','(300-240)/240*100==25','Percent change and percentage-point change differ.','')
fm('di','Pie chart angle','Angle = share % × 3.6 = (part/total) × 360°','—','—',
 'Convert share to angle.','25% = 90°.','Share 25% — central angle?','90°','25*3.6==90','','')
fm('di','Average annual growth','Growth rate = (Final/Initial)^(1/n) − 1','n years','Constant rate',
 'Take the root.','—','100 → 121 in 2 years. Rate?','√1.21 − 1 = 10%','abs(sqrt(121/100)-1-0.1)<1e-12','Simple average of yearly changes is different.','')
fm('di','Share of total','Part % = Part/Total × 100','—','Total ≠ 0',
 'Divide.','—','35 of 140 is?','25%','35/140*100==25','','')
