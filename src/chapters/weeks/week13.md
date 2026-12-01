Normal forms, Karnaugh–Veitch minimization, algebraic equivalence rewrites, Tseytin's equisatisfiable encoding, the DPLL search procedure, and Horn formulas provide systematic methods for simplifying propositional formulas and deciding satisfiability.

## 1. Negation, disjunctive, and conjunctive normal forms

For a propositional formula $F$ with variable set $V_F$, a **literal** is a variable $p \in V_F$ (positive) or its negation $\neg p$ (negative). Its **dual** $\overline L$ is given by $\overline p := \neg p$ and $\overline{\neg p} := p$, so $\overline L \equiv \neg L$.

Three syntactic normal forms restrict how connectives nest (with constants $\top, \bot$ belonging to all three):
- **Negation Normal Form (NNF):** Only $\neg, \land, \lor$ appear, and $\neg$ applies exclusively directly to variables.
- **Disjunctive Normal Form (DNF):** A disjunction of conjunctions of literals, $\bigvee_{i=1}^{m}\bigl(\bigwedge_{j=1}^{m_i} L_{i,j}\bigr)$.
- **Conjunctive Normal Form (CNF):** A conjunction of disjunctions of literals (**clauses**), $\bigwedge_{i=1}^{m}\bigl(\bigvee_{j=1}^{m_i} L_{i,j}\bigr)$.

Because $m = 1$ and $m_i = 1$ are allowed, a single literal ($p$ or $\neg q$), a single clause ($p \lor \neg q$ or $p \lor (q \lor r)$), or a single conjunction of literals ($p \land \neg q$) belongs to NNF, DNF, and CNF simultaneously. By contrast, a negation over a compound subformula such as $\neg(p \land q)$ fails NNF (and thus DNF and CNF), while $(p \lor q) \land (r \lor (s \land t))$ is in NNF but in neither CNF nor DNF because $\land$ sits inside $\lor$.

Every formula has a unique (up to commutativity and associativity) **canonical DNF** and **canonical CNF** read from its truth table (variables alphabetically left to right, rows in ascending binary order `0...0` to `1...1`). For a minimal assignment $\beta : V \to \{0, 1\}$, write $p^1 := p$ and $p^0 := \neg p$:
- the **minterm** $m_\beta := \bigwedge_{p \in V} p^{\beta(p)}$ is satisfied solely by $\beta$;
- the **maxterm** $M_\beta := \bigvee_{p \in V} p^{1-\beta(p)} \equiv \neg m_\beta$ is falsified solely by $\beta$.

With $\mathbb T_F$ the set of satisfying minimal $F$-assignments, the **canonical DNF** is $\bigvee_{\beta \in \mathbb T_F} m_\beta$ (or $\bot$ if $\mathbb T_F = \emptyset$), and the **canonical CNF** is $\bigwedge_{\beta \notin \mathbb T_F} M_\beta$ (or $\top$ if $F$ is valid). Thus every Boolean function $f : \{0, 1\}^n \to \{0, 1\}$ is expressible over $\{\neg, \land, \lor\}$, making $\{\neg, \land, \lor\}$ an **operator basis**.

**Worked example:** For $\operatorname{ITE}(p,q,r) := (p \to q) \land (\neg p \to r)$, evaluating all $8$ rows in ascending binary order (`000` through `111`) gives value $1$ on $(0,0,1), (0,1,1), (1,1,0), (1,1,1)$ and value $0$ on $(0,0,0), (0,1,0), (1,0,0), (1,0,1)$. Reading one minterm per $1$-row gives the canonical DNF $(\neg p\land\neg q\land r) \lor (\neg p\land q\land r) \lor (p\land q\land\neg r) \lor (p\land q\land r)$, and reading one maxterm (with flipped signs) per $0$-row gives the canonical CNF $(p\lor q\lor r) \land (p\lor\neg q\lor r) \land (\neg p\lor q\lor r) \land (\neg p\lor q\lor\neg r)$.

## 2. Minimal normal forms from Karnaugh–Veitch maps

