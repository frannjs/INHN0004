Finite combinatorics and graph theory meet through five core methods: modelling allocations by forgetting labels, building recurrences by isolating one element, proving binomial identities by double counting, reading paths and distances from adjacency matrices, and determining graph automorphisms.

## 1. The urn model, modelling functions, and forgetting labels

Before tackling constrained allocations, review the four basic ways to draw $k$ items from a distinguishable set of size $n$ (the **urn model**, classified by whether **repetition** is allowed `±M` and whether **order** matters `±A`):

| Repetition? | Order matters? | What is counted | Count |
| --- | --- | --- | --- |
| Yes (`+M`) | Yes (`+A`) | All functions $f : [k] \to [n]$ ($k$-tuples from $[n]$) | $n^k$ |
| No (`-M`) | Yes (`+A`) | Injective functions $f : [k] \hookrightarrow [n]$ (no repeated entries, $k \le n$) | $\frac{n!}{(n-k)!}$ |
| No (`-M`) | No (`-A`) | $k$-element subsets of $[n]$ ($k \le n$) | $\binom{n}{k} = \frac{n!}{k!(n-k)!}$ |
| Yes (`+M`) | No (`-A`) | $k$-element multisets from $[n]$ (stars and bars) | $\binom{n+k-1}{k}$ |

Notice how the third row follows from the second by **symmetry division**: every $k$-element subset can be written in $k!$ different linear orders, so dividing the $\frac{n!}{(n-k)!}$ ordered injective tuples by $k!$ yields $\binom{n}{k}$. Whenever a counting problem treats groups of $r$ distinct labeled representations as the *same* unlabeled object, dividing by $r$ removes the overcounting—provided every equivalence class has the exact same size $r$.

::: manim ch08_urn.mp4 | Four urn cases from order and repetition
Each choice of whether order matters and whether repetition is allowed maps onto one basic counting model.
:::

Now apply the same label-forgetting lens to general allocation problems by drawing a **function** $f : A \to B$ as a bipartite arrow diagram, where $A$ is the set of objects being placed and $B$ is the set of destinations.

Consider assigning $n = 5$ tasks to $k = 3$ employees so that every employee receives at least one task. Start by giving every task a name ($1, 2, 3, 4, 5$) and every employee a name ($a, b, c$). One valid assignment is the surjective map $1 \mapsto a,\; 2 \mapsto c,\; 3 \mapsto b,\; 4 \mapsto c,\; 5 \mapsto a$. Grouping tasks sent to the same employee gives the ordered tuple of nonempty boxes:

$$
(\{1, 5\},\; \{3\},\; \{2, 4\}).
$$

Ask what survives when an observer can no longer see some of the labels:

1. **Both tasks and employees are distinguishable:** Every distinct surjective function $f : [5] \twoheadrightarrow [3]$ counts separately. Swapping which employee gets $\{1,5\}$ versus $\{2,4\}$ produces a different assignment, and swapping tasks $1$ and $3$ produces a different assignment.
2. **Only tasks are distinguishable (forget employee labels):** Erase the names $a, b, c$ on the three boxes. The ordered tuple $(\{1,5\},\{3\},\{2,4\})$ collapses into the unordered **set partition** $\{\{1,5\},\{3\},\{2,4\}\}$ of $[5]$ into $3$ nonempty blocks. Every such partition corresponds to $k! = 3!$ labeled assignments (one for each way to attach the $3$ employee names to the $3$ distinct blocks). Writing $S_{n,k}$ (the **Stirling number of the second kind**) for the number of partitions of $[n]$ into $k$ nonempty unlabeled blocks, the number of surjective functions $[n] \twoheadrightarrow [k]$ is therefore $k!\, S_{n,k}$.
3. **Only employees are distinguishable (forget task labels):** Erase the IDs $1,2,3,4,5$ inside the boxes, keeping only **how many** tasks land in each named employee's box. The diagram collapses to the ordered load tuple $(2, 1, 2)$—a tuple $(c_1, \dots, c_k) \in \mathbb N^k$ summing to $n$ with $c_i \ge 1$. Placing $k - 1$ dividers into the $n - 1$ gaps between $n$ identical items gives $\binom{n-1}{k-1}$ tuples.
4. **Neither tasks nor employees are distinguishable (forget both):** Erase both the task IDs and the employee names, leaving only the **sorted** tuple of positive block sizes $(1, 2, 2)$—an **integer partition** of $n$ into $k$ positive parts, counted by $P_{n,k}$.

