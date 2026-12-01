Propositional resolution turns semantic entailment into a purely syntactic refutation calculus—complete in general and under structural restrictions—and connects logical deduction directly to graph reachability and finite-domain reasoning.

## 1. Refutation, the empty clause, and the single-pair resolution rule

While DPLL searches for a single satisfying assignment (SAT), **propositional resolution** proves that **no** satisfying assignment exists (unsatisfiability), certifying semantic entailment across all assignments simultaneously. For premises $F_1, \dots, F_n$ and conclusion $G$,

$$
F_1, \dots, F_n \models G \quad\Longleftrightarrow\quad \models \bigl((F_1 \land \dots \land F_n) \to G\bigr) \quad\Longleftrightarrow\quad F_1 \land \dots \land F_n \land \neg G \equiv \bot.
$$

Converting $F_1 \land \dots \land F_n \land \neg G$ into an equisatisfiable CNF clause set reduces proving $F_1, \dots, F_n \models G$ to deriving a contradiction from that clause set.

In resolution, clause sets are treated directly as CNF formulas, and the **empty clause** `{}` is written as the box symbol $\square$. Keep the two empty objects distinct:
- $\emptyset$ is the **empty clause set** (no clauses to satisfy), which is valid ($\emptyset \equiv \top$).
- $\square$ is the **empty clause** (a disjunction of zero literals), which is unsatisfiable ($\square \equiv \bot$), so any clause set containing $\square$—in particular $\{\square\}$—is unsatisfiable.

The calculus rests on a single inference rule extending $(F \to G), (G \to H) \models (F \to H)$ to clauses. Recall that for any literal $L$, its dual $\overline L$ satisfies $\overline p = \neg p$ and $\overline{\neg p} = p$.

**Definition (Resolution rule):** Let $C_1$ and $C_2$ be clauses and let $L$ be a literal with $L \in C_1$ and $\overline L \in C_2$. Their **resolvent** on pivot $L$ is the clause

$$
R := (C_1 \setminus \{L\}) \cup (C_2 \setminus \{\overline L\}).
$$

For example, resolving $C_1 = \{\neg p, q, r\}$ and $C_2 = \{\neg r, s, t\}$ on the complementary pair $r \in C_1$ and $\neg r \in C_2$ produces $R = \{\neg p, q, s, t\}$.

Two features of this rule are essential:
1. **Single-pair restriction:** A resolution step must eliminate **exactly one** complementary pair $L, \overline L$. One literal $L$ creates an exhaustive two-way case split: under any assignment $\beta$ satisfying both $C_1$ and $C_2$, either $\llbracket L \rrbracket(\beta) = 0$ (so some literal in $C_1 \setminus \{L\}$ holds) or $\llbracket L \rrbracket(\beta) = 1$ (so $\llbracket \overline L \rrbracket(\beta) = 0$ and some literal in $C_2 \setminus \{\overline L\}$ holds). In either case $\beta \models R$, giving $C_1, C_2 \models R$ and $\{C_1, C_2\} \equiv \{C_1, C_2, R\}$. Removing two complementary pairs simultaneously is not sound in general.
2. **Unique derivation of $\square$:** Because each step deletes only one literal from each parent, $\square$ can be derived **only** by resolving two complementary unit clauses $\{p\}$ and $\{\neg p\}$.

Two auxiliary clause-set notions also arise alongside resolution:
- A literal $L$ is **pure** in $F$ if $L$ occurs in at least one clause of $F$ while $\overline L$ occurs in none.
- A clause $C \in F$ is **tautological** if it contains both $L$ and $\overline L$ (for example, resolving two clauses sharing two complementary pairs on just one pair leaves the second pair inside the resolvent).

## 2. Resolution derivations, DAGs, and structural refinements

Applying the resolution rule iteratively defines the closure operators

$$
\operatorname{Res}(F) := F \cup \bigl\{(C_1 \setminus \{L\}) \cup (C_2 \setminus \{\overline L\}) \;\big|\; C_1, C_2 \in F,\; L \in C_1,\; \overline L \in C_2\bigr\},
$$

