Structured finite counting (multinomials, the allocation grid, word abstractions) and graph products (integer vs. Boolean walk powers, Cartesian $G_1 \square G_2$ vs. direct $G_1 \times G_2$ products) organize combinatorial models by what structure is preserved.

## 1. Multinomials, hidden constant terms, and bounded-degree monomials

Expanding $(c_0 + c_1 x + c_2 y + c_3 z)^n$ multiplies $n$ identical factors together. To extract the coefficient of $x^a y^b z^c$ when $a + b + c \le n$, include the exponent $k_0 = n - a - b - c$ on the constant term $c_0$. The coefficient is

$$
\binom{n}{n - a - b - c,\; a,\; b,\; c} c_0^{n - a - b - c} c_1^a c_2^b c_3^c.
$$

Example: in $(3 + 2x + 5y)^4$, the coefficient of $x^1 y^2$ puts exponent $k_0 = 4 - 1 - 2 = 1$ on the constant $3$, giving $\binom{4}{1,1,2} \cdot 3^1 \cdot 2^1 \cdot 5^2 = 12 \cdot 150 = 1800$. (With no constant term, as in $(2x + 3y + 5z)^4$, the variable exponents sum directly to $n$.)

In $(1 + 2x + 3y + 5z)^n$ (all coefficients positive), how many distinct monomials $x^j y^k z^l$ have total degree $j + k + l \le d$ (for $d \le n$)? Each choice is a nonnegative triple $(j, k, l)$ with $j + k + l \le d$; adding a slack variable $s = d - (j + k + l) \ge 0$ counts nonnegative $4$-tuples summing to $d$ (not $n$), giving $\binom{d + 3}{3}$. For $d = 1$: $\binom{4}{3} = 4$ ($1, x, y, z$). For $d = 2$: $\binom{5}{3} = 10$.

## 2. The allocation decision grid, slack bins, and recurrences

To distribute $n$ objects among $k$ recipients, decide three parameters before selecting a formula: (1) whether the $n$ objects are distinguishable, (2) whether the $k$ recipients are distinguishable, and (3) whether recipients may be empty, must get $\ge 1$, or may get $\le 1$.

Here $S_{n,k}$ denotes the Stirling number of the second kind (partitioning $n$ labeled objects into $k$ nonempty unlabeled blocks) and $P_{n,k}$ denotes the integer partition count (partitioning $n$ into $k$ positive parts):

| Objects ($n$) | Recipients ($k$) | Arbitrary (empty allowed) | Every recipient $\ge 1$ ($n \ge k \ge 1$) | Every recipient $\le 1$ ($n \le k$) |
| --- | --- | --- | --- | --- |
| **Dist.** | **Dist.** | $k^n$ | $k!\, S_{n,k}$ | $\frac{k!}{(k-n)!}$ |
| **Indist.** | **Dist.** | $\binom{n + k - 1}{n}$ | $\binom{n - 1}{k - 1}$ | $\binom{k}{n}$ |
| **Dist.** | **Indist.** | $\sum_{j=0}^{k} S_{n,j}$ | $S_{n,k}$ | $1$ |
| **Indist.** | **Indist.** | $\sum_{j=0}^{k} P_{n,j}$ | $P_{n,k}$ | $1$ |

Three standard extensions and recurrences accompany the grid:
1. **Unassigned items (“at most $n$ items” / leftover bin):**
   - Distributing at most $n$ objects to $k$ recipients adds a $(k+1)$-st slack bin for leftover items. For indistinguishable objects and distinguishable recipients, this yields $\binom{n+k}{n}$ (or $\binom{n}{k}$ when every recipient first receives $\ge 1$).
   - When $n > k$ and each of the $k$ recipients receives exactly $1$ object (with the remaining $n - k$ objects unassigned), reverse the map so each recipient selects its object from the $n$ items: $\frac{n!}{(n-k)!}$ when both are distinguishable, $\binom{n}{k}$ when only objects are distinguishable, and $1$ when objects are indistinguishable.
2. **Stirling and partition recurrences:**
   - $S_{n,k} = S_{n-1, k-1} + k\,S_{n-1, k}$ (object $n$ either forms its own singleton block or joins one of $k$ blocks; $S_{0,0}=1$).
   - $P_{n,k} = P_{n-1, k-1} + P_{n-k, k}$ (either the smallest part is $1$ or every part is $\ge 2$, so subtracting $1$ from all $k$ parts leaves $n-k$; $P_{0,0}=1$).
3. **Virtual-object identities:** $\sum_{j=0}^{n} \binom{n}{j} S_{j,k} = S_{n+1, k+1}$ (choose which $n - j$ objects share the block of element $n+1$ and partition the remaining $j$ into $k$ blocks) and $\sum_{j=0}^{k} P_{n,j} = P_{n+k, k}$ (add $1$ to every one of the $k$ parts, turning at most $k$ parts summing to $n$ into exactly $k$ positive parts summing to $n+k$).

::: manim ch08_urn.mp4 | Four urn cases from order and repetition
Each choice of whether order matters and whether repetition is allowed maps onto one cell of the counting grid.
:::

::: manim ch08_multisets.mp4 | Stars and bars for indistinguishable objects
Placing $k-1$ separators among $n$ identical items determines how many items each distinguishable recipient receives.
:::

## 3. Word abstractions: how equivalence classes encode the four models

