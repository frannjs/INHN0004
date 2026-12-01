Operator precedence, sets and set operations, power sets, set families, partitions, Karnaugh–Veitch maps, algebraic set identities, Cartesian products, finite words, infinite streams, and $k$-ary relational tables form the foundational discrete structures.

## 1. Bracketing precedence and basic set operations

Unbracketed expressions combining multiple operators are syntactically ambiguous unless precedence is fixed. Exactly one operator precedence rule applies: **negation (`not`, $\neg$) binds strongest**. No rule ranks `and` ahead of `or` or $\cap$ ahead of $\cup$; mixed binary connectives and mixed set operations always require explicit parentheses.

To enumerate all valid parenthesizations of an unbracketed expression:
1. Ignore every `not` and list all distinct binary syntax trees (skeletons) built from the binary connectives.
2. Reinsert each `not` above any subtree whose leftmost leaf immediately follows that `not`, ensuring that deleting all parentheses recovers the exact original string.

Apply this procedure to `not P or Q and R`:
- Ignoring `not`, there are two binary skeletons: `((P or Q) and R)` and `(P or (Q and R))`.
- Without precedence, `not` can attach directly to `P`, above `(P or Q)` in the first skeleton, or at the root of either skeleton, giving $5$ syntactically distinct readings: `(((not P) or Q) and R)`, `((not (P or Q)) and R)`, `(not ((P or Q) and R))`, `((not P) or (Q and R))`, and `(not (P or (Q and R)))`.
- With `not` binding strongest, `not` attaches directly to `P`, leaving $2$ readings: `(((not P) or Q) and R)` and `((not P) or (Q and R))`. At $P=F, Q=F, R=F$, the first evaluates to $F$ and the second to $T$, so they are not semantically equivalent.

A **set** is a collection of distinct objects where neither order nor multiplicity matters: $\{b,a,b\}=\{a,b\}$. Write $x\in M$ for membership and $x\notin M$ for non-membership. The **empty set** $\varnothing=\{\}$ satisfies $x\notin\varnothing$ for every $x$. A set is **finite** if it can be listed completely as $\{x_1,\dots,x_k\}$ ($k\in\mathbb N_0$); its **cardinality** $|M|$ counts distinct elements. Standard sets include $\mathbb N_0=\{0,1,2,\dots\}$, $\mathbb N=\{1,2,3,\dots\}$, $\mathbb Z$, $\mathbb Q$, $\mathbb R$, $[n]=\{1,\dots,n\}$ ($[0]=\varnothing$), and $\mathbb Z_n=\{0,\dots,n-1\}$ ($\mathbb Z_0=\varnothing$).

New sets are formed from an existing set $A$ by **separation** $\{x\in A\mid P(x)\}$ (keeping elements satisfying $P$) and **replacement** $\{e(x)\mid x\in A\}$ (collecting transformed outputs). Requiring an already defined base set $A$ prevents **Russell's paradox**: unrestricted comprehension would allow $R=\{x\mid x\notin x\}$, forcing the contradiction $R\in R\iff R\notin R$. Consequently, there is no "set of all sets"; any universe $\Omega$ must be a specific chosen set.

For sets $M_1, M_2$: $M_1\subseteq M_2$ iff every $x\in M_1$ lies in $M_2$; $M_1\subsetneq M_2$ iff $M_1\subseteq M_2$ and $M_2\nsubseteq M_1$; $M_1=M_2$ iff $M_1\subseteq M_2$ and $M_2\subseteq M_1$; and $M_1, M_2$ are **disjoint** iff $M_1\cap M_2=\varnothing$.

Fix $\Omega=\{a,b,c,d,e\}$, $M_1=\{a,b,c\}$, and $M_2=\{b,c,d\}$. Each basic set operation acts as a logical membership test on $x\in\Omega$:

|Operation|Membership test for $x\in\Omega$|Value here|
|---|---|---|
|$M_1\cup M_2$|$x\in M_1$ or $x\in M_2$|$\{a,b,c,d\}$|
|$M_1\cap M_2$|$x\in M_1$ and $x\in M_2$|$\{b,c\}$|
|$M_1\setminus M_2$|$x\in M_1$ and $x\notin M_2$|$\{a\}$|
|$M_1\Delta M_2$|$x$ lies in exactly one of $M_1, M_2$|$\{a,d\}$|
|$\overline{M_1}$|$x\in\Omega$ and $x\notin M_1$|$\{d,e\}$|

