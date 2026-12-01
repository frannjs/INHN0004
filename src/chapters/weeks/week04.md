Endorelations are classified by six universal axioms that combine into equivalence relations, partial orders, total orders, and strict weak orderings; understanding closure stabilization on finite versus infinite sets, Myhill–Nerode equivalence on words, algebraic relation proof methods, and modular congruence on $\mathbb Z$ forms the toolkit for structural reasoning about relations.

## 1. Endorelation axioms and structural classes

Let $R \subseteq A \times A$ be an endorelation on a nonempty set $A$. Every axiom below is universally quantified, so proving it requires checking all elements (or pairs/triples), whereas refuting it requires one explicit witness:

| Property | Logical condition | Algebraic form | Single counterexample witness |
| --- | --- | --- | --- |
| **Reflexive** | $\forall a \in A : (a,a) \in R$ | $\mathrm{Id}_A \subseteq R$ | One $a \in A$ with $(a,a) \notin R$ |
| **Irreflexive** | $\forall a \in A : (a,a) \notin R$ | $\mathrm{Id}_A \cap R = \emptyset$ | One $a \in A$ with $(a,a) \in R$ |
| **Symmetric** | $\forall a,b : aRb \implies bRa$ | $R^\top = R$ | One $(a,b) \in R$ with $(b,a) \notin R$ |
| **Antisymmetric** | $\forall a,b : (aRb \land bRa) \implies a = b$ | $R \cap R^\top \subseteq \mathrm{Id}_A$ | Distinct $a \ne b$ with $(a,b),(b,a) \in R$ |
| **Asymmetric** | $\forall a,b : aRb \implies \neg(bRa)$ | $R \cap R^\top = \emptyset$ | Any loop $(a,a) \in R$, or any pair $(a,b),(b,a) \in R$ |
| **Transitive** | $\forall a,b,c : (aRb \land bRc) \implies aRc$ | $RR \subseteq R$ | Chained $(a,b),(b,c) \in R$ with $(a,c) \notin R$ |

Three boundary distinctions:
1. **Irreflexive is not the negation of reflexive:** On $\{1,2\}$, $\{(1,1)\}$ has a loop at $1$ and lacks a loop at $2$, so it is neither reflexive nor irreflexive.
2. **Symmetric and antisymmetric are not opposites:** On $\{1,2\}$, both $\mathrm{Id}_A$ and $\emptyset$ are symmetric and antisymmetric at once, whereas $\{(1,2),(2,1),(1,3)\}$ on $\{1,2,3\}$ is neither.
3. **Antisymmetry allows self-loops; asymmetry forbids them:** Taking $a = b$ in $aRb \implies \neg(bRa)$ rules out $(a,a) \in R$, so asymmetry is equivalent to irreflexivity plus antisymmetry.

Combining these axioms defines five structural classes:
- **Equivalence relation:** reflexive, symmetric, and transitive (e.g., $=_{\mathbb Z}$, $\equiv_m$).
- **Partial order:** reflexive, antisymmetric, and transitive (e.g., $\le_{\mathbb Z}$, $\mid_{\mathbb N}$, $\subseteq$ on $2^A$, prefix order $\preceq_p$). Elements $a,b \in A$ are **comparable** if $(a,b) \in R \cup R^\top$, and **incomparable** otherwise.
- **Total (linear) order:** a partial order with no incomparable pairs ($R \cup R^\top = A \times A$).
- **Strict order:** asymmetric and transitive (for any partial order $P$, $P_s \coloneqq P \setminus \mathrm{Id}_A$ is strict).
- **Strict weak ordering (SWO):** asymmetric, transitive, and its **incomparability relation**

$$
I_R \;\coloneqq\; \{(a,b) \in A \times A \mid (a,b) \notin R \land (b,a) \notin R\} \;=\; (A \times A) \setminus (R \cup R^\top)
$$

is an equivalence relation. Since asymmetry already forces $I_R$ to be reflexive and symmetric, the decisive check is whether $I_R$ is **transitive**.

On $A = \{1,2,3\}$, compare two strict orders: $R_1 = \{(1,2),(1,3)\}$ has $I_{R_1} = \mathrm{Id}_A \cup \{(2,3),(3,2)\}$, which partitions $A$ into $\{1\}$ and $\{2,3\}$ (transitive, so $R_1$ is an SWO); by contrast, $R_2 = \{(1,3)\}$ has $(1,2),(2,3) \in I_{R_2}$ while $(1,3) \notin I_{R_2}$, so $I_{R_2}$ fails transitivity and $R_2$ is not an SWO.

## 2. Closures, Hasse reduction, and finite versus infinite stabilization

