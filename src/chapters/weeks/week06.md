Counting finite partitions and partial orders, comparing infinite sets via injections and binary expansions, parsing higher-order function spaces, applying inclusion–exclusion, and encoding multisets with dividers all depend on representing each mathematical object so that bijections and overlaps are explicit.

## 1. Equivalence relations, output partitions, and counting partial orders

Every equivalence relation on a finite set $A$ corresponds bijectively to a **partition** of $A$ into nonempty, pairwise disjoint blocks. To count partitions systematically, group them by **block-size profile**: let $\lambda_i \in \mathbb N_0$ count blocks of size $i$, so

$$
\sum_{i=1}^{|A|} i \cdot \lambda_i = |A|.
$$

On $[3] = \{1, 2, 3\}$, the profiles are:
- **$3$** ($\lambda_3 = 1$): $\{\{1, 2, 3\}\}$ ($1$ partition);
- **$2 + 1$** ($\lambda_2 = 1, \lambda_1 = 1$): choose the singleton in $3$ ways ($3$ partitions);
- **$1 + 1 + 1$** ($\lambda_1 = 3$): $\{\{1\}, \{2\}, \{3\}\}$ ($1$ partition);

yielding $1 + 3 + 1 = 5$ equivalence relations. When $\lambda_i \ge 2$ blocks share the same size $i$, choosing them in order overcounts identical partitions by $\lambda_i!$: even on $[2]$ with profile $1 + 1$, picking the first singleton in $2$ ways counts $\{1\} \mid \{2\}$ and $\{2\} \mid \{1\}$ separately, so dividing by $2!$ recovers $1$.

For any function $f : A \to B$, any $X \subseteq A$, and any $Y \subseteq B$, define the **image** and **preimage**:

$$
f(X) = \{f(a) \mid a \in X\} = Xf, \qquad f^{-1}(Y) = \{a \in A \mid f(a) \in Y\} = fY.
$$

::: manim ch06_image_preimage.mp4 | Follow arrows forward for images and backward for preimages
Following arrows from $X = \{1, 4\}$ gives $f(X) = \{r, g\}$; tracing backward from $\{r, g\}$ collects the full fibres $\{1, 2, 4, 5\}$.
:::

Grouping inputs by equal output yields the **output equivalence** $a \equiv_f a' \iff f(a) = f(a')$. Its equivalence classes are the nonempty single-point preimages $f^{-1}(b)$ ($b \in \mathrm{im}(f)$). Because distinct classes require distinct outputs in $B$, any partition arising as $\equiv_f$ can have at most $|B|$ blocks. For $f : [3] \to \{r, g\}$, the $1$-block and $2$-block partitions arise, while the $3$-block partition $\{\{1\}, \{2\}, \{3\}\}$ cannot.

On a finite set $A$, $H_R^* = R$ puts partial orders in bijection with valid **Hasse diagrams** (directed acyclic graphs without transitive shortcut edges). On $[2]$, classifying by cover-edge count gives $1$ antichain ($0$ edges) and $2$ chains ($1$ edge), for $3$ partial orders. On larger sets, list unlabeled Hasse shapes by edge count and count labelings of each shape modulo its symmetries.

To prove $|\mathcal Y| \le |\mathcal X|$ between two families of relations or structures, construct an explicit **injection** $\Phi : \mathcal Y \to \mathcal X$ and check that distinct inputs produce distinct outputs.

## 2. Cardinality, countability, Cantor's theorem, and binary expansions

Write $|A| = |B|$ if there is a bijection $A \to B$, $|A| \le |B|$ if there is an injection $A \to B$, and $|A| < |B|$ if $|A| \le |B|$ and $|A| \ne |B|$. Inclusion gives $A \subseteq B \implies |A| \le |B|$, and composition makes $\le$ and $=$ transitive.

::: outline Cantor–Schröder–Bernstein theorem (CSB)
If $|A| \le |B|$ (an injection $f : A \to B$) and $|B| \le |A|$ (an injection $g : B \to A$), then $|A| = |B|$ (a bijection between $A$ and $B$ exists).
:::

A set $A$ is **countable** if $|A| \le |\mathbb N|$ (with $\mathbb N = \{1, 2, 3, \dots\}$ and $\mathbb N_0 = \{0, 1, 2, \dots\}$), and **uncountable** otherwise. For $A \ne \varnothing$, countability is equivalent to admitting an **enumeration** $e : \mathbb N \twoheadrightarrow A$ (sending $a \mapsto \min e^{-1}(\{a\})$ converts a surjection into an injection $A \hookrightarrow \mathbb N$).

