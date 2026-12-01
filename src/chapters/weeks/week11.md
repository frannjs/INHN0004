Multiplicative unit groups, element orders, group exponents, Cayley graphs, homomorphisms, isomorphism invariants, and the Chinese Remainder Theorem uncover the internal structure of finite groups and modular arithmetic.

## 1. Unit groups, Cayley tables, element orders, and Lagrange's theorem

For any modulus $n \ge 2$, the **multiplicative unit group** $(\mathbb Z_n^*, \cdot_n, 1)$ has carrier $\mathbb Z_n^* := \{x \in \mathbb Z_n \mid \gcd(x, n) = 1\}$, operation $a \cdot_n b := (a \cdot b) \bmod n$, and neutral element $1$. By Euclid's lemma, $\gcd(ab, n) = 1$ iff $\gcd(a, n) = \gcd(b, n) = 1$, so $\cdot_n$ is closed on $\mathbb Z_n^*$. Every $a \in \mathbb Z_n^*$ has a unique inverse $a^{-1} = \alpha \bmod n$, found via the $5$-column two-pass Extended Euclidean Algorithm (EEA) producing $1 = \alpha a + \beta n$ for $0 < a \le n$. Any residue $a \in \mathbb Z_n$ with $d = \gcd(a, n) > 1$ is a zero divisor ($a \cdot_n (n/d) = 0$) and has no inverse.

The group order is **Euler's totient** $\varphi(n) := |\mathbb Z_n^*|$. For prime factorization $n = \prod_{i=1}^r p_i^{e_i}$ (distinct primes $p_i$, $e_i \ge 1$),

$$
|\mathbb Z_n^*| = \varphi(n) = n \prod_{i=1}^r \left(1 - \frac{1}{p_i}\right) = \prod_{i=1}^r p_i^{e_i - 1}(p_i - 1),
$$

so $\varphi(mn) = \varphi(m)\varphi(n)$ when $\gcd(m, n) = 1$, and $\varphi(p) = p - 1$ for prime $p$.

A finite group $(G, \cdot, 1)$ can be tabulated in a **Cayley table** placing $a \cdot b$ in row $a$, column $b$. Because left and right multiplication ($l_a(x) = ax$, $r_b(x) = xb$) are permutations of $G$, every element appears once per row and column; the table is symmetric iff $G$ is abelian. For example, $\mathbb Z_{10}^* = \{1, 3, 7, 9\}$ ($\varphi(10) = 4$) has Cayley table:

| $\cdot_{10}$ | $1$ | $3$ | $7$ | $9$ |
| --- | --- | --- | --- | --- |
| $1$ | $1$ | $3$ | $7$ | $9$ |
| $3$ | $3$ | $9$ | $1$ | $7$ |
| $7$ | $7$ | $1$ | $9$ | $3$ |
| $9$ | $9$ | $7$ | $3$ | $1$ |

For any $a \in G$, its powers form the **cyclic subgroup** $\langle a \rangle := \{a^k \mid k \in \mathbb Z\}$, and its **order** is $\mathrm{ord}(a) := |\langle a \rangle|$. When finite, $\mathrm{ord}(a) = \min\{k \in \mathbb N \mid a^k = 1\}$, giving $a^{-1} = a^{\mathrm{ord}(a) - 1}$, $a^k = a^{k \bmod \mathrm{ord}(a)}$, and $a^k = 1 \iff \mathrm{ord}(a) \mid k$. On $\mathbb Z_{14}^* = \{1, 3, 5, 9, 11, 13\}$ ($\varphi(14) = 6$):
- $\langle 1 \rangle = \{1\}$ ($\mathrm{ord}(1) = 1$) and $\langle 13 \rangle = \{1, 13\}$ ($\mathrm{ord}(13) = 2$).
- $\langle 9 \rangle = \langle 11 \rangle = \{1, 9, 11\}$ ($\mathrm{ord}(9) = \mathrm{ord}(11) = 3$).
- $\langle 3 \rangle = \langle 5 \rangle = \mathbb Z_{14}^*$ ($\mathrm{ord}(3) = \mathrm{ord}(5) = 6$).

