Functions, partial orders, and permutations all build on binary relations: inspect incoming and outgoing arrows for mapping properties, strip transitive shortcuts to read Hasse diagrams and bounds, and follow arrows on finite self-maps to read disjoint cycles.

## 1. Functions: domain, codomain, image, and mapping properties

A relation $f \subseteq A \times B$ is a **function** (or **total function**), written $f : A \to B$, if every input $a \in A$ has exactly one outgoing arrow ($|af| = 1$). Write $f(a) = b$ for that unique output. A **partial function** requires only $|af| \le 1$.

Every function $f : A \to B$ carries three sets: its **domain** $A$, its declared **codomain** $B$, and its **image** $\mathrm{im}(f) = \{f(a) \mid a \in A\} = Af \subseteq B$. A list of ordered pairs fixes the domain and image, not the codomain whenever targets remain unreached. In a **bipartite graph** drawing, list $A$ on the left, list the entire codomain $B$ on the right—including unreached vertices—and draw one arrow $a \to f(a)$ per input.

Checking the **incoming** arrows at each $b \in B$ defines the three mapping properties:
- **Injective:** every $b \in B$ has at most one preimage ($|fb| \le 1$), equivalently $\forall u, v \in A : f(u) = f(v) \implies u = v$.
- **Surjective:** every $b \in B$ has at least one preimage ($|fb| \ge 1$), equivalently $\mathrm{im}(f) = B$, or $\forall y \in B\;\exists x \in A : f(x) = y$.
- **Bijective:** both injective and surjective ($|fb| = 1$ for every $b \in B$).

For example, take $p = \{(1, r), (2, r), (3, s), (4, t)\}$ with codomain $B = \{r, s, t, u\}$. Its domain is $\{1, 2, 3, 4\}$ and its image is $\{r, s, t\}$. It is not injective because $1 \ne 2$ satisfy $p(1) = r = p(2)$, and not surjective because $u \in B$ has no preimage. Shrinking the codomain to $\{r, s, t\}$ restores surjectivity without removing the collision at $r$.

::: outline Proving or disproving injectivity and surjectivity for $f : A \to B$
1. **Injective:** Assume $u, v \in A$ satisfy $f(u) = f(v)$ and deduce $u = v$. (Between total orders, strict monotonicity also implies injectivity.)
2. **Surjective:** Fix an arbitrary $y \in B$, solve $f(x) = y$ for $x$, and verify both $x \in A$ and $f(x) = y$.
3. **Disproof:** Give one explicit collision $u \ne v$ with $f(u) = f(v)$ for non-injectivity, or one unreached $y \in B$ for non-surjectivity.
:::

**Worked example:** Let $h : \mathbb R \to \mathbb R$ be defined by $h(x) = 2 + e^x$.
- **Injective:** If $h(u) = h(v)$, then $2 + e^u = 2 + e^v$, hence $e^u = e^v$, and applying $\ln$ gives $u = v$.
- **Not surjective onto $\mathbb R$:** Since $e^x > 0$ for all $x \in \mathbb R$, we have $h(x) > 2$, so $y = 2 \in \mathbb R$ has no preimage.
- **Bijective onto $(2, \infty)$:** Define $\tilde h : \mathbb R \to (2, \infty)$ by $\tilde h(x) = 2 + e^x$. For arbitrary $y \in (2, \infty)$, we have $y - 2 > 0$, so $x = \ln(y - 2) \in \mathbb R$ satisfies

$$
\tilde h(x) = 2 + e^{\ln(y - 2)} = 2 + (y - 2) = y.
$$

Reversing every arrow of a bijection $f : A \to B$ produces its unique **inverse function** $f^{-1} : B \to A$ satisfying $f^{-1} \circ f = \mathrm{Id}_A$ and $f \circ f^{-1} = \mathrm{Id}_B$; here $\tilde h^{-1}(y) = \ln(y - 2)$.

## 2. Partial orders, Hasse diagrams, bounds, and lattices

An endorelation $R \subseteq A \times A$ is a **partial order** on $A$ (and $(A, R)$ is a **poset**) if $R$ is reflexive, antisymmetric, and transitive: $R = R^*$ and $R \cap R^\top = \mathrm{Id}_A$. It is a **total** (or **linear**) **order** if additionally $R \cup R^\top = A \times A$. Its **strict part** $R_s = R \setminus \mathrm{Id}_A$ is transitive and asymmetric ($R_s \cap R_s^\top = \varnothing$).

