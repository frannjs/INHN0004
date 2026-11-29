Canonical and minimal normal forms, three-stage equivalence rewrites, Tseytin equisatisfiable CNF, DPLL search, and Horn formulas provide systematic procedures for simplifying formulas and deciding satisfiability.

## 1. Canonical normal forms and minimal KV blocks

A **literal** is $x$ or $\neg x$. A **DNF** is a disjunction ($\lor$) of conjunctions ($\land$) of literals; a **CNF** is a conjunction ($\land$) of disjunctions ($\lor$) of literals (**clauses**).

- **From truth tables (canonical forms):**
  - **Canonical DNF:** For each $1$-row $\beta$, write its **minterm** (conjoin $x$ if $\beta(x) = 1$, $\neg x$ if $\beta(x) = 0$) and disjoin all minterms. (No $1$-rows gives $\bot$.)
  - **Canonical CNF:** For each $0$-row $\beta$, write its **maxterm** (disjoin $x$ if $\beta(x) = 0$, $\neg x$ if $\beta(x) = 1$—signs flipped so the clause evaluates to `0` on row $\beta$) and conjoin all maxterms. (No $0$-rows gives $\top$.)
- **From KV maps (minimal forms):** Cover cells with maximal power-of-$2$ rectangular blocks ($2^k$ cells, wrap-around allowed). DNF covers $1$-cells (fixed $1 \mapsto x$, fixed $0 \mapsto \neg x$); CNF covers $0$-cells (fixed $0 \mapsto x$, fixed $1 \mapsto \neg x$, so the clause evaluates to `0` throughout the $0$-block).

::: manim ch14_kv.mp4 | Reading $1$-blocks for DNF and $0$-blocks for CNF
Fixed variables inside a $2^k$-cell block determine the term or clause; variables that toggle across the block drop out.
:::

## 2. Three-stage algebraic equivalence rewrites

To rewrite a formula $F$ into equivalent DNF or CNF step by step, underline the subformula being replaced, name the law at each $\equiv$ step, and mark the three milestones:
1. **Standard basis $\{\land, \lor, \neg\}$:** Eliminate $\to, \leftrightarrow, \oplus$:
   - $A \to B \equiv \neg A \lor B$,
   - $A \leftrightarrow B \equiv (\neg A \lor B) \land (A \lor \neg B) \equiv (A \land B) \lor (\neg A \land \neg B)$,
   - $A \oplus B \equiv (A \land \neg B) \lor (\neg A \land B) \equiv (A \lor B) \land (\neg A \lor \neg B)$.
2. **Negation Normal Form (NNF):** Push every $\neg$ down to variables via De Morgan ($\neg(A\land B)\equiv\neg A\lor\neg B$, $\neg(A\lor B)\equiv\neg A\land\neg B$) and double negation ($\neg\neg A \equiv A$).
3. **DNF / CNF:** Apply distributivity ($A\land(B\lor C)\equiv (A\land B)\lor(A\land C)$ for DNF; $A\lor(B\land C)\equiv(A\lor B)\land(A\lor C)$ for CNF) and simplify with absorption ($A\land(A\lor B)\equiv A$), idempotence ($A\lor A\equiv A$), complementarity ($A\lor\neg A\equiv\top$, $A\land\neg A\equiv\bot$), and neutral/domination ($A\land\top\equiv A, A\lor\top\equiv\top$).

Example on $\neg(A \to B) \lor (A \land C)$:
- $\equiv \neg(\neg A \lor B) \lor (A \land C)$ *(implication — standard basis reached)*
- $\equiv (\neg\neg A \land \neg B) \lor (A \land C) \equiv (A \land \neg B) \lor (A \land C)$ *(De Morgan, double negation — NNF and DNF reached)*
- $\equiv A \land (\neg B \lor C)$ *(distributivity — CNF reached)*

## 3. Tseytin equisatisfiable CNF (all 6 gate templates)

Pure distribution can blow up formula size exponentially. **Tseytin's method** builds a linear-size **equisatisfiable** CNF by assigning one fresh tree-address variable to every internal (non-leaf) node of the syntax tree—including every unary `¬` node—so that each gate conjunct uses at most $2$ connectives and at most $3$ variables.

