Functions (injectivity, surjectivity, disjoint cycles, and permutation composition) and partial orders (Hasse diagrams, bounds, complete lattices, well-founded induction, ranking, lexicographic orders, and factorial-base indexing) share the same arrow-and-order machinery.

## 1. Read a function from both ends

Suppose three students choose lockers from $\{p,q,r\}$: $1 \mapsto p$, $2 \mapsto p$, and $3 \mapsto q$. Because every student makes one choice ($|af| = 1$ for all $a$), this relation is a **function** $f : \{1,2,3\} \to \{p,q,r\}$ with **domain** $\{1,2,3\}$, **image** $\mathrm{im}(f) = \{p,q\}$, and declared **codomain** $\{p,q,r\}$. Keep unused codomain vertices such as $r$ visible in bipartite drawings.

Inspect the receiving side one target at a time:
- **Injective:** at most one input per output ($f(u) = f(v) \implies u = v$). Here $1 \ne 2$ collide at $p$, disproving injectivity.
- **Surjective:** at least one input per element of the declared codomain ($\forall y \in B\;\exists x \in A : f(x) = y$). Here $r$ is unreached, disproving surjectivity.
- **Bijective:** both injective and surjective.

Restricting the codomain to $\{p,q\}$ makes the same arrows surjective while leaving the collision at $p$ unchanged.

::: outline Proving injectivity and surjectivity for $f : A \to B$
- **Injectivity:** Suppose $u, v \in A$ satisfy $f(u) = f(v)$. Deduce $u = v$.
- **Surjectivity:** Let $y \in B$ be arbitrary. Construct $x \in A$ and verify both $x \in A$ and $f(x) = y$.
- **Disproof:** One collision $u \ne v$ with $f(u) = f(v)$ breaks injectivity; one unreachable $y \in B$ breaks surjectivity.
:::

Test $h : \mathbb R \to \mathbb R$ defined by $h(x) = 2 + e^x$:
- **Injective:** Suppose $h(u) = h(v)$. Then $2 + e^u = 2 + e^v \implies e^u = e^v \implies u = v$ (taking $\ln$).
- **Not surjective onto $\mathbb R$:** Reaching $y = 2$ requires $e^x = 0$, impossible since $e^x > 0$ for all $x \in \mathbb R$.
- **Bijective onto $(2, \infty)$:** For arbitrary $y > 2$, $y - 2 > 0$, so $x = \ln(y - 2) \in \mathbb R$ satisfies $h(x) = y$.