A **Karnaugh–Veitch (KV) map** orders two-variable axes in Gray code `00, 10, 11, 01` so adjacent cells differ in one variable. With side-bar brackets, cells inside a variable's bracket assign it `1` and cells outside assign it `0`:
- **$3$ variables** $(p,q,r)$ ($2 \times 4$): columns follow $(p,r)$ in order `00, 10, 11, 01` ($p$ over columns $2$–$3$, $r$ over columns $3$–$4$); rows follow $q$ (top $q = 0$, bottom $q = 1$).
- **$4$ variables** $(p,q,r,s)$ ($4 \times 4$): columns follow $(p,r)$ and rows follow $(q,s)$, both in Gray order `00, 10, 11, 01`.

A $4$-variable map embeds the hypercube $Q_4$ on a **torus**: opposite edges wrap around, and the four corners form one $4$-cell subcube. A valid **block** is a subcube of $2^k$ cells fixing some variables while the remaining $k$ range freely:
- **Minimal DNF (cover all $1$-cells):** Each maximal $1$-block gives a conjunction of its fixed variables ($1 \mapsto x$, $0 \mapsto \neg x$); varying variables drop out.
- **Minimal CNF (cover all $0$-cells):** Each maximal $0$-block gives a clause of its fixed variables with **inverted** signs ($0 \mapsto x$, $1 \mapsto \neg x$), falsifying the clause throughout the $0$-block and satisfying it outside.

Cover all target cells with the **fewest maximal blocks** (overlapping and wrap-around allowed). Maximizing block size merges terms differing in one literal, such as $(p \lor \neg q \lor r) \land (p \lor \neg q \lor \neg r) \equiv p \lor \neg q$.

**Worked example ($\operatorname{ITE}(p,q,r)$):**

| $q \setminus (p,r)$ | $00$ | $10$ ($p$) | $11$ ($p,r$) | $01$ ($r$) |
| --- | --- | --- | --- | --- |
| $0$ | $0$ | $0$ | $0$ | $1$ |
| $1$ ($q$) | $0$ | $1$ | $1$ | $1$ |

Covering $1$-cells pairs bottom-middle ($p \land q$) with the right column ($\neg p \land r$) for minimal DNF $(p \land q) \lor (\neg p \land r)$. Covering $0$-cells pairs the left column ($p = r = 0 \mapsto p \lor r$) with top-middle ($p = 1, q = 0 \mapsto \neg p \lor q$) for minimal CNF $(p \lor r) \land (\neg p \lor q)$. On $p \leftrightarrow q$ over $(p,q,r)$, the two $1$-cells at $(0,0,0)$ and $(0,0,1)$ wrap across the left and right borders into one $2$-cell block $\neg p \land \neg q$, giving minimal DNF $(\neg p \land \neg q) \lor (p \land q)$, while the bottom-row $0$-cells wrap into $p \lor \neg q$, giving minimal CNF $(p \lor \neg q) \land (\neg p \lor q)$.

::: manim ch14_kv.mp4 | Reading $1$-blocks for DNF and $0$-blocks for CNF
Fixed variables inside a $2^k$-cell block determine the term or clause; variables that toggle across the block drop out.
:::

## 3. Standard identities, substitution, and algebraic rewriting

For larger variable counts, equivalences and normal forms are built algebraically from the **standard identities** (valid for all formulas $F, G, H$):

