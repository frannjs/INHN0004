Standard graph families, complement graphs, vertex colourings, Eulerian and Hamiltonian cycles, Euler's polyhedron formula, and prime factorization connect extremal graph reasoning with elementary number theory.

## 1. Standard graph families, degrees, and complement graphs

A simple graph is **$k$-regular** if $\deg(v) = k$ for every $v \in V$. Given two graphs $G_1 = (V_1, E_1)$ and $G_2 = (V_2, E_2)$, their **Cartesian product** $G_1 \square G_2$ has vertex set $V_1 \times V_2$, with $(u_1, u_2)$ and $(v_1, v_2)$ joined by an edge iff either $u_1 = v_1$ and $\{u_2, v_2\} \in E_2$, or $u_2 = v_2$ and $\{u_1, v_1\} \in E_1$. Seven standard families appear throughout graph theory:

| Family | Vertex set $V$ and edge rule | $|V|$ | $|E|$ | Vertex degrees |
| --- | --- | --- | --- | --- |
| $K_n$ | $[n]$, all pairs $\binom{[n]}{2}$ | $n$ | $\binom{n}{2}$ | $(n - 1)$-regular |
| $P_n$ | $[n]$, consecutive $\{i, i + 1\}$ | $n$ | $n - 1$ | $0$ ($n = 1$); two $1$s, $n - 2$ twos ($n \ge 2$) |
| $C_n$ ($n \ge 3$) | $[n]$, consecutive plus $\{n, 1\}$ | $n$ | $n$ | $2$-regular |
| $K_{m,n}$ | $[m] \uplus ([m + n] \setminus [m])$, all cross-edges | $m + n$ | $mn$ | $m$ of deg $n$, $n$ of deg $m$ |
| $M_{m,n}$ | $[m] \times [n]$, $|i - k| + |j - \ell| = 1$ ($P_m \square P_n$) | $mn$ | $(m - 1)n + m(n - 1)$ | $2$ (corners), $3$ (sides), $4$ (interior) ($m, n \ge 2$) |
| $Q_d$ ($d \ge 0$) | $\{0, 1\}^d$, differing in $1$ bit ($Q_{d+1} \cong P_2 \square Q_d$) | $2^d$ | $d\, 2^{d - 1}$ | $d$-regular ($Q_0 = (\{\varepsilon\}, \emptyset)$) |
| $B_h$ ($h \ge 0$) | $\{0, 1\}^{\le h}$, edges $\{u, ux\}$ ($|u| < h$, $x \in \{0, 1\}$) | $2^{h + 1} - 1$ | $2^{h + 1} - 2$ | $0$ ($h = 0$); root $2$, $2^h$ leaves $1$, rest $3$ |

In any simple graph on $n$ vertices, every vertex satisfies $0 \le \deg(v) \le n - 1$, tightening to $1 \le \deg(v) \le n - 1$ when $G$ is connected with $n \ge 2$.

### Complement graphs

For a simple graph $G = (V, E)$, its **complement graph** swaps edges and non-edges on the same vertex set:

$$
\overline{G} = \left(V,\; \binom{V}{2} \setminus E\right).
$$

Three identities follow directly from the definition:
- **Involution:** $\overline{\overline{G}} = G$.
- **Edge partition:** $|E| + |\overline{E}| = \binom{n}{2} = \frac{n(n - 1)}{2}$.
- **Complementary degrees:** $\deg_{\overline{G}}(v) = (n - 1) - \deg_G(v)$, so if $G$ has ascending degree sequence $(d_1 \le \dots \le d_n)$, then $\overline{G}$ has ascending degree sequence $((n - 1) - d_n, \dots, (n - 1) - d_1)$. Thus a sequence is graphic iff its complementary sequence is graphic.

**Worked example:** For $P_3$ on $\{1, 2, 3\}$ (edges $\{1, 2\}, \{2, 3\}$, degrees $(1, 1, 2)$), the complement $\overline{P_3}$ keeps only $\{1, 3\}$ and isolates $2$, giving $P_2 \oplus P_1$ with degrees $(0, 1, 1)$ and $|E| + |\overline{E}| = 2 + 1 = 3 = \binom{3}{2}$. Likewise, $\overline{K_3}$ is edgeless with degrees $(0, 0, 0)$. A graph with $G \cong \overline{G}$ is **self-complementary** ($K_1$ is the trivial $1$-vertex case).