A subset $H \subseteq G$ is a **subgroup** ($H \le G$) iff $H$ is nonempty and $ab^{-1} \in H$ for all $a, b \in H$ (in a finite group, closure under $\cdot$ already suffices because $b^{-1} = b^{\mathrm{ord}(b)-1}$). Partitioning a finite group $G$ into cosets $xH$ of equal size $|H|$ (via the bijection $y \mapsto xy$) yields **Lagrange's theorem**: if $H \le G$, then $|H|$ divides $|G|$. In particular, $\mathrm{ord}(a) \mid |G|$ for every $a \in G$. Taking powers steps around the cycle $\langle a \rangle$ by $m$ ticks at a time, yielding

$$
\mathrm{ord}(a^m) = \frac{\mathrm{ord}(a)}{\gcd(m, \mathrm{ord}(a))}.
$$

In the **symmetric group** $(S_n, \circ, \mathrm{Id}_{[n]})$, writing $\pi$ as a product of disjoint cycles of lengths $\ell_1, \dots, \ell_r$ gives $\mathrm{ord}(\pi) = \mathrm{lcm}(\ell_1, \dots, \ell_r)$, and $\pi^{-1}$ reverses each cycle. For example, $\pi = (1, 4, 2)(3, 6)(5) \in S_6$ has $\mathrm{ord}(\pi) = \mathrm{lcm}(3, 2, 1) = 6$ and $\pi^{-1} = (1, 2, 4)(3, 6)(5)$.

## 2. Cyclic groups, exact-order tests, and the group exponent

A group $G$ is **cyclic** if $G = \langle g \rangle$ for some **generator** $g \in G$. Every finite cyclic group $G = \langle g \rangle$ of order $m$ is isomorphic to $(\mathbb Z_m, +_m, 0)$ via $k \mapsto g^k$. Since $\mathrm{ord}(g^k) = m / \gcd(k, m)$, a cyclic group of order $m$ has exactly $\varphi(m)$ generators, and for every divisor $d \mid m$ the element $g^{m/d}$ has exact order $d$.

Because every proper divisor of $n = |G|$ divides $n/p$ for some prime $p \mid n$, we obtain the **prime-divisor order test**:
- In a finite group $G$ of order $n$, $\langle a \rangle = G$ iff $a^{n/p} \ne 1$ for every prime divisor $p \mid n$.
- To compute $\mathrm{ord}(a)$ without listing all powers, begin with a known multiple $d$ of $\mathrm{ord}(a)$ (such as $|G|$ or $\lambda_G$). Whenever $a^{d/p} = 1$ for a prime $p \mid d$, replace $d$ by $d/p$ and repeat; once $a^{d/p} \ne 1$ for every prime $p \mid d$, the remaining $d$ equals $\mathrm{ord}(a)$.

Apply this test to $(\mathbb Z_{19}^*, \cdot_{19}, 1)$, which has order $18 = 2 \cdot 3^2$:
1. **Order of $2$:** $2^{18/2} = 2^9 = 512 \equiv_{19} -1 \ne 1$ and $2^{18/3} = 2^6 = 64 \equiv_{19} 7 \ne 1$. Thus $\mathrm{ord}(2) = 18$, so $2$ generates $\mathbb Z_{19}^*$.
2. **Order of $7$:** Starting from $d = 18$, $7^2 = 49 \equiv_{19} 11$ and $7^3 \equiv_{19} 77 \equiv_{19} 1$, which gives $7^9 \equiv_{19} 1$ (drop $d$ to $9$) and $7^{9/3} = 7^3 \equiv_{19} 1$ (drop $d$ to $3$). Since $3$ is prime and $7 \ne 1$, $\mathrm{ord}(7) = 3$.