The structural rule behind all four cases:
- **Domain labels** distinguish *which* objects sit in each box (partitioning the **set** $[n]$ versus partitioning the **number** $n$).
- **Codomain labels** distinguish *which* box is which (ordered tuples versus unordered or sorted collections).
- **Side constraints** restrict the allowed maps $f : A \to B$ before you forget any labels: arbitrary maps allow empty boxes; “at least one per destination” requires a surjection; “at most one per destination” requires an injection; and introducing a special extra destination (such as an unassigned pool) adds one more node to the codomain $B$—while keeping track of whether that extra node remains distinguishable from the other destinations even when those other destinations are indistinguishable from one another.

When empty boxes are allowed:
- With **distinguishable** destinations, arbitrary maps from $n$ labeled objects to $k$ destinations give $k^n$, and $n$ identical objects into $k$ named destinations give $\binom{n+k-1}{n}$ (multisets of size $n$ from $[k]$).
- With **indistinguishable** destinations, split by the exact number $j$ of nonempty boxes actually used ($1 \le j \le \min(n,k)$, or $j = 0$ if $n = 0$) and sum the nonempty counts $S_{n,j}$ or $P_{n,j}$ over $j$.

::: manim ch08_multisets.mp4 | Stars and bars for indistinguishable objects
Placing $k-1$ separators among $n$ identical items turns an unlabeled-object allocation into a binary choice of divider positions.
:::

## 2. Building recurrences by isolating one element

When a direct closed-form count is hard to write down, ask: *if I remove one distinguished object—or peel off one layer—what smaller instances of the exact same problem remain?*

Watch this method work on both partition numbers from Section 1:

**1. Set partitions $S_{n,k}$ (partitioning $[n]$ into $k$ nonempty blocks):**
Look at the largest element $n \in [n]$ inside any valid partition of $[n]$ into $k$ nonempty blocks. Exactly one of two disjoint cases happens:
- **Case 1 ($\{n\}$ stands alone as a singleton block):** Removing $\{n\}$ leaves a partition of $[n-1]$ into $k - 1$ nonempty blocks. Every such partition extends uniquely by adding $\{n\}$, giving $S_{n-1, k-1}$ partitions.
- **Case 2 ($n$ shares its block with at least one smaller element):** Removing $n$ leaves a partition of $[n-1]$ into $k$ nonempty blocks. Conversely, starting from any partition of $[n-1]$ into $k$ blocks, there are $k$ distinct blocks that $n$ could join, giving $k\, S_{n-1, k}$ partitions.

Together, with boundary values $S_{n,n} = 1$ and $S_{n,1} = 1$ for $n \ge 1$ (and $S_{0,0} = 1$), this yields

$$
S_{n,k} = S_{n-1, k-1} + k\, S_{n-1, k}.
$$

**2. Integer partitions $P_{n,k}$ (writing $n = c_1 + \dots + c_k$ with $1 \le c_1 \le \dots \le c_k$):**
Because the items are identical, there is no “element $n$” to single out. Instead, inspect the **smallest part $c_1$**:
- **Case 1 ($c_1 = 1$):** Deleting that $1$ leaves a sorted partition of $n - 1$ into $k - 1$ positive parts ($P_{n-1, k-1}$ ways). Putting a $1$ back at the front reverses the step uniquely.
- **Case 2 ($c_1 \ge 2$):** Every part is at least $2$, so subtracting $1$ from **all $k$ parts** leaves $k$ positive parts in sorted order summing to $n - k$ ($P_{n-k, k}$ ways). Adding $1$ to every part reverses the step uniquely.

