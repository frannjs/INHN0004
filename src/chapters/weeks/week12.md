Inductive formula syntax, syntax trees, short-circuit truth tables, Karnaugh–Veitch maps, semantic classification, and parameterized propositional encodings establish the formal language and semantics of propositional logic.

## 1. Inductive syntax, syntax trees, and subformulas

Propositional logic defines a formal language through an **alphabet** and **formation rules**. The alphabet consists of constants $\top, \bot$; unary negation $\neg$ and binary connectives $\land, \lor, \to$ (extended with abbreviations $\leftrightarrow$ for biconditional and $\oplus$ for exclusive-or); parentheses `(` and `)`; and a set $V$ of propositional variables ($p, q, r, \dots$). The meta-level arrows $\Rightarrow$ and $\Leftrightarrow$ are not symbols of the propositional alphabet.

The set $\mathrm{Fml}$ of well-formed **propositional formulas** over $V$ is defined inductively:

$$
\mathrm{Fml}_0 := \{\top, \bot\} \cup V, \qquad \mathrm{Fml} := \bigcup_{k \in \mathbb N_0} \mathrm{Fml}_k,
$$

where $\mathrm{Fml}_{k+1} := \mathrm{Fml}_k \cup \{\neg F,\; (F \land G),\; (F \lor G),\; (F \to G),\; (F \leftrightarrow G),\; (F \oplus G) \mid F, G \in \mathrm{Fml}_k\}$. Elements of $\mathrm{Fml}_0$ are **atomic formulas**. Three strict **precedence conventions** prevent parsing ambiguity:
- $\neg$ binds strongest (so $\neg p \land q$ means $(\neg p \land q)$). There is no precedence rule between binary connectives such as $\land$ and $\lor$.
- Outermost parentheses may be dropped when unambiguous.
- Associative chains of $\land$ or $\lor$ may omit inner parentheses when the exact grouping does not change meaning.

Every strictly parenthesized formula $F \in \mathrm{Fml}$ determines a unique ordered, node-labeled **syntax tree** $T_F$: leaves carry constants or variables (height $0$), unary $\neg$ has one child, and each binary connective has an ordered left child and right child. Nodes can be addressed by binary words over $\{0, 1\}$, starting at $\varepsilon$ for the root and appending $0$ for the left (or only) child and $1$ for the right child. A **subformula** of $F$ is a well-formed infix of $F$—equivalently, the subtree rooted at some node of $T_F$. Let $V_F \subseteq V$ denote the set of variables occurring in $F$.

For example, $F = (\neg(p \land q) \to (q \lor \neg r))$ has syntax tree $T_F$ of height $3$: root $\to$ at $\varepsilon$, left subtree $\neg(p \land q)$ at $0$ ($\land$ at $00$, leaves $p$ at $000$ and $q$ at $001$), and right subtree $(q \lor \neg r)$ at $1$ (leaf $q$ at $10$, $\neg$ at $11$, leaf $r$ at $110$). Its subformulas by height are: height $0$: $p, q, r$; height $1$: $(p \land q), \neg r$; height $2$: $\neg(p \land q), (q \lor \neg r)$; height $3$: $F$.

Because $\mathrm{Fml}$ is inductively generated, claims about all formulas can be proved by **structural induction**: verify the atomic base cases ($\top, \bot, p \in V$), then prove the step for $\neg G$ and $(G \mathbin{\mathrm{op}} H)$ assuming the claim holds for $G$ and $H$.

## 2. Semantics, recursive evaluation, and short-circuit truth tables

Semantic evaluation maps formulas into the Boolean set $\mathbb B := \{0, 1\}$ with $0 < 1$ (keeping semantic truth values $1, 0$ distinct from syntactic constants $\top, \bot$). An **assignment** is a function $\beta : V' \to \{0, 1\}$ with $V' \subseteq V$. It **fits** $F$ (an **$F$-assignment**) if $V_F \subseteq V'$, and is **minimal** for $F$ if $V' = V_F$. For any fitting $\beta$, $\llbracket F \rrbracket(\beta) \in \{0, 1\}$ is defined recursively:

$$
\llbracket F \rrbracket(\beta) := \begin{cases} 1 & \text{if } F = \top, \\ 0 & \text{if } F = \bot, \\ \beta(p) & \text{if } F = p \in V, \\ 1 - \llbracket G \rrbracket(\beta) & \text{if } F = \neg G, \\ \min\{\llbracket G \rrbracket(\beta),\; \llbracket H \rrbracket(\beta)\} & \text{if } F = (G \land H), \\ \max\{\llbracket G \rrbracket(\beta),\; \llbracket H \rrbracket(\beta)\} & \text{if } F = (G \lor H), \\ \max\{1 - \llbracket G \rrbracket(\beta),\; \llbracket H \rrbracket(\beta)\} & \text{if } F = (G \to H). \end{cases}
$$

Moreover, $\llbracket G \leftrightarrow H \rrbracket(\beta) = 1$ iff $\llbracket G \rrbracket(\beta) = \llbracket H \rrbracket(\beta)$, and $\llbracket G \oplus H \rrbracket(\beta) = 1$ iff $\llbracket G \rrbracket(\beta) \ne \llbracket H \rrbracket(\beta)$.

Notice a fundamental **locality property**: because the recursion only reads $\beta(p)$ at leaves $p \in V_F$, structural induction shows that $\llbracket F \rrbracket(\beta)$ depends solely on the restriction of $\beta$ to $V_F$. Any two fitting assignments agreeing on $V_F$ assign $F$ the same truth value; values on variables outside $V_F$ have no effect.

::: manim ch01_formula_trees.mp4 | From syntax tree to bottom-up evaluation
Truth values enter at the variable leaves and propagate upward through each connective node according to its scope (the animation uses $T/F$ in place of $1/0$).
:::

A **truth table** lists $\llbracket F \rrbracket(\beta)$ across all $2^{|V_F|}$ minimal $F$-assignments using three conventions:
1. List variables alphabetically from left to right, enumerating rows in ascending binary order ("most significant bit first"), from `0...00` to `1...11`.
2. Write $F$ across the right header and place `0`, `1`, or `*` directly beneath each connective; the column beneath the root connective gives $\llbracket F \rrbracket(\beta)$.
3. Under **short-circuit evaluation**, evaluate binary connectives left to right and skip the entire right subtree—placing `*` beneath every connective in that right subtree, including unary $\neg$—whenever $0 \land H = 0$, $1 \lor H = 1$, or $0 \to H = 1$. Both children are always evaluated for $\leftrightarrow$ and $\oplus$.

Trace $F = (p \lor \neg q) \to (q \land \neg r)$ in under-connective short-circuit format (root is $\to$):

| $p$ | $q$ | $r$ | ($p$ | $\lor$ | $\neg$ | $q$) | $\to$ (root) | ($q$ | $\land$ | $\neg$ | $r$) | Skipped subtrees |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $0$ | $0$ | $0$ | | $1$ | $1$ | | $0$ | | $0$ | $*$ | | $q = 0$ skips $\neg r$ |
| $0$ | $0$ | $1$ | | $1$ | $1$ | | $0$ | | $0$ | $*$ | | $q = 0$ skips $\neg r$ |
| $0$ | $1$ | $0$ | | $0$ | $0$ | | $1$ | | $*$ | $*$ | | $\lor = 0$ skips right subtree ($\land, \neg$) |
| $0$ | $1$ | $1$ | | $0$ | $0$ | | $1$ | | $*$ | $*$ | | $\lor = 0$ skips right subtree ($\land, \neg$) |
| $1$ | $0$ | $0$ | | $1$ | $*$ | | $0$ | | $0$ | $*$ | | $p = 1$ skips $\neg q$; $q = 0$ skips $\neg r$ |
| $1$ | $0$ | $1$ | | $1$ | $*$ | | $0$ | | $0$ | $*$ | | $p = 1$ skips $\neg q$; $q = 0$ skips $\neg r$ |
| $1$ | $1$ | $0$ | | $1$ | $*$ | | $1$ | | $1$ | $1$ | | $p = 1$ skips $\neg q$ |
| $1$ | $1$ | $1$ | | $1$ | $*$ | | $0$ | | $0$ | $0$ | | $p = 1$ skips $\neg q$ |