Standard examples include divisibility on $\mathbb N$ ($a \mid b \iff \exists k \in \mathbb N : b = ak$), subset inclusion $(2^A, \subseteq)$, and three word orders on $\Sigma^*$:
- **Prefix:** $u \preceq_p v \iff \exists w \in \Sigma^* : v = uw$.
- **Suffix:** $u \preceq_s v \iff \exists w \in \Sigma^* : v = wu$.
- **Infix:** $u \preceq_i v \iff \exists w, w' \in \Sigma^* : v = wuw'$ ($u$ is a contiguous factor of $v$).

The **cover relation** (drawn upward as the **Hasse diagram**) strips self-loops and composite strict steps:

$$
H_R = R_s \setminus R_s^2.
$$

On any **finite** poset, $H_R^* = R$: if $a R_s b$, finiteness guarantees a longest strictly ascending chain from $a$ to $b$, and consecutive elements of that chain must be covers.

::: manim ch05_hasse_reduction.mp4 | Keep the covers, recover the order
Stripping loops and transitive shortcuts from divisibility on $D_{12}$ leaves the cover edges $H_R$, whose closure restores the full order.
:::

For a subset $X \subseteq A$ of a poset $(A, R)$, separate **extrema inside $X$** from **bounds in $A$**:

| Notion | Defining condition | Lies in $X$? | Unique? |
| --- | --- | --- | --- |
| Maximal in $X$ | $m \in X$ and $mR \cap X = \{m\}$ | Yes | No |
| Maximum $\max X$ | $m \in X$ and $X \subseteq Rm$ | Yes | Yes |
| Upper bound | $u \in A$ and $X \subseteq Ru$ | No | No |
| Supremum $\sup X$ | $\min\{u \in A \mid X \subseteq Ru\}$ (least upper bound) | No | Yes |

Reversing $R$ to $R^\top$ defines **minimal**, **minimum** ($\min X$), **lower bound** ($\ell \in A$ with $X \subseteq \ell R$), and **infimum** ($\inf X = \max\{\ell \in A \mid X \subseteq \ell R\}$). Always,

$$
x = \max X \;\iff\; (x = \sup X \text{ and } x \in X),
$$

with the dual rule for $\min X$ and $\inf X$. For $X = \varnothing$, every $a \in A$ is vacuously both an upper and a lower bound, so $\sup \varnothing = \min A$ and $\inf \varnothing = \max A$ when those extrema exist.

**Worked example:** On the divisors $D_{18} = \{1, 2, 3, 6, 9, 18\}$ under divisibility, the covers are $1 \to 2$, $1 \to 3$, $2 \to 6$, $3 \to 6$, $3 \to 9$, $6 \to 18$, and $9 \to 18$. For $X = \{2, 3\}$:
- Inside $X$, neither element divides the other, so both $2$ and $3$ are maximal and minimal in $X$, while $\max X$ and $\min X$ do not exist.
- In $D_{18}$, the common upper bounds of $X$ are $\{6, 18\}$; since $6 \mid 18$, $\sup X = 6 \notin X$. The only common lower bound is $1$, so $\inf X = 1 \notin X$.

In a Hasse diagram, collect the upper-bound set $U(X) = \{u \in A \mid X \subseteq Ru\}$ by tracing upward from every member of $X$. If $U(X)$ has two distinct incomparable minimal elements, no upper bound can lie below both, so $\sup X$ does not exist.

::: outline Proving $s = \sup X$ in a poset $(A, R)$
1. **Upper bound:** Show $x R s$ for every $x \in X$.
2. **Least upper bound:** For an arbitrary $u \in A$ with $x R u$ for all $x \in X$, deduce $s R u$.
:::

A poset $(A, R)$ is a **lattice** if every pair $\{a, b\}$ has both $\sup\{a, b\}$ and $\inf\{a, b\}$. It is a **meet-semilattice** (or **join-semilattice**) if only pair infima (or pair suprema) exist. For example, $(\{a, b\}^*, \preceq_p)$ is a meet-semilattice (longest common prefix) but not a lattice because $a$ and $b$ have no common upper bound.

By induction on $|X|$, every lattice has $\sup X$ and $\inf X$ for every **finite nonempty** $X \subseteq A$. A poset is a **complete lattice** if *every* $X \subseteq A$ (finite, infinite, or empty) has both $\sup X$ and $\inf X$. Thus $(2^A, \subseteq)$ is complete ($\sup = \bigcup$, $\inf = \bigcap$, $\inf \varnothing = A$), whereas $(\mathbb Z, \le)$ is a lattice that is not complete. On a square-free divisor poset such as $D_{30}$, prime factorizations identify $(D_{30}, \mid)$ with $(2^{\{2,3,5\}}, \subseteq)$.

