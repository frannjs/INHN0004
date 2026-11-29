Endorelations are classified by universal axioms, closure criteria ($R^*$ as a partial order or equivalence relation), SCC condensation graphs, Myhill–Nerode equivalence classes, algebraic relation laws, and modular congruences.

## 1. Endorelation properties, strict weak orders, and $R^*$ criteria

Let $R \subseteq A \times A$ be an endorelation on $A$. Every property below is universally quantified, so a single counterexample disproves it:

| Property | Universal condition | Single failure witness |
| --- | --- | --- |
| **Reflexive** | $\forall a\in A : aRa$ | One $a\in A$ with $(a,a)\notin R$ |
| **Irreflexive** | $\forall a\in A : \neg(aRa)$ | One $a\in A$ with $(a,a)\in R$ |
| **Symmetric** | $\forall a,b : aRb \implies bRa$ | One $(a,b)\in R$ with $(b,a)\notin R$ |
| **Antisymmetric** | $\forall a,b : (aRb \land bRa) \implies a=b$ | Distinct $a\ne b$ with both $(a,b),(b,a)\in R$ |
| **Asymmetric** | $\forall a,b : aRb \implies \neg(bRa)$ | Any loop $(a,a)\in R$, or any two-way pair $(a,b),(b,a)\in R$ |
| **Transitive** | $\forall a,b,c : (aRb \land bRc) \implies aRc$ | Chained $(a,b),(b,c)\in R$ with $(a,c)\notin R$ |

Three boundary distinctions: (1) *irreflexive* is not “not reflexive” ($\{(1,1)\}$ on $\{1,2\}$ is neither); (2) *symmetric* and *antisymmetric* can hold simultaneously ($\mathrm{Id}_A$ is both); (3) *antisymmetry* permits loops, while *asymmetry* forbids them.

Combining properties gives four relation classes:
- **Equivalence relation:** reflexive, symmetric, and transitive.
- **Partial order:** reflexive, antisymmetric, and transitive.
- **Total (linear) order:** a partial order where every pair is comparable ($\forall a,b \in A : aRb \lor bRa$).
- **Strict weak ordering (SWO):** asymmetric, transitive, and its incomparability relation $(A \times A) \setminus (R \cup R^\top)$ is transitive (hence an equivalence relation). On $\{1,2,3\}$ with $R = \{(1,3)\}$, $1$ and $2$ are incomparable and $2$ and $3$ are incomparable, yet $1$ and $3$ are comparable—so $R$ is a strict order that fails SWO.

::: lab relation_properties
:::

Because $R^*$ is always reflexive and transitive, only the third axiom decides its class:
- **$R^*$ is a partial order** $\iff R^*$ is antisymmetric $\iff R^* \cap (R^*)^\top = \mathrm{Id}_A$ $\iff$ $(A, R)$ has no directed cycle of length $\ge 2$ (self-loops do not violate antisymmetry). In that case, $R^*$ is the **least partial order containing $R$**, and its **Hasse diagram** is $H_{R^*} = (R^* \setminus \mathrm{Id}_A) \setminus (R^* \setminus \mathrm{Id}_A)^2$. Note that $H_{R^*} \ne R \setminus RR$ in general: if $R$ contains $1 \to 2 \to 3 \to 4$ plus the length-$3$ shortcut $1 \to 4$, then $(1,4)$ survives $R \setminus RR$ (it lies in $R^3$, not $R^2$) yet drops out of $H_{R^*}$.
- **$R^*$ is an equivalence relation** $\iff R^*$ is symmetric $\iff$ every edge $(a,b) \in R$ has a return path $(b,a) \in R^*$ (every CC is an SCC).

For any endorelation $E \subseteq V \times V$:
- The **least equivalence relation containing $E$** is $(E \cup E^\top)^*$ (classes are undirected **connected components, CCs**).
- The **greatest equivalence relation contained in $E^*$** is $S = E^* \cap (E^*)^\top$ (classes are **strongly connected components, SCCs**).
- The **SCC condensation graph** $(V_S, E_S)$ has vertices $V_S = V/S$ and edges $E_S = \{(C, C') \mid (C \times C') \cap E \ne \varnothing\}$. A class $C$ receives a self-loop $(C,C) \in E_S$ iff $C$ contains at least one internal edge of $E$ (so every cycle of length $\ge 2$ and every looped singleton gets a loop in $E_S$, while a loopless singleton does not).