Core countable sets:
- **Hilbert's hotel:** $n \mapsto 2n$ shows $|\mathbb N| = |2\mathbb N|$, packing $\mathbb N$ into even indices and freeing infinitely many odd indices.
- **Integers:** $z \mapsto 2z + 1$ ($z \ge 0$) and $z \mapsto -2z$ ($z < 0$) biject $\mathbb Z$ onto $\mathbb N$.
- **Pairs and rationals:** Sweeping finite diagonals $n + m = 2, 3, \dots$ defines **Cantor's pairing bijection**

$$
\pi : \mathbb N \times \mathbb N \to \mathbb N, \qquad \pi(n, m) = m + \frac{(m + n - 1)(m + n - 2)}{2},
$$

so $|\mathbb N \times \mathbb N| = |\mathbb N|$. Iterating $\pi$ gives $|\mathbb N^k| = |\mathbb N|$, encoding reduced fractions in $\mathbb Z \times \mathbb N$ gives $|\mathbb Q| = |\mathbb N|$ via CSB, and listing finite words by length gives $|\{0, 1\}^*| = |\mathbb N|$.

::: manim ch07_pairing.mp4 | Sweeping finite diagonals enumerates every pair
Finishing each diagonal $n + m = s$ before starting the next assigns every pair $(n, m) \in \mathbb N \times \mathbb N$ a unique natural number.
:::

**Cantor's theorem** proves $|A| < |2^A|$ for every set $A$. The map $a \mapsto \{a\}$ gives $|A| \le |2^A|$. If $f : A \to 2^A$ were surjective, then

$$
D = \{a \in A \mid a \notin f(a)\} \in 2^A
$$

would satisfy $D = f(d)$ for some $d \in A$, giving the contradiction $d \in D \iff d \notin f(d) = D$. Thus $2^{\mathbb N}$ is uncountable.

::: manim ch07_diagonal.mp4 | Flipping the diagonal bit defeats every row
Negating the diagonal of the characteristic bit table constructs a subset $D$ differing from row $i$ in column $i$ for every $i \in \mathbb N$.
:::

Identifying $X \subseteq \mathbb N$ with its characteristic sequence $(b_i)_{i \in \mathbb N} \in \{0, 1\}^{\mathbb N}$ ($b_i = 1 \iff i \in X$) assigns $X$ the binary expansion

$$
x = (.b_1 b_2 b_3 \dots)_2 = \sum_{i=1}^{\infty} b_i \, 2^{-i} \in [0, 1].
$$

Keep three details in view when evaluating these series:
1. **$0 \notin \mathbb N$ convention:** Because $\mathbb N = \{1, 2, 3, \dots\}$, $k\mathbb N + r = \{kn + r \mid n \in \mathbb N\}$ starts at $n = 1$: $2\mathbb N = \{2, 4, 6, \dots\}$ and $2\mathbb N + 1 = \{3, 5, 7, \dots\}$ (excluding $1$), whereas $2\mathbb N_0 + 1 = \{1, 3, 5, \dots\}$.
2. **Geometric series and truncation bounds:** For $|q| < 1$, $\sum_{k=0}^\infty a q^k = \frac{a}{1 - q}$. For $2\mathbb N$, the bits $(.010101\dots)_2$ give $\frac{1/4}{1 - 1/4} = \frac{1}{3}$; for $\{1, 5, 9, \dots\}$, $(.10001000\dots)_2$ gives $\frac{1/2}{1 - 1/16} = \frac{8}{15}$. Truncating any binary series after $N$ bits leaves a tail bounded by

$$
0 \le \sum_{i=N+1}^{\infty} b_i \, 2^{-i} \le \sum_{i=N+1}^{\infty} 2^{-i} = 2^{-N}
$$

(for example, $N = 10$ bounds the error by $2^{-10} < 10^{-3}$).
3. **Binary collisions versus ternary separation:** Since $\sum_{j > \ell + 1} 2^{-j} = 2^{-(\ell + 1)}$, every terminating binary word collides with an infinite tail of $1$s: $(.b_1 \dots b_\ell 10^\omega)_2 = (.b_1 \dots b_\ell 01^\omega)_2$, such as $(.01000\dots)_2 = (.00111\dots)_2 = \frac{1}{4}$. In base $3$, omitting a digit—as in the **Cantor set** $C = \{\sum_{k=1}^\infty a_k 3^{-k} \mid a_k \in \{0, 2\}\}$—separates subintervals by middle-third gaps. Together with $x \mapsto \frac{e^x}{1 + e^x}$ from $\mathbb R$ onto $(0, 1)$, CSB gives

$$
|\mathbb N| < |2^{\mathbb N}| = |\{0, 1\}^{\mathbb N}| = |[0, 1]| = |\mathbb R| < |2^{\mathbb R}|.
$$

## 3. Function spaces and cardinal arithmetic