::: manim ch05_divisor_lattice.mp4 | Divisors and subsets share the same cover structure
Each divisor of $30$ corresponds to its subset of $\{2, 3, 5\}$, matching greatest common divisors with intersections and least common multiples with unions.
:::

Completeness follows from infima alone: if every $Y \subseteq A$ has $\inf Y$ (including $\inf \varnothing = \max A$), then every $X \subseteq A$ has $\sup X = \inf U(X)$. Indeed, every $x \in X$ is a lower bound of $U(X)$, so $x R (\inf U(X))$ makes $\inf U(X) \in U(X)$; and as a lower bound of $U(X)$, $\inf U(X)$ lies below every $u \in U(X)$.

## 3. Well-founded induction

A partial order $(A, R)$ is **well-founded** if every nonempty subset $S \subseteq A$ has at least one minimal element. Every finite poset and $(\mathbb N_0, \le)$ are well-founded, whereas $(\mathbb Z, \le)$ is not.

::: outline Well-founded induction (minimal counterexample)
To prove $\forall a \in A : P(a)$ on a well-founded poset $(A, R)$:
1. Let $F = \{a \in A \mid \neg P(a)\}$ and assume for contradiction that $F \ne \varnothing$.
2. Pick a minimal element $m \in F$.
3. Every $x \in A$ strictly below $m$ ($x R_s m$) satisfies $P(x)$. Use this (handling minimal elements of $A$ directly) to prove $P(m)$, contradicting $m \in F$.
:::

**Worked example:** Prove on $(\mathbb N, \le)$ that every $n \in \mathbb N$ has the form $n = 2^k \cdot u$ with $k \in \mathbb N_0$ and $u$ odd. Suppose $F = \{n \in \mathbb N \mid n \text{ has no such form}\} \ne \varnothing$ and pick its minimal element $m$. If $m$ is odd, $m = 2^0 \cdot m$ contradicts $m \in F$. If $m$ is even, then $m/2 \in \mathbb N$ satisfies $m/2 < m$, so $m/2 = 2^k \cdot u$ by minimality of $m$, giving $m = 2^{k+1} \cdot u$—again a contradiction. Hence $F = \varnothing$.

## 4. Ranking, strict weak orders, and linear extensions

A **linear extension** (or **topological sort**) of a partial order $(A, R)$ is a total order $L$ on $A$ with $R \subseteq L$ (so $a R_s b \implies a L_s b$). On a finite poset, repeatedly selecting any minimal remaining element and deleting it yields a linear extension. When $R$ models computation dependencies ($s R t$ means $s$ is needed to compute $t$), different linear extensions correspond to different valid execution schedules, which can require different numbers of intermediate values to remain stored simultaneously.

To group elements into parallel levels instead, define the **rank** $r : A \to \mathbb N_0$ recursively on $H_R$:

$$
r(b) = 1 + \max\{r(a) \mid a \in H_R b\} \qquad (\text{with } \max \varnothing := -1).
$$

Minimal elements satisfy $r(b) = 0$; on $D_{18}$, $r(1) = 0$, $r(2) = r(3) = 1$, $r(6) = r(9) = 2$, and $r(18) = 3$. Initializing $r(a) = -1$ and recursing from the maximal elements $M = \{a \in A \mid a H_R = \varnothing\}$ computes each vertex's rank once before any successor uses it.

A relation $\sqsubset \subseteq A \times A$ is a **strict weak order (SWO)** if it is transitive ($\forall a, b, c \in A : a \sqsubset b \land b \sqsubset c \implies a \sqsubset c$), asymmetric ($\sqsubset \cap \sqsubset^\top = \varnothing$), and its incomparability relation $I = (A \times A) \setminus (\sqsubset \cup \sqsubset^\top)$ is an equivalence relation. Intuitively, $\sqsubset$ arranges $A$ into totally ordered tiers (the equivalence classes of $I$), with ties inside each tier and strict order between tiers.

## 5. Lexicographic order and covers on infinite posets