## 3. Karnaugh–Veitch (KV) maps and set-theoretic evaluation

Fix a finite variable set $V$ and universe $\Omega := \{0, 1\}^V$. For any formula $F$ with $V_F \subseteq V$, define its satisfying-assignment set $\mathbb T_F := \{\beta \in \Omega \mid \llbracket F \rrbracket(\beta) = 1\}$. Connectives correspond to set operations on $\Omega$:

$$
\mathbb T_{F \land G} = \mathbb T_F \cap \mathbb T_G, \qquad \mathbb T_{F \lor G} = \mathbb T_F \cup \mathbb T_G, \qquad \mathbb T_{\neg F} = \Omega \setminus \mathbb T_F,
$$

$$
\mathbb T_{F \to G} = (\Omega \setminus \mathbb T_F) \cup \mathbb T_G, \qquad \mathbb T_{F \oplus G} = \mathbb T_F \triangle \mathbb T_G, \qquad \mathbb T_{F \leftrightarrow G} = \Omega \setminus (\mathbb T_F \triangle \mathbb T_G).
$$

A **Karnaugh–Veitch (KV) map** arranges assignments along rows and columns in **Gray-code order** `00, 10, 11, 01`, so adjacent cells (including wrap-around opposite edges) differ in exactly one variable. With **side-bar brackets**, every cell inside a variable's bracket has value `1` for that variable and every cell outside has value `0`:
- On **$3$ variables** $(p, q, r)$ ($2 \times 4$ grid): columns follow $(p, r)$ in order `00, 10, 11, 01` ($p$-bracket over columns $2$–$3$, $r$-bracket over columns $3$–$4$); rows follow $q$ (`row 1` is $q = 0$, `row 2` is $q = 1$).
- On **$4$ variables** $(p, q, r, s)$ ($4 \times 4$ grid): columns follow $(p, r)$ and rows follow $(q, s)$, both in Gray order `00, 10, 11, 01`.

Transferring the root column of $F = (p \lor \neg q) \to (q \land \neg r)$ from Section 2 onto the $3$-variable KV grid produces:

| $q \setminus (p, r)$ | $00$ | $10$ ($p$) | $11$ ($p, r$) | $01$ ($r$) |
| --- | --- | --- | --- | --- |
| $0$ | $0$ | $0$ | $0$ | $0$ |
| $1$ ($q$) | $1$ | $1$ | $0$ | $1$ |

Two shortcuts accelerate KV-map construction. First, one can build $\mathbb T_F$ bottom-up by applying $\cap, \cup, \setminus$ to the basic half-grid regions $\mathbb T_p, \mathbb T_q, \mathbb T_r$. Second, a single disjunctive **clause** evaluates to $0$ iff every literal in it is $0$, so it marks a single subcube of `0`s obtained by negating its literals: on $\{p, q, r\}$, $(p \lor \neg r)$ falsifies the $2$-cell column $p = 0, r = 1$, and $(p \lor \neg q \lor r)$ falsifies the single cell $(0, 1, 0)$. For a conjunction of clauses, mark `0` in each clause's falsified subcube and fill remaining cells with `1`. Moreover, by locality, any extra variable $e \notin V_F$ splits the KV map into two identical halves ($e = 0$ and $e = 1$).

## 4. Validity, satisfiability, entailment, and semantic proofs