The **group exponent** of a finite group $G$ is the smallest uniform period of all elements:

$$
\lambda_G := \mathrm{lcm}\{\mathrm{ord}(a) \mid a \in G\} = \min\{\lambda \in \mathbb N \mid \forall a \in G : a^\lambda = 1\}.
$$

Since every $\mathrm{ord}(a)$ divides $|G|$, we have $\lambda_G \mid |G|$. Two general laws aid exponent calculations:
- **Direct products:** In $G_1 \times \dots \times G_k$ (componentwise operation), $\mathrm{ord}(a_1, \dots, a_k) = \mathrm{lcm}(\mathrm{ord}(a_1), \dots, \mathrm{ord}(a_k))$ and $\lambda_{G_1 \times \dots \times G_k} = \mathrm{lcm}(\lambda_{G_1}, \dots, \lambda_{G_k})$.
- **Abelian cyclicity:** Every finite **abelian** group contains an element of order $\lambda_G$, so a finite abelian group is cyclic iff $\lambda_G = |G|$. (Non-abelian groups can fail this: $\lambda_{S_3} = 6 = |S_3|$, yet $S_3$ is not cyclic.)

For unit groups, $\lambda(n) := \lambda_{\mathbb Z_n^*}$ is **Carmichael's function**. **Gauss's cyclicity theorem** characterizes cyclic unit groups:

$$
(\mathbb Z_n^*, \cdot_n, 1) \text{ is cyclic} \;\iff\; n \in \{2,\; 4,\; p^r,\; 2p^r \mid p \text{ an odd prime},\; r \in \mathbb N\}.
$$

Thus $\lambda(p^r) = \varphi(p^r) = p^{r-1}(p - 1)$ for odd primes $p$ and $n \in \{2, 4\}$. For $k \ge 3$, however, $\mathbb Z_{2^k}^* \cong \mathbb Z_2 \times \mathbb Z_{2^{k-2}}$ is non-cyclic, so $\lambda(2^k) = 2^{k-2}$. On $k = 3$, $\mathbb Z_8^* = \{1, 3, 5, 7\}$ satisfies $3^2 = 5^2 = 7^2 \equiv_8 1$, giving $\lambda(8) = 2 < 4 = \varphi(8)$.

## 3. Generating sets and Cayley graphs

For $\Sigma \subseteq G$, the **subgroup generated by $\Sigma$** is $\langle \Sigma \rangle := \{1 a_1^{e_1} \cdots a_\ell^{e_\ell} \mid \ell \in \mathbb N_0,\; a_i \in \Sigma,\; e_i \in \{-1, 1\}\}$, and $\Sigma$ is a **generating set** of $G$ if $\langle \Sigma \rangle = G$. The **(right-multiplication) Cayley graph** is

$$
\Gamma(G, \Sigma) := \bigl(G,\; \{(x, x \cdot a) \mid x \in G,\; a \in \Sigma\}\bigr),
$$

with edge $(x, xa)$ colored $a = x^{-1}(xa)$. The connected component of $1$ is $\langle \Sigma \rangle$, and the component of $x$ is the coset $x\langle \Sigma \rangle$ of size $|\langle \Sigma \rangle|$, so $\Sigma$ generates $G$ iff $\Gamma(G, \Sigma)$ is connected. In a **finite** group, $a^{-1} = a^{\mathrm{ord}(a) - 1}$ replaces each backward edge with $\mathrm{ord}(a) - 1$ forward edges, so connected and **strongly connected** coincide. (In infinite $(\mathbb Z, +, 0)$, $\Gamma(\mathbb Z, \{1\})$ is connected—so $\{1\}$ generates $\mathbb Z$—yet not strongly connected.)

::: manim ch13_cayley_cosets_crt.mp4 | Generators, coset cycles, and CRT decomposition
Each generator adds a uniform step rule across the group; when the edges merge all cosets into one strongly connected graph, the set generates the finite group.
:::