Given a total order $\le_\Sigma$ on an alphabet $\Sigma$, the **lexicographic order** $\le_{\mathrm{lex}}$ extends the prefix order $\preceq_p$ to a total order on $\Sigma^*$: put $u <_{\mathrm{lex}} v$ iff either $u$ is a proper prefix of $v$, or $u = wxu'$ and $v = wyv'$ for some $w \in \Sigma^*$ and letters $x <_\Sigma y$. Over $\{a, b\}$ with $a < b$, sample comparisons run

$$
\varepsilon <_{\mathrm{lex}} a <_{\mathrm{lex}} aa <_{\mathrm{lex}} ab <_{\mathrm{lex}} aba <_{\mathrm{lex}} b <_{\mathrm{lex}} ba.
$$

For positional base-$b$ expansions $(.d_1 \cdots d_m)_b = \sum_{i=1}^m d_i b^{-i} \in [0, 1)$ ($b > 1$), the **geometric series** bounds all digits past position $k$:

$$
\sum_{j=k+1}^{\infty} c \cdot b^{-j} = \frac{c \cdot b^{-(k+1)}}{1 - b^{-1}} = \frac{c}{b - 1} \, b^{-k}.
$$

Comparing the gap at the first mismatch $k$ against this tail bound tests whether an encoding strictly preserves order.

On **infinite** posets, $H_R^* = R$ need not hold. While $(\mathbb N_0, \le)$ has covers $(n, n+1)$ with $H_{\le}^* = {\le}$, the rational order $(\mathbb Q, \le)$ places $\frac{p+q}{2}$ strictly between any $p < q$, leaving $H_{\le} = \varnothing$ and $H_{\le}^* = \mathrm{Id}_{\mathbb Q} \ne {\le}$. Whenever strictly intermediate elements eliminate too many cover edges, no Hasse diagram can reconstruct $R$.

## 6. Permutations, disjoint cycles, and composition

For $g : A \to B$ and $f : B \to C$, **composition** $f \circ g : A \to C$ applies the rightmost map first:

$$
(f \circ g)(a) = f(g(a)).
$$

Composition is associative, $(f \circ g) \circ h = f \circ (g \circ h)$, but generally not commutative. A **permutation** of $A$ is a bijection $f : A \to A$. On finite $A$, injective, surjective, and bijective coincide (unlike $n \mapsto n + 1$ on infinite $\mathbb N_0$).

A permutation $f$ on $[n]$ has three standard representations:
1. **Two-line notation:** inputs $1, \dots, n$ in the top row and outputs $f(1), \dots, f(n)$ underneath.
2. **Directed graph ($f \subseteq [n] \times [n]$):** every vertex has out-degree $1$ and in-degree $1$, so the graph splits into vertex-disjoint directed cycles (fixed points $f(a) = a$ are self-loops).
3. **Cycle notation:** from the smallest unused $a$, trace $a \mapsto f(a) \mapsto f^2(a) \mapsto \dots$ back to $a$ as $(a, f(a), \dots, f^{k-1}(a))$, and repeat. Disjoint cycles commute in writing order, each cycle may start at any of its elements, and $1$-cycles may be omitted once $[n]$ is fixed.

**Worked example:** On $[5]$, let

$$
\alpha = \begin{pmatrix} 1 & 2 & 3 & 4 & 5 \\ 3 & 5 & 4 & 1 & 2 \end{pmatrix} = (1, 3, 4)(2, 5), \qquad \beta = \begin{pmatrix} 1 & 2 & 3 & 4 & 5 \\ 2 & 3 & 1 & 4 & 5 \end{pmatrix} = (1, 2, 3).
$$

For $\alpha \circ \beta$, apply $\beta$ first, then $\alpha$ (keeping omitted points fixed):
- $1 \xrightarrow{\beta} 2 \xrightarrow{\alpha} 5 \xrightarrow{\beta} 5 \xrightarrow{\alpha} 2 \xrightarrow{\beta} 3 \xrightarrow{\alpha} 4 \xrightarrow{\beta} 4 \xrightarrow{\alpha} 1$, giving $(1, 5, 2, 4)$,
- $3 \xrightarrow{\beta} 1 \xrightarrow{\alpha} 3$, giving fixed point $(3)$.

Hence $\alpha \circ \beta = (1, 5, 2, 4)$. Reversing the order ($\alpha$ first, then $\beta$) gives $\beta \circ \alpha = (2, 5, 3, 4) \ne \alpha \circ \beta$. For repeated products such as $\alpha \circ \beta \circ \alpha \circ \beta$, associativity lets you compute $h = \alpha \circ \beta$ once and reuse $h \circ h$.
