Propositional syntax trees, under-connective short-circuit truth tables, side-bar KV maps, semantic meta-laws, and SAT encodings establish the syntax and semantics of formal propositional logic.

## 1. Syntax trees and under-connective short-circuit truth tables

Every propositional formula $F \in \mathrm{Fml}$ is built inductively from atomic variables and syntactic constants ($\top, \bot$) using $\neg$ (tightest precedence) and binary connectives $\land, \lor, \to, \leftrightarrow, \oplus$. The **syntax tree** $T_F$ places the outermost connective at the root down to variable leaves.

Under a fitting assignment $\beta : V' \to \{0, 1\}$ ($V_F \subseteq V'$), semantic evaluation returns $\llbracket F \rrbracket(\beta) \in \{0, 1\}$. In the **under-connective short-circuit truth table**:
- List variables in alphabetical order on the left, with rows in ascending binary order (`000` to `111`).
- Write the formula verbatim across the header and place `0`, `1`, or `*` (skipped) directly beneath each non-atomic connective (leaving atomic variable occurrences blank; the column under the root connective gives $\llbracket F \rrbracket(\beta)$).
- Evaluate every binary connective left to right: skip the entire right subtree—marking `*` under every connective in that right subtree, including unary `¬`—whenever:
  - $0 \land \text{right} = 0$,
  - $1 \lor \text{right} = 1$,
  - $0 \to \text{right} = 1$.
  ($\leftrightarrow$ and $\oplus$ never short-circuit.)

Trace $F = p \to (\neg q \land r)$ in under-connective format (root is $\to$, right child is $\land$ whose left child is $\neg q$):

| $p$ | $q$ | $r$ | $p$ | $\to$ (root) | $($ | $\neg$ | $q$ | $\land$ | $r$ | $)$ | Skipped subtrees |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $0$ | $0$ | $0$ | | $1$ | | $*$ | | $*$ | | | $p=0$ skips entire right subtree (both $\neg$ and $\land$) |
| $0$ | $0$ | $1$ | | $1$ | | $*$ | | $*$ | | | $p=0$ skips entire right subtree |
| $0$ | $1$ | $0$ | | $1$ | | $*$ | | $*$ | | | $p=0$ skips entire right subtree |
| $0$ | $1$ | $1$ | | $1$ | | $*$ | | $*$ | | | $p=0$ skips entire right subtree |
| $1$ | $0$ | $0$ | | $0$ | | $1$ | | $0$ | | | $\neg q = 1$, so $\land$ reads $r = 0$ |
| $1$ | $0$ | $1$ | | $1$ | | $1$ | | $1$ | | | $\neg q = 1$ and $r = 1$ |
| $1$ | $1$ | $0$ | | $0$ | | $0$ | | $0$ | | | $\neg q = 0$ short-circuits $\land$ (skips leaf $r$) |
| $1$ | $1$ | $1$ | | $0$ | | $0$ | | $0$ | | | $\neg q = 0$ short-circuits $\land$ (skips leaf $r$) |

::: manim ch01_formula_trees.mp4 | From syntax tree to assignment evaluation
Each connective node combines the values returned by its children; short-circuit evaluation skips the entire right subtree whenever the left child settles the node.
:::

## 2. Side-bar KV maps and Clause Set $\to$ 4-variable KV map

**Karnaugh–Veitch (KV) maps** use Gray-code order `00, 10, 11, 01`, often drawn with **side-bar brackets** around the grid instead of binary headers:
- **Columns** (variables $A, C$ from left to right: `00, 10, 11, 01`): the middle two columns (`cols 2–3`) have $A = 1$ and the right two columns (`cols 3–4`) have $C = 1$. More generally, every cell inside a variable's side bracket has value `1` for that variable and every cell outside has value `0`.
- **Rows:** for $3$ variables, `row 1` is $B = 0$ and `row 2` is $B = 1$; for $4$ variables $B, D$, `rows 1–4` follow the same Gray order `00, 10, 11, 01`, with each side bracket marking the two adjacent rows where its variable equals `1`.

**Filling a 4-variable KV map directly from a CNF clause set $F = \{C_1, \dots, C_m\}$:**
1. Process one clause $C_i = \{L_1, \dots, L_k\}$ at a time. A clause evaluates to `0` iff every literal in $C_i$ is `0`, so negate each literal to obtain the fixed coordinates of its falsified subcube:
   - Clause $\{A, \neg B, C\}$ is falsified when $A = 0,\; B = 1,\; C = 0$ ($D$ free: $2$ cells); enter `0` in those cells.
   - Clause $\{\neg A, D\}$ falsifies a $4$-cell block ($A = 1, D = 0$, $B, C$ free); enter `0` in all $4$ cells.
2. Once every clause's `0`-block is marked, every remaining unmarked cell satisfies all clauses; fill all remaining cells with `1`.

## 3. Validity, satisfiability, and semantic meta-proofs

