The two-pass Extended Euclidean Algorithm, linear congruences in $\mathbb Z_n$ and $\langle \mathbb Z_n^*, \cdot_n, 1 \rangle$, modular and permutation powers, automorphism groups, and linear systems modulo $p$ form the computational core of number theory and group theory.

## 1. The two-pass EEA table, inverses, and linear congruences

Write $x \equiv_n y$ for $n \mid (x - y)$, and $\mathbb Z_n^* = \{x \in \mathbb Z_n \mid \gcd(x, n) = 1\}$ with $|\mathbb Z_n^*| = \varphi(n) = \prod_{i=1}^r (p_i - 1) p_i^{e_i - 1}$ for prime factorization $n = \prod p_i^{e_i}$.

The **5-column two-pass EEA table** starts with $0 < a \le b$ (if $a > b$, swap them first and track which column belongs to which input):
- **Downward pass:** Compute $k = \lfloor b / a \rfloor$ and replace $(a, b)$ with $(b \bmod a,\; a)$ until $a$ divides $b$. The last nonzero $a$ equals $g = \gcd(a_0, b_0)$.
- **Upward pass:** Start at the bottom nonzero row with $(\alpha, \beta) = (1, 0)$ (satisfying $1 \cdot g + 0 \cdot b_{\text{last}} = g$). Moving up one row with quotient $k$ and lower values $(\alpha', \beta')$, compute $\alpha = \beta' - k \cdot \alpha'$ and $\beta = \alpha'$. Every row maintains the invariant $\alpha \cdot a + \beta \cdot b = g$.

Trace $a = 28,\; b = 99$ ($0 < 28 \le 99$):

| $a$ | $b$ | $k = \lfloor b/a \rfloor$ | $\alpha$ | $\beta$ | Invariant check $\alpha a + \beta b = 1$ |
| --- | --- | --- | --- | --- | --- |
| $28$ | $99$ | $3$ | $46$ | $-13$ | $46(28) - 13(99) = 1288 - 1287 = 1$ |
| $15$ | $28$ | $1$ | $-13$ | $7$ | $-13(15) + 7(28) = -195 + 196 = 1$ |
| $13$ | $15$ | $1$ | $7$ | $-6$ | $7(13) - 6(15) = 91 - 90 = 1$ |
| $2$ | $13$ | $6$ | $-6$ | $1$ | $-6(2) + 1(13) = 1$ |
| $1$ | $2$ | $2$ | $1$ | $0$ | $1(1) + 0(2) = 1$ |

The top row gives $\gcd(28, 99) = 1 = 46(28) - 13(99)$, so modulo $99$ we obtain $28^{-1} = 46$ in $\langle \mathbb Z_{99}^*, \cdot_{99}, 1 \rangle$.