Consider words $w \in \Sigma^L$ of length $L$ over an alphabet $\Sigma$ of size $N$ (e.g. $\Sigma = \{x, y, z\}$, $N = 3$, $L = 4$, giving $3^4 = 81$ words). Each word $w = w_1\cdots w_L$ is a function $[L] \to \Sigma$ (allocating $L$ labeled positions to $N$ labeled letters). Forgetting labels on positions, on letters, or on both recovers the four allocation models:

| What the abstraction records | Distinguishable? (Pos. / Letters) | Number of distinct outputs (at $N=3, L=4$) | Fibre size (words per output) |
| --- | --- | --- | --- |
| Full word $w$ | Dist. / Dist. | $N^L = 81$ | $1$ |
| Sorted word (or letter-count vector $(c_1,\dots,c_N)$) | Indist. / Dist. | $\binom{L+N-1}{L} = 15$ | $\binom{L}{c_1,\dots,c_N}$ |
| Labeled position sets $\{a \mapsto \text{positions of } a\}$ | Dist. / Dist. | $N^L = 81$ | $1$ |
| Unlabeled partition of $[L]$ into $\le N$ blocks | Dist. / Indist. | $\sum_{j=1}^{N} S_{L,j} = 14$ | $\frac{N!}{(N-k)!}$ ($k$ nonempty blocks) |
| Sorted letter-count multiset (unlabeled counts) | Indist. / Indist. | $\sum_{j=1}^{N} P_{L,j} = 4$ | $\frac{N!}{\prod \mu_i!}\binom{L}{c_1,\dots,c_N}$ |

In the last fibre size, $\mu_i$ counts how many letters (including unused letters with count $0$) share multiplicity $i$, so $\frac{N!}{\prod \mu_i!}$ assigns letters to those multiplicities and $\binom{L}{c_1,\dots,c_N}$ places those letters into the $L$ positions.

## 4. Graph products, walk counting, and lattice paths

For a directed graph $G = (V, E)$ with $0/1$ adjacency matrix $M$:
- **Boolean power $(M_{\text{Bool}}^k)_{u,v} = 1$** iff at least one walk of length $k$ goes from $u$ to $v$.
- **Integer power $(M^k)_{u,v}$** counts the exact number of directed walks of length $k$ from $u$ to $v$. On an undirected path $P_n$ (bipartite), the count of walks from $u$ to $v$ of length $k$ is $0$ whenever $(u - v) \not\equiv k \pmod 2$; otherwise compute small lengths by dynamic programming (summing neighbor counts from step $t - 1$) or reflection.
- **Monotone grid paths** from $(0,0)$ to $(W, H)$ avoiding a forbidden point $(x,y)$ subtract paths passing through $(x,y)$: $\binom{W+H}{W} - \binom{x+y}{x}\binom{(W-x)+(H-y)}{W-x}$.

Compare the two **graph products** on vertex set $V_1 \times V_2$:
- **Cartesian product $G_1 \square G_2$ (one coordinate moves, the other waits):** $(u_1,u_2) \to (v_1,v_2)$ iff ($u_1 = v_1 \land u_2 \to v_2$) or ($u_1 \to v_1 \land u_2 = v_2$).
- **Direct product $G_1 \times G_2$ (both coordinates move simultaneously):** $(u_1,u_2) \to (v_1,v_2)$ iff $u_1 \to v_1$ and $u_2 \to v_2$.

::: lab ch09
:::

Six structural properties of $G_1 \square G_2$ and $G_1 \times G_2$:
1. **Commutativity and associativity:** $(u_1,u_2) \mapsto (u_2,u_1)$ and $((u_1,u_2),u_3) \mapsto (u_1,(u_2,u_3))$ are edge-preserving bijections for both products.
2. **Walks and SCCs in $\square$:** Every walk in $G_1 \square G_2$ interleaves a walk $\pi_1$ in $G_1$ and a walk $\pi_2$ in $G_2$ of independent lengths ($|\pi| = |\pi_1| + |\pi_2|$). Consequently, if $G_1, G_2$ are connected then $G_1 \square G_2$ is connected, and the SCCs of $G_1 \square G_2$ are exactly the products $C_1 \times C_2$ of SCCs.
3. **Walks and disconnection in $\times$:** Every walk of length $k$ in $G_1 \times G_2$ is a pair of walks $(\pi_1, \pi_2)$ of equal length $k$. Thus $G_1 \times G_2$ can disconnect even when $G_1, G_2$ are connected: in undirected $P_2 \times P_2$, the only edges are $(1,a)-(2,b)$ and $(1,b)-(2,a)$ (two disconnected components).
4. **Acyclicity of $G \times \vec P_n$:** Because every step in $\vec P_n$ strictly increases the second coordinate, $G \times \vec P_n$ is always acyclic (a DAG), whereas undirected $P_3 \times P_3$ can step backward and contains $4$-cycles.
5. **Reflexive graphs:** If every vertex of $G_1$ and $G_2$ has a self-loop, holding one coordinate fixed via its loop while advancing the other makes every edge of $G_1 \square G_2$ an edge of $G_1 \times G_2$ ($G_1 \square G_2 \subseteq G_1 \times G_2$), and every diagonal direct edge splits into two Cartesian steps, so both products have the exact same SCCs.
6. **Direct product of directed cycles:** In $\vec C_m \times \vec C_n$, advancing $(i,j) \mapsto (i+1 \bmod m,\; j+1 \bmod n)$ returns to $(i,j)$ after $\mathrm{lcm}(m,n)$ steps, partitioning the $mn$ vertices into $\frac{mn}{\mathrm{lcm}(m,n)} = \gcd(m,n)$ disjoint cycles each isomorphic to $\vec C_{\mathrm{lcm}(m,n)}$.
