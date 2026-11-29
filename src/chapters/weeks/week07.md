Allocations with a distinguishable overflow bin, combinatorial double-counting, cyclic arrangements ($s_{n,k}$), semiring matrix powers (Boolean reachability and min-plus shortest paths), and graph automorphisms connect finite counting with graph structure.

## 1. The allocation grid and a distinguishable overflow bin

To distribute $n$ objects among $k$ recipients, decide three parameters: (1) whether the $n$ objects are distinguishable, (2) whether the $k$ recipients are distinguishable, and (3) what load constraint applies to each recipient. Here $S_{n,k}$ denotes the Stirling number of the second kind (partitions of $n$ labeled objects into $k$ nonempty unlabeled blocks) and $P_{n,k}$ denotes integer partitions of $n$ into $k$ positive parts:

| Objects ($n$) | Recipients ($k$) | Arbitrary (no overflow) | Every recipient $\ge 1$ (no overflow) | Every recipient $\le 1$ (no overflow, $n \le k$) |
| --- | --- | --- | --- | --- |
| **Dist.** | **Dist.** | $k^n$ | $k!\, S_{n,k}$ | $\frac{k!}{(k-n)!}$ |
| **Indist.** | **Dist.** | $\binom{n + k - 1}{n}$ | $\binom{n - 1}{k - 1}$ | $\binom{k}{n}$ |
| **Dist.** | **Indist.** | $\sum_{j=0}^{k} S_{n,j}$ | $S_{n,k}$ | $1$ |
| **Indist.** | **Indist.** | $\sum_{j=0}^{k} P_{n,j}$ | $P_{n,k}$ | $1$ |

When unassigned objects may be sent to a **distinguishable overflow bin** (such as a zoo or closet that is distinct from the $k$ recipients even when the $k$ recipients are indistinguishable from one another), decompose by how many objects go to the $k$ recipients versus the overflow bin (assuming $n \ge k$):

| Objects ($n$) | Recipients ($k$) | Exactly $1$ each + overflow | At least $1$ each + overflow | At most $1$ each + overflow |
| --- | --- | --- | --- | --- |
| **Dist.** | **Dist.** | $\frac{n!}{(n-k)!}$ | $\sum_{j=0}^{n-k}\binom{n}{j}\,k!\,S_{n-j,k}$ | $\sum_{m=0}^{k}\binom{n}{m}\frac{k!}{(k-m)!}$ |
| **Indist.** | **Dist.** | $1$ | $\binom{n}{k}$ | $\sum_{m=0}^{k}\binom{k}{m} = 2^k$ |
| **Dist.** | **Indist.** | $\binom{n}{k}$ | $\sum_{j=0}^{n-k}\binom{n}{j}S_{n-j,k} = S_{n+1,k+1}$ | $\sum_{m=0}^{k}\binom{n}{m}$ |
| **Indist.** | **Indist.** | $1$ | $\sum_{j=0}^{n-k} P_{n-j,k}$ | $k + 1$ |

Read the reasoning behind each overflow column rather than memorizing it:
- **Exactly $1$ each + overflow:** Reverse the map so the $k$ recipients pick $k$ distinct objects from the $n$ items (the remaining $n - k$ go to overflow). That gives ordered $k$-selections $\frac{n!}{(n-k)!}$ (DD), unordered $k$-subsets $\binom{n}{k}$ (DI), or $1$ when objects are identical.
- **At least $1$ each + overflow:** Choose $j \in \{0, \dots, n-k\}$ objects for overflow and distribute the remaining $n - j$ surjectively across the $k$ recipients. For ID, pre-allocate $1$ object to each recipient and distribute the remaining $n - k$ identical objects among $k + 1$ distinguishable bins (the $k$ recipients plus overflow), giving $\binom{(n-k) + (k+1) - 1}{k} = \binom{n}{k}$. For DI, adding one virtual sentinel object to mark the distinguishable overflow block turns the sum $\sum_{j=0}^{n-k}\binom{n}{j}S_{n-j,k}$ into $S_{n+1, k+1}$.
- **At most $1$ each + overflow:** Let $m \in \{0, \dots, k\}$ be the number of recipients receiving $1$ object (leaving $n - m$ in overflow). For DD, choose $m$ objects ($\binom{n}{m}$) and injectively assign them to $k$ recipients ($\frac{k!}{(k-m)!}$). For ID, each of the $k$ distinguishable recipients independently receives $0$ or $1$ object ($2^k$). For DI, only the subset of $m$ objects sent to the $k$ unlabeled recipients matters ($\binom{n}{m}$). For II, only the integer $m \in \{0, \dots, k\}$ matters ($k+1$ choices).

