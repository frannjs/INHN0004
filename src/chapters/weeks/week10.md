Modular congruences, the two-pass Extended Euclidean Algorithm, group tables and Cayley graphs, element orders and powers, and Gaussian elimination over $\mathbb Z_p$ form the computational core of number theory and finite group theory.

## 1. Congruences, Euler's totient, and the two-pass EEA table

Fix $n \in \mathbb N$. Integers $a, b \in \mathbb Z$ are **congruent modulo $n$**, written $a \equiv_n b$, iff $n \mid (b - a)$. This equivalence relation partitions $\mathbb Z$ into $n$ **residue classes** $[a]_n = a + n\mathbb Z$ ($\mathbb Z / n\mathbb Z$), with standard representatives $\mathbb Z_n = \{0, 1, \dots, n - 1\}$ given by $a \bmod n = a - \lfloor a / n \rfloor n$.

Addition and multiplication are **compatible** with $\equiv_n$: if $a \equiv_n a'$ and $b \equiv_n b'$, then $a + b \equiv_n a' + b'$ and $ab \equiv_n a'b'$. Any intermediate term may therefore be replaced by a smaller congruent representative (including negative ones). For example, modulo $13$, using $11 \equiv_{13} -2$ and $5^2 = 25 \equiv_{13} -1$ gives

$$
5^5 + 8 \cdot 11 \equiv_{13} (5^2)^2 \cdot 5 + 8(-2) \equiv_{13} (-1)^2 \cdot 5 - 16 \equiv_{13} 5 - 3 = 2.
$$

For $n \ge 2$, the **coprime remainders** form $\mathbb Z_n^* = \{k \in \mathbb Z_n \mid \gcd(k, n) = 1\}$, with **Euler's totient** $\varphi(n) = |\mathbb Z_n^*|$ given by inclusion–exclusion:

$$
\varphi(n) = n \prod_{p \in \mathbb P,\, p \mid n} \left(1 - \frac{1}{p}\right).
$$

In particular, $\varphi(p^e) = p^e - p^{e - 1}$ for prime $p$ and $e \ge 1$ ($\varphi(p) = p - 1$), and $\varphi(mn) = \varphi(m)\varphi(n)$ when $\gcd(m, n) = 1$ (e.g. $\varphi(15) = 2 \cdot 4 = 8$).

### The 5-column two-pass EEA table

For $0 < a \le b$, dividing $b = ka + r$ ($k = \lfloor b / a \rfloor$, $r = b \bmod a$) preserves common divisors, so $\gcd(a, b) = \gcd(r, a)$. **Bézout's lemma** gives $\alpha, \beta \in \mathbb Z$ with $\gcd(a, b) = \alpha a + \beta b$. The **Extended Euclidean Algorithm (EEA)** computes both in a 5-column table $a \mid b \mid \lfloor b / a \rfloor \mid \alpha \mid \beta$ (if $a > b$, swap them first and track which column belongs to which input):
1. **Downward pass:** Compute $k = \lfloor b / a \rfloor$ and $r = b - ka$; while $r > 0$, move to $(r, a)$. When $r = 0$, the bottom entry $a$ equals $g = \gcd(a_0, b_0)$.
2. **Upward pass:** Initialize the bottom row with $(\alpha, \beta) = (1, 0)$ (since $1 \cdot g + 0 \cdot b_{\text{last}} = g$). Moving up one row with quotient $k$ from lower values $(\alpha', \beta')$, substitute $r = b - ka$ into $\alpha' r + \beta' a = g$ to obtain $\alpha = \beta' - k\alpha'$ and $\beta = \alpha'$. Every row maintains the invariant $\alpha a + \beta b = g$.

Trace $a = 11$, $b = 26$ ($0 < 11 \le 26$):

| $a$ | $b$ | $\lfloor b / a \rfloor$ | $\alpha$ | $\beta$ | Check $\alpha a + \beta b = 1$ |
| --- | --- | --- | --- | --- | --- |
| $11$ | $26$ | $2$ | $-7$ | $3$ | $(-7)(11) + 3(26) = 1$ |
| $4$ | $11$ | $2$ | $3$ | $-1$ | $3(4) + (-1)(11) = 1$ |
| $3$ | $4$ | $1$ | $-1$ | $1$ | $(-1)(3) + 1(4) = 1$ |
| $1$ | $3$ | $3$ | $1$ | $0$ | $1(1) + 0(3) = 1$ |