## 2. Infinite closures vs. exact-$n$ stabilization

On a finite set $A$ of size $n$, $R^* = R^{<n}$ stabilizes in fewer than $n$ steps. On the infinite set $\mathbb N_0$, the successor relation $R = \{(k, k+1) \mid k \in \mathbb N_0\}$ satisfies $(0, n+1) \in R^* \setminus R^{\le n}$ for every $n \in \mathbb N_0$, so $R^{\le n} \subsetneq R^*$ for all $n$. Truncating to the finite chain $S_n = \{(0,1), (1,2), \dots, (n-1,n)\}$ on $\mathbb N_0$ gives $(0,n) \notin S_n^{\le n-1}$ while no path exceeds length $n$, achieving exact stabilization $S_n^{\le n-1} \subsetneq S_n^{\le n} = S_n^*$.

## 3. Myhill–Nerode equivalence, prefix trees, and quotients

Given an alphabet $\Sigma$ and a language $L \subseteq \Sigma^*$, the **Myhill–Nerode relation** $\sim_L$ on $\Sigma^*$ is

$$
u \sim_L v \;\iff\; \forall z \in \Sigma^* : \bigl(uz \in L \iff vz \in L\bigr).
$$

Two prefixes are equivalent when no suffix $z$ distinguishes them with respect to $L$. Because $\iff$ is an equivalence, $\sim_L$ is an equivalence relation, and it is **right-congruent**: if $u \sim_L v$, then $ua \sim_L va$ for every $a \in \Sigma$ (since $(ua)z = u(az) \in L \iff v(az) = (va)z \in L$).

::: outline Determining Myhill–Nerode classes
1. **Identify the minimal state:** Determine the minimal information about prefix $u$ needed to decide $uz \in L$. Check for **dead states**: if reading a symbol makes reaching $L$ impossible for all future suffixes, all such prefixes merge into a single dead class.
2. **Prove equivalence within each class:** For arbitrary $u, v$ in the same class and arbitrary $z \in \Sigma^*$, show $uz \in L \iff vz \in L$.
3. **Prove pairwise inequivalence:** For every pair of distinct representatives $(u_i, u_j)$, exhibit one separating suffix $z$ with $u_i z \in L \not\iff u_j z \in L$.
4. **Construct the quotient transition graph:** Draw one node per class $[u]_{\sim_L}$ with a directed $a$-edge $[u] \xrightarrow{a} [ua]$ for each $a \in \Sigma$ (well-defined by right-congruence).
:::

Example on $\Sigma = \{a,b\}$: $L = \{w \in \Sigma^* \mid w \text{ contains the contiguous block } ab\}$. Three classes suffice:
- **$[\varepsilon]$:** no `ab` yet, and does not end in `a` (e.g. $\varepsilon, b, bb$). Reading `a` moves to $[a]$; reading `b` stays in $[\varepsilon]$.
- **$[a]$:** no `ab` yet, and ends in `a` (e.g. $a, ba, aa$). Reading `b` completes `ab` and moves to $[ab]$; reading `a` stays in $[a]$. (For a non-contiguous condition such as *contains both $a$ and $b$*, an intermediate symbol would not reset $[a]$.)
- **$[ab]$:** already contains `ab`. Every continuation stays in $[ab]$.

Separating witnesses: $z = \varepsilon$ separates $[ab]$ from $[\varepsilon]$ and $[a]$; $z = b$ separates $[\varepsilon]$ from $[a]$ ($\varepsilon b = b \notin L$ while $ab \in L$).

## 4. Elementwise and algebraic relation proofs

To prove a relation inclusion $L \subseteq R$, fix an arbitrary pair $(a,b) \in L$, unpack the definitions (reversing arrows for $^\top$, introducing stepping stones for products, or writing a $k$-step path for closures), and derive $(a,b) \in R$. For $L = R$, prove both inclusions or a chain of $\iff$ equivalences.