Check on $n = 5$ items and $k = 3$ recipients for *at least $1$ each + overflow*: DD gives $\binom{5}{0}6 S_{5,3} + \binom{5}{1}6 S_{4,3} + \binom{5}{2}6 S_{3,3} = 150 + 180 + 60 = 390$; ID gives $\binom{5}{3} = 10$; DI gives $S_{6,4} = 65$; II gives $P_{5,3} + P_{4,3} + P_{3,3} = 2 + 1 + 1 = 4$.

::: manim ch08_urn.mp4 | Four urn cases from order and repetition
Each choice of whether order matters and whether repetition is allowed maps onto one cell of the counting grid.
:::

::: manim ch08_multisets.mp4 | Stars and bars for indistinguishable objects
Placing $k-1$ separators among $n$ identical items determines how many items each distinguishable recipient receives.
:::

## 2. Combinatorial double-counting for binomial identities

A **double-counting proof** establishes an identity $\text{LHS} = \text{RHS}$ by defining a single finite set $\mathcal S$ of configurations and counting $|\mathcal S|$ in two independent ways.

::: outline Structuring a double-counting proof
1. **Define the target set $\mathcal S$:** State cleanly what one object in $\mathcal S$ is (for example, a pair of disjoint subsets, or a subset of a disjoint union $A \uplus B$).
2. **Count $|\mathcal S|$ as LHS:** Describe a multi-step or case-split construction that builds every member of $\mathcal S$ once and yields the left-hand side.
3. **Count $|\mathcal S|$ as RHS:** Describe an alternative construction of the exact same set $\mathcal S$ that yields the right-hand side.
4. **Conclude:** Because both expressions count $|\mathcal S|$, they are equal.
:::

Worked example: prove $k \binom{n}{k} = n \binom{n-1}{k-1}$ for $1 \le k \le n$. Let $\mathcal S$ be the set of pairs $(T, c)$ where $T \subseteq [n]$ is a $k$-element team and $c \in T$ is its captain.
- **LHS:** Choose the $k$-element team $T$ in $\binom{n}{k}$ ways, then choose one captain $c \in T$ in $k$ ways, giving $k \binom{n}{k}$.
- **RHS:** Choose the captain $c \in [n]$ first in $n$ ways, then choose the remaining $k - 1$ teammates from $[n] \setminus \{c\}$ in $\binom{n-1}{k-1}$ ways, giving $n \binom{n-1}{k-1}$.

Two recurring companions in double-counting proofs:
- **Splitting a disjoint union $A \uplus B$ ($|A| = m, |B| = n$):** Partition all $k$-element subsets $S \subseteq A \uplus B$ according to $i = |S \cap A| \in \{0, \dots, k\}$ (which forces $|S \cap B| = k - i$).
- **Complement symmetry $\binom{n}{k} = \binom{n}{n-k}$:** Replacing a factor $\binom{n}{k}$ by $\binom{n}{n-k}$ turns sums of squares $\sum_{k=0}^n \binom{n}{k}^2$ into a direct specialization of a disjoint-union sum.

## 3. Cyclic arrangements and Stirling numbers of the first kind $s_{n,k}$

