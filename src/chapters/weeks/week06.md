Finite partitions and partial orders, infinite cardinalities via binary/base-$3$ embeddings and Cantor–Schröder–Bernstein, higher-order function spaces, inclusion–exclusion, and bounded integer compositions connect set theory to combinatorics.

## 1. Equivalence relations, output partitions, and partial orders

An equivalence relation on a finite set $A$ corresponds bijectively to a **partition** of $A$ into nonempty disjoint blocks. List partitions by **block-size profile** on $[3] = \{1,2,3\}$:
- Profile $3$: $\{\{1,2,3\}\}$ ($1$ way).
- Profile $2 + 1$: $\{\{1,2\},\{3\}\},\; \{\{1,3\},\{2\}\},\; \{\{2,3\},\{1\}\}$ ($3$ ways).
- Profile $1 + 1 + 1$: $\{\{1\},\{2\},\{3\}\}$ ($1$ way).

This gives $1 + 3 + 1 = 5$ equivalence relations on $[3]$. On $[4]$, the five profiles ($4$, $3+1$, $2+2$, $2+1+1$, $1+1+1+1$) give $1 + 4 + 3 + 6 + 1 = 15$ (dividing by $2$ on $2+2$ since $\{1,2\}|\{3,4\}$ equals $\{3,4\}|\{1,2\}$).

Every function $f : [n] \to [m]$ induces the output equivalence $a \equiv_f b \iff f(a) = f(b)$, whose classes are the nonempty preimages $f^{-1}(y)$. Distinguish two counts:
- **Distinct equivalence relations arising as $\equiv_f$ for $f \in [m]^{[n]}$:** A partition with $k$ blocks arises from some $f : [n] \to [m]$ iff $k \le m$. Thus $|\{\equiv_f \mid f \in [m]^{[n]}\}| = \sum_{k=1}^{\min(n,m)} S_{n,k}$, where $S_{n,k}$ is the Stirling number of the second kind (partitions of $n$ labeled elements into $k$ nonempty unlabeled blocks). When $m \ge n$ (as on $[4] \to [4]$), every partition arises, giving all $15$ equivalence relations.
- **Functions inducing one fixed $k$-block partition:** Assign $k$ distinct outputs from $[m]$ to the $k$ blocks in $m(m-1)\cdots(m-k+1)$ ways. (Check on $[3]\to[3]$: $1(3) + 3(3\cdot 2) + 1(3\cdot 2\cdot 1) = 27 = 3^3$.)

For **partial orders** on $[3]$, classify by Hasse cover edges: $0$ edges ($1$ antichain), $1$ edge ($3\cdot 2 = 6$), $2$-edge chain ($3! = 6$), V-shape ($3$), and inverted V ($3$), giving $19$ partial orders. In general, on any finite set $A$ there are at least as many partial orders as equivalence relations: fix any linear order $<$ on $A$ and turn each equivalence class into a chain ordered by $<$ (leaving distinct classes incomparable). Distinct partitions yield distinct connected components, so this map is injective.

## 2. Binary & base-3 embeddings, countability, and Cantor–Schröder–Bernstein

Map every subset $X \subseteq \mathbb N = \{1,2,3,\dots\}$ to the binary real $x = (0.b_1 b_2 b_3 \dots)_2 = \sum_{i=1}^{\infty} b_i 2^{-i}$ ($b_i = 1$ iff $i \in X$). When membership is periodic, evaluate with the **geometric series** $\sum_{k=0}^{\infty} a q^k = \frac{a}{1-q}$ ($|q| < 1$). For the even positive integers $E = \{2,4,6,\dots\}$, the bits are $0,1,0,1,\dots$, giving $x = \frac{1/4}{1 - 1/4} = \frac{1}{3}$.

Two subtleties require care:
1. **$0 \notin \mathbb N$ convention:** With $\mathbb N = \{1,2,3,\dots\}$, the set $3\mathbb N = \{3,6,9,\dots\}$ gives $\frac{1/8}{1-1/8} = \frac{1}{7}$, whereas $3\mathbb N + 1 = \{4,7,10,\dots\}$ excludes $1$ (giving $\frac{1}{14}$ rather than $\frac{4}{7}$ for $3\mathbb N_0 + 1$) and $3\mathbb N + 2 = \{5,8,11,\dots\}$ excludes $2$ (giving $\frac{1}{28}$ rather than $\frac{2}{7}$). For non-periodic sets such as the primes $\mathbb P$, truncating after index $N$ leaves a tail error bounded by $\sum_{i > N} 2^{-i} = 2^{-N}$ (e.g. $N = 50$ fixes well over $8$ decimal digits).
2. **Binary collisions vs. base-$3$ injection:** On all subsets $2^{\mathbb N}$, binary expansions collide because finite $\{1\}$ ($0.1000\dots_2 = 1/2$) equals infinite $\mathbb N \setminus \{1\} = \{2,3,4,\dots\}$ ($0.0111\dots_2 = 1/2$). Restricting to infinite subsets $\mathcal N \subseteq 2^{\mathbb N}$ removes trailing-$0$ words, making the binary map injective. To inject all subsets $2^{\mathbb N}$ (finite and infinite) into $\mathbb R$, use base $3$ with digits $d_i \in \{0, 1\}$ ($d_i = 1$ if $i \in X$, $0$ otherwise): if $X \ne Y$ first differ at position $k$ (say $k \in X \setminus Y$), then even if $Y$ has $1$s everywhere after $k$, $r(X) - r(Y) \ge 3^{-k} - \sum_{j > k} 3^{-j} = 3^{-k} - \frac{1}{2} 3^{-k} = \frac{1}{2} 3^{-k} > 0$.

