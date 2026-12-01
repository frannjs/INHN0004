Binary relations represent connections between sets as directed graphs and $0/1$ matrices that combine via transpose, relational product, and closure; mathematical induction provides the formal proof method for recursively defined sequences, sums, finite-set properties, and recursive algorithms.

## 1. Binary relations, transposes, and relational products

A **binary relation** between sets $A$ and $B$ is a subset $R \subseteq A \times B$. We write $aRb$ for $(a,b) \in R$ and $a \not R b$ for $(a,b) \notin R$. When $A = B$, $R \subseteq A \times A$ is an **endorelation** (or homogeneous relation) on $A$.

Every binary relation $R \subseteq A \times B$ defines two neighborhood sets depending on which endpoint is fixed:
- **Successors of $a \in A$:** $aR \coloneqq \{b \in B \mid (a,b) \in R\}$, lifted to $X \subseteq A$ as $XR \coloneqq \{b \in B \mid \exists a \in X : (a,b) \in R\}$.
- **Predecessors of $b \in B$:** $Rb \coloneqq \{a \in A \mid (a,b) \in R\}$, lifted to $Y \subseteq B$ as $RY \coloneqq \{a \in A \mid \exists b \in Y : (a,b) \in R\}$.

On finite sets $A = \{a_1,\dots,a_m\}$ and $B = \{b_1,\dots,b_n\}$, $R$ has two equivalent views:
1. **Directed graph:** Elements of $A \cup B$ are vertices and each pair $(a,b) \in R$ is an arrow $a \to b$ (with $(a,a) \in R$ drawn as a self-loop).
2. **Adjacency matrix:** Fixing enumerations of $A$ and $B$, the $m \times n$ matrix $M_R = (r_{i,j})$ has $r_{i,j} = 1$ if $(a_i,b_j) \in R$ and $0$ otherwise. Row $a$ records $aR$ (so its $1$-count equals $|aR|$), and column $b$ records $Rb$ (so its $1$-count equals $|Rb|$).

Three core operations act on binary relations:
- **Identity:** $\mathrm{Id}_A \coloneqq \{(a,a) \mid a \in A\}$ (a self-loop at every $a \in A$; matrix $I$).
- **Transpose (converse):** $R^\top \coloneqq R^{-1} \coloneqq \{(b,a) \in B \times A \mid (a,b) \in R\}$ reverses every arrow and transposes $M_R$: $M_{R^\top} = (M_R)^\top$.
- **Relational product:** For $R \subseteq A \times B$ and $S \subseteq B \times C$, their composition collects all two-step walks taking $R$ first and $S$ second:

$$
RS \;\coloneqq\; \{(a,c) \in A \times C \mid \exists b \in B : aRb \land bSc\}.
$$

In matrices, $M_{RS} = M_R \cdot M_S$ under **Boolean matrix multiplication**, where $\max$ (logical $\lor$) replaces addition:

$$
(M_R \cdot M_S)_{i,j} \;=\; \max_k (r_{i,k} \cdot s_{k,j}).
$$

Entry $(i,j)$ equals $1$ if and only if some stepping stone $k$ has $1$ in both row $i$ of $M_R$ and column $j$ of $M_S$.

On $A = \{1,2,3\}$ with $R = \{(1,2),(2,3)\}$ and $S = \{(2,1),(3,2)\}$, following $R$ then $S$ yields $1 \to 2 \to 1$ and $2 \to 3 \to 2$, so $RS = \{(1,1),(2,2)\}$. Reversing the order gives $SR = \{(2,2),(3,3)\} \ne RS$. Thus relational product is **not commutative**, although it is associative ($(RS)T = R(ST)$), distributes over union ($(R_1 \cup R_2)S = R_1 S \cup R_2 S$ and $R(S_1 \cup S_2) = RS_1 \cup RS_2$), has neutral elements $\mathrm{Id}_A R = R = R \mathrm{Id}_B$, and has annihilator $\emptyset R = \emptyset = R \emptyset$.