Set difference is non-commutative ($M_1\setminus M_2=\{a\}\ne\{d\}=M_2\setminus M_1$). Symmetric difference equals $(M_1\setminus M_2)\cup(M_2\setminus M_1)$ and satisfies $M_1=M_2\iff M_1\Delta M_2=\varnothing$. Complementation $\overline M=\Omega\setminus M$ requires a fixed universe $\Omega$.

To solve a set equation or count subsets $X\subseteq\Omega$ meeting a constraint, classify each element $e\in\Omega$ independently as **forced** ($e\in X$), **forbidden** ($e\notin X$), or **free** ($2$ choices). For example, to find all $X\subseteq\{4,5,6\}$ satisfying $X\cup\{6\}=\{5,6\}$: $4$ is forbidden (it cannot enter $X\cup\{6\}$), $5$ is forced (since $5\notin\{6\}$), and $6$ is free (already supplied by $\{6\}$), giving $2$ solutions: $\{5\}$ and $\{5,6\}$.

## 2. Power sets, set families, and partitions

Keep three membership levels strictly separate:
- **Element:** $1\in\{1,2\}$, while $\{1\}\notin\{1,2\}$. For $B=\{1,\{2\}\}$, $\{2\}\in B$ holds whereas $\{2\}\subseteq B$ fails because $2\notin B$.
- **Subset:** $\{1\}\subseteq\{1,2\}$, and $\varnothing\subseteq S$ holds vacuously for every set $S$ (even when $\varnothing\notin S$).
- **Power set $2^S$ (also $\mathcal P(S)$):** the set of all subsets of $S$, defined by $A\in 2^S\iff A\subseteq S$.

Specifying a subset of a finite set $S$ requires $|S|$ independent binary yes-or-no decisions, so $|2^S|=2^{|S|}$. When $S=\varnothing$, there are zero decisions to make and therefore exactly one completed subset (the empty set itself), which is why $|\varnothing|=0$ while $|2^\varnothing|=|\{\varnothing\}|=1$:

$$
2^\varnothing = \{\varnothing\}, \qquad
2^{\{\varnothing\}} = \{\varnothing, \{\varnothing\}\}, \qquad
2^{\{1, 2\}} = \{\varnothing, \{1\}, \{2\}, \{1, 2\}\}.
$$

In a comprehension over $2^S$, the bound variable represents a subset of $S$. For $S=\{1,2,3\}$, the set $\{X\in 2^S\mid 1\in X\text{ and }|X|=2\}$ inspects all $8$ subsets of $S$ and keeps $\{\{1,2\},\{1,3\}\}$.

For a nonempty **set family** $\mathcal S$ (a set whose elements are sets), general union and intersection are

$$
\bigcup \mathcal S = \{x \mid \exists M \in \mathcal S : x \in M\}, \qquad
\bigcap \mathcal S = \{x \mid \forall M \in \mathcal S : x \in M\},
$$

with $\bigcup\varnothing=\varnothing$ and $\bigcap\varnothing$ undefined. On $\mathcal S=\{\{1,4\},\{1,3,2\},\{1,3\}\}$, collecting elements present in at least one member gives $\bigcup\mathcal S=\{1,2,3,4\}$, while keeping elements common to all members gives $\bigcap\mathcal S=\{1\}$. For any set $M$, $\bigcup 2^M=M$ and $\bigcap 2^M=\varnothing$ (since $\varnothing\in 2^M$).

A **partition** of $M$ is a family $P\subseteq 2^M$ of nonempty ($C\ne\varnothing$), pairwise disjoint ($C=C'$ or $C\cap C'=\varnothing$) subsets covering $M$ ($\bigcup P=M$), so every element of $M$ lies in exactly one block. Thus $\{1,2,3\}$ has $5$ partitions: $\{\{1,2,3\}\}$, $\{\{1\},\{2,3\}\}$, $\{\{1,2\},\{3\}\}$, $\{\{1,3\},\{2\}\}$, and $\{\{1\},\{2\},\{3\}\}$. For any $n\in\mathbb N$, the remainder classes $\{r+n\mathbb Z\mid r\in\mathbb Z_n\}$ partition $\mathbb Z$.