Consider arranging $n$ pairwise distinct objects around circular rings where **rotations** of a ring represent the same arrangement, while **reflections (flips)** are distinct (an oriented cycle).
- **Single ring ($k = 1$, $n \ge 1$):** Every linear arrangement of the $n$ objects gives one of $n$ identical cyclic shifts, so there are $n!/n = (n-1)!$ distinct rings. Equivalently, fix one object at the top as an anchor and arrange the remaining $n - 1$ objects clockwise in $(n-1)!$ ways. For $n = 3$, there are $2! = 2$ rings: $(1,2,3)$ and $(1,3,2)$.
- **$k$ nonempty rings ($s_{n,k}$):** Let $s_{n,k}$ (the **unsigned Stirling number of the first kind**) count ways to partition $[n]$ into $k$ nonempty oriented cycles—equivalently, permutations of $[n]$ with exactly $k$ disjoint cycles.

Derive the recurrence for $s_{n,k}$ by isolating the last object $n$:
- **Case 1 ($n$ forms a $1$-cycle alone):** Partition the remaining $n - 1$ objects into $k - 1$ nonempty cycles in $s_{n-1, k-1}$ ways, then place $(n)$ as the $k$-th cycle.
- **Case 2 ($n$ joins an existing cycle):** Partition the remaining $n - 1$ objects into $k$ nonempty cycles in $s_{n-1, k}$ ways. Then choose which of the $n - 1$ existing objects $n$ sits immediately clockwise after ($n - 1$ distinct insertion positions across all $k$ cycles, because each of the $n - 1$ objects has one unique outgoing clockwise arrow to split).

$$
s_{n,k} = s_{n-1, k-1} + (n - 1)\, s_{n-1, k} \qquad (n, k \ge 1),
$$

with boundary values $s_{0,0} = 1$, and $s_{n,0} = s_{0,k} = 0$ for $n, k \ge 1$ (and $s_{n,k} = 0$ whenever $k > n$). Check $n = 3$: $s_{3,1} = s_{2,0} + 2 s_{2,1} = 2$, $s_{3,2} = s_{2,1} + 2 s_{2,2} = 1 + 2 = 3$, and $s_{3,3} = 1$, summing to $2 + 3 + 1 = 6 = 3!$ (every permutation of $[n]$ decomposes uniquely into disjoint cycles).

## 4. Adjacency matrices, repeated squaring, and min-plus shortest paths

For a finite directed graph $G = (V, E)$ with $V = [n]$, the same matrix-multiplication pattern $\bigl(A \odot B\bigr)_{s,t} = \bigoplus_{x \in [n]} \bigl(a_{s,x} \otimes b_{x,t}\bigr)$ solves reachability, shortest paths, and walk counting by swapping the scalar operations $(\oplus, \otimes)$ and identity elements $(\mathrm{nil}, \mathrm{one})$:

| Model | $(\oplus, \otimes)$ | $(\mathrm{nil}, \mathrm{one})$ | Edge entry $a_{i,j}$ | Identity $A^0$ | Meaning of $(A^k)_{s,t}$ |
| --- | --- | --- | --- | --- | --- |
| **Boolean reachability** | $(\max, \cdot)$ | $(0, 1)$ | $1$ if $(i,j)\in E$, else $0$ | $1$ on diag, $0$ off | $1$ iff a walk of length $k$ exists from $s$ to $t$ |
| **Min-plus distance** | $(\min, +)$ | $(\infty, 0)$ | $1$ if $(i,j)\in E$, else $\infty$ | $0$ on diag, $\infty$ off | $k$ if a walk of length $k$ exists, else $\infty$ |
| **Walk counting** | $(+, \cdot)$ | $(0, 1)$ | $1$ if $(i,j)\in E$, else $0$ | $1$ on diag, $0$ off | Exact number of directed walks of length $k$ |