Write $\beta \models F$ for $\llbracket F \rrbracket(\beta) = 1$ ($\beta$ satisfies $F$) and $\beta \not\models F$ for $\llbracket F \rrbracket(\beta) = 0$. At the meta level, every formula $F$ is classified as:
- **Satisfiable** iff $\exists$ fitting $\beta$ with $\llbracket F \rrbracket(\beta) = 1$ (at least one `1`).
- **Unsatisfiable (contradictory)** iff $\forall$ fitting $\beta$, $\llbracket F \rrbracket(\beta) = 0$ (all `0`s).
- **Valid (a tautology, $\models F$)** iff $\forall$ fitting $\beta$, $\llbracket F \rrbracket(\beta) = 1$ (all `1`s).
- **Invalid ($\not\models F$)** iff $\exists$ fitting $\beta$ with $\llbracket F \rrbracket(\beta) = 0$ (at least one `0`).

Thus every formula is exactly one of **valid**, **satisfiable but not valid**, or **unsatisfiable (contradictory)**.

Two semantic relations compare formulas $F$ and $G$:
- **Semantic consequence (entailment):** $F \models G$ iff $\llbracket F \rrbracket(\beta) \le \llbracket G \rrbracket(\beta)$ for every assignment $\beta$ fitting both $F$ and $G$ (equivalently, $\mathbb T_F \subseteq \mathbb T_G$).
- **Semantic equivalence:** $F \equiv G$ iff $\llbracket F \rrbracket(\beta) = \llbracket G \rrbracket(\beta)$ for every assignment $\beta$ fitting both $F$ and $G$ (equivalently, $\mathbb T_F = \mathbb T_G$: identical truth-table columns and KV maps over $V_F \cup V_G$).

For finitely many premises $F_1, \dots, F_n$, entailment is defined by conjoining the premises:

$$
F_1, \dots, F_n \models G \quad:\Longleftrightarrow\quad (F_1 \land \dots \land F_n) \models G \quad\Longleftrightarrow\quad \models ((F_1 \land \dots \land F_n) \to G).
$$

Claims quantified over arbitrary formulas $F, G, H$ are settled directly from these semantic definitions.

::: outline Proving or disproving general semantic claims
1. **Universal conclusions** ($\models F$, $F \models G$, $F \equiv G$): fix an arbitrary assignment $\beta$ fitting all mentioned formulas, apply the hypotheses to $\beta$, and expand $\llbracket \cdot \rrbracket(\beta)$ via the recursive semantics.
2. **Existential conclusions** ($G$ satisfiable or invalid): exhibit one concrete fitting assignment $\beta$ (often inherited from a hypothesis) and verify $\llbracket G \rrbracket(\beta) = 1$ (or $0$).
3. **Disproving a general claim:** pick minimal concrete formulas (typically from $\top, \bot, p, \neg p, q$) showing every hypothesis holds while the conclusion fails.
:::

Three concise examples illustrate these three moves:
- **Negation duality (proof):** $F$ is valid iff $\neg F$ is unsatisfiable. Indeed, for every fitting $\beta$, $\llbracket \neg F \rrbracket(\beta) = 1 - \llbracket F \rrbracket(\beta)$, so $\llbracket F \rrbracket(\beta) = 1$ for all fitting $\beta$ iff $\llbracket \neg F \rrbracket(\beta) = 0$ for all fitting $\beta$.
- **Ex falso quodlibet (proof):** If $F$ is unsatisfiable, then $F \models G$ for every $G$. Indeed, for any $\beta$ fitting both $F$ and $G$, unsatisfiability of $F$ gives $\llbracket F \rrbracket(\beta) = 0 \le \llbracket G \rrbracket(\beta)$.
- **Separate witnesses do not merge (disproof):** The claim "if $F$ is satisfiable and $G$ is satisfiable, then $F \land G$ is satisfiable" is false. Take $F = p$ and $G = \neg p$: $\beta_1(p) = 1$ satisfies $F$ and $\beta_2(p) = 0$ satisfies $G$, yet $\llbracket p \land \neg p \rrbracket(\beta) = \min(\beta(p), 1 - \beta(p)) = 0$ for every fitting $\beta$.