In a finite group, a generating set can be built iteratively by extending $\Sigma$ with any element outside $\langle \Sigma \rangle$ until one component remains. In $\mathbb Z_9^*$, $\langle 4 \rangle = \{1, 4, 7\}$ leaves a second $3$-cycle $8\langle 4 \rangle = \{8, 5, 2\}$; adding $8$ bridges the two cycles ($1 \leftrightarrow 8$, $4 \leftrightarrow 5$, $7 \leftrightarrow 2$), so $\{4, 8\}$ generates $\mathbb Z_9^*$.

## 4. Homomorphisms, isomorphism invariants, and modular exponentiation

A map $h : (G_A, \cdot_A, 1_A) \to (G_B, \cdot_B, 1_B)$ is a **group homomorphism** if $h(a \cdot_A a') = h(a) \cdot_B h(a')$ for all $a, a' \in G_A$, and a **group isomorphism** ($G_A \cong G_B$) if it is also bijective. Every homomorphism satisfies:
- $h(1_A) = 1_B$, $h(a^{-1}) = h(a)^{-1}$, $h(\langle a \rangle) = \langle h(a) \rangle$, and $\mathrm{ord}(h(a)) \mid \mathrm{ord}(a)$ (equality if bijective).
- $\mathrm{im}(h) \le G_B$ and $\ker(h) := h^{-1}(1_B) \le G_A$; every fibre $h^{-1}(h(a)) = a \cdot_A \ker(h)$ has size $|\ker(h)|$, and $h$ is injective iff $\ker(h) = \{1_A\}$.
- An isomorphism $h$ preserves generators, has isomorphism inverse $h^{-1}$, and satisfies $\Gamma(G_A, \Sigma) \cong \Gamma(G_B, h(\Sigma))$.

To **disprove** $G_1 \cong G_2$, compare invariants: $|G|$, commutativity, cyclicity, $\lambda_G$, or element-order counts. To **prove** $G_1 \cong G_2$, give an explicit bijective homomorphism:
- **Order $6$:** By Gauss's theorem, $\mathbb Z_9^* = \langle 2 \rangle$ is cyclic, hence isomorphic to $(\mathbb Z_6, +_6, 0)$ via $k \mapsto 2^k \bmod 9$, whereas non-abelian $S_3$ is isomorphic to neither.
- **Order $4$:** Both $\mathbb Z_8^*$ and $\mathbb Z_{10}^*$ are abelian of order $4$, yet $\lambda(8) = 2$ while $\mathbb Z_{10}^* = \langle 3 \rangle$ has $\lambda(10) = 4$, so $\mathbb Z_8^* \not\cong \mathbb Z_{10}^*$.

In every finite group $G$, $a^k = a^{k \bmod |G|} = a^{k \bmod \lambda_G} = a^{k \bmod \mathrm{ord}(a)}$. On $\mathbb Z_n^*$ this gives **Euler's theorem** ($a^{\varphi(n)} \equiv_n 1$ for $\gcd(a, n) = 1$) and **Fermat's little theorem** ($a^{p-1} \equiv_p 1$ for prime $p \nmid a$):
1. **Large powers and power towers $a^{(b^c)} \bmod p$:** Reduce $a \bmod p$ first. When $p \nmid a$, reduce $b^c \bmod (p - 1)$: reduce $b \bmod (p - 1)$, and if $\gcd(b, p - 1) = 1$ reduce $c \bmod \varphi(p - 1)$ (otherwise split $b^c$ across coprime factors of $p - 1$ via CRT). For $25^{(17^{43})} \bmod 11$: $25 \equiv_{11} 3$, $17 \equiv_{10} 7$ ($\gcd(7, 10) = 1$, $\varphi(10) = 4$), so $17^{43} \equiv_{10} 7^3 = 343 \equiv_{10} 3$ and $3^3 = 27 \equiv_{11} 5$.
2. **Invertible power maps (RSA):** If $\gcd(e, |G|) = 1$ (or $\gcd(e, \lambda_G) = 1$), then $x \mapsto x^e$ is a bijection with inverse $x \mapsto x^d$ whenever $ed \equiv_{|G|} 1$ (or $ed \equiv_{\lambda_G} 1$), found via EEA. In $\mathbb Z_{35}^*$, $\lambda(35) = \mathrm{lcm}(4, 6) = 12$; for $e = 5$, $5 \cdot 5 \equiv_{12} 1$, so $(x^5)^5 = x$ on $\mathbb Z_{35}^*$.
3. **Linear systems in $\mathbb Z_p$:** Every nonzero $c \in \mathbb Z_p$ has a unique inverse $c^{-1} \bmod p$, so Gaussian elimination runs as over $\mathbb R$ with division by $c$ replaced by multiplication by $c^{-1} \bmod p$.

