Sets, power sets, partitions, tuples, words, infinite streams, and $k$-ary tables are the basic discrete structures, paired with Karnaugh–Veitch maps and algebraic rewrites for deciding set identities.

## 1. Bracketing precedence and basic set operations

There is only one operator precedence rule: **negation (`not`, $\neg$) binds strongest**. All other mixed connectives (`and`, `or`, `if-then`, `iff`) and set operations ($\cup, \cap, \setminus$) require explicit brackets; there is no rule placing $\cap$ ahead of $\cup$.

Test this on `not A and not B or C`:
- Without any precedence rule, the two binary skeletons `((A and B) or C)` and `(A and (B or C))` allow `not` to attach at several heights above `A` and `B`, producing $7$ distinct valid parenthesizations (such as `(((not A) and (not B)) or C)` versus `(not (A and (not (B or C))))`).
- With `not` binding strongest, each `not` attaches directly to its variable, leaving $2$ readings: `(((not A) and (not B)) or C)` and `((not A) and ((not B) or C))`. These are not equivalent (test $A = T, B = T, C = T$).

Fix a universe $\Omega = \{1,2,3,4\}$ with $A = \{1,2\}$ and $B = \{2,3\}$. Each set operation acts as a membership filter on $x \in \Omega$:

| Operation | Membership test for $x \in \Omega$ | Result for $A=\{1,2\},\; B=\{2,3\}$ |
| --- | --- | --- |
| $A \cup B$ | $x \in A$ or $x \in B$ | $\{1,2,3\}$ |
| $A \cap B$ | $x \in A$ and $x \in B$ | $\{2\}$ |
| $A \setminus B$ | $x \in A$ and $x \notin B$ | $\{1\}$ |
| $A \Delta B$ | $x$ lies in exactly one of $A, B$ | $\{1,3\}$ |
| $\overline{A}$ | $x \in \Omega$ and $x \notin A$ | $\{3,4\}$ |

Set difference is non-commutative ($A \setminus B \ne B \setminus A$). Symmetric difference $A \Delta B = (A \setminus B) \cup (B \setminus A)$ flips membership at every element of $B$, so $Z \Delta \{1\} = Z$ has no solution. Complementation $\overline{A} = \Omega \setminus A$ is defined only after fixing $\Omega$.

## 2. Elements, power sets, families, and partitions

Keep three levels distinct:
- **Element:** $1 \in \{1,2\}$, whereas $\{1\} \notin \{1,2\}$.
- **Subset:** $\{1\} \subseteq \{1,2\}$, and $\varnothing \subseteq S$ for every set $S$ (even when $\varnothing \notin S$).
- **Power set $2^S$:** the set of all subsets of $S$, with $|2^S| = 2^{|S|}$. For $S = \{1,2\}$, $2^S = \{\varnothing, \{1\}, \{2\}, \{1,2\}\}$.

For a **set family** $\mathcal M$ (a set of sets), $\bigcup \mathcal M = \{x \mid \exists m \in \mathcal M : x \in m\}$ and $\bigcap \mathcal M = \{x \mid \forall m \in \mathcal M : x \in m\}$. On $\mathcal M = \{\{1,2\}, \{2,3\}\}$, $\bigcup \mathcal M = \{1,2,3\}$ and $\bigcap \mathcal M = \{2\}$. The family $\mathcal N = \{x \in 2^{\bigcup \mathcal M} \mid \forall m \in \mathcal M : x \subseteq m\}$ therefore consists of all subsets of $\bigcap \mathcal M = \{2\}$, namely $\mathcal N = \{\varnothing, \{2\}\}$, giving $\bigcup \mathcal N = \{2\}$ and $\bigcap \mathcal N = \varnothing$ (since $\varnothing \in \mathcal N$).

A **partition** $P$ of a set $A$ is a set of nonempty, pairwise disjoint subsets of $A$ whose union is $A$. For example, any partition of $A = \{a,b,c,d\}$ into $|P| = 3$ blocks has block-size profile $2 + 1 + 1$: choose the pair in $\binom{4}{2} = 6$ ways and leave the remaining two elements as singletons, giving $6$ partitions.

For nested comprehensions on a finite universe $\Omega$ of size $n$:
- $\bigcup \{2^{\Omega \setminus \{y\}} \mid y \in \Omega\}$ collects every subset missing at least one element of $\Omega$, which equals $2^\Omega \setminus \{\Omega\}$ (size $2^n - 1$).
- Check small boundary cases such as $n = 1$: when $|\Omega| = 1$, the only proper subset is $\varnothing$, so the only member of $2^{\Omega \setminus \{y\}}$ is $\varnothing$.

## 3. KV maps, counterexample sets, and algebraic set rewrites

To decide whether two set expressions $L, R$ over $A, B, C \subseteq \Omega$ are always equal, arrange the $8$ regions in a **Karnaugh–Veitch (KV) map** with $B$ on the bottom row, $A$ on the middle two columns, and $C$ on the right two columns (column order `(A,C) = 00, 10, 11, 01`):

| $B \setminus (A,C)$ | $00$ ($\overline A \cap \overline C$) | $10$ ($A \cap \overline C$) | $11$ ($A \cap C$) | $01$ ($\overline A \cap C$) |
| --- | --- | --- | --- | --- |
| $0$ ($\overline B$) | $\overline A \cap \overline B \cap \overline C$ | $A \cap \overline B \cap \overline C$ | $A \cap \overline B \cap C$ | $\overline A \cap \overline B \cap C$ |
| $1$ ($B$) | $\overline A \cap B \cap \overline C$ | $A \cap B \cap \overline C$ | $A \cap B \cap C$ | $\overline A \cap B \cap C$ |