Trace $H = (p \land q) \lor (\neg p \land r)$ by syntax-tree addresses:
- **Stage 1 (labeled syntax tree and intermediate formula $E'$):**
  - Root $T_\varepsilon$ for $T_0 \lor T_1$; left child $T_0$ for $p \land q$; right child $T_1$ for $T_{10} \land r$; unary child $T_{10}$ for $\neg p$.
  - Intermediate formula $E' = T_\varepsilon \land \bigl(T_\varepsilon \leftrightarrow (T_0 \lor T_1)\bigr) \land \bigl(T_0 \leftrightarrow (p \land q)\bigr) \land \bigl(T_1 \leftrightarrow (T_{10} \land r)\bigr) \land \bigl(T_{10} \leftrightarrow \neg p\bigr)$.
- **Stage 2 (expand every gate into CNF clauses using the six gate templates):**

| Gate equivalence | Exact CNF clauses |
| --- | --- |
| $T \leftrightarrow \neg A$ | $(T \lor A) \land (\neg T \lor \neg A)$ |
| $T \leftrightarrow (A \land B)$ | $(\neg T \lor A) \land (\neg T \lor B) \land (T \lor \neg A \lor \neg B)$ |
| $T \leftrightarrow (A \lor B)$ | $(\neg T \lor A \lor B) \land (T \lor \neg A) \land (T \lor \neg B)$ |
| $T \leftrightarrow (A \to B)$ | $(\neg T \lor \neg A \lor B) \land (T \lor A) \land (T \lor \neg B)$ |
| $T \leftrightarrow (A \leftrightarrow B)$ | $(\neg T \lor \neg A \lor B) \land (\neg T \lor A \lor \neg B) \land (T \lor A \lor B) \land (T \lor \neg A \lor \neg B)$ |
| $T \leftrightarrow (A \oplus B)$ | $(\neg T \lor A \lor B) \land (\neg T \lor \neg A \lor \neg B) \land (T \lor \neg A \lor B) \land (T \lor A \lor \neg B)$ |

Conjoining the root unit clause $(T_\varepsilon)$ with all gate clauses yields $G$. **Equisatisfiable, not equivalent:** any model of $H$ extends uniquely to the $T$-variables to satisfy $G$ (and any model of $G$ forces each $T$-variable to equal its subformula, satisfying $H$); yet the fitting $G$-assignment $(p, q, r, T_\varepsilon, T_0, T_1, T_{10}) = (1, 1, 1, 0, 0, 0, 0)$ satisfies $H$ while falsifying $G$.

::: manim ch14_tseytin.mp4 | Turning each syntax-tree node into local CNF clauses
Every internal syntax-tree node gets a fresh variable tied to its immediate children; asserting the root variable forces the whole tree to evaluate to $1$.
:::

## 4. DPLL search: notation, tie-breaking rules, and worked trace

In clause-set notation for DPLL, keep the two empty sets distinct: `∅` (the empty clause set `{}`) means **SAT** ($\top$), whereas `{∅}` (a set containing the empty clause `{{}}`) means **UNSAT conflict** ($\bot$). Applying truth value $\top$ (or $\bot$) to variable $p$ yields $F[\top/p]$ (delete every clause containing $p$; remove $\neg p$ from all remaining clauses) or $F[\bot/p]$ (delete every clause containing $\neg p$; remove $p$ from all remaining clauses).

Standard DPLL priority and tie-breaking rules:
1. **Rule priority:** Apply **OLR** (One-Literal Rule: a unit clause $\{p\}$ forces $F[\top/p]$, $\{\neg p\}$ forces $F[\bot/p]$) before **PLR** (Pure-Literal Rule: $L$ occurs and $\overline L$ does not), and both before **Case** (branching on an unassigned variable). Do not apply PLR while any unit clause exists.
2. **Variable and literal tie-breaking:** When multiple clauses trigger the same rule, choose the lexicographically smallest variable (e.g. $a$ before $b$). If both $\{w\}$ and $\{\neg w\}$ are unit clauses, choose the positive literal $\{w\}$ before $\{\neg w\}$.
3. **Case branching order and unassigned variables:** Unless specified otherwise, branch on `[\top/p]` (`1`) first, then `[\bot/p]` if the first branch reaches `{∅}`. Once `∅` is reached, mark any variable left unassigned along that path with `*` (arbitrary truth value).

**Worked DPLL trace** on $F = \{\{a, b\},\; \{\neg a, c\},\; \{\neg a, \neg c\},\; \{\neg b, c\}\}$ (true-first Case):
- **Root $F$:** No unit clauses (no OLR); every variable $a, b, c$ occurs with both signs (no PLR). Apply `Case` on smallest variable $a$, trying `[\top/a]` first:
  - $F[\top/a] = \{\{c\}, \{\neg c\}, \{\neg b, c\}\}$. Both $\{c\}$ and $\{\neg c\}$ are units, so OLR selects positive unit `[\top/c]` first, yielding $\{\emptyset\}$ (UNSAT — backtrack to $F$).
- Back at $F$, take the second branch `Case [\bot/a]`:
  - $F[\bot/a] = \{\{b\}, \{\neg b, c\}\}$. Unit $\{b\}$ triggers OLR `[\top/b]`, giving $\{\{c\}\}$.
  - Unit $\{c\}$ triggers OLR `[\top/c]`, giving $\emptyset$ (SAT) with model $(a, b, c) = (0, 1, 1)$.

::: manim ch15_dpll.mp4 | Unit propagation (OLR) and pure literals (PLR)
Forced unit clauses cascade through the formula without branching; branching occurs only when neither OLR nor PLR applies.
:::

::: manim ch15_dpll_branch.mp4 | Branching and backtracking from an empty clause
When one branch collapses a clause to the empty clause, DPLL backtracks and explores the opposite truth value.
:::

## 5. Horn formulas and the inductive no-backtracking proof

A clause is **Horn** if it contains at most one positive literal (positive fact $\{q\}$, rule $\{\neg p_1, \neg p_2, q\}$, or all-negative goal $\{\neg p_1, \neg p_2\}$). A **Horn formula** is a set of Horn clauses.

Branching true-first on a Horn formula can backtrack (on $\{\{a, \neg b\}, \{\neg a, b\}, \{\neg a, \neg b\}\}$, `[\top/a]` forces $b=1$ and hits $\{\emptyset\}$, backtracking to `[\bot/a]`). When `Case` always branches on the negative literal `[\bot/A]` first, DPLL never backtracks on any Horn set:

::: outline Inductive proof that negative-first DPLL never backtracks on Horn sets
Induct on the number of variables $n = |V_F|$, noting that every reduction $F[\top/p]$ or $F[\bot/p]$ deletes clauses or removes literals and therefore preserves the Horn property:
- **I.B. ($n = 0$):** Either $F = \emptyset$ (SAT) or $F = \{\emptyset\}$ (UNSAT), terminating without backtracking.
- **I.S. ($n + 1$ variables):**
  - If OLR or PLR applies to some literal $L$, DPLL makes a single unbranched step to a Horn set $F'$ on $\le n$ variables; by the I.A., DPLL finishes on $F'$ without backtracking.
  - Otherwise, neither OLR nor PLR applies. In particular, $F$ contains no empty clause $\emptyset$ and no positive unit clause $\{p\}$. Because every clause is nonempty and Horn ($\le 1$ positive literal, never a lone positive literal), every clause of $F$ contains at least one negative literal.
  - `Case` then branches on `[\bot/p]` first for the smallest variable $p$. Every clause remaining in $F[\bot/p]$ still contains at least one negative literal (erasing $p$ never removes negative literals), so the all-$0$ assignment satisfies $F[\bot/p]$.
  - Because $F[\bot/p]$ is satisfiable and has $\le n$ variables, completeness of DPLL and the I.A. guarantee that DPLL finds a model inside $F[\bot/p]$ without backtracking (even if PLR later sets another variable to $1$). Thus the second branch `[\top/p]` is never entered.
:::