## 3. KV maps, counterexamples, and algebraic set identities

Equality `=` can denote definition ($X:=Y\cup Z$), concrete set equality, an equation to solve, or a universal **identity** $L\equiv R$ holding for all $A, B, C\subseteq\Omega$.

For three sets $A, B, C\subseteq\Omega$, a **Karnaugh–Veitch (KV) map** arranges the $8$ membership combinations with $B$ on the bottom row, $A$ on the middle two columns, and $C$ on the right two columns in Gray order `(A, C) = 00, 10, 11, 01` so adjacent columns differ in one bit:

|$B\setminus(A,C)$|$00$|$10$|$11$|$01$|
|---|---|---|---|---|
|$0$ ($\overline B$)|$\overline A\cap\overline B\cap\overline C$|$A\cap\overline B\cap\overline C$|$A\cap\overline B\cap C$|$\overline A\cap\overline B\cap C$|
|$1$ ($B$)|$\overline A\cap B\cap\overline C$|$A\cap B\cap\overline C$|$A\cap B\cap C$|$\overline A\cap B\cap C$|

For four sets $A, B, C, D$, use a $4\times 4$ grid with rows `(B, D) = 00, 10, 11, 01` and columns `(A, C) = 00, 10, 11, 01`.

::: manim ch02_venn_kv.mp4 | Every set identity is a membership check across KV cells
Each cell represents one combination of belonging ($1$) or not belonging ($0$) to $A$, $B$, and $C$.
:::

To verify $L\equiv R$ with KV maps, construct both sides independently step-by-step. For $A\setminus(B\cap C)\equiv(A\setminus B)\cup(A\setminus C)$:
- **LHS:** $A$ marks columns $10, 11$; $B\cap C$ marks row $1$, columns $11, 01$; removing $B\cap C$ from $A$ leaves $(B=0,\,10)$, $(B=0,\,11)$, and $(B=1,\,10)$.
- **RHS:** $A\setminus B$ marks row $0$, columns $10, 11$; $A\setminus C$ marks column $10$ across both rows; taking their union marks the exact same three cells.

If two expressions disagree at some cell—say $(A,B,C)=(1,1,0)$—instantiating $\Omega=\{x\}$, $A=\{x\}$, $B=\{x\}$, $C=\varnothing$ produces an immediate concrete counterexample where one side yields $\{x\}$ and the other yields $\varnothing$.

Alternatively, prove identities algebraically using the standard laws below (valid for all $A, B, C\subseteq\Omega$):

|Law|Union form|Intersection / complement form|
|---|---|---|
|Idempotence|$A\cup A\equiv A$|$A\cap A\equiv A$|
|Identity / domination|$A\cup\varnothing\equiv A,\; A\cup\Omega\equiv\Omega$|$A\cap\Omega\equiv A,\; A\cap\varnothing\equiv\varnothing$|
|Commutativity|$A\cup B\equiv B\cup A$|$A\cap B\equiv B\cap A$|
|Associativity|$A\cup(B\cup C)\equiv(A\cup B)\cup C$|$A\cap(B\cap C)\equiv(A\cap B)\cap C$|
|Distributivity|$A\cup(B\cap C)\equiv(A\cup B)\cap(A\cup C)$|$A\cap(B\cup C)\equiv(A\cap B)\cup(A\cap C)$|
|Absorption|$A\cup(A\cap B)\equiv A$|$A\cap(A\cup B)\equiv A$|
|Complement|$A\cup\overline A\equiv\Omega$|$A\cap\overline A\equiv\varnothing,\; \overline{\overline A}\equiv A$|
|De Morgan|$\overline{A\cup B}\equiv\overline A\cap\overline B$|$\overline{A\cap B}\equiv\overline A\cup\overline B$|
|Difference|$A\setminus B\equiv A\cap\overline B$|$A\Delta B\equiv(A\setminus B)\cup(B\setminus A)$|