The **function space** $B^A$ is the set of all maps $f : A \to B$, with $|A| \cdot |B| = |A \times B|$ and $|B|^{|A|} = |B^A|$. By definition, $|B^\varnothing| = 1$ (one empty map) and $|\varnothing^A| = 0$ for $A \ne \varnothing$. Two canonical bijections connect function spaces to subsets and tuples: identifying each subset $X \subseteq A$ with its characteristic function $\chi_X : A \to \{0, 1\}$ ($\chi_X(a) = 1 \iff a \in X$) proves $|2^A| = |\{0, 1\}^A|$ for every set $A$, and identifying each $k$-tuple $(a_1, \dots, a_k) \in A^k$ with the map $i \mapsto a_i$ from $[k]$ to $A$ gives $|A^k| = |A^{[k]}|$ ($k \in \mathbb N_0$).

Read nested spaces from the innermost parentheses outward:
- **$A^{C \times B}$:** maps $f : C \times B \to A$ (a $|C| \times |B|$ table with entries in $A$, count $|A|^{|C|\cdot|B|}$).
- **$(A^B)^C$:** maps $g : C \to (B \to A)$ assigning each $c \in C$ its row function $B \to A$ (count $(|A|^{|B|})^{|C|} = |A|^{|B|\cdot|C|}$).
- **$A^{(B^C)}$:** functionals $F : (C \to B) \to A$ taking a whole function $C \to B$ to one value in $A$ (count $|A|^{|B|^{|C|}}$).

Compare sizes on small finite sets: at $|A| = 3, |B| = 2, |C| = 2$, all three spaces have size $3^4 = 81$, whereas at $|A| = 3, |B| = 3, |C| = 2$, $|A^{C \times B}| = |(A^B)^C| = 3^6 = 729$ while $|A^{(B^C)}| = 3^{3^2} = 3^9 = 19683$. Interpreting a table $f \in A^{C \times B}$ as its map of rows $c \mapsto (b \mapsto f(c, b)) \in (A^B)^C$ is **currying**; proving the bijection formally requires defining both the forward map $\Phi$ and its inverse $\Psi$ and verifying $\Psi \circ \Phi = \mathrm{Id}$ and $\Phi \circ \Psi = \mathrm{Id}$.