## 5. The Chinese Remainder Theorem (CRT)

**Theorem (Chinese Remainder Theorem):** Let $m, n \in \mathbb N$ be coprime with Bézout relation $1 = \mu m + \nu n$. Then

$$
h : \mathbb Z_{mn} \to \mathbb Z_m \times \mathbb Z_n, \qquad h(a) := (a \bmod m,\; a \bmod n)
$$

is an isomorphism of both $(\mathbb Z_{mn}, +_{mn}, 0) \cong \mathbb Z_m \times \mathbb Z_n$ and $\mathbb Z_{mn}^* \cong \mathbb Z_m^* \times \mathbb Z_n^*$, preserving $+$ and $\cdot$, with inverse

$$
h^{-1}(u, v) = (u \cdot \nu n + v \cdot \mu m) \bmod mn.
$$

Because $\mu m \equiv_m 0$ and $\nu n = 1 - \mu m \equiv_m 1$, we obtain $h^{-1}(u, v) \equiv_m u$ and symmetrically $\equiv_n v$; thus $x \in \mathbb Z$ solves $x \equiv_m u,\; x \equiv_n v$ iff $x \in h^{-1}(u, v) + mn\mathbb Z$. Applying the theorem recursively to pairwise coprime moduli $m_1, \dots, m_k$ yields $\mathbb Z_{m_1 \cdots m_k} \cong \mathbb Z_{m_1} \times \dots \times \mathbb Z_{m_k}$ and $\mathbb Z_{m_1 \cdots m_k}^* \cong \mathbb Z_{m_1}^* \times \dots \times \mathbb Z_{m_k}^*$. On $n = \prod_{i=1}^r p_i^{e_i}$, this gives Carmichael's formula $\lambda(n) = \mathrm{lcm}(\lambda(p_1^{e_1}), \dots, \lambda(p_r^{e_r}))$.

On $21 = 3 \cdot 7$, $(-2) \cdot 3 + 1 \cdot 7 = 1$ gives $h^{-1}(u, v) = (7u - 6v) \bmod 21$:
1. **Simultaneous congruences:** $x \equiv_3 2,\; x \equiv_7 4$ lifts to $h^{-1}(2, 4) = (-10) \bmod 21 = 11$, so all integer solutions are $11 + 21\mathbb Z$.
2. **Lifting generating sets:** From $\mathbb Z_3^* = \langle 2 \rangle$ and $\mathbb Z_7^* = \langle 3 \rangle$, lifting the product generators $(2, 1)$ and $(1, 3)$ gives $h^{-1}(2, 1) = 8$ and $h^{-1}(1, 3) = 10$, so $\{8, 10\}$ generates $\mathbb Z_{21}^*$ with $\Gamma(\mathbb Z_{21}^*, \{8, 10\}) \cong \Gamma(\mathbb Z_3^*, \{2\}) \mathbin{\square} \Gamma(\mathbb Z_7^*, \{3\})$.