::: manim ch12_eea_bezout.mp4 | Downward quotients and upward Bézout recovery
Compute quotients downward until the remainder reaches $\gcd(a,b)$, then propagate $(\alpha, \beta) = (\beta' - k\alpha', \alpha')$ upward to the top row.
:::

::: lab ch12
:::

**Solving linear congruences $a x \equiv_n c$:**
- **When $\gcd(a, n) = 1$:** Find $a^{-1} \in \mathbb Z_n^*$ via the EEA and multiply both sides: $x \equiv_n a^{-1} c$. Example: to solve $x \equiv_{12} 1$ and $x \equiv_5 0$, write $x = 12k + 1 \equiv_5 0 \implies 2k \equiv_5 4 \implies k \equiv_5 2^{-1}\cdot 4 = 3 \cdot 4 \equiv_5 2$, giving least positive $x = 12(2) + 1 = 25$.
- **When $d = \gcd(a, n) > 1$:** Solutions exist iff $d \mid c$. Divide the congruence by $d$ to obtain $(a/d) x \equiv_{n/d} (c/d)$, solve uniquely for $x_0 \bmod (n/d)$, and list all $d$ solutions in $\mathbb Z_n$: $x_0,\; x_0 + n/d,\; \dots,\; x_0 + (d-1)n/d$.

## 2. Modular powers, negative-base/exponent reductions, power towers, and $\pi^k$

Always reduce the base modulo $m$ first, then apply four rules:
1. **Negative-base reduction:** Whenever $a \bmod m$ is close to $m$, replace it with a small negative representative. For example, $7886 \bmod 493 = 491 \equiv_{493} -2$, turning $7886^{10}$ into $(-2)^{10} = 1024 \equiv_{493} 38$.
2. **Euler / Fermat and negative exponents (only when $\gcd(a, m) = 1$):**
   - When $\gcd(a, m) = 1$, $a^{\varphi(m)} \equiv_m 1$, so reduce the exponent modulo $\varphi(m)$ (for prime $p \nmid a$, modulo $p - 1$).
   - If the reduced exponent sits just below $\varphi(m)$, use $a^{\varphi(m) - r} \equiv_m (a^{-1})^r$. For instance, modulo prime $p = 911$, $76^{909} = 76^{910 - 1} \equiv_{911} 76^{-1} = 12$ via one EEA instead of $9$ squarings.
   - When $\gcd(a, m) > 1$, Euler's theorem does not apply: check if $a \equiv_m 0$, or trace small powers $a^1, a^2, a^3, \dots \bmod m$ until a cycle repeats (e.g. $2^1=2, 2^2=4, 2^3=8, 2^4 \equiv_{12} 4$).
3. **Repeated squaring and power towers $a^{(b^c)} \bmod p$:** For $7^{13} \bmod 19$, expand $13 = 8 + 4 + 1$, square mod $19$ ($7^1\equiv 7, 7^2\equiv 11, 7^4\equiv 7, 7^8\equiv 11$), and multiply: $11\cdot 7\cdot 7 \equiv_{19} 7$. For a power tower $a^{(b^c)} \bmod p$ (prime $p \nmid a$), reduce the outer base $a \bmod p$, then reduce the exponent $b^c$ modulo $\varphi(p) = p - 1$; if $\gcd(b, p - 1) = 1$, reduce $c$ modulo $\varphi(p - 1)$.
4. **Permutation powers $\pi^k$:** Disjoint cycles commute, and a cycle of length $\ell$ has period $\ell$, so $\mathrm{ord}(\pi) = \mathrm{lcm}(\ell_1, \dots, \ell_r)$ and $\pi^{-1}$ reverses every cycle. Reduce $k$ modulo each cycle length independently: for $\pi = (1,2,3)(4,5)$ ($\mathrm{ord}(\pi) = 6$), $\pi^{100} = (1,2,3)^1 (4,5)^0 = (1,2,3)$ and $\pi^{101} = \pi^5 = \pi^{-1} = (1,3,2)(4,5)$.

## 3. Automorphism groups, cyclic subgroups, and generators

The automorphisms $\mathrm{Aut}(G)$ of a graph form a finite group $\langle \mathrm{Aut}(G), \circ, \mathrm{Id}_V \rangle$ with $(f \circ g)(x) = f(g(x))$ (rightmost/column map $g$ first, then row map $f$).

On the $4$-vertex **diamond** (cycle $1-2-3-4-1$ plus chord $\{2,4\}$), vertex degrees constrain the $4$ automorphisms to $\mathrm{id},\; \alpha = (1,3),\; \beta = (2,4),\; \gamma = (1,3)(2,4)$:

| $\circ$ | $\mathrm{id}$ | $\alpha$ | $\beta$ | $\gamma$ |
| --- | --- | --- | --- | --- |
| $\mathrm{id}$ | $\mathrm{id}$ | $\alpha$ | $\beta$ | $\gamma$ |
| $\alpha$ | $\alpha$ | $\mathrm{id}$ | $\gamma$ | $\beta$ |
| $\beta$ | $\beta$ | $\gamma$ | $\mathrm{id}$ | $\alpha$ |
| $\gamma$ | $\gamma$ | $\beta$ | $\alpha$ | $\mathrm{id}$ |

Every group table is a **Latin square** (each element appears once per row and once per column); non-abelian groups ($S_3, D_4$) are not symmetric across the diagonal.
- **Cyclic subgroup:** $\langle x \rangle = \{\mathrm{id}, x, x^2, \dots, x^{\mathrm{ord}(x)-1}\}$. Above, $\langle \alpha \rangle = \{\mathrm{id}, \alpha\}$ has size $2$, so no single element generates the diamond group.
- **Generating set:** In a finite group $A$, a subset $\Sigma \subseteq A$ generates $A$ iff the directed Cayley graph $(A, \{(x, x \circ a) \mid a \in \Sigma\})$ is strongly connected (here $\Sigma = \{\alpha, \beta\}$ generates the diamond group since $\alpha \circ \beta = \gamma$).

## 4. Linear systems in $\mathbb Z_p$ and primitive-root tables

Modulo a prime $p$, every nonzero residue has a multiplicative inverse, so Gaussian elimination works identically to $\mathbb R$ (replacing division by $c$ with multiplication by $c^{-1} \bmod p$).

When a **generator power table** $a_i = g^i \bmod p$ ($i \in \{1, \dots, p-1\}$, with $g^{p-1} \equiv_p 1$) is available, both multiplication and inversion reduce to exponent arithmetic:
- **Multiply:** $g^i \cdot_p g^j = g^{(i + j) \bmod (p-1)}$ (treating $0$ as $p - 1$, i.e. $1$).
- **Invert:** $(g^i)^{-1} = g^{(p - 1) - i}$ for $1 \le i < p - 1$ (and $1^{-1} = 1$ at $i = p - 1$).

Example: solve $2x + 3y \equiv_7 1$ and $5x + y \equiv_7 4$. From the second equation, $y \equiv_7 4 - 5x \equiv_7 4 + 2x$; substituting gives $2x + 3(4 + 2x) = 12 + 8x \equiv_7 5 + x \equiv_7 1 \implies x \equiv_7 3$ and $y \equiv_7 4 + 6 \equiv_7 3$. Substituting $(3,3)$ back into both congruences verifies the solution.