For four sets $A, B, C, D$, use a $4 \times 4$ grid with rows `(B,D) = 00, 10, 11, 01` and columns `(A,C) = 00, 10, 11, 01`.

::: manim ch02_venn_kv.mp4 | Every set identity is a membership check across KV cells
Each cell represents one combination of belonging ($1$) or not belonging ($0$) to $A$, $B$, and $C$.
:::

- **Counterexample from a KV map:** If $L$ and $R$ disagree at one cell—say $(A,B,C) = (1,0,1)$—set $\Omega = \{x\}$, $A = \{x\}$, $B = \varnothing$, $C = \{x\}$. Evaluating $L$ and $R$ yields $\{x\}$ on one side and $\varnothing$ on the other.
- **Algebraic proof of $L = R$:** Rewrite $X \setminus Y = X \cap \overline Y$ into the basis $\{\cup, \cap, \overline{\cdot}\}$; push complements inward using **De Morgan** ($\overline{X \cup Y} = \overline X \cap \overline Y$, $\overline{X \cap Y} = \overline X \cup \overline Y$) and $\overline{\overline X} = X$; then apply **distributivity** ($X \cap (Y \cup Z) = (X \cap Y) \cup (X \cap Z)$ and dual), **absorption** ($X \cup (X \cap Y) = X$ and dual), **idempotence** ($X \cup X = X$), **complement** ($X \cup \overline X = \Omega$, $X \cap \overline X = \varnothing$), and **combining** ($(X \cap Y) \cup (X \cap \overline Y) = X$) until both sides coincide, or expand both into DNF.

## 4. Product grids, words, alphabets, and infinite streams

Ordered pairs distinguish order ($(1,2) \ne (2,1)$), and $|A \times B| = |A|\cdot|B|$. On $\Omega = \{1,2,3\}$ with $A = \{1,2\}$ ($\overline A = \{3\}$), compare complementing in $\Omega$ versus in $\Omega \times \Omega$:
- $\overline A \times \overline A = \{(3,3)\}$ ($1$ pair: both coordinates lie outside $A$).
- $\overline{A \times A} = (\Omega \times \Omega) \setminus (A \times A) = (\overline A \times A) \cup (A \times \overline A) \cup (\overline A \times \overline A)$ ($9 - 4 = 5$ pairs: at least one coordinate lies outside $A$).
- **Nesting and length-$1$ tuples:** $A \times (A \times A)$, $(A \times A) \times A$, and $A \times A \times A$ all have size $|A|^3$ yet are pairwise distinct sets. Likewise $A^0 = \{()\}$ (one empty tuple, size $1$), and $A^1 = \{(a) \mid a \in A\}$ has the same size as $A$ yet $A^1 \ne A$, because the $1$-tuple $(a)$ is not the bare element $a$.

**Alphabets and finite words:** A set $\Sigma$ is a valid **alphabet** only if concatenating symbols recovers the underlying tuple uniquely. Over $\{a, b, c, ac\}$, the string `ac` parses as both the $1$-tuple `(ac)` and the $2$-tuple `(a, c)`, so $\{a, b, c, ac\}$ is not an alphabet. Over a valid alphabet $\Sigma$, $\Sigma^0 = \{\varepsilon\}$ (always check the empty word $\varepsilon$), $\Sigma^* = \bigcup_{k \in \mathbb N_0} \Sigma^k$, and **language concatenation** is $L \circ L' = \{uv \mid u \in L,\; v \in L'\}$, which is non-commutative in general (though $\Sigma^1 \circ \Sigma^2 = \Sigma^3 = \Sigma^2 \circ \Sigma^1$).

**Infinite streams ($\Sigma^\omega$):** For infinite sequences $s = (s_i)_{i \in \mathbb N_0} \in \Sigma^\omega$ with $A_k = \{s \mid s_k = a\}$, indexed $\bigcup$ reads as $\exists$ and indexed $\bigcap$ reads as $\forall$:
- **Eventually always $a$:** $\bigcup_{k \in \mathbb N_0} \bigcap_{j \ge k} A_j$ ($\exists k\;\forall j \ge k : s_j = a$).
- **Infinitely often $a$:** $\bigcap_{k \in \mathbb N_0} \bigcup_{j \ge k} A_j$ ($\forall k\;\exists j \ge k : s_j = a$).
- **Only $b$ until the first $a$:** $\bigcup_{k \in \mathbb N_0} \bigl(A_k \cap \bigcap_{l < k} B_l\bigr)$ requires an $a$ to occur (*strong until*); if “no $a$ ever occurs” is also permitted (*weak until*), take the union with $\bigcap_{l \in \mathbb N_0} B_l$.
- **Whenever $a$ occurs at $k$, $c$ occurs at $k+1$:** $\bigcap_{k \in \mathbb N_0} (\overline{A_k} \cup C_{k+1})$ (where $\overline{A_k} = B_k \cup C_k$ over $\{a,b,c\}$).

## 5. $k$-ary relations, projections, and joins

A **$k$-ary relation** $R \subseteq A_1 \times \dots \times A_k$ is a set of $k$-tuples (a database table). Two operations query and combine tables:
- **Projection $\pi_{i_1, \dots, i_\ell}(R)$:** keeps and reorders columns $i_1, \dots, i_\ell$, collapsing duplicate rows.
- **Join $R \bowtie_{i_0 = j_0} S$:** pairs every $r \in R$ and $s \in S$ satisfying $r_{i_0} = s_{j_0}$ into $(r, s)$.

Factoring a $3$-column table `IdToName(id, first, last)` into `IdToFirst(id, first)` and `IdToLast(id, last)` removes duplicate storage; joining on the shared `id` column and projecting out the duplicate column recovers the original table: $\pi_{1,2,4}(\text{IdToFirst} \bowtie_{1=1} \text{IdToLast})$.