For any endorelation $R \subseteq A \times A$, $R^*$ is always reflexive and transitive (a **quasiorder**), leaving only one axiom to check for each class:
- **$R^*$ is a partial order** iff $R^*$ is antisymmetric ($R^* \cap (R^*)^\top = \mathrm{Id}_A$), meaning $(A, R)$ has no directed cycle of length $\ge 2$.
- **$R^*$ is an equivalence relation** iff $R^*$ is symmetric, meaning every edge $(a,b) \in R$ has a directed return path $(b,a) \in R^*$.

In general, $S \coloneqq R^* \cap (R^*)^\top$ partitions $A$ into **strongly connected components (SCCs)**, while $(R \cup R^\top)^*$ partitions $A$ into undirected **connected components (CCs)**. On the quotient $A/S$, reachability induces the partial order $T \coloneqq \{([a]_S, [b]_S) \mid (a,b) \in R^*\}$.

For any relation $X \subseteq A \times A$, subtracting $XX$ forms $X \setminus XX$, which deletes every edge $(a,c) \in X$ bypassed by a two-step walk $aXbXc$. For a finite partial order $P$ with strict part $P_s = P \setminus \mathrm{Id}_A$, the cover relation $H_P \coloneqq P_s \setminus P_s^2$ defines the **Hasse diagram** of $P$ and satisfies $H_P^* = P$. On a non-transitive relation $X$, however, $X \setminus XX$ removes only two-step shortcuts, not longer ones (for $X = \{(1,2),(2,3),(3,4),(1,4)\}$, $(1,4)$ lies in $X^3$ rather than $X^2$ and remains in $X \setminus XX$).

Why does finite reachability stabilize as $R^* = R^{<n} = R^{\le n-1}$ when $|A| = n$? The proof uses a **least-counterexample** argument:
1. Suppose $R^{<k} \ne R^{<n}$ for some $k \ge n$, and pick the smallest such $k_0$. Then $k_0 > n$ and $R^{<k_0 - 1} = R^{<n}$, so some pair $(a_0, a_{k_0 - 1})$ lies in $R^{k_0 - 1} \setminus R^{<n}$.
2. That pair is witnessed by a path $(a_0, a_1, \dots, a_{k_0 - 1})$ visiting $k_0$ vertices.
3. **Where finiteness enters:** Since $k_0 > n = |A|$, by the pigeonhole principle two indices $0 \le i < j \le k_0 - 1$ repeat a vertex $a_i = a_j$. Deleting the cycle $(a_i, \dots, a_j)$ produces a strictly shorter path $(a_0, \dots, a_i, a_{j+1}, \dots, a_{k_0 - 1})$ with the same endpoints.
4. Hence $(a_0, a_{k_0 - 1}) \in R^{<k_0 - 1} = R^{<n}$, a contradiction.

Finiteness enters solely at step 3 by bounding the length of any **simple path** (a path with distinct vertices). On an **infinite** set such as $\mathbb N_0$, no finite cap restricts simple path lengths, so finite-step stabilization $R^* = R^{<n}$ does not hold in general.

## 3. Equivalence classes, Myhill–Nerode equivalence, and prefix trees

For an equivalence relation $R \subseteq A \times A$, the **equivalence class** of $a \in A$ is $[a]_R \coloneqq aR = \{a' \in A \mid (a,a') \in R\} = Ra$, and the **quotient** is the partition $A/R \coloneqq \{[a]_R \mid a \in A\}$. A subset $X_R \subseteq A$ is a **(complete) system of representatives** if every $a \in A$ lies in $[r]_R$ for a unique $r \in X_R$. Proving completeness requires two checks:
1. **Pairwise inequivalence:** Distinct $r, r' \in X_R$ satisfy $(r, r') \notin R$.
2. **Exhaustiveness:** Every $a \in A$ satisfies $(a, r) \in R$ for some $r \in X_R$.

Given an alphabet $\Sigma$ and a language $L \subseteq \Sigma^*$, the **Myhill–Nerode relation** $\sim_L$ on $\Sigma^*$ is defined by

$$
u \sim_L v \;\iff\; \forall z \in \Sigma^* : \bigl(uz \in L \iff vz \in L\bigr).
$$