Three monotonicity rules support CSB comparisons of infinite function spaces:
1. If $|A| \le |A'|$ via $\iota : A \hookrightarrow A'$, then $|A^C| \le |(A')^C|$ via $f \mapsto \iota \circ f$.
2. If $|C| \le |C'|$ via $\kappa : C \hookrightarrow C'$ and $A \ne \varnothing$ (fix $a_0 \in A$), then $|A^C| \le |A^{C'}|$ by returning $f(c)$ on $\kappa(c)$ and $a_0$ outside $\mathrm{im}(\kappa)$.
3. If $|A| = |A'|$ and $|C| = |C'|$, then $|A^C| = |(A')^{C'}|$.

## 4. Principle of Inclusion–Exclusion and Euler's $\varphi$-function

For finite sets $A_1, \dots, A_n$, the **Principle of Inclusion–Exclusion (PIE)** alternates signs by intersection size:

$$
\left|\bigcup_{i=1}^{n} A_i\right| = \sum_{\varnothing \ne I \subseteq [n]} (-1)^{|I| - 1} \left|\bigcap_{i \in I} A_i\right|.
$$

For $n = 3$, this is $|A_1| + |A_2| + |A_3| - |A_1 \cap A_2| - |A_1 \cap A_3| - |A_2 \cap A_3| + |A_1 \cap A_2 \cap A_3|$, so an element in all three sets contributes $3 - 3 + 1 = 1$. Inside a finite universe $U$, elements belonging to **none** of $A_1, \dots, A_n$ number $|U \setminus \bigcup_{i=1}^n A_i| = |U| - |\bigcup_{i=1}^n A_i|$.

::: manim ch07_overlaps.mp4 | Alternating signs keep every shared element counted once
An element inside all three sets is counted three times by the singles, removed three times by the pairs, and restored once by the triple overlap.
:::

For divisibility sets $A_d$ (multiples of $d \ge 1$ in $U$), check two rules before computing:
- **Intersections use least common multiples:** $A_{d_1} \cap A_{d_2} = A_{\mathrm{lcm}(d_1, d_2)}$ (not $d_1 d_2$ when $\gcd(d_1, d_2) > 1$).
- **Match $|U|$ and $|A_d|$ to the interval:** $0$ is divisible by every $d \ge 1$, adding $+1$ whenever $0 \in U$.

| Universe $U$ | Size $|U|$ | Multiples of $d \ge 1$ in $U$: $|A_d|$ | Boundary detail |
| --- | --- | --- | --- |
| $[N] = \{1, \dots, N\}$ | $N$ | $\lfloor N / d \rfloor$ | Excludes $0$, includes $N$ |
| $\{0, 1, \dots, N\}$ | $N + 1$ | $1 + \lfloor N / d \rfloor$ | Includes both $0$ and $N$ |
| $\mathbb Z_N = \{0, \dots, N - 1\}$ | $N$ | $N / d$ (when $d \mid N$) | Includes $0$, excludes $N$ |

**Worked example 1:** Integers in $U = \{0, 1, \dots, 60\}$ ($|U| = 61$) divisible by neither $4$ nor $6$ have $|A_4| = 1 + 15 = 16$, $|A_6| = 1 + 10 = 11$, and $|A_{\mathrm{lcm}(4,6)}| = |A_{12}| = 1 + 5 = 6$, leaving $61 - (16 + 11 - 6) = 40$.

**Worked example 2 (Euler's $\varphi$-function):** Let $\mathbb P = \{2, 3, 5, 7, \dots\}$ denote the set of prime numbers. Two integers share a common divisor $> 1$ iff they share a **prime** divisor. For $n \in \mathbb N$ with prime divisors $\mathbb P_n = \{p \in \mathbb P \mid p \mid n\}$, **Euler's $\varphi$-function** counts integers in $\mathbb Z_n = \{0, \dots, n - 1\}$ sharing no prime divisor with $n$:

$$
\varphi(n) = n \prod_{p \in \mathbb P_n} \left(1 - \frac{1}{p}\right).
$$

For $n = 30 = 2 \cdot 3 \cdot 5$, PIE on $\mathbb Z_{30}$ gives $30 - (15 + 10 + 6) + (5 + 3 + 2) - 1 = 8 = 30(1 - \frac{1}{2})(1 - \frac{1}{3})(1 - \frac{1}{5})$.

## 5. Multisets, stars and bars, and lower-bound shifts

Recall that for $n \in \mathbb N_0$, the **factorial** $n! := \prod_{i=1}^n i$ ($0! = 1$) counts permutations of $[n]$, and for $0 \le k \le n$ the **binomial coefficient** $\binom{n}{k} := \frac{n!}{k!(n - k)!}$ counts $k$-element subsets of an $n$-element set (with $\binom{n}{k} = 0$ for $k > n$ or $k < 0$).

A finite **multiset** over $[n]$ records multiplicities $(m_1, \dots, m_n) \in \mathbb N_0^n$ while forgetting draw order: $\{1, 3, 1\}_M$ corresponds to $(2, 0, 1)$. Multisets of size $k$ from $[n]$ therefore match nonnegative integer solutions to

$$
m_1 + m_2 + \dots + m_n = k \qquad (n \ge 1,\; k \ge 0).
$$

Encoding each $m_i$ in unary as $m_i$ identical tally marks (stars) separated by $n - 1$ dividers (bars) yields a bijection with strings of $k$ stars and $n - 1$ bars (for example, $\star\star \mid \mid \star$ encodes $(2, 0, 1)$). Choosing the $k$ star positions among $k + n - 1$ symbols gives

$$
\left|\{(m_1, \dots, m_n) \in \mathbb N_0^n \mid m_1 + \dots + m_n = k\}\right| = \binom{n + k - 1}{k} = \binom{n + k - 1}{n - 1}.
$$

::: manim ch08_multisets.mp4 | Dividers keep every bin visible, including empty ones
Moving two dividers among three identical marks generates all $\binom{3 + 3 - 1}{3} = 10$ nonnegative triples summing to $3$.
:::

**Shifting lower bounds:** If each coordinate must satisfy $m_i \ge c_i$ (with $\sum_{i=1}^n c_i \le k$), pre-allocate $c_i$ units to bin $i$ and set $m_i' = m_i - c_i \in \mathbb N_0$. This bijects onto nonnegative solutions of

$$
m_1' + \dots + m_n' = k - \sum_{i=1}^{n} c_i,
$$

giving $\binom{n + k' - 1}{n - 1}$ solutions for $k' = k - \sum_{i=1}^n c_i$. In particular, $m_i \ge 1$ gives $\binom{k - 1}{n - 1}$ ($k \ge n$). For example, $m_1 + m_2 + m_3 = 7$ with $m_1 \ge 2, m_2 \ge 1, m_3 \ge 1$ shifts to $m_1' + m_2' + m_3' = 3$, giving $\binom{3 + 3 - 1}{3 - 1} = \binom{5}{2} = 10$.

Whenever a distribution problem imposes a different constraint on the sum or bins, look for a reversible bijection that turns the constrained tuples into nonnegative integer solutions of one exact sum.