Together, with $P_{n,n} = 1$, $P_{n,1} = 1$ ($n \ge 1$), and $P_{0,0} = 1$, this gives

$$
P_{n,k} = P_{n-1, k-1} + P_{n-k, k}.
$$

In both derivations, the key verification is **reversibility**: every configuration of size $n$ lands in exactly one case, and every smaller configuration in that case extends back to a known, fixed number of size-$n$ configurations without overcounting or missing any.

## 3. Double-counting proofs for binomial identities

Recall that $\binom{n}{k} = \frac{n!}{k!(n-k)!}$ counts the $k$-element subsets of an $n$-element set $[n]$ (with $\binom{n}{k} = 0$ if $k < 0$ or $k > n$). Because choosing $k$ elements to include is the same as choosing $n - k$ elements to exclude, we immediately have symmetry: $\binom{n}{k} = \binom{n}{n-k}$.

Instead of expanding factorials algebraically, many binomial identities are proved cleanly by **double counting**: define one finite set $\mathcal S$ of combinatorial objects and count $|\mathcal S|$ in two different ways.

::: outline How to write a double-counting proof of $\mathrm{LHS} = \mathrm{RHS}$
1. **Name the set $\mathcal S$:** State precisely what one element of $\mathcal S$ is (for example, a subset together with a chosen member, or a subset of a fixed ground set).
2. **Count $|\mathcal S|$ to obtain the LHS:** Explain a step-by-step construction (or a partition of $\mathcal S$ into disjoint cases) that generates every element of $\mathcal S$ exactly once, yielding the left-hand expression.
3. **Count $|\mathcal S|$ to obtain the RHS:** Give a second construction of the exact same set $\mathcal S$ that yields the right-hand expression.
4. **Conclude:** Since both expressions equal $|\mathcal S|$, they are equal.
:::