Because every law holds universally, arbitrary subexpressions may be substituted for $A, B, C$. In an algebraic proof, apply **one named law per step**, transforming LHS to RHS, RHS to LHS, or meeting in the middle:

$$
\begin{aligned}
A \setminus (B \cap C)
&\equiv A \cap \overline{B \cap C} && \text{(difference)} \\
&\equiv A \cap (\overline B \cup \overline C) && \text{(De Morgan)} \\
&\equiv (A \cap \overline B) \cup (A \cap \overline C) && \text{(distributivity)} \\
&\equiv (A \setminus B) \cup (A \setminus C) && \text{(difference).}
\end{aligned}
$$

## 4. Sequences, Cartesian products, words, and infinite streams

A **sequence** $(a_i)_{i\in I}$ ($I\subseteq\mathbb N_0$) tracks both order and multiplicity: $(1,2,1)\ne(1,1,2)$. Two sequences agree iff they have the same index set and identical entries at every index. A finite sequence indexed by $[k]$ or $\mathbb Z_k$ is a **$k$-tuple**; for $k=0$, the unique empty tuple is $()$.

The **Cartesian product** $A\times B=\{(a,b)\mid a\in A,\; b\in B\}$ has cardinality $|A\times B|=|A|\cdot|B|$; similarly $A_1\times\dots\times A_k$ collects $k$-tuples and $A^k$ is the $k$-fold product. Key properties:
- **Boundary powers:** $A^0=\{()\}$ (size $1$), whereas $A^1=\{(a)\mid a\in A\}$ satisfies $|A^1|=|A|$ yet $A^1\ne A$ because the $1$-tuple $(a)$ differs from the bare element $a$. Any empty factor makes the product $\varnothing$.
- **Distributivity:** Cartesian product distributes over $\cup$, $\cap$, and $\setminus$ on both sides.
- **Non-commutativity and non-associativity:** $A\times B\ne B\times A$ for nonempty $A\ne B$. Moreover, $A\times(B\times C)$, $(A\times B)\times C$, and $A\times B\times C$ all have size $|A||B||C|$ yet are pairwise unequal because $(a,(b,c))$, $((a,b),c)$, and $(a,b,c)$ have distinct nesting structures.
- **Complements in $\Omega\times\Omega$:** Complement notation depends on the ambient universe: $\overline X=\Omega\setminus X$ for $X\subseteq\Omega$, whereas $\overline X=(\Omega\times\Omega)\setminus X$ for $X\subseteq\Omega\times\Omega$. A pair fails to lie in $X\times Y$ as soon as *at least one* coordinate fails its test, splitting the complement into three disjoint blocks rather than one:

$$
\overline{X \times Y} = (\Omega \times \Omega) \setminus (X \times Y) = (X \times \overline Y) \cup (\overline X \times Y) \cup (\overline X \times \overline Y).
$$

With $\Omega=\{a,b,c\}$, $X=\{a\}$, and $Y=\{b,c\}$, $|X\times Y|=2$, so $|\overline{X\times Y}|=9-2=7$, whereas $|\overline X\times\overline Y|=2\cdot 1=2$ (requiring both coordinates to fail).

**Alphabets, words, and languages:** A nonempty set $\Sigma$ is an **alphabet** iff every tuple $(a_1,\dots,a_k)\in\Sigma^k$ is uniquely recoverable from the juxtaposed word $a_1\dots a_k$. Over $\{a,b,ba\}$, the string `aba` parses as both $(a,b,a)$ and $(a,ba)$, so $\{a,b,ba\}$ is not an alphabet. Over a valid alphabet $\Sigma$, $\Sigma^0=\{\varepsilon\}$ (empty word), $\Sigma^*=\bigcup_{k\in\mathbb N_0}\Sigma^k$, and any $L\subseteq\Sigma^*$ is a **language**. Concatenation satisfies $u\varepsilon=\varepsilon u=u$, $(uv)w=u(vw)$, and $|uv|=|u|+|v|$; language concatenation $LL'=\{uv\mid u\in L,\; v\in L'\}$ is non-commutative in general.

