Graph complements, vertex colourings, Eulerian and Hamiltonian cycles, Euler's planar formula, and prime divisibility connect extremal graph arguments with elementary number theory.

## 1. Pigeonhole degrees and complement graphs

In any simple graph $G = (V, E)$ with $n \ge 2$ vertices, degrees lie in $\{0, 1, \dots, n - 1\}$. Because an isolated vertex ($\deg = 0$) and a universal vertex ($\deg = n - 1$) cannot coexist, at most $n - 1$ distinct degree values occur among $n$ vertices, so at least two vertices share the same degree.

The **complement graph** $\overline{G} = (V, \binom{V}{2} \setminus E)$ exchanges edges and non-edges, so $\deg_{\overline{G}}(v) = (n - 1) - \deg_G(v)$. Three consequences:
1. **Realizations and complements:** For $(1,2,2,2,3)$, there are two non-isomorphic realizations (a $4$-cycle plus a leaf, and a triangle plus a $2$-edge arm), and each is the complement of the other.
2. **Disconnected $G \implies$ connected $\overline{G}$:** Take any $u, v \in V$. If $u, v$ lie in different components of $G$, then $\{u,v\} \notin E$, so $\{u,v\} \in \overline{E}$ connects them directly. If they lie in the same component of $G$, pick any $w$ in another component of $G$: neither $\{u,w\}$ nor $\{w,v\}$ lies in $E$, so $u - w - v$ connects them in $\overline{G}$.
3. **Self-complementary parity ($G \cong \overline{G}$):** Since $|E| = |\overline{E}|$ and $|E| + |\overline{E}| = \binom{n}{2}$, we need $|E| = \frac{n(n-1)}{4} \in \mathbb N_0$, forcing $n \bmod 4 \in \{0, 1\}$. Examples: $P_4$ for $n = 4$ and $C_5$ for $n = 5$.

## 2. Vertex colourings, conflict scheduling, and edge bounds

A proper **$k$-colouring** assigns each vertex a colour in $[k]$ with no monochrome edge; the **chromatic number** $\chi(G)$ is the minimum such $k$.

::: outline Bounding $\chi(G)$
1. **Lower bounds:** An edge forces $\chi \ge 2$; an odd cycle forces $\chi \ge 3$; a clique $K_r$ forces $\chi \ge r$.
2. **2-colourability:** $\chi(G) \le 2 \iff G$ is bipartite $\iff G$ contains no odd cycle (giving $\chi(M_{m,n}) = 2$ for $mn \ge 2$ and $\chi(Q_n) = 2$ for $n \ge 1$ by coordinate-sum parity; single-vertex $M_{1,1}$ and $Q_0$ have $\chi = 1$).
3. **Upper bounds:** Greedy colouring gives $\chi(G) \le 1 + \Delta(G)$. Moreover, in an optimal $\chi(G)$-colouring, every pair of distinct colour classes must be joined by at least one edge (otherwise those two classes could be merged), forcing $|E| \ge \binom{\chi(G)}{2}$. Contrapositively, if $|E| < \binom{k+1}{2}$, then $\chi(G) \le k$ (for example, any graph with $|E| < \binom{5}{2} = 10$ is $4$-colourable regardless of planarity).
4. **Planar conflict scheduling:** Join two tasks by an edge whenever they conflict; minimum slots equal $\chi(G)$, and any planar conflict graph is $4$-colourable by the Four Colour Theorem.
:::

**Counting proper $k$-colourings of a tree (or path $P_n$):** Choose any colour for the root ($k$ choices), then colour each child differently from its parent ($k - 1$ choices per remaining vertex), giving $k(k - 1)^{n - 1}$ proper $k$-colourings.

## 3. Eulerian vs. Hamiltonian cycles

Two definitions govern traversal questions:
- **Eulerian cycle:** Visits every edge once and every vertex at least once ($V = \{v_0, \dots, v_\ell\}$). An undirected graph is Eulerian **iff it is connected and every vertex has even degree**—isolated vertices preclude an Eulerian cycle whenever $|V| \ge 2$. (For directed graphs: strongly connected and $|Ev| = |vE|$ at every vertex.)
- **Singleton empty-tour convention ($|V| = 1$):** A $1$-vertex graph ($P_1, K_1, B_0, M_{1,1}, Q_0$) is both Eulerian and Hamiltonian via the empty cycle.

::: manim ch11_euler_splice.mp4 | Splicing closed trails into an Eulerian cycle
In a connected graph where every vertex has even degree, any closed trail missing unused edges can be spliced with another closed trail at a shared vertex.
:::

Standard graph families:
- **$K_n$:** Eulerian iff $n$ is odd; Hamiltonian iff $n \ne 2$ ($n = 1$ or $n \ge 3$).
- **$P_n$:** Eulerian and Hamiltonian only for $n = 1$ (leaves block cycles for $n \ge 2$).
- **$C_n$ ($n \ge 3$):** Both Eulerian and Hamiltonian for all $n \ge 3$ (a graph has a single cycle that is both Eulerian and Hamiltonian iff $G \cong C_n$ for $n \ge 3$, or $K_1$).
- **$K_{m,n}$:** Eulerian iff $m, n$ are both even (or $m=1, n=0$); Hamiltonian iff $m = n \ge 2$ (bipartite graphs alternate colour classes on each step, so unequal part sizes or odd total vertex count rule out Hamiltonian cycles).
- **Hypercube $Q_n$:** Eulerian iff $n$ is even (every vertex has degree $n$); Hamiltonian for $n = 0$ and all $n \ge 2$ via reflected binary Gray codes.
- **$(n-2)$-regular simple graph (even $n \ge 2$):** Complement of $\frac{n}{2}$ disjoint edges ($\frac{n}{2} P_2$); unique up to isomorphism with $\chi = n/2$.