The top row yields $(-7) \cdot 11 + 3 \cdot 26 = 1$, so modulo $26$ we read $11^{-1} = (-7) \bmod 26 = 19$ in $(\mathbb Z_{26}^*, \cdot_{26}, 1)$ (check: $11 \cdot 19 = 209 = 8 \cdot 26 + 1$).

### Solving linear congruences

To solve $ax \equiv_n c$ in $\mathbb Z_n$:
- **When $\gcd(a, n) = 1$:** Find $a^{-1} \in \mathbb Z_n^*$ via the EEA and multiply both sides: $x \equiv_n a^{-1} c$.
- **When $d = \gcd(a, n) > 1$:** Solutions exist **iff $d \mid c$**. Divide the entire congruence by $d$ to obtain $(a / d) x \equiv_{n / d} (c / d)$, find the unique solution $x_0 \in \mathbb Z_{n / d}$, and lift to all $d$ solutions in $\mathbb Z_n$: $x_0,\; x_0 + n/d,\; \dots,\; x_0 + (d - 1)n/d$. Example: $6x \equiv_{10} 4$ ($d = 2 \mid 4$) reduces to $3x \equiv_5 2 \implies x \equiv_5 4$, giving $x \in \{4, 9\}$ in $\mathbb Z_{10}$.

## 2. Groups, operation tables, cyclic subgroups, and Cayley graphs

A **group** $(G, \cdot, 1)$ is a set $G$ with a closed associative operation $\cdot : G \times G \to G$, a neutral element $1$ ($a \cdot 1 = 1 \cdot a = a$), and an inverse $a^{-1}$ for every $a \in G$ ($a \cdot a^{-1} = a^{-1} \cdot a = 1$). It is **commutative (abelian)** if $ab = ba$ for all $a, b \in G$ (where additive notation $(G, +, 0)$ may be used). The **order** of $G$ is $|G|$. Core finite examples are $(\mathbb Z_n, +_n, 0)$, $(\mathbb Z_n^*, \cdot_n, 1)$, the **symmetric group** $(\mathcal S_n, \circ, \mathrm{Id}_{[n]})$ with $(f \circ g)(x) = f(g(x))$, and any graph's **automorphism group** $(\mathrm{Aut}(G), \circ, \mathrm{Id}_V)$.

In every group, $1$ and $a^{-1}$ are unique, $(ab)^{-1} = b^{-1}a^{-1}$, and left/right multiplication maps $\ell_a(x) = ax$ and $r_a(x) = xa$ are bijections. Hence every finite **operation table** (row $a$, column $b$ holds $a \cdot b$) is a **Latin square**—each element occurs once per row and once per column—and is symmetric across the main diagonal iff $G$ is abelian. For composition $\circ$, entry $(f, g) = f \circ g$ applies the **column** map $g$ first and the **row** map $f$ second.

**Worked example ($\mathcal S_3$):** Write $e = \mathrm{Id}_{[3]}$. Check non-commutativity: $((1, 2) \circ (1, 3))(1) = 3$, $3 \mapsto 2$, $2 \mapsto 1$, giving $(1, 3, 2)$, whereas $(1, 3) \circ (1, 2) = (1, 2, 3)$.

| $\circ$ | $e$ | $(1, 2)$ | $(1, 3)$ | $(2, 3)$ | $(1, 2, 3)$ | $(1, 3, 2)$ |
| --- | --- | --- | --- | --- | --- | --- |
| $e$ | $e$ | $(1, 2)$ | $(1, 3)$ | $(2, 3)$ | $(1, 2, 3)$ | $(1, 3, 2)$ |
| $(1, 2)$ | $(1, 2)$ | $e$ | $(1, 3, 2)$ | $(1, 2, 3)$ | $(2, 3)$ | $(1, 3)$ |
| $(1, 3)$ | $(1, 3)$ | $(1, 2, 3)$ | $e$ | $(1, 3, 2)$ | $(1, 2)$ | $(2, 3)$ |
| $(2, 3)$ | $(2, 3)$ | $(1, 3, 2)$ | $(1, 2, 3)$ | $e$ | $(1, 3)$ | $(1, 2)$ |
| $(1, 2, 3)$ | $(1, 2, 3)$ | $(1, 3)$ | $(2, 3)$ | $(1, 2)$ | $(1, 3, 2)$ | $e$ |
| $(1, 3, 2)$ | $(1, 3, 2)$ | $(2, 3)$ | $(1, 2)$ | $(1, 3)$ | $e$ | $(1, 2, 3)$ |

