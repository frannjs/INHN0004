Binary relations provide products, transposes, closures, and matrix degree laws; mathematical induction provides the proof mechanism for sums, finite sets, multi-step recurrences, Tower of Hanoi bounds, and Fibonacci counts.

## 1. Products, transposes, closures, and early stabilization

A binary relation $R \subseteq A \times B$ can be drawn as directed edges ($a \to b$ when $aRb$) or stored as a $0/1$ matrix $M_R$ with entry $(a,b)$ equal to $1$ iff $aRb$.
- **Transpose (converse):** $R^\top = \{(b,a) \in B \times A \mid (a,b) \in R\}$ reverses every arrow and transposes $M_R$.
- **Relational product:** $RS = \{(a,c) \in A \times C \mid \exists b \in B : aRb \land bSc\}$ collects all two-step walks ($R$ first, then $S$). On $A=\{1,2,3\}$ with $R=\{(1,2),(2,3)\}$ and $S=\{(2,1),(3,2)\}$, we obtain $RS = \{(1,1),(2,2)\}$ while $SR = \{(2,2),(3,3)\} \ne RS$. In matrices, $M_{RS} = M_R M_S$ under Boolean arithmetic ($\lor$ for $+$, $\land$ for $\cdot$).

::: manim relational_product.mp4 | Stepping stones in $RS$ and $M_R M_S$
Fix a starting row in $M_R$ and a target column in $M_S$: a shared stepping stone $b$ with $aRb$ and $bSc$ sets the product entry to $1$.
:::

For an endorelation $R \subseteq A \times A$, define $R^0 = \mathrm{Id}_A = \{(a,a)\mid a\in A\}$, $R^{k+1} = R^k R$, $R^{\le k} = \bigcup_{i=0}^k R^i$, $R^+ = \bigcup_{k \in \mathbb N} R^k$ ($\ge 1$ steps), and $R^* = \mathrm{Id}_A \cup R^+ = \bigcup_{k \in \mathbb N_0} R^k$ ($\ge 0$ steps). Three closure facts simplify computation:
1. **Finite bound and early stabilization:** On a finite set of size $n = |A|$, every shortest walk visits each vertex at most once, so $R^* = R^{<n} = R^{\le n-1}$. Computation stops earlier as soon as $R^{k+1} \subseteq R^{\le k}$ (no new pairs appear at step $k+1$): multiplying by $R$ again cannot add new pairs, so $R^{\le k} = R^*$.
2. **Algebraic simplification:** Nested closures collapse before computing matrices—for instance, $(S^+)^+ = S^+$, $(S^* S)^* S^* = S^*$, and $S^*(S^* S)^+ = S^+$.
3. **Component closures:**
   - **Connected components (CCs):** $(R \cup R^\top)^*$ ignores edge directions (the least equivalence relation containing $R$).
   - **Strongly connected components (SCCs):** $R^* \cap (R^\top)^* = R^* \cap (R^*)^\top$ retains pairs $(a,b)$ reachable from each other in both directions.

::: lab relation_closure
:::

## 2. Induction schema: sums, sets, recurrences, and strides

Every induction proof follows the nested `I.B. / I.S.` structure:

::: outline Induction schema (I.B. and I.S.)
- **I.B. (Induction Basis):** Verify the claim at the starting index $n_0$ (for an $r$-step recurrence, verify all $r$ initial indices $n_0, \dots, n_0 + r - 1$).
- **I.S. (Induction Step):** Fix an arbitrary $n \ge n_0$.
  - **I.A. (Induction Assumption):** Assume the claim holds for $n$ (or for all $k \le n$ in strong induction, or for the window $n, \dots, n+r-1$).
  - **I.C. (Induction Claim):** State the claim for $n + 1$ (or $n + r$).
  - **Proof of I.C.:** Derive the I.C., marking the step where the I.A. is applied.
:::

