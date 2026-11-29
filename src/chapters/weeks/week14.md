Propositional resolution provides a refutation-complete proof calculus—in general, positive, and linear forms—alongside Horn reachability and clause-set puzzle modelling.

## 1. Clause sets, single-pair resolution, pure literals, and tautologies

In resolution, write $\square$ for the **empty clause** ($\square = \emptyset \equiv \bot$, unsatisfiable), keeping the empty clause set $\emptyset \equiv \top$ (valid) distinct from $\{\square\} \equiv \bot$ (unsatisfiable). The empty clause $\square$ is vacuously a **positive clause** because it contains no negative literals.

Given $C_1, C_2 \in F$ sharing a complementary pair $L \in C_1$ and $\overline L \in C_2$, their **resolvent** is

$$
R = (C_1 \setminus \{L\}) \cup (C_2 \setminus \{\overline L\}).
$$

- **Soundness ($F \models R$, so $F \equiv F \cup \{R\}$):** Let $\beta \models F$. If $\beta(L) = 1$, then $\beta(\overline L) = 0$, so some literal in $C_2 \setminus \{\overline L\}$ must be $1$, satisfying $R$. If $\beta(L) = 0$, then some literal in $C_1 \setminus \{L\}$ must be $1$, satisfying $R$.
- **Why eliminating two pairs at once fails:** For $C_1 = \{p, q\}$ and $C_2 = \{\neg p, \neg q\}$, eliminating one pair ($p, \neg p$) gives the tautology $\{q, \neg q\}$; eliminating both pairs at once would produce $\square$, yet $\beta(p) = 1, \beta(q) = 0$ satisfies both $C_1$ and $C_2$ while falsifying $\square$.
- **Pure-literal rule:** Literal $L$ is **pure** in $F$ if $L$ occurs in at least one clause of $F$ while $\overline L$ occurs in none. **Theorem:** If $F$ is satisfiable and $L$ is pure in $F$, then there exists a model $\beta \models F$ with $\llbracket L \rrbracket(\beta) = 1$ (take any $\beta' \models F$ and modify only the variable of $L$ so $\beta(L) = 1$; since $\overline L$ never appears in $F$, no satisfied clause can become false). Deleting all clauses containing $L$ therefore leaves $F' = \{C \in F \mid L \notin C\}$ equisatisfiable with $F$ (though not equivalent: for $F = \{\{p,q\},\{\neg q\}\}$, $p=0,q=0$ satisfies $F'=\{\{\neg q\}\}$ yet falsifies $\{p,q\}$).
- **Tautological clauses:** If $C \in F$ contains both $L$ and $\overline L$, then $\beta \models C$ for every assignment $\beta$, so deleting $C$ preserves semantic equivalence: $F \equiv F \setminus \{C\}$.

## 2. Worked top-down, positive, linear, and bottom-up refutations

Propositional resolution is **refutation-complete**: a clause set $F$ is unsatisfiable iff $\square \in \mathrm{Res}^*(F)$. To prove entailment $F \models G$, convert $F \land \neg G$ to CNF and derive $\square$.

**Worked positive resolution refutation** on $F = \{K_1, K_2, K_3, K_4\}$ with $K_1 = \{p, q\}$, $K_2 = \{\neg p, q\}$, $K_3 = \{\neg q, r\}$, $K_4 = \{\neg q, \neg r\}$ (labeling each pivot $L$):
1. $R_1 := (K_1 \setminus \{p\}) \cup (K_2 \setminus \{\neg p\}) = \{q\}$ with $L := p$. *(Positive parent: $K_1 = \{p, q\}$.)*
2. $R_2 := (R_1 \setminus \{q\}) \cup (K_3 \setminus \{\neg q\}) = \{r\}$ with $L := q$. *(Positive parent: $R_1 = \{q\}$.)*
3. $R_3 := (R_1 \setminus \{q\}) \cup (K_4 \setminus \{\neg q\}) = \{\neg r\}$ with $L := q$. *(Positive parent: $R_1 = \{q\}$.)*
4. $R_4 := (R_2 \setminus \{r\}) \cup (R_3 \setminus \{\neg r\}) = \square$ with $L := r$. *(Positive parent: $R_2 = \{r\}$.)*

::: manim ch15_resolution.mp4 | Resolving on one complementary pair at a time
Each valid resolution step eliminates one complementary literal pair and combines the remaining literals until the empty clause $\square$ appears.
:::

Three resolution refinements and bottom-up DAG construction:
- **Positive resolution:** At least one parent in every step is a positive clause (no negated literals), as in all $4$ steps above. (Dually, **negative resolution** requires at least one all-negative parent.)
- **Linear resolution:** Every new resolvent $R_i$ uses the immediately preceding resolvent $R_{i-1}$ as one of its two parents (alongside an input clause or an earlier resolvent $R_j$). The derivation above is not linear at step $3$ ($R_3$ uses $R_1$, skipping $R_2$); a linear refutation resolves $K_3$ and $K_4$ first ($R_1 = \{\neg q\}$), then $R_1$ with $K_2$ ($R_2 = \{\neg p\}$), then $R_2$ with $K_1$ ($R_3 = \{q\}$), then $R_3$ with $R_1$ ($R_4 = \square$).
- **Constructing clauses for a target DAG bottom-up:** Start at $\square$ at the bottom, assign its parents complementary units $\{a\}$ and $\{\neg a\}$, and split each parent upward by introducing a fresh variable $b$ (e.g. $\{a, b\}$ and $\{a, \neg b\} \vdash \{a\}$), sharing literals whenever two lower nodes share an ancestor clause $C_i$.

## 3. Inductive completeness of resolution, positive resolution, and Horn OLR

**Completeness of general and positive resolution** is proved by induction on $n = |V_F|$:
- **I.B. ($n = 0$):** Since $F$ is unsatisfiable and has no variables, $\square \in F$ already ($0$ steps).
- **I.S. ($n + 1$ variables):** Pick any variable $p \in V_F$. Because $F$ is unsatisfiable, both $F[\bot/p]$ and $F[\top/p]$ are unsatisfiable on $\le n$ variables, so by the I.A. both have positive resolution refutations $\Pi_\bot$ and $\Pi_\top$.
  - **Step A (restore $p$ into $\Pi_\bot$):** Clauses of $F[\bot/p]$ arise from clauses of $F$ by removing $p$ (clauses containing $\neg p$ were deleted). Reinsert $p$ into every clause where it was dropped and replay $\Pi_\bot$: adding the positive literal $p$ preserves positivity of every positive parent, deriving either $\square$ or the positive unit clause $\{p\}$ from $F$.
  - **Step B (general vs. positive resolution):** For general resolution, reinserting $\neg p$ into $\Pi_\top$ derives $\{\neg p\}$, which resolves with $\{p\}$ to $\square$. That step fails for positive resolution because reinserting $\neg p$ into a positive clause of $F[\top/p]$ makes it non-positive.
  - **Positive-resolution completion:** Instead, resolve the positive unit $\{p\}$ from Step A against every clause $C \in F$ containing $\neg p$. Since $\{p\}$ is positive, every step is valid positive resolution and derives all clauses of $F[\top/p]$; replaying $\Pi_\top$ unchanged then derives $\square$.

**Horn positive-unit OLR decision in $\le n$ steps:** On any Horn clause set $F$ over $n$ variables, repeat: if $\square \in F$, output UNSAT; if no positive unit $\{p\} \in F$ exists, every remaining clause has a negative literal so the all-$0$ assignment satisfies $F$ (SAT); otherwise resolve the positive unit $\{p\}$ against every clause containing $\neg p$ (removing $p$ and all clauses containing $p$, leaving a Horn set on $\le n - 1$ variables). Each iteration eliminates one variable, terminating in at most $n$ steps.

## 4. Modelling state transitions and logic puzzles as clause sets

1. **Graph reachability and river crossing (`Wolf, Goat, Cabbage`):** Any directed graph $(V, E)$ translates into the Horn clause set $F_E = \{\{\neg u, v\} \mid (u, v) \in E\}$: $t$ is reachable from $s$ ($(s, t) \in E^*$) iff $F_E, s \models t$ iff $\square \in \mathrm{Res}^*(F_E \cup \{\{s\}, \{\neg t\}\})$. For the river crossing, use variables $S_{m,w,g,c}$ ($m, w, g, c \in \{\ell, r\}$ for man, wolf, goat, cabbage), assert the initial state $F_0 = \{\{S_{\ell,\ell,\ell,\ell}\}\}$, and include a transition clause $\{\neg S_{m,w,g,c}, S_{m',w',g',c'}\}$ in $F_1$ only when the source state is safe: $(w = g \implies m = g) \land (g = c \implies m = g)$. Refuting $F_0 \cup F_1 \cup \{\{\neg S_{r,r,r,r}\}\}$ traces the crossing sequence.
2. **Logic puzzles (`Dreadbury Mansion`):** With variables $M_x$ (“$x$ is a murderer”), $H_{x,y}$ (“$x$ hates $y$”), and $R_{x,y}$ (“$x$ is richer than $y$”), translate each clue into clauses (“at least one murderer” $\to \{M_a, M_b, M_c\}$; “nobody hates everyone” $\to \{\neg H_{x,a}, \neg H_{x,b}, \neg H_{x,c}\}$). Run DPLL to obtain a model (establishing satisfiability of $F$). To prove uniqueness—that Agatha is the sole murderer ($F \models M_a \land \neg M_b \land \neg M_c$)—negate the conclusion into the single clause $\neg(M_a \land \neg M_b \land \neg M_c) \equiv \{\neg M_a, M_b, M_c\}$, add it to $F$, and derive $\square$ by resolution.

*(First-order logic—structures, Prenex normal form, Skolemization, and Herbrand expansion—is covered in [§15.3](?page=ch15#sec-15-3).)*