Four standard proof techniques:
1. **Unpacking pairs and paths:** $(RS)^\top = S^\top R^\top$ follows by reversing $a \xrightarrow{R} x \xrightarrow{S} b$ into $b \xrightarrow{S^\top} x \xrightarrow{R^\top} a$. Similarly, $R \subseteq S \implies R^+ \subseteq S^+$ replaces each edge of a $k$-step $R$-path with an $S$-edge, and transposing a $k$-step $R$-path backward proves $(R^\top)^k = (R^k)^\top$ and $(R^*)^\top = (R^\top)^*$.
2. **Induction on powers:** Prove $(\mathrm{Id}_A \cup R)^k = R^{\le k}$ by induction on $k \in \mathbb N_0$ (base $k = 0$: $\mathrm{Id}_A = R^{\le 0}$; step: $(\mathrm{Id}_A \cup R) R^{\le k} = R^{\le k} \cup R^{k+1} = R^{\le k+1}$), giving $(\mathrm{Id}_A \cup R)^n = R^*$ on a finite set of size $n$.
3. **Algebraic closure minimality:** $R^*$ is the least reflexive and transitive relation containing $R$: if $\mathrm{Id}_A \subseteq X$, $R \subseteq X$, and $XX \subseteq X$, then $R^* \subseteq X$. For example, to prove $(R^+)^+ = R^+$ algebraically: $R^+ \subseteq (R^+)^+$ holds by $X \subseteq X^+$; conversely, because $R^+$ is transitive ($R^+ R^+ \subseteq R^+$), induction shows $(R^+)^k \subseteq R^+$ for all $k \ge 1$, so $(R^+)^+ = \bigcup_{k\ge 1} (R^+)^k \subseteq R^+$. Note that $R^+ R^+ \subsetneq R^+$ is possible ($R = \{(1,2)\}$ has $R^+ = \{(1,2)\}$ while $R^+ R^+ = \varnothing$).
4. **Intersection vs. union:** Intersecting two equivalence relations (or two partial orders) preserves reflexivity, symmetry, antisymmetry, and transitivity. Union $R \cup S$ preserves reflexivity and symmetry, yet can break both transitivity ($\{(1,2)\} \cup \{(2,3)\}$ lacks $(1,3)$) and antisymmetry ($\{(1,2)\} \cup \{(2,1)\}$).

## 5. Congruence inclusion, intersections, and equivalence classes

For $m \ge 1$, $(a,b) \in {\equiv_m} \iff m \mid (a - b) \iff \exists c \in \mathbb Z : a - b = m c$. A larger modulus is stricter and contains fewer pairs: ${\equiv_6} \subseteq {\equiv_3}$ (if $a - b = 6c = 3(2c)$, then $3 \mid (a - b)$). In general:

$$
{\equiv_m} \cap {\equiv_n} \;=\; {\equiv_{\mathrm{lcm}(m,n)}}, \qquad\text{and}\qquad {\equiv_m} \subseteq {\equiv_n} \;\iff\; n \mid m.
$$

The second equivalence follows directly from the first: ${\equiv_m} \subseteq {\equiv_n} \iff {\equiv_m} \cap {\equiv_n} = {\equiv_m} \iff \mathrm{lcm}(m,n) = m \iff n \mid m$. For any two equivalence relations $R, S$, the equivalence class of $a$ in $R \cap S$ is the intersection of its individual classes: $[a]_{R \cap S} = [a]_R \cap [a]_S$.

::: practice Collapse simultaneous remainder constraints
If an integer $x$ satisfies $x \equiv_2 1$, $x \equiv_3 1$, and $x \equiv_4 1$, what single congruence captures all three?
::: hint
Rewrite each condition as $(x, 1) \in {\equiv_m}$ and intersect the three relations.
::: answer
$(x, 1) \in {\equiv_2} \cap {\equiv_3} \cap {\equiv_4} = {\equiv_{\mathrm{lcm}(2,3,4)}} = {\equiv_{12}}$, so $x = 12k + 1$ for some $k \in \mathbb Z$.
:::