**Infinite streams ($\Sigma^\omega$):** An infinite word $s=(s_i)_{i\in\mathbb N_0}\in\Sigma^\omega$ models a stream transmitting $s_k\in\Sigma$ at time step $k$. Over $\{0,1\}$, define basic events $Z_k=\{s\in\{0,1\}^\omega\mid s_k=0\}$ and $O_k=\{s\in\{0,1\}^\omega\mid s_k=1\}$. Quantified stream properties translate systematically into indexed set operations:

|Logical pattern over indices|Set operation over $\Sigma^\omega$|
|---|---|
|$\exists k\in\mathbb N_0: E_k$|$\bigcup_{k\in\mathbb N_0}E_k$|
|$\forall k\in\mathbb N_0: E_k$|$\bigcap_{k\in\mathbb N_0}E_k$|
|Bounded range ($\forall l<k$, $\exists j>i$, $\exists m$ with $i<m<j$)|$\bigcap_{l<k}E_l,\;\bigcup_{j>i}E_j,\;\bigcup_{i<m<j}E_m$|
|Not $E$|$\overline E=\Sigma^\omega\setminus E$ (or union of other symbols at $k$)|
|If $E$ then $F$|$\overline E\cup F$|
|Case $1$ or Case $2$|$E_1\cup E_2$|

Examples over $\{0,1\}^\omega$: **at least one $1$** is $\bigcup_{k\in\mathbb N_0}O_k$; **eventually always $1$** is $\bigcup_{i\in\mathbb N_0}\bigcap_{j\ge i}O_j$; **infinitely often $1$** is $\bigcap_{i\in\mathbb N_0}\bigcup_{j\ge i}O_j$; and **at least two occurrences of $1$** is $\bigcup_{i\in\mathbb N_0}\bigcup_{j>i}(O_i\cap O_j)$.

## 5. $k$-ary relations, projections, and joins

A **$k$-ary relation** $R\subseteq A_1\times\dots\times A_k$ is a set of $k$-tuples, represented as a table whose rows are tuples and whose columns are indexed starting at $1$.

The **projection** $\pi_{i_1,\dots,i_r}(R)$ extracts and optionally reorders the listed columns:

$$
\pi_{i_1, \dots, i_r}(R) = \{(t_{i_1}, \dots, t_{i_r}) \mid (t_1, \dots, t_k) \in R\}.
$$

Because the output is a set, any projected rows that become identical collapse into one tuple.

The **join** $R_1\bowtie_{i=j}R_2$ concatenates every $k$-tuple $u\in R_1$ with every $\ell$-tuple $v\in R_2$ satisfying $u_i=v_j$:

$$
R_1 \bowtie_{i = j} R_2 = \{(u_1, \dots, u_k, v_1, \dots, v_\ell) \mid u \in R_1,\; v \in R_2,\; u_i = v_j\}.
$$

Each joined tuple has length $k+\ell$, so every column $c$ of $R_2$ shifts to position $k+c$ in the result.

**Worked example:** Let $\text{Enrolled}=\{(10,\text{CS1}),(11,\text{CS1}),(12,\text{MA1})\}$ and $\text{Room}=\{(\text{CS1},\text{H2}),(\text{MA1},\text{H5})\}$. Joining on the course code (column $2$ of `Enrolled`, column $1$ of `Room`) produces $4$-tuples `(student, course, course, room)`:

$$
\text{Enrolled} \bowtie_{2 = 1} \text{Room} = \{(10, \text{CS1}, \text{CS1}, \text{H2}),\; (11, \text{CS1}, \text{CS1}, \text{H2}),\; (12, \text{MA1}, \text{MA1}, \text{H5})\}.
$$

Projecting columns $1$ and $2+2=4$ gives each student's room:

$$
\pi_{1, 4}(\text{Enrolled} \bowtie_{2 = 1} \text{Room}) = \{(10, \text{H2}),\; (11, \text{H2}),\; (12, \text{H5})\}.
$$

When more than two relations hold the pieces of one query, chaining joins one pair at a time while tracking the cumulative column shift recovers the desired columns cleanly.