$$
\operatorname{Res}^*(F) := \bigcup_{k \in \mathbb N_0} \operatorname{Res}^k(F),
$$

with $\operatorname{Res}^0(F) := F$ and $\operatorname{Res}^{k+1}(F) := \operatorname{Res}(\operatorname{Res}^k(F))$.

A **resolution deduction (refutation)** of $\square$ from $F$ is a finite sequence $C_1, \dots, C_m$ with $C_m = \square$ where each $C_i$ is either an input clause in $F$ or a resolvent of two earlier clauses $C_k, C_\ell$ ($k, \ell < i$). Graphically, a refutation is drawn as a **directed acyclic graph (DAG)**: input clauses sit at the top (in-degree $0$), every derived clause receives two incoming edges from its parents, any clause may have multiple outgoing edges if reused, and $\square$ sits at the bottom.

**Worked example (general resolution refutation):** Consider the five-clause set

$$
F = \bigl\{\{\neg q, s\},\; \{\neg p, q, s\},\; \{p\},\; \{r, \neg s\},\; \{\neg p, \neg r, \neg s\}\bigr\}.
$$

We derive $\square$ in five steps, reusing $\{p\}$ twice (duplicate literals such as $s$ collapse automatically because clauses are sets):

| Step | Parent $C_1$ | Parent $C_2$ | Pivot $L$ | Resolvent |
| --- | --- | --- | --- | --- |
| $1$ | $\{\neg q, s\}$ | $\{\neg p, q, s\}$ | $\neg q$ | $R_1 = \{\neg p, s\}$ |
| $2$ | $\{r, \neg s\}$ | $\{\neg p, \neg r, \neg s\}$ | $r$ | $R_2 = \{\neg p, \neg s\}$ |
| $3$ | $\{p\}$ | $R_1 = \{\neg p, s\}$ | $p$ | $R_3 = \{s\}$ |
| $4$ | $\{p\}$ | $R_2 = \{\neg p, \neg s\}$ | $p$ | $R_4 = \{\neg s\}$ |
| $5$ | $R_3 = \{s\}$ | $R_4 = \{\neg s\}$ | $s$ | $R_5 = \square$ |

::: manim ch15_resolution.mp4 | Resolving on one complementary pair at a time
Each valid resolution step eliminates one complementary literal pair and combines the remaining literals until the empty clause $\square$ appears (drawn as $\varnothing$ in the final box of the animation).
:::

Unconstrained breadth-first computation of $\operatorname{Res}^*(F)$ can generate many unnecessary clauses. Three structural **refinements** restrict which parent pairs may resolve:

1. **Positive resolution:** A clause is **positive** iff it contains no negative literals ($\square$ is vacuously positive). Every step must use at least one positive parent (the other parent carries the negated pivot and is therefore non-positive). Steps $1$ and $2$ above violate this restriction. Refuting $F$ by **positive resolution** starts from positive $\{p\}$:
   - $\{p\}$ + $\{\neg p, q, s\}$ on $p \to \{q, s\}$ (positive);
   - $\{q, s\}$ + $\{\neg q, s\}$ on $q \to \{s\}$ (positive);
   - $\{s\}$ + $\{r, \neg s\}$ on $s \to \{r\}$ (positive);
   - $\{p\}$ + $\{\neg p, \neg r, \neg s\}$ on $p \to \{\neg r, \neg s\}$;
   - $\{s\}$ + $\{\neg r, \neg s\}$ on $s \to \{\neg r\}$;
   - $\{r\}$ + $\{\neg r\}$ on $r \to \square$.