## 2. Vertex colourings and conflict scheduling

A **(node) colouring** of a simple graph $G = (V, E)$ is a map $c : V \to \mathbb N$ such that $c(u) \ne c(w)$ for every $\{u, w\} \in E$ (equivalently, $G / {\equiv_c}$ has no loops). A graph is **$k$-colourable** if $|c(V)| \le k$ for some colouring $c$, and its **chromatic number** is

$$
\chi(G) = \min\bigl\{|c(V)| \;\big|\; c : V \to \mathbb N \text{ is a colouring of } G\bigr\}.
$$

### Modelling conflicts

Symmetric, irreflexive conflicts—such as scheduling lectures that share students, or allocating registers to simultaneously live variables—translate directly into vertex colourings: vertices represent tasks, edges join conflicting pairs, and each colour class is one conflict-free slot, so minimum slots equal $\chi(G)$. For example, if Student A takes $L_1, L_2$, Student B takes $L_1, L_3$, and Student C takes $L_2, L_4$, the conflict graph is the path $L_3 - L_1 - L_2 - L_4$; an edge forces $\chi \ge 2$, and slots $\{L_1, L_4\}$ and $\{L_2, L_3\}$ achieve $2$.

### Criteria for determining $\chi(G)$

To prove $\chi(G) = k$, match a **lower bound** ($\chi(G) \ge k$) with an explicit valid **$k$-colouring** ($\chi(G) \le k$):
- **Standard values:** $\chi(G) = 1$ iff $V \ne \emptyset$ and $E = \emptyset$; $\chi(K_n) = n$; $\chi(K_{m,n}) = 2$ ($m, n \ge 1$); $\chi(C_{2k}) = 2$ ($k \ge 2$); $\chi(C_{2k + 1}) = 3$ ($k \ge 1$).
- **Subgraph monotonicity:** If $H$ is a subgraph of $G$, then $\chi(H) \le \chi(G)$. Thus a $K_r$ subgraph forces $\chi(G) \ge r$ and any odd cycle forces $\chi(G) \ge 3$.
- **Characterization of $2$-colourability:** $\chi(G) \le 2$ iff $G$ is **bipartite** ($V = A \uplus B$ with all edges between $A$ and $B$) iff **every cycle in $G$ has even length**. Colours alternate along any cycle (necessity); conversely, colouring each component by parity of distance from a spanning-tree root succeeds whenever no odd cycle exists.
- **Upper bounds:** $\chi(G) \le |V|$ and the **greedy bound** $\chi(G) \le 1 + \max_{v \in V} \deg(v)$. By the **Four Colour Theorem**, every **planar** simple graph satisfies $\chi(G) \le 4$: drawing a conflict graph without crossings immediately guarantees a schedule with at most $4$ slots.

## 3. Eulerian and Hamiltonian cycles

Let $G = (V, E)$ be a simple graph with $|V| \ge 2$, and let $\zeta = (v_0, \dots, v_\ell)$ ($v_0 = v_\ell$) be a cycle visiting **every vertex at least once** ($V = \{v_0, \dots, v_\ell\}$):
- $\zeta$ is an **Eulerian cycle** if it uses every edge in $E$ **exactly once** ($\ell = |E|$).
- $\zeta$ is a **Hamiltonian cycle** if it visits every vertex **exactly once** before returning to $v_0$ ($\ell = |V|$, so $\zeta$ is a simple cycle).

For $|V| = 1$, the **empty cycle** $()$ counts as both Eulerian and Hamiltonian. Requiring $V = \{v_0, \dots, v_\ell\}$ when $|V| \ge 2$ implies that an isolated vertex forbids both an Eulerian cycle and a Hamiltonian cycle.

Compare three small examples: a **bowtie** (two triangles sharing one vertex $a$) is Eulerian but not Hamiltonian (any tour must pass through $a$ twice); **$C_4$ with one diagonal** is Hamiltonian around the outer $4$-cycle but not Eulerian (two vertices have degree $3$); attaching a pendant leaf to the bowtie rules out both.