::: outline Cantor–Schröder–Bernstein (CSB) for proving $|A| = |B|$
To prove $|A| = |B|$ without constructing an explicit bijection, construct two injections: $f : A \hookrightarrow B$ (giving $|A| \le |B|$) and $g : B \hookrightarrow A$ (giving $|B| \le |A|$). CSB then yields $|A| = |B|$.
:::

Three applications of CSB:
- **Infinite subsets $\mathcal N$ of $\mathbb N$:** $\mathcal N \subseteq 2^{\mathbb N}$ gives $|\mathcal N| \le |2^{\mathbb N}|$; conversely, $X \mapsto \{2x \mid x \in X\} \cup \{1,3,5,\dots\}$ injects $2^{\mathbb N}$ into $\mathcal N$, so $|\mathcal N| = |2^{\mathbb N}| = |\mathbb R|$.
- **Equivalence relations on $\mathbb N$:** Every equivalence relation is a subset of $\mathbb N \times \mathbb N$, giving $|\mathrm{Eq}(\mathbb N)| \le |2^{\mathbb N \times \mathbb N}| = |2^{\mathbb N}|$; conversely, mapping $X \subseteq \mathbb N$ to the partition putting $\{1,2\} \cup \{x+2 \mid x \in X\}$ in one block and all remaining elements as singletons injects $2^{\mathbb N}$ into $\mathrm{Eq}(\mathbb N)$.
- **Finite subsets of $\mathbb N$ are countable:** Each finite subset $F \subseteq \mathbb N$ maps injectively to $\sum_{x \in F} 2^x \in \mathbb N_0$, while $n \mapsto \{n\}$ injects $\mathbb N$ into finite subsets, so $|\{F \subseteq \mathbb N \mid |F| < |\mathbb N|\}| = |\mathbb N|$.

## 3. Function spaces and ordering infinite cardinalities

In the **function space** $B^A$ of all maps $f : A \to B$, base $B$ is the codomain and exponent $A$ is the domain, with $|B^A| = |B|^{|A|}$ (and $|B^\varnothing| = 1$, $|\varnothing^A| = 0$ for $A \ne \varnothing$). Evaluate nested spaces from the innermost parentheses outward:

| Space | Input $\to$ Output type | Finite size | At $|A|=2,\; |B|=2,\; |C|=3$ | At $|A|=2,\; |B|=1,\; |C|=3$ |
| --- | --- | --- | --- | --- |
| $A^{(B^C)}$ | $(C \to B) \to A$ | $|A|^{|B|^{|C|}}$ | $2^{2^3} = 256$ | $2^{1^3} = 2$ |
| $(A^B)^C$ | $C \to (B \to A)$ | $|A|^{|B|\cdot|C|}$ | $2^6 = 64$ | $2^3 = 8$ |
| $A^{C\times B}$ | $(C \times B) \to A$ | $|A|^{|C|\cdot|B|}$ | $2^6 = 64$ | $2^3 = 8$ |

**Currying** ($f \mapsto (c \mapsto (b \mapsto f(c,b)))$) proves $|A^{C\times B}| = |(A^B)^C|$ for all sets (finite or infinite), whereas the last two columns show $|A^{(B^C)}|$ and $|A^{C\times B}|$ are incomparable in general ($256 > 64$, yet $2 < 8$).

Combining currying, CSB, and Cantor's theorem ($|X| < |2^X|$) orders standard infinite cardinalities:
- **Countable ($= |\mathbb N|$):** $\mathbb N$, $\mathbb Z$, $\mathbb Q$, $\mathbb N \times \mathbb N$, finite subsets of $\mathbb N$.
- **Continuum ($= |2^{\mathbb N}| = |\mathbb R|$):** $[0,1]$, $\mathbb R$, $2^{\mathbb N}$, $\mathbb N^{\mathbb N}$, and $\mathbb R^{\mathbb N}$ (since $|2^{\mathbb N}| \le |\mathbb N^{\mathbb N}| \le |\mathbb R^{\mathbb N}| = |(2^{\mathbb N})^{\mathbb N}| = |2^{\mathbb N \times \mathbb N}| = |2^{\mathbb N}|$).
- **Strictly larger ($= |2^{\mathbb R}|$):** $2^{\mathbb R}$, $\mathbb N^{\mathbb R}$, and $\mathbb R^{\mathbb R}$ (since $|2^{\mathbb R}| \le |\mathbb N^{\mathbb R}| \le |\mathbb R^{\mathbb R}| = |(2^{\mathbb N})^{\mathbb R}| = |2^{\mathbb N \times \mathbb R}| = |2^{\mathbb R}|$).
- **Higher powers:** $|\mathbb N^{(\mathbb N^{\mathbb N})}| = |\mathbb N^{\mathbb R}| = |2^{\mathbb R}| = |2^{2^{\mathbb N}}|$.