2. **Negative resolution:** Symmetrically, every step must use at least one all-negative parent.
3. **Linear resolution:** Builds a sequence $R_0, R_1, \dots, R_m = \square$ where $R_0$ resolves two input clauses and each $R_i$ ($i \ge 1$) resolves $R_{i-1}$ against either an input clause or an earlier resolvent $R_j$ ($j < i - 1$). Refuting $F$ linearly:
   - $R_0$: $\{p\}$ + $\{\neg p, q, s\}$ on $p \to \{q, s\}$;
   - $R_1$: $R_0$ + $\{\neg q, s\}$ on $q \to \{s\}$;
   - $R_2$: $R_1$ + $\{r, \neg s\}$ on $s \to \{r\}$;
   - $R_3$: $R_2$ + $\{\neg p, \neg r, \neg s\}$ on $r \to \{\neg p, \neg s\}$;
   - $R_4$: $R_3$ + $\{p\}$ on $p \to \{\neg s\}$;
   - $R_5$: $R_4$ + earlier resolvent $R_1 = \{s\}$ on $s \to \square$.

## 3. Termination, soundness, and completeness of propositional resolution

**Theorem (Properties of propositional resolution):** For every finite clause set $F$,
1. Computation of $\operatorname{Res}^*(F)$ terminates in finitely many iterations.
2. $\operatorname{Res}^*(F) \equiv F$ (**soundness**).
3. $\square \in \operatorname{Res}^*(F) \iff F \equiv \bot$ (**correctness and refutation completeness**).

**Proof of (1) and (2):**
- **Termination:** Every resolvent uses only literals over $V_F$. Since there are $2|V_F|$ such literals, at most $2^{2|V_F|}$ clauses can ever be formed, so the ascending chain $F = \operatorname{Res}^0(F) \subseteq \operatorname{Res}^1(F) \subseteq \dots$ stabilizes after finitely many steps.
- **Soundness:** Every single-pair resolvent $R$ satisfies $F \models R$, so $F \equiv F \cup \{R\}$. By induction on $k$, $\operatorname{Res}^k(F) \equiv F$ for all $k \in \mathbb N_0$, hence $\operatorname{Res}^*(F) \equiv F$. If $\square \in \operatorname{Res}^*(F)$, then $\operatorname{Res}^*(F) \equiv \bot$, giving $F \equiv \bot$.

**Proof of completeness (if $F \equiv \bot$, then $\square \in \operatorname{Res}^*(F)$):**
We proceed by strong induction on $n = |V_F|$.
- **I.B. ($|V_F| = 0$):** With no variables, the only possible clause is $\square$. Since $F \equiv \bot$ cannot be $\emptyset \equiv \top$, we have $F = \{\square\}$ and thus $\square \in \operatorname{Res}^*(F)$.
- **I.S.:** Fix $n \in \mathbb N_0$.
  - **I.A.:** For every clause set $G$ with $|V_G| \le n$ and $G \equiv \bot$, $\square \in \operatorname{Res}^*(G)$.
  - **I.C.:** For every clause set $F$ with $|V_F| = n + 1$ and $F \equiv \bot$, $\square \in \operatorname{Res}^*(F)$.
  - **Proof of I.C.:** Choose any $p \in V_F$. Because $\bot \equiv F \equiv_e F[\bot/p] \lor F[\top/p]$, both $F[\bot/p]$ and $F[\top/p]$ are unsatisfiable on at most $n$ variables. By the I.A., there exist resolution refutations $\Pi_\bot$ of $F[\bot/p]$ and $\Pi_\top$ of $F[\top/p]$.
  - Recall that $F[\bot/p] = \{C \setminus \{p\} \mid C \in F,\; \neg p \notin C\}$. Every leaf $D$ of $\Pi_\bot$ either belongs to $F$ or arises from a clause $D \cup \{p\} \in F$. Reinserting $p$ into each such leaf and replaying every resolution step of $\Pi_\bot$ on $F$ keeps all pivot steps valid (neither $p$ nor $\neg p$ occurs in $\Pi_\bot$) and carries $p$ downward, ending at either $\square$ or $\{p\}$.
  - Symmetrically, since $F[\top/p] = \{C \setminus \{\neg p\} \mid C \in F,\; p \notin C\}$, reinserting $\neg p$ into the corresponding leaves of $\Pi_\top$ and replaying $\Pi_\top$ on $F$ derives either $\square$ or $\{\neg p\}$.
  - If neither replay stopped at $\square$, one final resolution step on $\{p\}$ and $\{\neg p\}$ yields $\square \in \operatorname{Res}^*(F)$.