### Eulerian characterization

A finite simple graph $G = (V, E)$ has an Eulerian cycle **iff $G$ is connected and every vertex has even degree** ($\deg(v) \equiv_2 0$). Necessity holds because $\zeta$ visits every vertex (connectedness) and enters and leaves each vertex the same number of times (even degrees). For sufficiency, walking along unused edges from any vertex can only terminate back at the start; deleting that closed trail preserves even degrees everywhere, and connectedness guarantees an unused edge touching the current tour so a second closed trail can be **spliced** in until all edges are exhausted (Hierholzer's algorithm).

::: manim ch11_euler_splice.mp4 | Splicing closed trails into an Eulerian cycle
In a connected even-degree graph, any closed trail missing unused edges shares a vertex with an unused closed trail and absorbs it by splicing.
:::

For **directed** finite graphs, an Eulerian cycle exists **iff $G$ is strongly connected and $|vE| = |Ev|$ for every $v \in V$**.

### Tools for Hamiltonian cycles

Deciding whether a graph is Hamiltonian is NP-complete, so arguments combine necessary obstructions with sufficient criteria:
- **Obstructions ($|V| \ge 3$):** $G$ must be connected with $\deg(v) \ge 2$ for every $v$ (a leaf blocks any cycle).
- **Sufficient criteria ($|V| \ge 3$):** **Dirac's lemma** guarantees a Hamiltonian cycle if $\deg(v) \ge |V| / 2$ for all $v \in V$; **Ore's lemma** guarantees one if $\deg(v) + \deg(w) \ge |V|$ for every non-adjacent pair $v \ne w$.
- **Cartesian products:** If $G_1$ and $G_2$ each have a Hamiltonian (respectively Eulerian) cycle, then $G_1 \square G_2$ does as well.
- **Reflected binary (Gray) codes:** Start at $d = 1$ with $(0, 1)$. To pass from $d$ to $d + 1$, prefix `0` to the $d$-bit list followed by `1` prefixed to the *reversed* $d$-bit list (giving `00, 01, 11, 10` for $d = 2$, and `000, 001, 011, 010, 110, 111, 101, 100` for $d = 3$). Consecutive words—as well as the last and first—differ in exactly one bit.

## 4. Planarity, Euler's polyhedron formula, and Kuratowski's theorem

A simple graph is **planar** if it can be drawn in $\mathbb R^2$ with distinct vertices and non-crossing curves meeting only at common endpoints (equivalently, by **Wagner–Fáry**, straight line segments). Any planar embedding partitions $\mathbb R^2$ into **faces** $F$, including the single **unbounded outer face** (so inner faces $= |F| - 1$).

### Euler's polyhedron formula (EPF)

For every planar embedding of a finite planar graph $G = (V, E)$ with $k$ connected components,

$$
|F| - |E| + |V| = k + 1.
$$

For connected graphs ($k = 1$), $|F| - |E| + |V| = 2$. Prove the connected case by induction on $n = |E| - |V| + 1 \in \mathbb N_0$: when $n = 0$, $G$ is a tree with $|F| = 1$, giving $1 - (|V| - 1) + |V| = 2$; when $n \ge 1$, removing one edge from a simple cycle preserves connectivity and merges two faces into one, lowering both $|E|$ and $|F|$ by $1$ so the induction assumption applies. For $k > 1$ components sharing one outer face, summing $|F_i| - 1 - |E_i| + |V_i| = 1$ across components and adding $1$ for the shared outer face gives $|F| - |E| + |V| = 1 + k$.

::: manim ch11_euler_planar_gray.mp4 | Counting vertices, edges, and faces with Euler's formula
Each edge splitting a face raises $|E|$ and $|F|$ by $1$, keeping $|F| - |E| + |V| = k + 1$ invariant across every embedding.
:::

Verify EPF on three embeddings: $K_4$ embedded as a triangle with one interior vertex ($|V| = 4, |E| = 6, |F| = 4 \implies 4 - 6 + 4 = 2$); the cube $Q_3$ as two nested squares ($|V| = 8, |E| = 12, |F| = 6 \implies 6 - 12 + 8 = 2$); and disconnected $K_4 \oplus C_3$ ($k = 2$: $|V| = 7, |E| = 9, |F| = 5 \implies 5 - 9 + 7 = 3 = k + 1$).

### Edge bounds, $K_5$, $K_{3,3}$, and Kuratowski's theorem

Let $E' \subseteq E$ be the boundary edges separating two faces. Double counting gives $\sum_{f \in F} |f| = 2|E'| \le 2|E|$. If every face has boundary length at least $d \ge 3$, then $d|F| \le 2|E|$; substituting $|F| \le \frac{2}{d}|E|$ into $2 \le |F| - |E| + |V|$ gives

$$
|E| \le \frac{d}{d - 2}(|V| - 2).
$$

For simple planar graphs with $|V| \ge 3$: taking $d = 3$ yields $|E| \le 3|V| - 6$ (ruling out $K_5$, where $10 > 9$), and for triangle-free (including bipartite) planar graphs, $d = 4$ yields $|E| \le 2|V| - 4$ (ruling out $K_{3,3}$, where $9 > 8$). Satisfying $|E| \le 3|V| - 6$ is necessary but not sufficient ($K_5 \oplus P_1$ satisfies $10 \le 12$ yet contains $K_5$). Exact characterizations are **Kuratowski's theorem** (planar iff no subgraph is a **subdivision** of $K_5$ or $K_{3,3}$) and **Wagner's theorem** (planar iff neither $K_5$ nor $K_{3,3}$ is a **minor**, formed by deleting edges/isolated vertices and contracting edges).

## 5. Divisibility, prime numbers, and unique factorization

For $a, b \in \mathbb Z$, write $a \mid b$ iff $b \in a\mathbb Z = \{ka \mid k \in \mathbb Z\}$. On $\mathbb N_0$, divisibility is a complete lattice with least element $1$ and greatest element $0$, where $\gcd(a, b) = \inf^{\mid}\{|a|, |b|\}$ and $\operatorname{lcm}(a, b) = \sup^{\mid}\{|a|, |b|\}$; $a$ and $b$ are **coprime** if $\gcd(a, b) = 1$.

The **prime numbers** are $\mathbb P = \{p \in \mathbb N_{\ge 2} \mid \forall d \in \mathbb N : d \mid p \implies d \in \{1, p\}\}$, the minimal elements of $\mathbb N_{\ge 2}$ under divisibility. Integers in $\mathbb N \setminus (\mathbb P \cup \{1\})$ are **composite**; $0$ and $1$ are neither prime nor composite.

By the **Fundamental Theorem of Arithmetic**, every $n \in \mathbb N$ has a unique prime factorization (up to order):

$$
n = \prod_{p \in \mathbb P} p^{\nu_p(n)}, \qquad \nu_p(n) = \max\{k \in \mathbb N_0 \mid p^k \mid n\}
$$

where $\nu_p(n)$ is the **$p$-adic order** of $n$ (setting $\nu_p(0) = \infty$, and $1$ as the empty product). Thus $a \mid b$ iff $\nu_p(a) \le \nu_p(b)$ for every $p \in \mathbb P$, and for $a, b \in \mathbb N$:

$$
\gcd(a, b) = \prod_{p \in \mathbb P} p^{\min\{\nu_p(a),\, \nu_p(b)\}}, \qquad \operatorname{lcm}(a, b) = \prod_{p \in \mathbb P} p^{\max\{\nu_p(a),\, \nu_p(b)\}}, \qquad \gcd(a, b)\operatorname{lcm}(a, b) = ab.
$$

For example, $360 = 2^3 \cdot 3^2 \cdot 5$ and $126 = 2 \cdot 3^2 \cdot 7$ yield $\gcd(360, 126) = 2 \cdot 3^2 = 18$ and $\operatorname{lcm}(360, 126) = 2^3 \cdot 3^2 \cdot 5 \cdot 7 = 2520$.

By **Euclid's theorem**, $|\mathbb P| = |\mathbb N|$: given any finite list $\{p_1, \dots, p_m\} \subseteq \mathbb P$, the integer $N = p_1 \cdots p_m + 1 \ge 3$ leaves remainder $1$ upon division by each $p_i$, so any prime divisor of $N$ must lie outside $\{p_1, \dots, p_m\}$.