### Subgroups, cyclic subgroups, and Cayley graphs

A subset $H \subseteq G$ is a **subgroup** ($H \le G$) if $(H, \cdot, 1)$ is itself a group (iff $H \ne \emptyset$ and $ab^{-1} \in H$ for all $a, b \in H$). Defining $a^0 = 1$, $a^{k + 1} = a^k a$, and $a^{-k} = (a^{-1})^k$, the **cyclic subgroup** generated by $a$ is $\langle a \rangle = \{a^k \mid k \in \mathbb Z\}$, and its size $\operatorname{ord}(a) = |\langle a \rangle|$ is the **order of $a$**. In $\mathcal S_3$, the cyclic subgroups are $\langle e \rangle = \{e\}$, the three $2$-element subgroups $\langle (1, 2) \rangle, \langle (1, 3) \rangle, \langle (2, 3) \rangle$, and $\langle (1, 2, 3) \rangle = \langle (1, 3, 2) \rangle = \{e, (1, 2, 3), (1, 3, 2)\}$.

For any subset $\Sigma \subseteq G$, let $\langle \Sigma \rangle$ denote all finite products of elements of $\Sigma \cup \Sigma^{-1}$. The **directed Cayley graph** of $G$ with respect to $\Sigma$ is

$$
\Gamma(G, \Sigma) = \bigl(G,\; \{(x, x \cdot a) \mid x \in G,\, a \in \Sigma\}\bigr),
$$

with each edge $(x, x \cdot a)$ labeled by the right-multiplier $a \in \Sigma$. Its connected components are the equal-sized cosets $x\langle \Sigma \rangle$ (with $1\langle \Sigma \rangle = \langle \Sigma \rangle$). In a finite group, $a^{-1} = a^{\operatorname{ord}(a) - 1}$, so $\Sigma$ is a **generating set** ($\langle \Sigma \rangle = G$) **iff $\Gamma(G, \Sigma)$ is connected**. In $\mathcal S_3$, $\Sigma = \{\sigma, \tau\}$ with $\sigma = (1, 2)$ and $\tau = (1, 2, 3)$ forms two directed $\tau$-cycles $e \to (1, 2, 3) \to (1, 3, 2) \to e$ and $(1, 2) \to (2, 3) \to (1, 3) \to (1, 2)$ bridged by the $\sigma$-edges $e \leftrightarrow (1, 2)$, $(1, 2, 3) \leftrightarrow (1, 3)$, and $(1, 3, 2) \leftrightarrow (2, 3)$, making $\Gamma(\mathcal S_3, \{\sigma, \tau\})$ connected.

## 3. Element orders, modular powers, and permutation powers