**Illustration of the reintroduction step:** Splitting $F = \{\{\neg q, s\}, \{\neg p, q, s\}, \{p\}, \{r, \neg s\}, \{\neg p, \neg r, \neg s\}\}$ on $s$ yields:
- $F[\bot/s] = \{\{\neg q\}, \{\neg p, q\}, \{p\}\}$, refuted via $\{\neg p, q\} + \{p\} \to \{q\}$ and $\{q\} + \{\neg q\} \to \square$. Reinserting $s$ into $\{\neg q, s\}$ and $\{\neg p, q, s\}$ replays as $\{\neg p, q, s\} + \{p\} \to \{q, s\}$ and $\{q, s\} + \{\neg q, s\} \to \{s\}$.
- $F[\top/s] = \{\{p\}, \{r\}, \{\neg p, \neg r\}\}$, refuted via $\{p\} + \{\neg p, \neg r\} \to \{\neg r\}$ and $\{r\} + \{\neg r\} \to \square$. Reinserting $\neg s$ into $\{r, \neg s\}$ and $\{\neg p, \neg r, \neg s\}$ replays as $\{p\} + \{\neg p, \neg r, \neg s\} \to \{\neg r, \neg s\}$ and $\{r, \neg s\} + \{\neg r, \neg s\} \to \{\neg s\}$.
- Resolving $\{s\}$ and $\{\neg s\}$ on $s$ yields $\square$.

Positive, negative, and linear resolution all remain refutation-complete as well.

## 4. Graph reachability, Horn chaining, and proving uniqueness by refutation

Propositional resolution encodes **directed graph reachability** directly. Given a finite directed graph $G = (V, E)$, let each vertex $v \in V$ act as a propositional variable (“$v$ is reachable”), represent each directed edge $(u, w) \in E$ by the clause $\{\neg u, w\}$ ($u \to w$), and set $F_E := \{\{\neg u, w\} \mid (u, w) \in E\}$. Then reachability from $s \in V$ to $t \in V$ satisfies

$$
(s, t) \in E^* \;\iff\; F_E, s \models t \;\iff\; \square \in \operatorname{Res}^*\bigl(F_E \cup \{\{s\}, \{\neg t\}\}\bigr).
$$

**Worked example (deductive planning):** In a directed graph on $V = \{a, b, c, d\}$ containing edges $(d, b), (b, c), (c, a)$, proving $(d, a) \in E^*$ starts from $\{d\}$ and $\{\neg a\}$: resolve $\{d\}$ with $\{\neg d, b\}$ to get $\{b\}$, then with $\{\neg b, c\}$ to get $\{c\}$, then with $\{\neg c, a\}$ to get $\{a\}$, and finally with $\{\neg a\}$ to get $\square$. Reading the edge clauses used in the refutation recovers the path $d \to b \to c \to a$.

Each edge clause $\{\neg u, w\}$ is a **Horn clause**. More generally, resolving a positive unit fact $\{A_i\}$ against a Horn rule $\{\neg A_1, \dots, \neg A_k, C\}$ strips $\neg A_i$—matching OLR in DPLL—chaining known facts through rules until either a new positive unit $\{C\}$ is derived or an all-negative goal clause $\{\neg B_1, \dots, \neg B_m\}$ reduces to $\square$.

Finally, **DPLL** and **resolution** answer complementary questions on any CNF specification $F$:
1. **Existence via DPLL:** A satisfying assignment $\beta \models F$ found by DPLL proves $F$ is satisfiable (at least one solution exists).
2. **Entailment via resolution:** Because $F \models G \iff (F \land \neg G) \equiv \bot$, converting $F \land \neg G$ to a clause set and deriving $\square$ by resolution proves that *every* model of $F$ satisfies $G$.

*(First-order logic—structures, Prenex normal form, Skolemization, and Herbrand expansion—is covered in [§15.3](?page=ch15#sec-15-3).)*