*(Set images $f(X)$, preimages $f^{-1}(Y)$, and output equivalence $\equiv_f$ are covered in [Week 6](?page=week06#w6-1) and [§6.4](?page=ch06#sec-6-4).)*

## 2. Hasse diagrams, bounds, complete lattices, and well-founded induction

On the divisors $D_{18} = \{1,2,3,6,9,18\}$ under divisibility ($x \mid y$), the **Hasse diagram** retains only the **cover relation** $H_R = (R \setminus \mathrm{Id}_A) \setminus (R \setminus \mathrm{Id}_A)^2$: immediate upward steps ($1\to 2$, $1\to 3$, $2\to 6$, $3\to 6$, $3\to 9$, $6\to 18$, $9\to 18$; $1 \to 6$ is omitted because $1 \mid 2 \mid 6$).

Test $X = \{2,3\} \subseteq D_{18}$ with two separate questions:
1. **Extrema inside $X$:** Neither $2$ nor $3$ divides the other, so $X$ has no **maximum** and no **minimum**—yet both $2$ and $3$ are **maximal** and **minimal** in $X$.
2. **Bounds in the whole poset:** Common upper bounds of $\{2,3\}$ in $D_{18}$ are $\{6, 18\}$. Because $6 \mid 18$, the least upper bound (**supremum**) is $\sup X = 6 \notin X$. The only common lower bound is $1$, so $\inf X = 1 \notin X$.

::: outline Proving $s = \sup X$ in a poset $(A, R)$
1. **Upper bound:** Show $x R s$ for every $x \in X$.
2. **Least upper bound:** Let $u \in A$ be any upper bound of $X$ ($x R u$ for all $x \in X$), and show $s R u$.
:::

In any poset $(A, R)$, if $a R b$, then $\sup\{a,b\} = b$ and $\inf\{a,b\} = a$. Consequently, if no two-element subset of a partial order $R$ has a supremum, then no two distinct elements are comparable, forcing $R = \mathrm{Id}_A$ (an equivalence relation).

Next consider **infix containment** $\preceq_i$ ($u \preceq_i w$ iff $u$ is a contiguous substring of $w$). The distinct infixes of $xyy$ are $\varepsilon, x, y, xy, yy, xyy$; the common upper bounds of $\{x,y\}$ among these are $xy$ and $xyy$, so $\sup\{x,y\} = xy$.

::: manim ch05_infix_bounds.mp4 | Compare two sets of upper bounds
Two incomparable minimal upper bounds prevent a supremum; merging at a single candidate below all other common upper bounds produces the supremum.
:::

A **lattice** is a poset in which every pair $\{a,b\}$ has both $\sup\{a,b\}$ and $\inf\{a,b\}$. For $(\Sigma^*, \preceq_i)$, the alphabet size is decisive:
- If $|\Sigma| = 1$ (e.g. $\{a\}^*$), infix containment is a total order isomorphic to $(\mathbb N_0, \le)$, which is a lattice.
- If $|\Sigma| \ge 2$ (say $x, y \in \Sigma$ are distinct), any common upper bound of $\{x,y\}$ in $\Sigma^*$ has length $\ge 2$. Both $xy$ and $yx$ are upper bounds of length $2$, neither is an infix of the other, and no shorter word contains both $x$ and $y$—so $\sup\{x,y\}$ does not exist in $\Sigma^*$, and $(\Sigma^*, \preceq_i)$ is not a lattice.

**Complete lattices and divisibility on $\mathbb N_0$ ($a \mid b \iff b \in a\mathbb N_0$):**
- A poset is a **complete lattice** if every subset $X \subseteq A$—finite, infinite, or empty—has both $\sup X$ and $\inf X$. For $X = \varnothing$, every element of $A$ is vacuously both an upper and lower bound, so $\sup\varnothing = \min A$ and $\inf\varnothing = \max A$.
- **Infima-complete theorem:** If a poset $(A, R)$ has $\inf X$ for every subset $X \subseteq A$ (including $\inf\varnothing = \max A$), then it is a complete lattice: for any $X \subseteq A$, its upper-bound set $U(X) = \{u \in A \mid \forall x \in X : xRu\}$ is nonempty (it contains $\max A$), and $\inf U(X)$ satisfies both conditions for $\sup X$.
- **Divisibility on $\mathbb N_0$ vs. $\mathbb N$:** Because $0 = a \cdot 0$ for every $a \in \mathbb N_0$, $0$ is the greatest element of $(\mathbb N_0, \mid)$ while $1$ is the least element. Every nonempty subset $X \subseteq \mathbb N_0$ has a greatest common divisor (equal to $\inf_{\mid} X$, even when $X$ is infinite, since any nonzero $a \in X$ has finitely many divisors; and $\inf_{\mid}\{0\} = 0$), and $\inf_{\mid}\varnothing = 0$. By the infima-complete theorem, $(\mathbb N_0, \mid)$ is a complete lattice (with $\sup_{\mid} X = 0$ for any infinite $X \subseteq \mathbb N_0$). By contrast, $(\mathbb N, \mid)$ has no upper bound for $\mathbb N$, so it is a lattice that is not complete.
- **Well-founded induction:** A poset $(A, R)$ is **well-founded** if every nonempty subset $S \subseteq A$ has at least one minimal element. To prove $P(a)$ for all $a \in A$, assume for contradiction that $F = \{a \in A \mid \neg P(a)\}$ is nonempty, pick a minimal element $m \in F$, use the fact that $P(x)$ holds for every $x$ strictly below $m$, and derive $P(m)$—a contradiction.

## 3. Ranking, strict weak orders, and linear extensions

In a finite poset $(A, R)$ with covers $H_R$, define the **rank** $r(b) = 0$ if $H_R b = \varnothing$, and $r(b) = 1 + \max\{r(a) \mid a H_R b\}$ otherwise (setting $\max\varnothing := -1$ gives $r(b) = 1 + \max\{r(a) \mid a \in H_R b\}$ uniformly). On $D_{18}$: $r(1) = 0$, $r(2) = r(3) = 1$, $r(6) = r(9) = 2$, $r(18) = 3$. With memoization (initializing all ranks to $-1$ and starting from maximal vertices), each shared predecessor is computed once and reused.

Define $a \sqsubset b \iff r(a) < r(b)$:
- **Extends $R \setminus \mathrm{Id}_A$:** In a finite poset, $R = H_R^*$, so every strict comparison $a R_s b$ is witnessed by a nonempty cover path $a = x_0 \to x_1 \to \dots \to x_k = b$ ($k \ge 1$). Each cover increases rank by at least $1$, forcing $r(a) < r(b)$, hence $a \sqsubset b$.
- **Strict weak order:** Because $<$ on $\mathbb N_0$ is asymmetric and transitive, $\sqsubset$ is asymmetric and transitive, and two elements are $\sqsubset$-incomparable iff $r(a) = r(b)$, which is an equivalence relation.
- **Strict linear extension via a counter:** To break equal-rank ties in the recursive algorithm, maintain a global counter `c := 0`; after recursing on all cover predecessors of $b$, assign `r(b) := c` and increment `c := c + 1` (post-order numbering). Every predecessor still receives a strictly smaller number, and all values are distinct, turning any dependency DAG into a valid execution order.

## 4. Lexicographic order, base-3 embedding, and factorial-base jumps

Over $\Sigma = \{a,b\}$ with $a < b$, $u <_{\mathrm{lex}} v$ holds if either $u$ is a proper prefix of $v$, or at their first differing index $u$ has $a$ and $v$ has $b$. Checking reflexivity, antisymmetry (two distinct words either have one as a proper prefix or a unique first mismatch), transitivity (compare the smallest mismatch index among $u,v,w$), and totality shows $(\Sigma^*, \le_{\mathrm{lex}})$ is a **total order**.

**Base-$3$ order embedding:** Map $w = w_1\cdots w_m \in \Sigma^*$ to $r(w) = \sum_{i=1}^m d(w_i) 3^{-i} \in [0,1)$ with $d(a) = 1, d(b) = 2$.
- **Forward ($u <_{\mathrm{lex}} v \implies r(u) < r(v)$):** If $v = uz$ ($|z| \ge 1$), every added letter contributes $\ge 3^{-i} > 0$, so $r(u) < r(v)$. If $u = wax, v = wby$ ($|w| = k$), even all-$b$s in $x$ stay strictly below $\sum_{j > k+1} 2\cdot 3^{-j} = 3^{-(k+1)}$, giving $r(u) < r(w) + 2\cdot 3^{-(k+1)} \le r(v)$.
- **Reverse ($r(u) < r(v) \implies u <_{\mathrm{lex}} v$):** By totality of $\le_{\mathrm{lex}}$, if $u \ge_{\mathrm{lex}} v$, then either $u = v$ (giving $r(u) = r(v)$) or $v <_{\mathrm{lex}} u$ (giving $r(v) < r(u)$ by the forward direction)—both contradicting $r(u) < r(v)$.
- **Why base $2$ ($d(a)=0, d(b)=1$) fails:** Trailing $a$s contribute $0$; the words still satisfy $b <_{\mathrm{lex}} ba$, yet $r(b) = 1/2 = r(ba)$ fails to preserve strict order.

**Missing Hasse covers on $\Sigma^*$:** Any cross-branch pair $uav <_{\mathrm{lex}} ubw$ admits $uava$ strictly in between, and $(u, ub)$ drops out because $u <_{\mathrm{lex}} ua <_{\mathrm{lex}} ub$. Thus $H_{\le_{\mathrm{lex}}} = \{(u, ua) \mid u \in \Sigma^*\}$, whose closure from $\varepsilon$ reaches only $a, aa, aaa, \dots$ and never reaches $b$, so $H_{\le_{\mathrm{lex}}}^* \ne {\le_{\mathrm{lex}}}$. On the finite set $\{a,b\}^{\le n}$, maximal-length words cannot be extended, so $(uab^{n-|u|-1}, ub)$ survives as a cover and $H_R^* = R$ holds.

**Jumping $k$ cover steps in finite lexicographic permutation order ($\mathcal S_n$):** On $(\mathcal S_n, \le_{\mathrm{lex}})$, $H$ steps from each permutation to its immediate lexicographic successor, so $\hat h H^k$ is the permutation at $0$-based index $k$ after $\hat h = (1,2,\dots,n)$. Write $k$ in **factorial base** $k = d_{n-1}(n-1)! + \dots + d_1 1! + d_0 0!$ ($0 \le d_m \le m$) by successive quotient and remainder, and pick index $d_m$ from the sorted unused list at each position. For example, in $\mathcal S_4$ with $k = 9 = 1\cdot 3! + 1\cdot 2! + 1\cdot 1! + 0\cdot 0!$: pick index $1$ of $[1,2,3,4]\mapsto 2$, index $1$ of $[1,3,4]\mapsto 3$, index $1$ of $[1,4]\mapsto 4$, index $0$ of $[1]\mapsto 1$, yielding $(2,3,4,1)$.

## 5. Permutations, cycles, and non-commuting composition

A **permutation** on $[n]$ is a bijection $f : [n] \to [n]$. For inputs $1,2,3,4 \mapsto 3,2,4,1$, trace arrows from the smallest unused entry: $1 \mapsto 3 \mapsto 4 \mapsto 1$ gives $(1,3,4)$ and $2 \mapsto 2$ gives $(2)$, written $(1,3,4)(2)$ (or $(1,3,4)$ when $[4]$ is understood; every vertex of the permutation graph has in-degree $1$ and out-degree $1$).

::: manim ch06_permutation_cycles.mp4 | From a table to disjoint cycles and composition
Follow unused entries to read cycles, then apply the rightmost permutation first when composing two permutations.
:::

When composing $(f \circ g)(x) = f(g(x))$, apply the rightmost map $g$ first, then $f$, treating any omitted symbol as fixed. On $\{a,b,c,d\}$ with $\rho = (a,b,c)$ ($d$ fixed) and $\sigma = (a,c)(b,d)$:
- **$\rho \circ \sigma$** ($\sigma$ first, then $\rho$): $a \xrightarrow{\sigma} c \xrightarrow{\rho} a$, $b \xrightarrow{\sigma} d \xrightarrow{\rho} d$, $d \xrightarrow{\sigma} b \xrightarrow{\rho} c$, $c \xrightarrow{\sigma} a \xrightarrow{\rho} b$, giving $(b,d,c)$ ($a$ fixed).
- **$\sigma \circ \rho$** ($\rho$ first, then $\sigma$): $a \xrightarrow{\rho} b \xrightarrow{\sigma} d$, $d \xrightarrow{\rho} d \xrightarrow{\sigma} b$, $b \xrightarrow{\rho} c \xrightarrow{\sigma} a$, $c \xrightarrow{\rho} a \xrightarrow{\sigma} c$, giving $(a,d,b)$ ($c$ fixed), which differs from $\rho \circ \sigma$.

For repeated products such as $f \circ g \circ f \circ g$, compute $h = f \circ g$ once and use associativity ($h \circ f$, $h^2$).