The root column of $F$ classifies it as **valid** ($\models F$, all $1$s), **satisfiable, not valid** (both $1$ and $0$), or **unsatisfiable** ($\models \neg F$, all $0$s). Four semantic properties and counterexamples:
1. **Entailment and equivalence laws:** $F \models G \iff \models (F \to G) \iff \neg G \models \neg F \iff (F \equiv F \land G) \iff (G \equiv F \lor G)$. Entailment is monotonic ($F \models G \implies F, F' \models G$), reflexive, and transitive, yet not antisymmetric on syntax ($p \land q \models q \land p$ and $q \land p \models p \land q$ while the formulas differ).
2. **Validity vs. satisfiability:**
   - $\models (F \to G)$ and $F$ satisfiable implies $G$ is satisfiable (any $\beta \models F$ satisfies $F \to G$, forcing $\beta \models G$).
   - $(F \to G)$ satisfiable and $F$ satisfiable does not imply $G$ is satisfiable: take $F = p, G = \bot$ ($p=1$ satisfies $F$, $p=0$ satisfies $p \to \bot$, yet $G = \bot$ is unsatisfiable).
   - If $\models \mathrm{ITE}(F, G, H)$ and $F$ is satisfiable and not valid, then both $G$ and $H$ are satisfiable (pick $\beta_1 \models F \implies \beta_1 \models G$, and $\beta_2 \not\models F \implies \beta_2 \models H$).
3. **Variable substitution $G = F[q/p]$ (replacing every $p$ by $q$):**
   - **Preserves validity ($\models F \implies \models F[q/p]$):** Given any fitting assignment $\beta$ for $G$, define an $F$-assignment $\beta'$ matching $\beta$ everywhere except $\beta'(p) := \beta(q)$. By structural induction, $\llbracket F[q/p] \rrbracket(\beta) = \llbracket F \rrbracket(\beta') = 1$.
   - **Does not preserve satisfiability:** $F = p \land \neg q$ is satisfiable ($p=1, q=0$), yet $F[q/p] = q \land \neg q \equiv \bot$ is unsatisfiable.
4. **Disjoint variable sets ($V_F \cap V_G = \varnothing$):** Assignments split independently into $(\beta_F, \beta_G)$, so $F \land G$ is satisfiable iff both $F$ and $G$ are satisfiable; $F \models G$ forces either $F$ unsatisfiable or $G$ valid; and $F \equiv G$ forces either both valid or both unsatisfiable.

## 4. SAT encodings: colourings, cardinality caps, relations, and groups

Indexed $\bigwedge$ and $\bigvee$ are meta-level abbreviations for finite conjunctions and disjunctions, not primitive connectives. Four standard finite-domain SAT encodings:
1. **Graph colouring ($T_{i,j}$ = “item $i$ gets slot $j$”):**
   - At least one slot per item: $\bigwedge_i \bigvee_j T_{i,j}$.
   - At most one slot per item: $\bigwedge_i \bigwedge_{j < j'} (\neg T_{i,j} \lor \neg T_{i,j'})$.
   - Conflict edges $\{u,v\} \in E$: $\bigwedge_{\{u,v\} \in E} \bigwedge_j (\neg T_{u,j} \lor \neg T_{v,j})$.
2. **Cardinality bounds (“at most $k$” / “at least $1$”):** To assert that at most $2$ of $x_1, \dots, x_m$ hold, forbid every $3$-tuple from being simultaneously true: $\bigwedge_{i < j < l} (\neg x_i \lor \neg x_j \lor \neg x_l)$. (Similarly, “at most $1$” forbids every pair $(\neg x_i \lor \neg x_j)$.)
3. **Finite binary relations on $[3]$ ($r_{i,j}$ = “$(i,j) \in R$”):**
   - Reflexive: $\bigwedge_i r_{i,i}$. Nonempty ($R \ne \varnothing$): $\bigvee_{i,j} r_{i,j}$.
   - Symmetric: $\bigwedge_{i,j} (r_{i,j} \to r_{j,i})$; not symmetric: $\bigvee_{i,j} (r_{i,j} \land \neg r_{j,i})$.
   - Antisymmetric but not asymmetric: $\bigwedge_{i \ne j} (\neg r_{i,j} \lor \neg r_{j,i}) \;\land\; \bigvee_{i} r_{i,i}$ (requires at least one self-loop).
   - Transitive: $\bigwedge_{i,j,k} ((r_{i,j} \land r_{j,k}) \to r_{i,k})$.
4. **Finite binary functions and group axioms ($f_{i,j,k}$ = “$f(i,j) = k$” on $[3]$):** Enforce totality ($\bigwedge_{i,j}\bigvee_k f_{i,j,k}$) and uniqueness ($\bigwedge_{i,j}\bigwedge_{k<k'}(\neg f_{i,j,k}\lor\neg f_{i,j,k'})$). Then encode associativity $\bigwedge_{a,b,c,x,y,z} ((f_{a,b,x} \land f_{x,c,z} \land f_{b,c,y}) \to f_{a,y,z})$, neutral element $\bigvee_e \bigwedge_a (f_{e,a,a} \land f_{a,e,a})$, and inverses relative to $e$ ($\bigwedge_a \bigvee_b (f_{a,b,e} \land f_{b,a,e})$).