| Identity | Laws |
| --- | --- |
| **Idempotence / Commutativity** | $F\land F\equiv F$, $F\lor F\equiv F$; $F\land G\equiv G\land F$, $F\lor G\equiv G\lor F$ |
| **Associativity** | $(F\land G)\land H\equiv F\land(G\land H)$, $(F\lor G)\lor H\equiv F\lor(G\lor H)$ |
| **Absorption** | $F\land(F\lor G)\equiv F$, $F\lor(F\land G)\equiv F$ |
| **Distributivity** | $F\land(G\lor H)\equiv(F\land G)\lor(F\land H)$, $F\lor(G\land H)\equiv(F\lor G)\land(F\lor H)$ |
| **Double negation / De Morgan** | $\neg\neg F\equiv F$; $\neg(F\land G)\equiv\neg F\lor\neg G$, $\neg(F\lor G)\equiv\neg F\land\neg G$ |
| **Contradiction / Tautology** | $F\land\neg F\equiv\bot$, $F\lor\neg F\equiv\top$ |
| **Dominance / Neutral** | $F\land\bot\equiv\bot$, $F\lor\top\equiv\top$; $F\land\top\equiv F$, $F\lor\bot\equiv F$ |
| **Conditional / Currying** | $F\to G\equiv\neg F\lor G$; $(F\land G)\to H\equiv F\to(G\to H)$ |
| **Biconditional** | $F\leftrightarrow G\equiv(F\to G)\land(G\to F)\equiv(\neg F\lor G)\land(\neg G\lor F)\equiv(F\land G)\lor(\neg G\land\neg F)$ |
| **XOR** | $F\oplus G\equiv\neg(F\leftrightarrow G)\equiv(F\land\neg G)\lor(\neg F\land G)\equiv(F\lor G)\land(\neg F\lor\neg G)$ |

Any semantic equivalence $F \equiv G$ can be proved by **truth table** (treating formula placeholders as atomic variables), by **KV map** ($\mathbb T_F = \mathbb T_G$), or by **algebraic rewriting**. Replacing an equivalent subformula inside a larger formula is justified by the **substitution property**: if $F \equiv G$ and $H'$ replaces one occurrence of $F$ in $H$ by $G$, then $H \equiv H'$. For example, replacing $q \to p$ inside $q \land (q \to p)$ gives $q \land (\neg q \lor p) \equiv (q \land \neg q) \lor (q \land p) \equiv \bot \lor (q \land p) \equiv q \land p$.

In written rewrite proofs, underline the replaced subformula and name the identity at each $\equiv$ step. To convert any formula into semantically equivalent DNF or CNF, follow three stages:
1. **Standard basis $\{\neg, \land, \lor\}$:** Eliminate $\to, \leftrightarrow, \oplus$.
2. **NNF:** Push $\neg$ down to variables via De Morgan and double negation.
3. **DNF or CNF:** Distribute $\land$ over $\lor$ (DNF) or $\lor$ over $\land$ (CNF), simplifying with absorption, idempotence, complementarity, dominance, and neutral elements.

Tracing $F = ((p \to q) \to r)$ through all three stages:

$$
\begin{aligned}
\underline{((p \to q) \to r)}
&\equiv \neg(\underline{p \to q}) \lor r && \text{conditional} \\
&\equiv \underline{\neg(\neg p \lor q)} \lor r && \text{conditional (standard basis)} \\
&\equiv (\underline{\neg\neg p} \land \neg q) \lor r && \text{De Morgan} \\
&\equiv \underline{(p \land \neg q) \lor r} && \text{double negation (NNF, DNF)} \\
&\equiv (p \lor r) \land (\neg q \lor r). && \text{distributivity (CNF)}
\end{aligned}
$$

## 4. Equisatisfiability and the Tseytin transformation

Repeated distribution can blow up formula size exponentially: $(p_1 \land p_2) \lor \dots \lor (p_{2n-1} \land p_{2n})$ requires at least $2^n$ clauses in any equivalent CNF. For testing satisfiability, **equisatisfiability** suffices: $F \equiv_e G$ iff $F$ is satisfiable precisely when $G$ is satisfiable.

**Tseytin's transformation** builds a linear-size equisatisfiable CNF $E_F$ by assigning one fresh auxiliary variable to every internal node of the syntax tree $T_F$ (including unary $\neg$ nodes):
1. **Label $T_F$:** Keep original variables at leaves; assign a fresh variable $q_w$ (indexed by tree address $w \in \{0, 1\}^*$, root $q_\varepsilon$) to every internal node.
2. **Intermediate formula:** For each internal node $w$, form the gate equivalence $G_w := (q_w \leftrightarrow \neg c_0)$ or $G_w := (q_w \leftrightarrow (c_0 \mathbin{\mathrm{op}} c_1))$ over its immediate child labels, and conjoin the root unit to form $F' := q_\varepsilon \land \bigwedge_{w} G_w$.
3. **Local CNF expansion:** Each $G_w$ uses at most $3$ variables and therefore has an equivalent CNF $K_w$ of at most $4$ clauses (from its truth table, KV map, or standard identities). Setting $E_F := q_\varepsilon \land \bigwedge_w K_w$ gives the final CNF.