**Worked example 1 (Pascal's identity):** Prove $\binom{n}{k} = \binom{n-1}{k-1} + \binom{n-1}{k}$ for $1 \le k \le n$.
- Let $\mathcal S$ be the set of all $k$-element subsets of $[n]$. By definition, $|\mathcal S| = \binom{n}{k}$.
- On the other hand, split $\mathcal S$ into two disjoint parts according to whether the element $n$ belongs to the subset $A \in \mathcal S$:
  - Subsets with $n \in A$ are formed by choosing the remaining $k - 1$ elements from $[n-1]$, giving $\binom{n-1}{k-1}$ subsets.
  - Subsets with $n \notin A$ choose all $k$ elements from $[n-1]$, giving $\binom{n-1}{k}$ subsets.
- Summing the two disjoint cases gives $|\mathcal S| = \binom{n-1}{k-1} + \binom{n-1}{k}$.

**Worked example 2 (Committee and captain):** Prove $k\binom{n}{k} = n\binom{n-1}{k-1}$ for $1 \le k \le n$.
- Let $\mathcal S = \{(T, c) \mid T \subseteq [n],\; |T| = k,\; c \in T\}$ be the set of $k$-person committees with one designated captain.
- **Way 1 (committee first):** Choose the $k$-element subset $T \subseteq [n]$ in $\binom{n}{k}$ ways, then pick its captain $c \in T$ in $k$ ways, giving $k\binom{n}{k}$.
- **Way 2 (captain first):** Choose the captain $c \in [n]$ in $n$ ways, then choose the remaining $k - 1$ committee members from $[n] \setminus \{c\}$ in $\binom{n-1}{k-1}$ ways, giving $n\binom{n-1}{k-1}$.

Notice what made both proofs work: the two sides were never manipulated algebraically—we simply read the two expressions as two different orders (or case splits) for building the same object.

## 4. Directed graphs, paths, distance, and adjacency matrices

A finite **directed graph** $G = (V, E)$ is a vertex set $V$ together with an endorelation $E \subseteq V \times V$. After fixing an enumeration $V = [n]$, $E$ is stored as its $n \times n$ **adjacency matrix** $A = (a_{i,j})$ with $a_{i,j} = 1$ if $(i,j) \in E$ and $a_{i,j} = 0$ otherwise.

A **(directed) path of length $\ell$** from $s$ to $t$ is a vertex sequence $(v_0, v_1, \dots, v_\ell) \in V^{\ell+1}$ with $v_0 = s$, $v_\ell = t$, and $(v_i, v_{i+1}) \in E$ for every $0 \le i < \ell$. A single vertex $(v_0)$ is a path of length $0$. A path is **simple** if all $v_i$ are pairwise distinct.

The **distance** $d(u, v)$ is the minimum number of steps needed to travel from $u$ to $v$:

$$
d(u, v) = \min\bigl(\{k \in \mathbb N_0 \mid (u, v) \in E^k\} \cup \{\infty\}\bigr),
$$

with $d(u, v) = \infty$ when no directed path from $u$ to $v$ exists. In directed graphs, $d(u, v)$ and $d(v, u)$ can differ; on a finite graph with $|V| = n$, any shortest path is simple and therefore visits at most $n$ vertices (at most $n - 1$ edges), so either $d(u, v) < n$ or $d(u, v) = \infty$.

Under **Boolean matrix multiplication**,

$$
(A \cdot B)_{s,t} = \max_{x \in [n]} (a_{s,x} \cdot b_{x,t}),
$$

the matrix power $A^k$ represents $E^k$: entry $(A^k)_{s,t} = 1$ iff there is a directed path of exact length $k$ from $s$ to $t$ (with $A^0 = I$, the identity matrix representing $\mathrm{Id}_V$).

To compute reachability $E^* = \bigcup_{k=0}^{n-1} E^k$ without forming $n$ separate powers and taking their union, add the identity first: the matrix $I + A$ (using $\max$ as addition) represents $\mathrm{Id}_V \cup E$ (paths of length $0$ or $1$). Multiplying $(I + A)$ by itself lets every path either stay put along an identity loop or take an edge, so $(I + A)^m$ represents $E^{\le m}$—all pairs reachable in **at most $m$** steps. By **repeated squaring**,

$$
(I + A)^1 \;\longrightarrow\; (I + A)^2 \;\longrightarrow\; (I + A)^4 \;\longrightarrow\; (I + A)^8 \;\longrightarrow\; \dots
$$

doubles the step bound at each multiplication. Once the exponent reaches at least $n - 1$, we have $(I + A)^m = E^*$ in only $\lceil \log_2(n - 1) \rceil$ matrix multiplications.

Notice what makes $A^0 = I$ the identity matrix for Boolean multiplication: algebraically, $A^0$ represents $0$-step paths (each vertex reaches itself and no other vertex) and satisfies $A^0 \cdot A = A \cdot A^0 = A$. Whenever you replace $(\max, \cdot)$ by a different pair of scalar operations on adjacency matrices, checking what a $0$-step path means—and verifying $A^0 \cdot A = A \cdot A^0 = A$ under the new rule—determines the right $A^0$.

## 5. Graph isomorphisms and automorphisms

Two directed graphs $G = (V_G, E_G)$ and $H = (V_H, E_H)$ are **isomorphic** ($G \cong H$) if there exists a bijection $\beta : V_G \to V_H$ that preserves edges in both directions:

$$
\forall u, v \in V_G : \quad (u, v) \in E_G \;\iff\; (\beta(u), \beta(v)) \in E_H.
$$

For **simple (undirected)** graphs, edges are unordered pairs, so the condition reads $\{u, v\} \in E_G \iff \{\beta(u), \beta(v)\} \in E_H$. An **automorphism** of $G$ is an isomorphism $\alpha : V \to V$ from $G$ to itself—a relabeling of the vertices that leaves the edge relation completely unchanged (a **symmetry** of $G$).

By induction on $k \in \mathbb N_0$, any isomorphism $\beta : G \to H$ also preserves $k$-step reachability:

$$
(u, v) \in E_G^k \;\iff\; (\beta(u), \beta(v)) \in E_H^k.
$$

Consequently, every automorphism $\alpha$ must preserve **structural invariants**:
- **Vertex degrees:** $\deg(\alpha(v)) = \deg(v)$ in undirected graphs; in directed graphs, $\alpha$ must separately preserve both out-degree $|vE|$ and in-degree $|Ev|$ (and self-loops).
- **Distances and paths:** $d(\alpha(u), \alpha(v)) = d(u, v)$, and vertices at distance $k$ from $v$ must map to vertices at distance $k$ from $\alpha(v)$.
- **Induced subgraphs:** For any vertex subset $U \subseteq V$, the **induced subgraph** $G[U] = (U, E \cap (U \times U))$ keeps only vertices in $U$ and all edges of $G$ whose endpoints both lie in $U$. Restricting an automorphism $\alpha$ to $U$ yields an isomorphism from $G[U]$ to $G[\alpha(U)]$. For instance, a vertex sitting on a triangle must map to a vertex sitting on a triangle.

**Worked example (symmetries of a regular $6$-cycle):** Let $G$ be the undirected $6$-cycle on $\mathbb Z_6 = \{0,1,2,3,4,5\}$ with edges $\{0,1\},\{1,2\},\{2,3\},\{3,4\},\{4,5\},\{5,0\}$. How do we find *all* automorphisms systematically without guessing?
1. **Choose the image of one vertex:** Every vertex looks identical by symmetry, so $\alpha(0)$ can be any of the $6$ vertices in $\mathbb Z_6$.
2. **Constrain its neighbors:** Because $\{0,1\} \in E$, $\alpha(1)$ must be adjacent to $\alpha(0)$, leaving only **two** choices: $\alpha(0) + 1 \pmod 6$ (clockwise) or $\alpha(0) - 1 \pmod 6$ (counterclockwise).
3. **Propagate around the graph:** Once $\alpha(0)$ and $\alpha(1)$ are fixed, vertex $2$ is the *unique* remaining neighbor of $1$ other than $0$, so $\alpha(2)$ is completely forced; then $\alpha(3), \alpha(4), \alpha(5)$ are forced one by one.

Thus there are at most $6 \cdot 2 = 12$ automorphisms—and every one of those $12$ choices preserves all $6$ edges:
- When $\alpha(1) \equiv_6 \alpha(0) + 1$, cyclic order is preserved: these are the $6$ rotations $\rho^k$ generated by $\rho = (0,1,2,3,4,5)$.
- When $\alpha(1) \equiv_6 \alpha(0) - 1$, cyclic order is reversed: these are the $6$ reflections, such as $\sigma = (0,5)(1,4)(2,3)$ (and every reflection equals $\rho^k \circ \sigma$ for some $k$).

Notice two general facts illustrated by this example:
- **Composition:** The automorphisms of any graph form a closed system under function composition $\circ$ and inversion (the identity is always an automorphism, and composing or inverting symmetries yields another symmetry). Often just one or two basic automorphisms generate all the rest by repeated composition.
- **Directed vs. undirected:** Turning the undirected $6$-cycle into a directed “clock” $0 \to 1 \to 2 \to 3 \to 4 \to 5 \to 0$ breaks the second choice at step 2: since $(0,1) \in E$ while $(1,0) \notin E$, $\alpha(1)$ *must* be the outgoing successor $\alpha(0) + 1 \pmod 6$, eliminating all reflections and leaving only the $6$ rotations. Whenever you analyze a directed graph, check both the **in-degree** and **out-degree** of every vertex first—vertices with unique `(in-deg, out-deg)` pairs are immediately locked in place.