::: manim relational_product.mp4 | Stepping stones in $RS$ and $M_R M_S$
Fix a starting row in $M_R$ and a target column in $M_S$: a shared stepping stone $b$ with $aRb$ and $bSc$ sets the product entry to $1$.
:::

## 2. Powers, closures, and reachability on finite sets

For an endorelation $R \subseteq A \times A$, define the **$k$-fold relational power** inductively:

$$
R^0 \;\coloneqq\; \mathrm{Id}_A, \qquad R^{k+1} \;\coloneqq\; R^k R \;=\; R R^k \quad (k \in \mathbb N_0).
$$

A directed **path of length $k$** from $a$ to $b$ is a sequence $(v_0,\dots,v_k) \in A^{k+1}$ with $v_0 = a$, $v_k = b$, and $(v_i,v_{i+1}) \in R$ for $0 \le i < k$ (a single vertex $(a)$ has length $0$). By induction on $k$, $(a,b) \in R^k$ holds if and only if $b$ is reachable from $a$ in **exactly $k$ steps**. Collecting bounded and unbounded step counts gives

$$
R^{\le k} \;\coloneqq\; \bigcup_{i=0}^k R^i, \qquad R^{<k} \;\coloneqq\; \bigcup_{i=0}^{k-1} R^i, \qquad R^+ \;\coloneqq\; \bigcup_{k \in \mathbb N} R^k, \qquad R^* \;\coloneqq\; \mathrm{Id}_A \cup R^+ \;=\; \bigcup_{k \in \mathbb N_0} R^k.
$$

Here $R^+$ is the **transitive closure** ($\ge 1$ steps) and $R^*$ is the **reflexive-transitive closure** ($\ge 0$ steps).

Trace these powers on $A = \{1,2,3,4\}$ with $R = \{(1,3),(2,1),(2,4),(3,1),(3,2)\}$:
- $R^0 = \mathrm{Id}_A$ and $R^1 = R$.
- Two-step walks give $R^2 = \{(1,1),(1,2),(2,3),(3,1),(3,3),(3,4)\}$ (for example, $1 \to 3 \to 2$ gives $(1,2)$).
- At step $3$, the walk $1 \to 3 \to 2 \to 4$ adds $(1,4) \in R^3$. Now $R^{\le 3}$ contains all pairs $(x,y)$ with $x \in \{1,2,3\}, y \in \{1,2,3,4\}$, plus $(4,4)$. Because vertex $4$ has no outgoing edge, no higher power adds a new pair.

Two facts simplify computing $R^*$ when $A$ is finite with $|A| = n$:
1. **Finite step bound ($R^* = R^{<n} = R^{\le n-1}$):** Any shortest path from $a$ to $b$ cannot repeat a vertex (skipping the cycle between two visits would shorten the path). Visiting at most $n$ distinct vertices uses at most $n - 1$ edges, so $R^* = R^{<n}$.
2. **Early stabilization:** If $R^{k+1} \subseteq R^{\le k}$ (no new pairs appear at step $k+1$), multiplying by $R$ repeatedly yields $R^m \subseteq R^{\le k}$ for all $m > k$, so $R^* = R^{\le k}$ immediately.

Two composite closures capture graph connectivity for any endorelation $R \subseteq A \times A$:
- **Undirected reachability:** $(R \cup R^\top)^*$ ignores arrow directions; $(a,b) \in (R \cup R^\top)^*$ iff $a$ and $b$ lie in the same **connected component**. In the $4$-vertex example above, $(R \cup R^\top)^* = A \times A$.
- **Mutual directed reachability:** $R^* \cap (R^\top)^*$ keeps pairs $(a,b)$ reachable from each other in both directions (the same **strongly connected component**). In the example above, $\{1,2,3\}$ mutually reach one another while $4$ is a sink, so $R^* \cap (R^\top)^* = (\{1,2,3\} \times \{1,2,3\}) \cup \{(4,4)\}$.

## 3. Unpacking self-products and relational modelling