**Worked example:** For $F = (p_1 \land p_2) \lor (p_3 \land p_4)$, label root $\lor$ by $q_\varepsilon$, left $\land$ by $q_0$, and right $\land$ by $q_1$. Then $F' = q_\varepsilon \land (q_\varepsilon \leftrightarrow (q_0 \lor q_1)) \land (q_0 \leftrightarrow (p_1 \land p_2)) \land (q_1 \leftrightarrow (p_3 \land p_4))$. Expanding each gate locally gives the $10$-clause equisatisfiable CNF:

$$
\begin{aligned}
E_F :=\; & q_\varepsilon \land (\neg q_\varepsilon \lor q_0 \lor q_1) \land (q_\varepsilon \lor \neg q_0) \land (q_\varepsilon \lor \neg q_1) \\
&\land (q_0 \lor \neg p_1 \lor \neg p_2) \land (\neg q_0 \lor p_1) \land (\neg q_0 \lor p_2) \\
&\land (q_1 \lor \neg p_3 \lor \neg p_4) \land (\neg q_1 \lor p_3) \land (\neg q_1 \lor p_4).
\end{aligned}
$$

A unary $\neg$ node—such as in $p \lor \neg q$—is also an internal node and receives its own variable ($q_1$ for $\neg q$ with gate $q_1 \leftrightarrow \neg q$, and root gate $q_\varepsilon \leftrightarrow (p \lor q_1)$).

::: manim ch14_tseytin.mp4 | Turning each syntax-tree node into local CNF clauses
Every internal syntax-tree node gets a fresh variable tied to its immediate children; asserting the root variable forces the whole tree to evaluate to $1$.
:::

**Why $F \equiv_e E_F$ while $F \not\equiv E_F$:** In any model $\beta$ of $E_F$, bottom-up induction on $T_F$ forces every $\beta(q_w)$ to equal its subformula's value, and $\beta(q_\varepsilon) = 1$ forces $\beta \models F$. Conversely, any minimal model of $F$ lifts uniquely to $E_F$ by evaluating each subtree. Yet $F \not\equiv E_F$: keeping a satisfying $F$-assignment while setting an auxiliary variable inconsistently (such as $p_1 = p_2 = p_3 = 1, p_4 = 0, q_0 = 1, q_1 = 0, q_\varepsilon = 0$ above, or $C = 0$ on $A \lor B$ versus $C \land (C \leftrightarrow (A \lor B))$) satisfies $F$ while falsifying $E_F$.

## 5. Clause sets, the DPLL algorithm, and Horn formulas

A CNF formula is represented as a **clause set** $\mathcal K$ (a set of sets of literals), automatically applying idempotence, commutativity, and associativity. Keep the two empty objects distinct:
- $\emptyset$ (empty clause set `{}`): no clauses remain, representing $\top$ (**SAT**).
- $\{\emptyset\}$ (or any $\mathcal K$ with $\emptyset \in \mathcal K$): contains an empty disjunction, representing $\bot$ (**UNSAT**).