In a finite group $G$, the cycles $x\langle a \rangle$ of $\Gamma(G, \{a\})$ partition $G$ into equal blocks of size $\operatorname{ord}(a) = \min\{k \in \mathbb N \mid a^k = 1\}$, so $\operatorname{ord}(a)$ divides $|G|$ (a consequence of **Lagrange's theorem**, $|H| \mid |G|$). With group exponent $\lambda_G = \operatorname{lcm}\{\operatorname{ord}(x) \mid x \in G\}$, every $a \in G$ and $k \in \mathbb Z$ satisfy

$$
a^k = a^{k \bmod \operatorname{ord}(a)} = a^{k \bmod \lambda_G} = a^{k \bmod |G|},
$$

and in particular $a^{|G|} = a^{\lambda_G} = a^{\operatorname{ord}(a)} = 1$ and $a^{-1} = a^{|G| - 1} = a^{\operatorname{ord}(a) - 1}$.

### Computing large modular powers by hand

Applying this to $(\mathbb Z_n^*, \cdot_n, 1)$ gives **Euler's theorem** ($a^{\varphi(n)} \equiv_n 1$ when $\gcd(a, n) = 1$) and **Fermat's little theorem** (for prime $p$, $a^{p - 1} \equiv_p 1$ when $p \nmid a$, and $a^p \equiv_p a$ for all $a \in \mathbb Z$). Always reduce the base $a \bmod n$ first (noting $0$, $1$, or small negative residues), then proceed by $\gcd(a, n)$:
- **When $\gcd(a, n) = 1$:** Reduce $k$ modulo $\varphi(n)$ (or a smaller multiple of $\operatorname{ord}(a)$). Example modulo $p = 13$ ($\varphi(13) = 12$): since $100 = 8 \cdot 12 + 4$, $3^{100} \equiv_{13} 3^4 = 81 \equiv_{13} 3$.
- **When $\gcd(a, n) > 1$:** Euler's theorem does **not** apply. Check $a \equiv_n 0$, or list $a^1, a^2, a^3, \dots \bmod n$ until they repeat or stabilize: modulo $10$, $2^1 = 2, 2^2 = 4, 2^3 = 8, 2^4 = 6, 2^5 \equiv_{10} 2$ (period $4$ for $k \ge 1$); modulo $18$, $3^1 = 3, 3^2 = 9, 3^3 \equiv_{18} 9$ (constant $9$ for $k \ge 2$).
- **Repeated squaring (any base and modulus):** Expand $k$ in binary, square modulo $n$, and multiply the matching powers. For $3^{13} \bmod 17$ ($13 = 8 + 4 + 1$): $3^1 \equiv 3$, $3^2 \equiv 9$, $3^4 \equiv 13 \equiv -4$, $3^8 \equiv 16 \equiv -1$, so $3^{13} \equiv_{17} (-1)(-4)(3) = 12$.

### Powers of permutations in cycle notation

In $\mathcal S_n$, disjoint cycles commute and a cycle of length $\ell$ has period $\ell$, so for disjoint cycles of lengths $\ell_1, \dots, \ell_r$:

$$
\operatorname{ord}(\pi) = \operatorname{lcm}(\ell_1, \dots, \ell_r).
$$

Its inverse $\pi^{-1}$ reverses every cycle, and $\pi^k$ reduces $k$ modulo $\operatorname{ord}(\pi)$ or modulo each cycle length independently. For $\sigma = (1, 2, 3, 4)(5, 6, 7) \in \mathcal S_7$ ($\operatorname{ord}(\sigma) = \operatorname{lcm}(4, 3) = 12$):
- $\sigma^{50}$ uses $50 \equiv_4 2$ and $50 \equiv_3 2$, stepping twice in each cycle to give $(1, 3)(2, 4)(5, 7, 6)$.
- $\sigma^{11} = \sigma^{-1} = (1, 4, 3, 2)(5, 7, 6)$.

## 4. Linear systems over $\mathbb Z_p$ and generator power tables

For prime $p$, every nonzero residue in $\mathbb Z_p$ has a multiplicative inverse, making $(\mathbb Z_p, +_p, \cdot_p, 0, 1)$ a **field**. Standard **Gaussian elimination**—swapping equations, adding multiples of one equation to another, and scaling by nonzero elements of $\mathbb Z_p^*$—is completely reversible and preserves the exact solution set, replacing division by $c$ with multiplication by $c^{-1} \bmod p$.

**Worked example over $\mathbb Z_7$:** Solve $2x + 3y \equiv_7 1$ and $4x + y \equiv_7 2$. Subtract twice the first equation from the second to get $-5y \equiv_7 0$, i.e. $2y \equiv_7 0$. Multiplying by $2^{-1} \equiv_7 4$ yields $y \equiv_7 0$. Back-substituting gives $2x \equiv_7 1 \implies x \equiv_7 4$. Check: $2(4) + 3(0) \equiv_7 1$ and $4(4) + 0 \equiv_7 2$.

### Using a generator power table

For every prime $p$, $(\mathbb Z_p^*, \cdot_p, 1)$ is **cyclic** of order $p - 1$: some generator $g$ produces every nonzero residue as $a_i = g^i \bmod p$ ($i \in [p - 1]$, with $a_{p - 1} = 1$). Given the table $(a_1, \dots, a_{p - 1})$, multiplication and inversion become index arithmetic modulo $p - 1$:
- **Multiply:** $a_i \cdot_p a_j = a_r$, where $r = (i + j) \bmod (p - 1)$ (reading $0$ as $p - 1$).
- **Invert:** $a_i^{-1} = a_{(p - 1) - i}$ for $1 \le i < p - 1$ (and $a_{p - 1}^{-1} = 1$).

Test on $\mathbb Z_7^*$ with $g = 3$, giving $(a_1, \dots, a_6) = (3, 2, 6, 4, 5, 1)$: inverting $2 = a_2$ reads $a_{6 - 2} = a_4 = 4$; multiplying $5 \cdot_7 4 = a_5 \cdot_7 a_4$ adds $5 + 4 = 9 \equiv_6 3$ to read $a_3 = 6$; and solving $5x \equiv_7 6$ gives $x = a_3 \cdot_7 a_5^{-1} = a_3 \cdot_7 a_1 = a_4 = 4$.