Four recurring induction patterns:
1. **Sums and products:** Peel off the last term $i = n + 1$ so the $n$-term sum exposes the I.A., e.g. $\sum_{i=1}^{n+1} (2i-1) = (\sum_{i=1}^n (2i-1)) + (2n+1) \stackrel{\text{I.A.}}{=} n^2 + 2n + 1 = (n+1)^2$.
2. **Finite-set cardinalities:** To prove $|2^A| = 2^{|A|}$ by induction on $n = |A|$, check $n = 0$ ($2^\varnothing = \{\varnothing\}$, size $1 = 2^0$), then for $|A| = n + 1$ pick $a_0 \in A$ and split subsets of $A$ into those excluding $a_0$ ($2^{A\setminus\{a_0\}}$) and those including $a_0$ (same size), doubling the count. For $|A^k| = |A|^k$ (by induction on $k$), start at $k = 0$ ($A^0 = \{()\}$, size $1 = |A|^0$) and peel off the last coordinate.
3. **2-step and 3-step linear recurrences:** Suppose $a_0 = 2$, $a_1 = 5$, and $a_{n+2} = 5 a_{n+1} - 6 a_n$; prove $a_n = 2^n + 3^n$ for all $n \in \mathbb N_0$.
   - **I.B.:** Check both $n = 0$ ($2^0 + 3^0 = 2 = a_0$) and $n = 1$ ($2^1 + 3^1 = 5 = a_1$). (For a $3$-step recurrence, verify $n = 0, 1, 2$.)
   - **I.S.:** Fix $n \in \mathbb N_0$. **I.A.:** Assume $a_n = 2^n + 3^n$ and $a_{n+1} = 2^{n+1} + 3^{n+1}$. **I.C.:** Show $a_{n+2} = 2^{n+2} + 3^{n+2}$. **Proof of I.C.:** Substitute both terms and group like powers ($2^n$ with $2^n$, $3^n$ with $3^n$): $a_{n+2} = 5(2^{n+1} + 3^{n+1}) - 6(2^n + 3^n) = (10 - 6)2^n + (15 - 6)3^n = 4\cdot 2^n + 9\cdot 3^n = 2^{n+2} + 3^{n+2}$.
4. **Stride-$s$ induction:** When a claim targets every $s$-th index (such as proving $3 \mid F_{4k}$ for all $k \in \mathbb N_0$), induct on $k$ rather than $n$, and unroll the recurrence $s$ times symbolically: $F_{m+4} = F_{m+3} + F_{m+2} = 2F_{m+2} + F_{m+1} = 3F_{m+1} + 2F_m$. Setting $m = 4k$ with $F_{4k} = 3q$ yields $F_{4(k+1)} = 3(F_{4k+1} + 2q)$, which is divisible by $3$.

## 3. Tower of Hanoi: upper bound, lower bound, and variants

Let $m_n$ be the minimum number of moves needed to transfer $n$ distinct disks from peg $A$ to peg $C$ via peg $B$.
- **Upper bound ($m_n \le 2^n - 1$):** Move the top $n - 1$ disks to $B$, move disk $n$ to $C$ ($1$ move), then move the $n - 1$ disks from $B$ to $C$. With $m_0 = 0$, this gives $m_n \le 2 m_{n-1} + 1$, hence $m_n \le 2^n - 1$ by induction.
- **Lower bound ($m_n \ge 2^n - 1$):** Track the largest disk $n$ in any legal solution. Just before disk $n$'s first move, all $n - 1$ smaller disks must sit on the spare peg ($\ge m_{n-1}$ moves). Disk $n$ moves at least once ($+1$). After disk $n$'s final arrival on $C$, all $n - 1$ smaller disks still lie off $C$ and require at least $m_{n-1}$ moves to stack on top of disk $n$. Thus $m_n \ge 2 m_{n-1} + 1$, forcing $m_n = 2^n - 1$.

::: manim ch03_hanoi_induction.mp4 | Recursive clearance of the largest disk
Every optimal solution must clear the $n-1$ smaller disks onto one spare peg before the largest disk moves, then rebuild the stack on top.
:::