Key mechanics for computation:
1. **Repeated squaring for $E^*$:** In Boolean arithmetic, $I + A$ represents $\mathrm{Id}_V \cup E$, so $(I + A)^m$ equals $E^{\le m}$. Because every simple path on $n$ vertices has length at most $n - 1$, $E^* = (I + A)^m$ for any $m \ge n - 1$. Repeatedly squaring $M \leftarrow M \cdot M$ reaches exponent $2^{\lceil \log_2(n-1) \rceil} \ge n - 1$ in $\lceil \log_2(n-1) \rceil$ multiplications instead of $n - 1$.
2. **Min-plus arithmetic on $\mathbb N_0 \cup \{\infty\}$:** Extend addition by $a + \infty = \infty + a = \infty$ and $\min(a, \infty) = \min(\infty, a) = a$. Here $\infty$ acts as zero (no path) and $0$ acts as one (zero-step stay at a vertex), so the identity matrix $A^0$ has $0$ on the diagonal and $\infty$ elsewhere. Under $A^k$, every entry is either $k$ (exact-length $k$ walk exists, matching $1$ in Boolean $A^k$) or $\infty$ (matching $0$).
3. **All-pairs shortest path distances:** Forming $D = \min(A^0, A)$ ($0$ on the diagonal, $1$ on edges, $\infty$ elsewhere) and repeatedly squaring $D$ under min-plus until exponent $\ge n - 1$ computes the shortest directed distance from every $s$ to every $t$ (since taking $\min$ with $A^0$ allows paths to stop at any length $\le m$). Storing a companion matrix `next[s][t]` initialized to $t$ on edges and updated to `next[s][x]` whenever $d_{s,x} + d_{x,t} < d_{s,t}$ recovers an optimal first step along a shortest path.
4. **Weighted edges and walk counts (extensions):** Assigning real edge weights $\gamma(i,j)$ generalizes min-plus to lowest-cost paths, provided there is no cycle of negative total cost (otherwise costs decrease without bound as walks loop around the cycle). Under ordinary integer arithmetic $(+, \cdot)$, $(A^0 + A^1)_{v,v} = 2$ whenever $v$ has a self-loop (one length-$0$ walk plus one length-$1$ loop).

## 5. Undirected and directed graph automorphisms

An **automorphism** of a simple graph $G = (V, E)$ is a bijection $\alpha : V \to V$ satisfying $\{u,v\} \in E \iff \{\alpha(u), \alpha(v)\} \in E$ for all $u, v \in V$. For a **directed** graph, $\alpha$ must also preserve arrow direction: $(u,v) \in E \iff (\alpha(u), \alpha(v)) \in E$.

By induction on $k \in \mathbb N_0$, every automorphism satisfies $u E^k v \iff \alpha(u) E^k \alpha(v)$. Three immediate constraints narrow the search before listing cycles:
1. **Degrees:** $\alpha$ preserves $\deg(v)$ in undirected graphs, and preserves both out-degree $|vE|$ and in-degree $|Ev|$ in directed graphs. Any vertex with a unique degree signature must be a fixed point of every automorphism.
2. **Induced subgraphs:** Restricting $\alpha$ to any subset $U \subseteq V$ yields an isomorphism between $G[U]$ and $G[\alpha(U)]$ (for example, triangles map to triangles and $2$-cycles map to $2$-cycles).
3. **Standard families on $\mathbb Z_n$:**
   - $P_n$ ($n \ge 2$): $2$ automorphisms—identity and reversal $(0,\, n-1)(1,\, n-2)\cdots$.
   - $C_n$ ($n \ge 3$): $2n$ automorphisms—$n$ rotations and $n$ reflections, generated by $(0,1,\dots,n-1)$ and one reflection.
   - $K_n$: $n!$ automorphisms (all permutations of $\mathbb Z_n$, generated by $(0,1)$ and $(0,1,\dots,n-1)$).

Example: consider the undirected star $K_{1,3}$ with center $0$ adjacent to leaves $1, 2, 3$. Since $0$ is the unique vertex of degree $3$, every automorphism fixes $0$ and permutes $\{1,2,3\}$ arbitrarily, giving $3! = 6$ automorphisms in cycle notation: $\mathrm{id}, (1,2), (1,3), (2,3), (1,2,3), (1,3,2)$. Now direct the edges as $0 \to 1$, $0 \to 2$, and $3 \to 0$: vertex $3$ now has unique `(in, out) = (0, 1)` signature so it must stay fixed as well, leaving only $\mathrm{id}$ and $(1,2)$.