Two prefixes are equivalent when no suffix $z \in \Sigma^*$ distinguishes them with respect to $L$. The relation $\sim_L$ is an equivalence relation on $\Sigma^*$; refuting $u \sim_L v$ requires one **separating suffix** $z$ with $uz \in L \not\iff vz \in L$. Moreover, $\sim_L$ is **right-congruent**: if $u \sim_L v$ and $w \in \Sigma^*$, then $uw \sim_L vw$ (apply $u \sim_L v$ to extensions $z' = wz$). Consequently, the **quotient transition graph** on $\Sigma^*/{\sim_L}$ with edges $[u]_{\sim_L} \xrightarrow{x} [ux]_{\sim_L}$ ($x \in \Sigma$) is well-defined independent of the chosen representative $u$.

**Worked example:** Let $\Sigma = \{a,b\}$ and $L = \{w \in \Sigma^* \mid w \text{ ends with } ab\}$. Reading $w$ from left to right, a program only needs to track whether $w$ already ends in `ab`, else ends in `a`, else neither. This gives the representative set $X = \{\varepsilon, a, ab\}$:
- **Pairwise inequivalence:** $z = \varepsilon$ separates $ab \in L$ from $\varepsilon, a \notin L$; $z = b$ separates $a$ ($ab \in L$) from $\varepsilon$ ($\varepsilon b = b \notin L$).
- **Exhaustiveness:** Every $w \in \Sigma^*$ ends in `ab` ($wz \in L \iff z = \varepsilon \lor z \text{ ends in } ab$, so $w \sim_L ab$), ends in `a` ($wz \in L \iff z = b \lor z \text{ ends in } ab$, so $w \sim_L a$), or otherwise ($wz \in L \iff z \text{ ends in } ab$, so $w \sim_L \varepsilon$).

Visualizing $\Sigma^*$ as a **prefix tree** (the Hasse diagram of $\preceq_p$, rooted at $\varepsilon$, where each word $w$ branches to $wx$ for $x \in \Sigma$) and coloring each node by its class displays the partition directly: for $L$ above, $\varepsilon, b, bb, abb$ take the color of $[\varepsilon]$, $a, aa, ba, aba$ take the color of $[a]$, and $ab, aab, bab$ take the color of $[ab]$. The quotient transition graph on $\{[\varepsilon], [a], [ab]\}$ has transitions $[\varepsilon] \xrightarrow{a} [a]$, $[\varepsilon] \xrightarrow{b} [\varepsilon]$, $[a] \xrightarrow{a} [a]$, $[a] \xrightarrow{b} [ab]$, $[ab] \xrightarrow{a} [a]$, and $[ab] \xrightarrow{b} [\varepsilon]$.

## 4. Proving algebraic relation laws and closure characterizations

Four general methods cover proofs of relation identities, inclusions, and property preservation:

**1. Elementwise unpacking ($L \subseteq R$ and $L = R$):** Fix an arbitrary pair $(a,c)$, unpack the definitions, and chain equivalences. For example, for $R \subseteq A \times B$ and $S \subseteq B \times C$, we prove $(RS)^\top = S^\top R^\top$:

$$
(c,a) \in (RS)^\top \;\iff\; \exists b \in B : aRb \land bSc \;\iff\; \exists b \in B : cS^\top b \land bR^\top a \;\iff\; (c,a) \in S^\top R^\top.
$$

Likewise, $(R_1 \cup R_2)S = (R_1 S) \cup (R_2 S)$ follows by unpacking $\exists b : ((a,b) \in R_1 \lor (a,b) \in R_2) \land (b,c) \in S$ and distributing $\land$ over $\lor$.

**2. Induction on powers $R^k$:** Since $R^* = \bigcup_{k \in \mathbb N_0} R^k$, prove the claim for $R^k$ by induction on $k$ first, then take the union over $k$. For example, if $R \subseteq S$, then $R^* \subseteq S^*$:
- **I.B. ($k = 0$):** $R^0 = \mathrm{Id}_A \subseteq \mathrm{Id}_A = S^0$.
- **I.S.:** Fix $k \in \mathbb N_0$. **I.A.:** Assume $R^k \subseteq S^k$. **I.C.:** Show $R^{k+1} \subseteq S^{k+1}$. **Proof of I.C.:** If $(a,c) \in R^{k+1} = R^k R$, there exists $b$ with $(a,b) \in R^k \subseteq S^k$ (by I.A.) and $(b,c) \in R \subseteq S$, so $(a,c) \in S^k S = S^{k+1}$.
- Taking unions over $k \in \mathbb N_0$ gives $R^* \subseteq S^*$.

**3. Characterizing a closure as a least ($\bigcap \mathcal F$) or greatest ($\bigcup \mathcal G$) relation:**

::: outline Two-part template for $\bigcap \mathcal F$ and $\bigcup \mathcal G$
- **Least relation ($M = \bigcap \mathcal F$):** (1) Prove $M \in \mathcal F$ (giving $\bigcap \mathcal F \subseteq M$). (2) Fix arbitrary $X \in \mathcal F$ and prove $M \subseteq X$ (giving $M \subseteq \bigcap \mathcal F$).
- **Greatest relation ($M = \bigcup \mathcal G$):** (1) Prove $M \in \mathcal G$ (giving $M \subseteq \bigcup \mathcal G$). (2) Fix arbitrary $X \in \mathcal G$ and prove $X \subseteq M$ (giving $\bigcup \mathcal G \subseteq M$).
:::

Applying this to $\mathcal F = \{X \subseteq A \times A \mid \mathrm{Id}_A \subseteq X,\; R \subseteq X,\; XX \subseteq X\}$ proves $R^* = \bigcap \mathcal F$:
1. **$R^* \in \mathcal F$:** Clearly $\mathrm{Id}_A = R^0 \subseteq R^*$ and $R = R^1 \subseteq R^*$. For transitivity, concatenating an $i$-step path from $a$ to $b$ and a $j$-step path from $b$ to $c$ yields an $(i+j)$-step path from $a$ to $c$, so $(a,c) \in R^{i+j} \subseteq R^*$. Hence $\bigcap \mathcal F \subseteq R^*$.
2. **Minimality ($R^* \subseteq X$ for all $X \in \mathcal F$):** Fix $X \in \mathcal F$. By induction on $k \in \mathbb N_0$, $R^0 = \mathrm{Id}_A \subseteq X$; if $R^k \subseteq X$, then $(a,b) \in R^k \subseteq X$ and $(b,c) \in R \subseteq X$ yield $(a,c) \in XX \subseteq X$, so $R^{k+1} \subseteq X$. Taking unions over $k$ gives $R^* \subseteq X$, hence $R^* \subseteq \bigcap \mathcal F$.

**4. Property preservation versus small counterexamples:** To prove preservation, unpack the target axiom and apply the hypotheses—for instance, if $P$ is a partial order, then its dual $P^\top$ is reflexive ($(a,a) \in P \implies (a,a) \in P^\top$), antisymmetric ($(a,b),(b,a) \in P^\top \implies (b,a),(a,b) \in P \implies a = b$), and transitive ($(a,b),(b,c) \in P^\top \implies (c,b),(b,a) \in P \implies (c,a) \in P \implies (a,c) \in P^\top$). To refute a general claim, exhibit a minimal concrete counterexample: relational product does not distribute over intersection because on $\{0,1,2,3\}$, $R = \{(0,1),(0,2)\}$, $S_1 = \{(1,3)\}$, $S_2 = \{(2,3)\}$ give $R(S_1 \cap S_2) = R\emptyset = \emptyset$ while $(RS_1) \cap (RS_2) = \{(0,3)\}$.

## 5. Modular congruence on $\mathbb Z$ and refinement of equivalence relations

For $m \in \mathbb N$, **congruence modulo $m$** on $\mathbb Z$ is the equivalence relation $\equiv_m$ defined by

$$
a \equiv_m b \;\iff\; m \mid (a - b) \;\iff\; \exists k \in \mathbb Z : a - b = km.
$$

Its equivalence classes (**residue classes**) are $[a]_m \coloneqq a + m\mathbb Z = \{a + km \mid k \in \mathbb Z\}$. For example, $\mathbb Z / {\equiv_3} = \{3\mathbb Z,\; 1 + 3\mathbb Z,\; 2 + 3\mathbb Z\}$, with $\mathbb Z_3 = \{0,1,2\}$ (or $\{-1,0,1\}$) as a complete system of representatives.

For any two equivalence relations $R, S \subseteq A \times A$:
- **$R \subseteq S$ (refinement)** holds iff $[a]_R \subseteq [a]_S$ for every $a \in A$ (each $R$-class lies inside an $S$-class).
- **Class intersection:** $(a,x) \in R \cap S \iff (a,x) \in R \land (a,x) \in S$, so $[a]_{R \cap S} = [a]_R \cap [a]_S$.

Compare ${\equiv_4}$ and ${\equiv_2}$ directly:
- **${\equiv_4} \subseteq {\equiv_2}$:** If $(a,b) \in {\equiv_4}$, then $a - b = 4k = 2(2k)$ for some $k \in \mathbb Z$, so $2 \mid (a - b)$ and $(a,b) \in {\equiv_2}$ (for example, $1 + 4\mathbb Z \subseteq 1 + 2\mathbb Z$).
- **${\equiv_2} \not\subseteq {\equiv_4}$:** The pair $(0,2)$ satisfies $2 \mid (0 - 2)$ so $(0,2) \in {\equiv_2}$, whereas $4 \nmid (0 - 2)$ so $(0,2) \notin {\equiv_4}$.

A stricter divisibility condition yields fewer related pairs and a finer partition. Finally, recall that the **least common multiple** $\mathrm{lcm}(m,n)$ is the smallest positive integer divisible by both $m$ and $n$.