Two doubled-disk variants ($2n$ disks, two of each size):
- **Uncoloured identical pairs:** Clearing the top $n - 1$ pairs takes $d_{n-1}$ moves, moving the two largest disks across takes $2$ moves, and rebuilding takes $d_{n-1}$ moves: $d_n = 2 d_{n-1} + 2$ ($d_0 = 0$), giving $d_n = 2^{n+1} - 2$.
- **Alternating red and white pairs (preserving colour order):** Moving a $2$-disk pair across once reverses its top-to-bottom colour order. To preserve alternating colours at size $n + 1$, run five phases: (I) move the top $n$ pairs to spare peg $B$ using the uncoloured $d_n$ moves (reversing their colours), (II) move the bottom red/white pair to target peg $C$ ($2$ moves, reversing it), (III) move the $n$ pairs back to $A$ ($d_n$ moves, restoring colours), (IV) move the bottom pair via $B$ or directly to restore its colour order, and (V) place the top $n$ pairs in proper order on $C$ (inductively $B_n$ moves), giving the recurrence bound from $d_n$.

## 4. Fibonacci counts on lines and circles

Let $T_n$ count binary words of length $n$ with no adjacent `1`s along a straight line, and $R_n$ around a circular table (where positions $1$ and $n$ are adjacent). Base values: $T_0 = 1$ (empty word $\varepsilon$), $T_1 = 2$ (`0, 1`), $T_2 = 3$ (`00, 01, 10`), $T_3 = 5$.

Splitting any valid word of length $n \ge 2$ on its last digit (`...0` gives $T_{n-1}$ words; `...01` gives $T_{n-2}$ words) yields $T_n = T_{n-1} + T_{n-2}$. Matching initial values against $F_0 = 0, F_1 = 1, F_2 = 1, F_3 = 2, F_4 = 3$ gives $T_n = F_{n+2}$ for all $n \in \mathbb N_0$.

For the round table ($n \ge 3$), split on seat $1$: `0...` leaves an unconstrained line of length $n - 1$ ($T_{n-1}$ ways), while `1...` forces both neighbors (seats $2$ and $n$) to be `0`, leaving a free line of length $n - 3$ ($T_{n-3}$ ways). Thus

$$
R_n = T_{n-1} + T_{n-3} = F_{n+1} + F_{n-1} \qquad (n \ge 3),
$$

with $R_1 = 1$ (`0` only, since seat $1$ is adjacent to itself modulo $1$) and $R_2 = 3$ (`00, 01, 10`, matching $F_3 + F_1 = 3$).

## 5. Degree characterizations via $RR^\top$ and consanguinity

For $R \subseteq A \times B$, write $aR = \{b \in B \mid aRb\}$ (successors of $a$) and $Rb = \{a \in A \mid aRb\}$ (predecessors of $b$). Unpack the two self-products:
- **$(a,a') \in RR^\top \iff \exists b \in B : aRb \land a'Rb$** ($a$ and $a'$ share a target):
  - $\mathrm{Id}_A \subseteq RR^\top \iff \forall a \in A : |aR| \ge 1$ (every row of $M_R$ has $\ge 1$ entry equal to $1$).
  - $RR^\top \subseteq \mathrm{Id}_A \iff \forall b \in B : |Rb| \le 1$ (no two distinct $a \ne a'$ share a target: every column has $\le 1$ entry equal to $1$).
- **$(b,b') \in R^\top R \iff \exists a \in A : aRb \land aRb'$** ($b$ and $b'$ share a source):
  - $R^\top R \subseteq \mathrm{Id}_B \iff \forall a \in A : |aR| \le 1$ (every row has $\le 1$ entry equal to $1$).
  - $\mathrm{Id}_B \subseteq R^\top R \iff \forall b \in B : |Rb| \ge 1$ (every column has $\ge 1$ entry equal to $1$).

Combining both equalities ($RR^\top = \mathrm{Id}_A$ and $R^\top R = \mathrm{Id}_B$) forces $|aR| = 1$ and $|Rb| = 1$ everywhere (a bijection / permutation matrix). To refute the claim that $RR^\top = \mathrm{Id}_A$ alone forces $|aR| = 1$, take a $2 \times 3$ matrix where one row has two $1$s in separate columns ($|aR| = 2$ while every column has at most one $1$).

The same algebra models family relations when $R$ is *"is parent of"*: grandchild is $R^2$, grandparent is $(R^\top)^2$, sibling is $(R^\top R) \setminus \mathrm{Id}$ (distinct people sharing a parent), and first cousin is $((R^\top)^2 R^2) \setminus (R^\top R)$ (distinct people sharing a grandparent without sharing a parent; verify whether $R$ is directed parent$\to$child or child$\to$parent in the problem statement).