## 4. Inclusion–exclusion across all universe conventions

For three sets $A_1, A_2, A_3$, the **Principle of Inclusion–Exclusion (PIE)** alternates signs by intersection depth:

$$
|A_1 \cup A_2 \cup A_3| = |A_1| + |A_2| + |A_3| - |A_1 \cap A_2| - |A_1 \cap A_3| - |A_2 \cap A_3| + |A_1 \cap A_2 \cap A_3|.
$$

For divisibility sets, $A_{d_1} \cap A_{d_2} = A_{\mathrm{lcm}(d_1, d_2)}$ (not $d_1 \cdot d_2$ when $\gcd(d_1, d_2) > 1$). Match the formula to the stated universe:

| Universe $U$ | Size $|U|$ | Multiples of $d$ in $U$: $|A_d|$ | Boundary detail |
| --- | --- | --- | --- |
| $[N] = \{1, \dots, N\}$ | $N$ | $\lfloor N/d \rfloor$ | No $0$, so no $+1$; distinguish union (*divisible by*) from complement (*not divisible by*) |
| $\{0, 1, \dots, N\}$ | $N + 1$ | $\lfloor N/d \rfloor + 1$ | $0$ is divisible by every $d \ge 1$, adding $+1$ to every term |
| $\mathbb Z_N = \{0, \dots, N-1\}$ | $N$ | $N/d$ (when $d \mid N$) | Includes $0$, excludes $N$; avoiding all prime factors of $N$ equals $\varphi(N)$ |

Example: in $\{0, 1, \dots, 30\}$ ($|U| = 31$), integers avoiding $2, 3, 5$ have singles $16 + 11 + 7 = 34$, pairs ($\mathrm{lcm} = 6, 10, 15$) $6 + 4 + 3 = 13$, triple ($\mathrm{lcm} = 30$) $2$, union $23$, and complement $31 - 23 = 8$. In $[30] = \{1, \dots, 30\}$, multiples of $2$, $3$, or $5$ number $(15 + 10 + 6) - (5 + 3 + 2) + 1 = 22$, leaving the same $30 - 22 = 8$ survivors because $0$ is divisible by all three.

::: manim ch07_overlaps.mp4 | Alternating signs keep every region counted once
Adding singles overcounts overlaps; subtracting pairs and adding back the triple overlap restores an exact count.
:::

PIE also counts **restricted permutations**: permutations $\pi \in S_n$ avoiding two forbidden assignments (say $\pi(4) \ne 3$ and $\pi(5) \ne 4$) number $n! - 2(n-1)! + (n-2)!$ (subtracting each forbidden condition and adding back permutations violating both).

## 5. Stars and bars: exact sum vs. “at most $k$” budget

Distributing $k$ identical euros among $n$ named recipients so that the amounts sum to exactly $k$ ($x_1 + \dots + x_n = k$, $x_i \ge 0$) places $n - 1$ bars among $k$ stars: $\binom{k + n - 1}{n - 1} = \binom{k + n - 1}{k}$.

When spending **at most $k$ euros** ($x_1 + \dots + x_n \le k$), introduce an $(n+1)$-st slack bin $x_{n+1} = k - (x_1 + \dots + x_n) \ge 0$ for the unspent remainder. Now $x_1 + \dots + x_n + x_{n+1} = k$ distributes $k$ identical euros among $n + 1$ bins, giving

$$
\binom{k + (n + 1) - 1}{(n + 1) - 1} = \binom{n + k}{n} = \binom{n + k}{k}.
$$

With a **minimum of $\ell$ euros per recipient** ($x_i \ge \ell$ for $i = 1, \dots, n$, still keeping $x_1 + \dots + x_n \le k$), pre-allocate $\ell$ euros to each of the $n$ recipients ($n\ell$ euros committed), leaving $k' = k - n\ell$ euros to distribute across the $n$ recipients plus the slack bin ($n + 1$ bins):

$$
\binom{n + (k - n\ell)}{n} = \binom{k - n(\ell - 1)}{n} \qquad (k \ge n\ell).
$$

Check on $k = 3$ euros, $n = 2$ recipients, minimum $\ell = 1$ each: pre-allocate $2$ euros, leaving $k' = 1$ euro for $2 + 1 = 3$ bins, giving $\binom{3}{2} = 3$ choices: $(1,1)$ keeping $1$, $(2,1)$ keeping $0$, and $(1,2)$ keeping $0$.
