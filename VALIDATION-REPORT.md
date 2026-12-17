# Mathematical validation report

Generated 2026-12-17 16:24.

Each value is produced programmatically and compared with an independent calculation (a different method from the one that generated it).

| Check | Cases | Failures |
|---|---|---|
| table | 600 | 0 |
| square | 100 | 0 |
| cube | 30 | 0 |
| sqrt | 100 | 0 |
| cbrt | 30 | 0 |
| pow2 | 20 | 0 |
| pow2-bit | 20 | 0 |
| pow3 | 12 | 0 |
| pow4 | 10 | 0 |
| pow5 | 10 | 0 |
| pow6 | 8 | 0 |
| pow7 | 8 | 0 |
| pow9 | 8 | 0 |
| pow10 | 9 | 0 |
| pow11 | 6 | 0 |
| pow12 | 6 | 0 |
| pow15 | 4 | 0 |
| pow25 | 4 | 0 |
| factorial | 16 | 0 |
| prime | 201 | 0 |
| div2 | 50000 | 0 |
| div3 | 50000 | 0 |
| div4 | 50000 | 0 |
| div5 | 50000 | 0 |
| div6 | 50000 | 0 |
| div7 | 50000 | 0 |
| div8 | 50000 | 0 |
| div9 | 50000 | 0 |
| div10 | 50000 | 0 |
| div11 | 50000 | 0 |
| div12 | 50000 | 0 |
| div13 | 50000 | 0 |
| lastdigit | 590 | 0 |
| identity | 12 | 0 |
| fraction-percent | 147 | 0 |
| fraction-decimal | 147 | 0 |
| fraction-float | 147 | 0 |
| lesson-example m_near | 3 | 0 |
| lesson-example m_5 | 2 | 0 |
| lesson-example m_9 | 2 | 0 |
| lesson-example m_11 | 2 | 0 |
| lesson-example m_15 | 2 | 0 |
| lesson-example m_25 | 2 | 0 |
| lesson-example m_50 | 2 | 0 |
| lesson-example m_75 | 2 | 0 |
| lesson-example m_99 | 2 | 0 |
| lesson-example m_125 | 2 | 0 |
| lesson-example m_sq5 | 2 | 0 |
| lesson-example m_dsq | 2 | 0 |
| lesson-example m_tens10 | 2 | 0 |
| lesson-example m_half | 2 | 0 |
| lesson-example d_div5 | 3 | 0 |
| lesson-example d_simp | 2 | 0 |
| lesson-example a_round | 2 | 0 |
| lesson-example a_pair | 1 | 0 |
| lesson-example s_comp | 2 | 0 |
| lesson-example s_equal | 1 | 0 |
| lesson-example ap_round | 1 | 0 |
| lesson-example ap_frac | 1 | 0 |
| lesson-example ap_sqrt | 1 | 0 |
| lesson-example ap_root | 2 | 0 |
| lesson-example si_rat | 1 | 0 |
| lesson-example si_id | 2 | 0 |
| lesson-example v_nikh | 3 | 0 |
| lesson-example v_wb | 2 | 0 |
| lesson-example v_urd2 | 2 | 0 |
| lesson-example v_urd3 | 1 | 0 |
| lesson-example v_eka | 2 | 0 |
| lesson-example v_ekan | 2 | 0 |
| lesson-example v_tens | 1 | 0 |
| lesson-example v_dup | 1 | 0 |
| lesson-example v_nsub | 1 | 0 |
| lesson-example pc_inc | 2 | 0 |
| lesson-example pc_succ | 2 | 0 |
| lesson-example pc_cmp | 1 | 0 |
| lesson-example pc_pl | 2 | 0 |
| lesson-example pc_of | 2 | 0 |
| near-base | 100000 | 0 |
| urdhva | 20000 | 0 |
| duplex | 20000 | 0 |
| sq5 | 20000 | 0 |
| ekanyunena | 20000 | 0 |
| mul5 | 20000 | 0 |
| mul9 | 20000 | 0 |
| mul11 | 20000 | 0 |
| mul15 | 20000 | 0 |
| mul25 | 20000 | 0 |
| mul50 | 20000 | 0 |
| mul75 | 20000 | 0 |
| mul99 | 20000 | 0 |
| mul125 | 20000 | 0 |
| tens-units-10 | 20000 | 0 |
| diff-squares | 20000 | 0 |
| sqrt-last-digit | 100 | 0 |
| cbrt-last-digit | 100 | 0 |
| formula | 110 | 0 |

**Total cases: 1002627. Failures: 0.**

Independent methods used: repeated addition (tables), sum of odd numbers (squares), consecutive-odd-number sums (cubes), math.isqrt/round(cbrt) (roots), bit shifts (powers of 2), math.factorial, trial division (primes), brute force over 1–50000 (divisibility), pow(d,e,10) (last digits), Fraction arithmetic and long division (fractions, percentages, recurring decimals), ordinary multiplication (every shortcut, 20000 random pairs per technique), and an executed Python check for each of the 110 formula examples.

The JavaScript implementation of the techniques (toolkit/tk-math.js) is checked in CI by tests/check.js against ordinary arithmetic.
