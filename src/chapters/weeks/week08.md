Constrained compositions, multinomial word counts, graph isomorphisms and automorphisms, ascending Havel–Hakimi degree sequences, tree characterizations, and BFS/DFS spanning trees combine finite counting with graph structure.

## 1. Bounded compositions and multinomial word counts

Alongside the urn models and label-forgetting allocation table in [Week 7](?page=week07#w7-1), two techniques handle coordinates with upper caps and ordered tuples with multiplicity constraints.

### Upper-capped compositions via inclusion–exclusion

Suppose we count nonnegative integer tuples $(x_1, \dots, x_r) \in \mathbb N_0^r$ satisfying $x_1 + \dots + x_r = S$ with $0 \le x_i \le c$ for every $i \in [r]$. Without the cap $c$, stars and bars gives $\binom{S + r - 1}{r - 1}$ tuples. The cap excludes tuples belonging to the bad sets $B_j = \{(x_1, \dots, x_r) \mid x_1 + \dots + x_r = S \text{ and } x_j \ge c + 1\}$.

To count tuples violating a fixed subset of $s$ coordinates simultaneously, pre-allocate $c + 1$ units to each of those $s$ coordinates by shifting $x_j' = x_j - (c + 1) \ge 0$. The remaining $S - s(c + 1)$ units distribute freely across all $r$ coordinates in $\binom{S - s(c + 1) + r - 1}{r - 1}$ ways (provided $S \ge s(c + 1)$). Inclusion–exclusion over $B_1, \dots, B_r$ therefore gives

$$
\left|U \setminus \bigcup_{j=1}^r B_j\right| = \sum_{s=0}^{\lfloor S / (c + 1) \rfloor} (-1)^s \binom{r}{s} \binom{S - s(c + 1) + r - 1}{r - 1}.
$$

Test this on a small case: distribute $S = 5$ identical tokens into $r = 3$ named bins with at most $c = 2$ tokens per bin. Uncapped stars and bars gives $\binom{7}{2} = 21$. Choosing $s = 1$ violating bin ($\binom{3}{1} = 3$ ways) and placing $c + 1 = 3$ tokens there leaves $2$ tokens for $3$ bins ($\binom{4}{2} = 6$ ways each). Two bins cannot both hold at least $3$ tokens when $S = 5$, leaving $21 - 3 \cdot 6 = 3$ tuples: $(2, 2, 1)$, $(2, 1, 2)$, and $(1, 2, 2)$.

Allowing leading zeros, base-$b$ strings in $\{0, \dots, b - 1\}^r$ biject with $\{0, \dots, b^r - 1\}$.

### Multinomial coefficients and multiplicity constraints on tuples

For $c_1 + \dots + c_m = L$ ($c_i \in \mathbb N_0$), the **multinomial coefficient** counts words of length $L$ over an $m$-letter alphabet $\{a_1, \dots, a_m\}$ in which $a_i$ appears exactly $c_i$ times:

$$
\binom{L}{c_1, c_2, \dots, c_m} = \frac{L!}{c_1!\, c_2!\, \cdots\, c_m!}.
$$

Permuting identical letters leaves a word unchanged, so symmetry division divides $L!$ by $\prod c_i!$. For instance, `LEVEL` has two `L`s, two `E`s, and one `V`, yielding $\binom{5}{2, 2, 1} = 30$ distinct rearrangements. When counting ordered tuples in $A^L$ ($|A| = m$) by symbol multiplicities, choose which symbols receive each multiplicity and multiply by the corresponding multinomial count: over $\{a, b, c\}^4$, words in which one letter occurs twice and the other two letters occur once each number $\binom{3}{1}\binom{4}{2, 1, 1} = 3 \cdot 12 = 36$.

## 2. Graph isomorphisms, automorphisms, and simple graph families

Two directed graphs $G = (V_G, E_G)$ and $H = (V_H, E_H)$ are **isomorphic** ($G \cong H$) if there exists a bijection $\beta : V_G \to V_H$ preserving edges in both directions:

$$
\forall u, v \in V_G : \quad (u, v) \in E_G \;\iff\; (\beta(u), \beta(v)) \in E_H.
$$

For **simple (undirected, loopless) graphs** ($E \subseteq \binom{V}{2}$), the condition reads $\{u, v\} \in E_G \iff \{\beta(u), \beta(v)\} \in E_H$. An **automorphism** of $G$ is an isomorphism $\alpha : V \to V$ from $G$ to itself.

By induction on $k \in \mathbb N_0$, every isomorphism $\beta : G \to H$ preserves $k$-step reachability ($(u, v) \in E_G^k \iff (\beta(u), \beta(v)) \in E_H^k$) and therefore preserves $|V|$, $|E|$, self-loops, out-degrees $|vE|$, in-degrees $|Ev|$, undirected degrees $\deg(v) = |\Gamma(v)|$ (where $\Gamma(v) = \{u \in V \mid \{u, v\} \in E\}$), distances, connected and strongly connected components, and induced subgraphs $G[U] \cong H[\beta(U)]$.

Moreover, if $\beta_1, \beta_2 : G \to H$ are both isomorphisms, then $\alpha = \beta_1^{-1} \circ \beta_2$ is an automorphism of $G$. Fixing one isomorphism $\beta_1 : G \to H$, every isomorphism $G \to H$ has the unique form $\beta_1 \circ \alpha$ for $\alpha \in \mathrm{Aut}(G)$, so there are $|\mathrm{Aut}(G)|$ isomorphisms from $G$ to $H$. Write isomorphisms between distinct vertex sets in **two-line notation**, and automorphisms in **disjoint cycle notation** (omitting fixed points, with $\mathrm{Id}_V$ for the identity).

**Worked example:** Let $G$ on $\{1, 2, 3, 4\}$ have edges $\{(1, 1), (2, 1), (3, 2), (4, 2)\}$ and $H$ on $\{a, b, c, d\}$ have edges $\{(d, d), (c, d), (a, c), (b, c)\}$. Matching `(in-deg, out-deg, loop)` signatures locks the unique loop $1 \mapsto d$, then locks the unique non-loop predecessor $2 \mapsto c$, and leaves the two sources $\{3, 4\}$ free to map to $\{a, b\}$ in either order. Checking all four edges confirms exactly two isomorphisms:

$$
\beta_1 = \begin{pmatrix} 1 & 2 & 3 & 4 \\ d & c & a & b \end{pmatrix}, \qquad \beta_2 = \begin{pmatrix} 1 & 2 & 3 & 4 \\ d & c & b & a \end{pmatrix}.
$$

Accordingly, $\mathrm{Aut}(G) = \{\mathrm{Id}, (3, 4)\}$ and $\beta_2 = \beta_1 \circ (3, 4)$.

### Basic simple graph families and symmetry breaking

Three standard simple graph families (on $[n]$ or $\mathbb Z_n = \{0, \dots, n - 1\}$) recur constantly:
- **Complete graph $K_n$:** $V = [n]$, $E = \binom{[n]}{2}$ ($\binom{n}{2}$ edges; every vertex has degree $n - 1$).
- **Path graph $P_n$:** $V = [n]$, $E = \{\{i, i + 1\} \mid i \in [n - 1]\}$ ($n - 1$ edges).
- **Cycle graph $C_n$ ($n \ge 3$):** $V = [n]$, $E = \{\{i, (i \bmod n) + 1\} \mid i \in [n]\}$ ($n$ edges; $2$-regular).

Write $G_1 \oplus G_2$ for the **disjoint union** of graphs on disjoint vertex sets. To see how degrees and directions constrain automorphisms, take the undirected $4$-vertex star on $\{0, 1, 2, 3\}$ with edges $\{0, 1\}, \{0, 2\}, \{0, 3\}$. Center $0$ is fixed as the unique vertex of degree $3$, while the three leaves permute arbitrarily, yielding $6$ automorphisms: $\mathrm{Id}, (1, 2), (1, 3), (2, 3), (1, 2, 3), (1, 3, 2)$. Orienting the edges to $(1, 0), (2, 0), (0, 3)$ locks $0$ by `(in = 2, out = 1)` and locks $3$ by `(in = 1, out = 0)`, leaving only $\{\mathrm{Id}, (1, 2)\}$.

## 3. Degree sequences, the handshaking lemma, and ascending Havel–Hakimi

The **degree sequence** of a simple graph $G = (V, E)$ is its tuple of vertex degrees sorted in **ascending order** $d_1 \le d_2 \le \dots \le d_n$. A sequence $(d_1, \dots, d_n) \in \mathbb N_0^n$ is **graphic** (realizable) if some simple graph has it as its degree sequence.

Double counting the incidence pairs $(v, e) \in V \times E$ with $v \in e$ gives the **handshaking lemma**:

$$
\sum_{v \in V} \deg(v) = 2|E|.
$$

Several quick structural checks follow directly:
- $\sum_{i=1}^n d_i$ must be **even** (an even number of odd-degree vertices), and $0 \le d_i \le n - 1$ for every $i$.
- Every connected graph on $n$ vertices has $|E| \ge n - 1$, so connectedness requires $\sum_{i=1}^n d_i \ge 2n - 2$ and (when $n \ge 2$) $d_1 \ge 1$.
- If $\sum_{i=1}^n d_i \ge 2n$, then $|E| \ge |V|$, forcing at least one cycle.

The **Havel–Hakimi algorithm** decides realizability completely and builds a realization whenever one exists:

::: outline Ascending Havel–Hakimi algorithm
1. **Top-down reduction:** Given ascending $(d_1 \le \dots \le d_n)$, reject if $d_1 < 0$ or $d_n > n - 1$, and return $([n], \emptyset)$ if $d_n = 0$. Otherwise delete the rightmost entry $d_n$, subtract $1$ from the $d_n$ entries immediately to its left, re-sort ascending, and repeat.
2. **Bottom-up reconstruction:** Unwind from the all-zero base graph. When restoring vertex $n$ of degree $d_n$, connect it to $d_n$ distinct vertices of $G'$ whose current degrees match the decremented entries $d_{n - d_n} - 1, \dots, d_{n - 1} - 1$.
:::

When several vertices in $G'$ share a target degree, the bottom-up choice is **nondeterministic** and can yield **non-isomorphic** realizations.

**Worked example 1 (realizable with two non-isomorphic realizations):** On $(1, 1, 2, 2, 2)$, top-down reduction gives $(1, 1, 2, 2, 2) \to (1, 1, 1, 1) \to (0, 1, 1) \to (0, 0)$, confirming realizability. Bottom-up: start with isolated vertices $1, 2$; connect $3$ to $2$ for $(0, 1, 1)$; connect $4$ to $1$ for $(1, 1, 1, 1)$ (edges $\{1, 4\}$ and $\{2, 3\}$). Now attach vertex $5$ to two degree-$1$ vertices:
- Joining $5$ to $4$ and $2$ (different edges) produces the connected path $1 - 4 - 5 - 2 - 3 \cong P_5$.
- Joining $5$ to $2$ and $3$ (the same edge) closes a triangle $\{2, 3, 5\}$ disjoint from $\{1, 4\}$, yielding $C_3 \oplus P_2$.

Different component counts certify that $P_5 \not\cong C_3 \oplus P_2$.

**Worked example 2 (even sum that fails):** On $(1, 1, 3, 3)$, the sum is $8$ and every entry lies in $[0, 3]$. Deleting $3$ and decrementing all three remaining entries gives $(0, 0, 2)$; deleting $2$ gives $(-1, -1)$. Thus $(1, 1, 3, 3)$ is not graphic.

## 4. Trees, spanning trees, and BFS/DFS traces

A simple graph $G = (V, E)$ is a **tree** if it is **connected** and **acyclic** (no cycle of length $\ge 3$ using distinct edges). A **forest** is a simple graph whose connected components are all trees. A vertex $u$ in a tree is a **leaf** if $\deg(u) \le 1$, and an **inner vertex** otherwise.

### Spanning trees and tree characterizations

Every finite connected simple graph $G = (V, E)$ has a **spanning tree** $T = (V, E')$ with $E' \subseteq E$. Start from any $s \in V$ with $V_1 = \{s\}$ and $E_1 = \emptyset$. While $V_i \ne V$, connectedness supplies a path from $s \in V_i$ to any $t \in V \setminus V_i$; its first edge $\{u, v\}$ leaving $V_i$ attaches a fresh degree-$1$ vertex $v$ without creating a cycle. By induction on $i \in [|V|]$, $(V_i, E_i)$ is a tree with $|V_i| = |E_i| + 1 = i$, ending at $|E'| = |V| - 1$.

Four conditions are equivalent for any finite simple graph $G = (V, E)$: (1) $G$ is connected and acyclic; (2) every pair of vertices is joined by a **unique** simple path; (3) $G$ is connected and $|E| = |V| - 1$; (4) $G$ is acyclic and $|E| = |V| - 1$ (in a $k$-component forest, $|E| = |V| - k$). Notice that $|E| = |V| - 1$ alone does not suffice ($P_2 \oplus C_3$ has $5$ vertices and $4$ edges). Removing any edge from a tree breaks the unique simple path between its endpoints and leaves exactly two trees.

For any finite tree on $n \ge 2$ vertices with ascending degree sequence $(d_1 \le \dots \le d_n)$, the handshaking lemma gives

$$
\sum_{i=1}^n d_i = 2|E| = 2n - 2.
$$

Furthermore, every tree with $n \ge 2$ has **at least two leaves** ($d_1 = d_2 = 1$): if at most one vertex had degree $1$, then $d_i \ge 2$ for all $i \ge 2$, forcing $2n - 2 = \sum d_i \ge d_1 + 2(n - 1) = d_1 + 2n - 2$ and hence $d_1 = 0$, impossible in a connected graph with $n \ge 2$. Since every $d_i \ge 1$, both $d_1$ and $d_2$ equal $1$.

### Deterministic BFS and DFS spanning trees

Assuming $V \subseteq \mathbb N_0$ and listing discovered vertices in order $u_1, \dots, u_i$ from $u_1 = s$, $V_1 = \{s\}$, $E_1 = \emptyset$, repeat while $(V_i \times (V \setminus V_i)) \cap E \ne \emptyset$:
- **BFS (FIFO queue):** Pick $u_j \in V_i$ with $u_j E \not\subseteq V_i$ and **$j$ minimal** (explores in shortest-path distance order).
- **DFS (LIFO stack):** Pick $u_j \in V_i$ with $u_j E \not\subseteq V_i$ and **$j$ maximal** (follows one branch deeply before backtracking).

Choose $v = \min(u_j E \setminus V_i)$ for deterministic tie-breaking, increment $i := i + 1$, set $u_i := v$, $V_i := V_{i - 1} \cup \{u_i\}$, $E_i := E_{i - 1} \cup \{(u_j, u_i)\}$, and label edge $(u_j, u_i)$ with time $i$.

::: manim ch10_bfs_dfs_havel.mp4 | Queue layers in BFS versus deep dives in DFS
Choosing the earliest active vertex (BFS) explores layer by layer, whereas choosing the latest active vertex (DFS) dives along one path before returning.
:::

The same procedure works on **directed** or **disconnected** graphs, halting once $V_i = s E^*$ to return a spanning tree of the subgraph induced by all vertices reachable from $s$. Replacing $E$ by $E \cup E^\top$ converts a directed graph into its underlying undirected graph.

**Worked trace:** On $V = \{0, 1, 2, 3, 4\}$ and $E = \{\{0, 1\}, \{0, 2\}, \{1, 3\}, \{2, 4\}, \{3, 4\}\}$ starting at $s = 0$ ($u_1 = 0$):

| Step $i$ | BFS active $u_j$ (min $j$) | BFS edge added | DFS active $u_j$ (max $j$) | DFS edge added |
| --- | --- | --- | --- | --- |
| $2$ | $u_1 = 0$ (unvisited $\{1, 2\}$) | $(0, 1)$, $u_2 = 1$ | $u_1 = 0$ (unvisited $\{1, 2\}$) | $(0, 1)$, $u_2 = 1$ |
| $3$ | $u_1 = 0$ (unvisited $\{2\}$) | $(0, 2)$, $u_3 = 2$ | $u_2 = 1$ (unvisited $\{3\}$) | $(1, 3)$, $u_3 = 3$ |
| $4$ | $u_2 = 1$ (unvisited $\{3\}$) | $(1, 3)$, $u_4 = 3$ | $u_3 = 3$ (unvisited $\{4\}$) | $(3, 4)$, $u_4 = 4$ |
| $5$ | $u_3 = 2$ (unvisited $\{4\}$) | $(2, 4)$, $u_5 = 4$ | $u_4 = 4$ (unvisited $\{2\}$) | $(4, 2)$, $u_5 = 2$ |

At step $3$, both searches hold $V_2 = \{u_1 = 0, u_2 = 1\}$; BFS returns to $u_1 = 0$ to finish distance-$1$ neighbors, while DFS continues from $u_2 = 1$ down the branch $1 \to 3 \to 4 \to 2$. In a directed graph where vertex $4$ only had an edge $(4, 0)$ pointing into $0$, neither search from $0$ would ever reach $4$.