## 4. Planarity, generalized Euler's formula, and mixed face counts

For any planar drawing of a graph with $k$ connected components and $|F|$ faces (including the single unbounded outer face, so inner faces $= |F| - 1$), **generalized Euler's formula** states:

$$
|V| - |E| + |F| = 1 + k \qquad (\text{connected } k = 1 \implies |V| - |E| + |F| = 2).
$$

::: manim ch11_euler_planar_gray.mp4 | Counting vertices, edges, and faces with Euler's formula
Each edge splitting a face raises $|E|$ and $|F|$ by $1$, keeping $|V| - |E| + |F| = 1 + k$ invariant.
:::

Four planar applications:
1. **Planar edge bounds ($|V| \ge 3$, simple planar):** Every face boundary has length $\ge 3$, so $2|E| = \sum_f \mathrm{len}(f) \ge 3|F|$, giving $|E| \le 3|V| - 6$. If triangle-free (e.g. bipartite), every face has length $\ge 4$, giving $|E| \le 2|V| - 4$.
2. **Kuratowski's theorem ($K_5$ and $K_{3,3}$) as a degree-count certificate:** A simple graph is planar iff it contains no subdivision of $K_5$ (requires $\ge 5$ vertices of degree $\ge 4$) or $K_{3,3}$ (requires $\ge 6$ vertices of degree $\ge 3$). Any graph with fewer than $5$ vertices of degree $\ge 4$ and fewer than $6$ vertices of degree $\ge 3$ is planar without constructing an embedding.
3. **Mixed face-length and regular planar systems:** Combine vertex handshaking ($2|E| = \sum_v \deg(v)$), face handshaking ($2|E| = \sum_f \mathrm{len}(f)$), and $|V| - |E| + |F| = 2$. For example, in a connected $3$-regular planar graph whose faces are only $4$-gons ($f_4$) and $6$-gons ($f_6$), substituting $3|V| = 2|E|$ and $4f_4 + 6f_6 = 2|E|$ into $6|V| - 6|E| + 6|F| = 12$ yields $6(f_4 + f_6) - (4f_4 + 6f_6) = 12 \implies 2 f_4 = 12 \implies f_4 = 6$ independently of $f_6$. The same substitution proves that in any connected planar graph with every $\deg(v) \ge 3$, at least one face has length $\le 5$ (otherwise $2|E| \ge 3|V|$ and $2|E| \ge 6|F|$ force $|V| - |E| + |F| \le 0 < 2$).
4. **Disk slicing ($n$ rim points, general position):** Every $4$ rim points determine $1$ interior crossing, giving $|V| = n + \binom{n}{4}$, $|E| = \binom{n}{2} + 2\binom{n}{4}$ (the $\binom{n}{2}$ rim arcs and initial chords, with each interior crossing adding $2$ edges), and interior regions $|F| - 1 = |E| - |V| + 1 = 1 + \binom{n}{2} + \binom{n}{4}$.

## 5. Primes, divisibility, and the sieve

Write $a \mid b \iff \exists k \in \mathbb Z : b = ak$. An integer $p \in \mathbb N$ with $p > 1$ is **prime** if its only positive divisors are $1$ and $p$.
- **Minimal divisor and $\sqrt{n}$ test ($n \ge 2$):** For any $n \ge 2$, the least divisor $p > 1$ of $n$ is prime (if $p = ab$ with $1 < a < p$, then $a \mid n$ contradicts minimality). If $n$ is composite ($n = pq$ with $q \ge p$), then $p \le \sqrt{n}$. The hypothesis $n \ge 2$ is necessary: $1$ has no prime divisor $\le \sqrt{1}$, yet $1$ is not prime.
- **At most $\log_2 n$ distinct prime divisors:** If $p_1 < \dots < p_k$ are distinct prime divisors of $n \ge 1$, each $p_i \ge 2$, so $n \ge p_1\cdots p_k \ge 2^k \implies k \le \log_2 n$.
- **Sieve of Eratosthenes ($2 \dots N$):** Initialize $C := \{2, \dots, N\}$; while $\min C \le \sqrt{N}$, take $p := \min C$, record $p$ as prime, and remove all multiples $C := C \setminus p\mathbb Z$; every remaining element of $C$ is prime.
- **Euclid's theorem:** Given primes $p_1, \dots, p_k$, the integer $M = p_1\cdots p_k + 1 > 1$ has a prime divisor $q$; no $p_i$ divides $M$ (else $p_i \mid 1$), so $q$ is a new prime—even when $M$ itself is composite ($2\cdot 3\cdot 5\cdot 7\cdot 11\cdot 13 + 1 = 30031 = 59 \cdot 509$).