## 5. Parameterized formulas and encoding finite constraints in SAT

The **satisfiability problem (SAT)** asks whether a propositional formula $F$ has a satisfying assignment. To express finite combinatorial constraints cleanly, we use **parameterized formulas** (meta-level macros) for $n \in \mathbb N$:

$$
\bigwedge_{i=1}^n F_i := (F_1 \land (F_2 \land (\dots (F_{n-1} \land F_n)))), \qquad \bigvee_{i=1}^n F_i := (F_1 \lor (F_2 \lor (\dots (F_{n-1} \lor F_n)))).
$$

Because $\bigwedge$ and $\bigvee$ are not symbols of the propositional alphabet, they act as finite "for all $i$" and "there exists $i$" templates; only after fixing $n$ and expanding all indexed operators into binary $\land$ and $\lor$ connectives do we obtain a formula in $\mathrm{Fml}$.

Four general templates translate finite-domain rules into propositional logic:
- **"For every $i \in I$, $P(i)$ holds"** $\;\leadsto\;$ outer conjunction $\bigwedge_{i \in I} F_i$.
- **"At least one $j \in J$ holds"** $\;\leadsto\;$ disjunction $\bigvee_{j \in J} x_j$.
- **"At most one $j \in J$ holds"** $\;\leadsto\;$ pairwise exclusions $\bigwedge_{j < j' \in J} (\neg x_j \lor \neg x_{j'})$.
- **"If $A$ holds, then $B$ holds"** $\;\leadsto\;$ conditional $A \to B$ (or $\neg A \lor B$).

**Worked example 1 (Hamiltonian cycle on a directed graph $G = ([n], E)$):** Introduce variables $A_{v,i}$ ($v \in [n],\; i \in \{0, \dots, n\}$) meaning "at vertex $v$ at step $i$." The four cycle constraints become:
1. At most one vertex per step: $\bigwedge_{i=0}^{n} \bigwedge_{1 \le u < v \le n} (\neg A_{u,i} \lor \neg A_{v,i})$.
2. Every step follows an edge: $\bigwedge_{i=0}^{n-1} \bigwedge_{u \in [n]} \bigl(\neg A_{u,i} \lor \bigvee_{w \in uE} A_{w,i+1}\bigr)$.
3. Every vertex visited at least once: $\bigwedge_{v \in [n]} \bigvee_{i=0}^{n-1} A_{v,i}$.
4. Start and end at vertex $1$: $A_{1,0} \land A_{1,n}$.

Expanding condition 3 for $n = 3$ produces the concrete propositional formula

$$
(A_{1,0} \lor A_{1,1} \lor A_{1,2}) \land (A_{2,0} \lor A_{2,1} \lor A_{2,2}) \land (A_{3,0} \lor A_{3,1} \lor A_{3,2}).
$$

Nested big conjunctions multiply formula length rapidly as the domain size grows.

**Worked example 2 (Surjectivity of a finite map):** Represent $g : [2] \to [2]$ by four variables $g_{i,j}$ ($i, j \in [2]$) meaning "$g(i) = j$." The condition $\forall j \in [2]\; \exists i \in [2] : g(i) = j$ translates to

$$
\bigwedge_{j \in [2]} \bigvee_{i \in [2]} g_{i,j} \;=\; (g_{1,1} \lor g_{2,1}) \land (g_{1,2} \lor g_{2,2}).
$$

Testing concrete instances confirms the encoding: the identity map $g(1)=1, g(2)=2$ induces $\beta_g(g_{1,1}) = \beta_g(g_{2,2}) = 1$ and $\beta_g(g_{1,2}) = \beta_g(g_{2,1}) = 0$, satisfying both conjuncts, whereas the constant map $g(1)=g(2)=1$ sets $\beta_g(g_{1,2}) = \beta_g(g_{2,2}) = 0$ and falsifies the second conjunct.