Substituting $\top$ or $\bot$ for variable $x$ simplifies directly on $\mathcal K$: $\mathcal K[\top/x]$ is $\{C \setminus \{\neg x\} \mid C \in \mathcal K,\; x \notin C\}$, and $\mathcal K[\bot/x]$ is $\{C \setminus \{x\} \mid C \in \mathcal K,\; \neg x \notin C\}$. Because $F \equiv_e F[\top/x] \lor F[\bot/x]$, **DPLL** decides satisfiability given a total literal order $\prec$ (default: alphabetical variable order, positive $x$ before negative $\neg x$, unless stated otherwise):
1. **Base cases:** Return **SAT** if $\mathcal K = \emptyset$; return **UNSAT** if $\emptyset \in \mathcal K$.
2. **One-Literal Rule (OLR):** If any unit clause $\{L\} \in \mathcal K$ exists, pick the $\prec$-first such $L$ and recurse on $\{C \setminus \{\overline L\} \mid C \in \mathcal K,\; L \notin C\}$ (`OLR [\top/x]` if $L = x$, `OLR [\bot/x]` if $L = \neg x$).
3. **Pure-Literal Rule (PLR):** Only if OLR does not apply, if some literal $L$ occurs in $\mathcal K$ while $\overline L$ does not, pick the $\prec$-first such $L$ and recurse on $\{C \in \mathcal K \mid L \notin C\}$ (`PLR [\top/x]` or `PLR [\bot/x]`). Since $\overline L$ never appears, satisfying $L$ removes all clauses containing $L$ without stripping literals from other clauses.
4. **Case distinction (`Case`):** Only if neither OLR nor PLR applies, pick the $\prec$-first remaining variable $x$, try $\mathcal K[\top/x]$ first (unless negative-first is specified), and backtrack to $\mathcal K[\bot/x]$ if the first branch returns UNSAT.

Document a run as a directed search graph with each edge labeled by its rule and substitution. Substitutions along a path to $\emptyset$ give a satisfying assignment; untouched variables are arbitrary (`*`).

**Worked example 1 (OLR and PLR):** On $\{\{\neg p, q, \neg r, s\}, \{\neg q, \neg r, s\}, \{r\}, \{\neg p, \neg s\}, \{\neg p, r\}\}$, unit $\{r\}$ triggers `OLR [\top/r]`, leaving $\{\{\neg p, q, s\}, \{\neg q, s\}, \{\neg p, \neg s\}\}$. Pure $\neg p$ triggers `PLR [\bot/p]`, leaving $\{\{\neg q, s\}\}$; alphabetically first pure $\neg q$ triggers `PLR [\bot/q]`, reaching $\emptyset$ (**SAT**: $r = 1, p = q = 0$, $s$ arbitrary).

::: manim ch15_dpll.mp4 | Unit propagation (OLR) and pure literals (PLR)
Forced unit clauses cascade through the formula without branching (the animation writes $x = 1$ / $x = 0$ for $[\top/x]$ / $[\bot/x]$).
:::

**Worked example 2 (branching and backtracking):** On $\{\{\neg p, q\}, \{\neg p, \neg q\}, \{p, r\}, \{p, \neg r, s\}, \{p, \neg s, r\}\}$, `Case [\top/p]` gives $\{\{q\}, \{\neg q\}\}$; positive unit $\{q\}$ triggers `OLR [\top/q]` into $\{\emptyset\}$ (**UNSAT**). Backtracking discards $q$ and takes `Case [\bot/p]` into $\{\{r\}, \{\neg r, s\}, \{\neg s, r\}\}$; then `OLR [\top/r]` yields $\{\{s\}\}$ and `OLR [\top/s]` (OLR precedes PLR) yields $\emptyset$ (**SAT**: $p = 0, r = s = 1$, $q$ arbitrary).

::: manim ch15_dpll_branch.mp4 | Branching and backtracking from an empty clause
When one branch collapses a clause to the empty clause, DPLL backtracks and explores the opposite truth value (`Branch` in the animation corresponds to `Case`).
:::

A clause is a **Horn clause** iff it contains **at most one positive literal**, and a **Horn formula** is a CNF of Horn clauses. Each clause reads as a **fact** $\{C\}$, an **implication rule** $\{\neg A_1, \dots, \neg A_k, C\} \equiv (A_1 \land \dots \land A_k) \to C$, or a **negative constraint** $\{\neg A_1, \dots, \neg A_k\} \equiv (A_1 \land \dots \land A_k) \to \bot$. On $\{\{p\}, \{\neg p, q\}, \{\neg q, r\}\}$, repeated OLR chains $p = 1 \to q = 1 \to r = 1$ directly to $\emptyset$.