For any binary relation $R \subseteq A \times B$, unpacking the definitions of relational product and transpose interprets $R R^\top \subseteq A \times A$ and $R^\top R \subseteq B \times B$ directly:

$$
(a, a') \in R R^\top \;\iff\; \exists b \in B : aRb \land a'Rb, \qquad (b, b') \in R^\top R \;\iff\; \exists a \in A : aRb \land aRb'.
$$

In plain English, $(a,a') \in R R^\top$ means $a$ and $a'$ **share a common successor** $b \in B$ ($aR \cap a'R \ne \emptyset$), while $(b,b') \in R^\top R$ means $b$ and $b'$ **share a common predecessor** $a \in A$ ($Rb \cap Rb' \ne \emptyset$).

When comparing any endorelation $T \subseteq A \times A$ with $\mathrm{Id}_A$, check both directions separately:
- $\mathrm{Id}_A \subseteq T$ means $\forall a \in A : (a,a) \in T$ (every diagonal entry of $M_T$ is $1$); one $a$ with $(a,a) \notin T$ refutes it.
- $T \subseteq \mathrm{Id}_A$ means $\forall a,a' \in A : (a,a') \in T \implies a = a'$ (every off-diagonal entry of $M_T$ is $0$); one pair $a \ne a'$ with $(a,a') \in T$ refutes it.

The same algebra models structured domains. Let $E \subseteq S \times C$ be student enrollment ($(s,c) \in E$ means *"student $s$ takes course $c$"*). Then $sE$ is the course list of $s$, $Ec$ is the roster of $c$, and following $s \xrightarrow{E} c \xrightarrow{E^\top} s'$ shows that $(s,s') \in E E^\top$ means $s$ and $s'$ share a course. Because every enrolled student shares their own courses with themselves, subtracting the diagonal yields $(E E^\top) \setminus \mathrm{Id}_S$ for *"is a distinct classmate of"*. Always check the direction of arrows on one concrete chain $x \to y \to z$ before writing a composite formula, since replacing $R$ by $R^\top$ reverses every step.

## 4. Mathematical induction: ordinary, strong, and finite-set proofs

The **axiom of induction** states that any subset $X \subseteq \mathbb N_0$ containing $0$ and closed under $n \mapsto n + 1$ satisfies $X = \mathbb N_0$. Inductive definitions mirror this pattern: a sequence fixes initial terms and a step rule, and finite sums and products satisfy

$$
\sum_{i=0}^{0} a_i \;\coloneqq\; a_0, \qquad \sum_{i=0}^{n+1} a_i \;\coloneqq\; a_{n+1} + \sum_{i=0}^{n} a_i,
$$

with neutral elements $\sum_{i=1}^{0} a_i \coloneqq 0$ and $\prod_{i=1}^{0} a_i \coloneqq 1$.

Every induction proof on $n \ge n_0$ follows the nested `I.B. / I.S.` structure:

::: outline Induction schema (I.B. and I.S.)
- **I.B. (Induction Basis):** Verify the claim at $n_0$ (for an $r$-step recurrence, verify all $r$ initial indices $n_0, \dots, n_0 + r - 1$).
- **I.S. (Induction Step):** Fix an arbitrary $n \ge n_0$.
  - **I.A. (Induction Assumption):** Assume the claim holds for $n$ (or for all $n_0 \le k \le n$ in **strong induction**).
  - **I.C. (Induction Claim):** State the claim for $n + 1$ (or $n + r$).
  - **Proof of I.C.:** Derive the I.C. from definitions and the I.A., marking where the I.A. is applied.
:::

**Example 1 (Recursive sequence):** Define $a_0 \coloneqq 0$ and $a_{n+1} \coloneqq 2a_n + 1$. Prove $a_n = 2^n - 1$ for all $n \in \mathbb N_0$.
- **I.B. ($n = 0$):** $a_0 = 0 = 2^0 - 1$.
- **I.S.:** Fix $n \in \mathbb N_0$. **I.A.:** Assume $a_n = 2^n - 1$. **I.C.:** Show $a_{n+1} = 2^{n+1} - 1$. **Proof of I.C.:**

$$
a_{n+1} \;\stackrel{\text{Def.}}{=}\; 2a_n + 1 \;\stackrel{\text{I.A.}}{=}\; 2(2^n - 1) + 1 \;=\; 2^{n+1} - 1.
$$

**Example 2 (Finite geometric sum):** Prove that $\sum_{k=0}^n x^k = \frac{1 - x^{n+1}}{1 - x}$ for all $n \in \mathbb N_0$ and $x \in \mathbb R \setminus \{1\}$.
- **I.B. ($n = 0$):** $\sum_{k=0}^0 x^k = 1 = \frac{1 - x^1}{1 - x}$ (valid because $1 - x \ne 0$).
- **I.S.:** Fix $n \in \mathbb N_0$. **I.A.:** Assume $\sum_{k=0}^n x^k = \frac{1 - x^{n+1}}{1 - x}$ for all $x \ne 1$. **I.C.:** Show $\sum_{k=0}^{n+1} x^k = \frac{1 - x^{n+2}}{1 - x}$. **Proof of I.C.:** Peel off the last term $x^{n+1}$ to expose the $n$-term sum:

$$
\sum_{k=0}^{n+1} x^k \;\stackrel{\text{Def.}}{=}\; x^{n+1} + \sum_{k=0}^{n} x^k \;\stackrel{\text{I.A.}}{=}\; x^{n+1} + \frac{1 - x^{n+1}}{1 - x} \;=\; \frac{1 - x^{n+2}}{1 - x}.
$$

**Example 3 (Strong induction on a two-step recurrence):** The **Fibonacci numbers** are defined by $F_0 \coloneqq 0$, $F_1 \coloneqq 1$, and $F_{n+2} \coloneqq F_{n+1} + F_n$ ($0, 1, 1, 2, 3, 5, 8, 13, \dots$). Because $F_{n+2}$ depends on both $F_{n+1}$ and $F_n$, prove $F_n \ge 2^{(n-2)/2}$ for all $n \ge 2$ using two base cases and strong induction:
- **I.B. ($n = 2, 3$):** $F_2 = 1 \ge 2^{0/2} = 1$ and $F_3 = 2 \ge 2^{1/2} = \sqrt{2}$.
- **I.S.:** Fix $n \ge 2$. **I.A.:** Assume $F_k \ge 2^{(k-2)/2}$ for all $2 \le k \le n + 1$. **I.C.:** Show $F_{n+2} \ge 2^{n/2}$. **Proof of I.C.:** Applying the I.A. to both $n + 1$ and $n$ gives

$$
F_{n+2} \;=\; F_{n+1} + F_n \;\stackrel{\text{I.A.}}{\ge}\; 2^{(n-1)/2} + 2^{(n-2)/2} \;=\; 2^{n/2}\bigl(2^{-1/2} + 2^{-1}\bigr) \;\ge\; 2^{n/2},
$$

since $2^{-1/2} > \frac{1}{2}$ makes the parenthesized sum greater than $1$.

For closed forms of linear recurrences such as $b_0 = 2, b_1 = 5, b_{n+2} = 5b_{n+1} - 6b_n$, observe that any root $r$ of $r^2 = 5r - 6$ satisfies $r^{n+2} = 5r^{n+1} - 6r^n$ after multiplying by $r^n$. Checking $b_0 = 2^0 + 3^0 = 2$ and $b_1 = 2^1 + 3^1 = 5$ in the I.B. lets the I.S. substitute both terms and group powers of $2$ and $3$ to yield $b_{n+2} = 2^{n+2} + 3^{n+2}$.

**Induction on finite-set cardinality:** To prove *"for every finite set $A$, $Q(A)$ holds"*, formulate $P(n)$ as *"for every finite set $A$ with $|A| = n$, $Q(A)$ holds"*.
- In the **I.B.** ($n = 0$), the unique set of size $0$ is $A = \emptyset$ (by convention, $2^\emptyset = \{\emptyset\}$ has size $1$, and the $0$-fold Cartesian power $A^0 = \{()\}$ contains only the empty tuple $()$ and has size $1$).
- In the **I.S.**, fix $n$, assume $P(n)$ for *every* set of size $n$, take an arbitrary set $A$ with $|A| = n + 1$, pick one element $a_0 \in A$, and apply the I.A. to the $n$-element set $A' \coloneqq A \setminus \{a_0\}$.

For example, to prove that every finite nonempty $A \subseteq \mathbb R$ has a largest element $\max A \in A$ by induction on $n = |A| \ge 1$: for $n = 1$, $A = \{a\}$ has $\max A = a$. For $|A| = n + 1$, pick $a_0 \in A$ and apply the I.A. to $A' = A \setminus \{a_0\}$ to obtain $m' = \max A'$; then the larger of $a_0$ and $m'$ is the largest element of $A$.

## 5. Recursive algorithms and counting recurrences

**Tower of Hanoi (algorithm and upper bound):** Suppose $n$ distinct disks sit stacked by increasing size from top to bottom on peg `L`. Moving one top disk at a time and never placing a larger disk onto a smaller one, transfer the stack to peg `R` using auxiliary peg `M`. For $n = 0$, take $0$ moves. For $n \ge 1$:
1. Recursively move the top $n - 1$ disks from `L` to `M` (using `R` as auxiliary).
2. Move the largest disk $n$ from `L` to `R` ($1$ move).
3. Recursively move the $n - 1$ disks from `M` to `R` (using `L` as auxiliary).

The move count satisfies $a_0 = 0$ and $a_n = 2a_{n-1} + 1$, so by Example 1 in Section 4 this algorithm uses $2^n - 1$ moves.

::: manim ch03_hanoi_induction.mp4 | Three recursive phases of Tower of Hanoi
Moving the top $n-1$ disks to the auxiliary peg clears the largest disk for one direct transfer, after which the smaller stack is rebuilt on the target peg.
:::

Be careful about what a construction proves: exhibiting one legal algorithm with $f(n)$ moves establishes an **upper bound** (at most $f(n)$ moves suffice). Proving a **lower bound** (every legal sequence requires at least $f(n)$ moves) requires reasoning about an *arbitrary* valid solution and identifying unavoidable intermediate bottleneck states.

**Counting constrained words via recurrences:** Represent length-$n$ configurations as words $c_1 \dots c_n \in \Sigma^n$, compute small cases by hand, and partition valid length-$n$ words into **disjoint, exhaustive cases** by their first (or last) symbol(s) so each branch reduces reversibly to shorter valid words.

Let $w_n$ count tilings of a $1 \times n$ walkway using $1$-meter red (`R`) or blue (`B`) squares and $2$-meter green (`G`) dominoes. By hand, $w_0 = 1$ (empty walkway), $w_1 = 2$ (`R`, `B`), and $w_2 = 5$ (`RR`, `RB`, `BR`, `BB`, `G`). For $n \ge 2$, split any valid length-$n$ tiling by its leftmost piece:
- Starts with `R` ($1$ meter): remaining $n - 1$ meters admit $w_{n-1}$ tilings.
- Starts with `B` ($1$ meter): remaining $n - 1$ meters admit $w_{n-1}$ tilings.
- Starts with `G` ($2$ meters): remaining $n - 2$ meters admit $w_{n-2}$ tilings.

Because these three cases are disjoint, exhaustive, and reversible by prepending the chosen tile,

$$
w_n \;=\; 2w_{n-1} + w_{n-2} \qquad (n \ge 2).
$$

When a variant imposes one localized restriction on an already-counted family, condition on the allowed choices at one distinguished position so each disjoint branch reduces directly to the simpler family without a fresh induction: for instance, length-$n$ walkways ($n \ge 1$) required to start with a $1$-meter square have $2$ choices (`R` or `B`) for the first meter and $w_{n-1}$ free completions, giving $2w_{n-1}$ tilings directly.
