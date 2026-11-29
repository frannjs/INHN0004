Propositional connectives, truth tables, syntax trees, valid inferences, quantifiers, syllogisms, and basic proof structures form the formal language used throughout the course.

## 1. Connectives, precedence, and testing equivalences

Consider the rule: *“If a submission is late ($A$), then it loses one point ($B$).”* The conditional $A \to B$ is false in only one case: when the hypothesis $A$ is true ($T$) and the conclusion $B$ is false ($F$). Whenever $A$ is false, $A \to B$ is true.

Truth tables list assignments in ascending binary order (`F, F` up to `T, T`), including **exclusive-or** ($A \oplus B$, true when $A$ and $B$ differ):

| $A$ | $B$ | $\neg A$ | $A \land B$ | $A \lor B$ | $A \to B$ | $A \leftrightarrow B$ | $A \oplus B$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $F$ | $F$ | $T$ | $F$ | $F$ | $T$ | $T$ | $F$ |
| $F$ | $T$ | $T$ | $F$ | $T$ | $T$ | $F$ | $T$ |
| $T$ | $F$ | $F$ | $F$ | $T$ | $F$ | $F$ | $T$ |
| $T$ | $T$ | $F$ | $T$ | $T$ | $T$ | $T$ | $F$ |

Four core rules govern evaluation and rewriting:
- **Precedence:** Negation ($\neg$, `not`) binds strongest, so $\neg A \land B$ means $(\neg A) \land B$. All mixed binary connectives require explicit brackets.
- **Semantic classification:** A formula is **valid** (a tautology) if every row is $T$, **satisfiable** if at least one row is $T$, and **unsatisfiable** if every row is $F$. Two formulas are **equivalent** when their truth columns agree on every row.
- **Core equivalences:** $A \to B$ is equivalent to $\neg A \lor B$ and to its **contrapositive** $\neg B \to \neg A$ (not to its converse $B \to A$, which disagrees at $(F,T)$). Exclusive-or satisfies $A \oplus B \equiv \neg(A \leftrightarrow B) \equiv (A \lor B) \land \neg(A \land B)$. **De Morgan's laws** state $\neg(A \land B) \equiv \neg A \lor \neg B$ and $\neg(A \lor B) \equiv \neg A \land \neg B$.
- **Custom connectives:** Any connective defined by a truth table—such as $A \,\mathrm{nand}\, B \equiv \neg(A \land B)$ or $A \,\mathrm{nor}\, B \equiv \neg(A \lor B)$—is evaluated column by column from its table just like $\land$ or $\lor$.

::: lab ch01
:::

## 2. Syntax trees, subformula columns, and Venn diagrams

A **syntax tree** shows the structure of a formula: the **root** is the outermost connective evaluated last, binary connectives have left and right children, $\neg$ has one child, and the **leaves** are atomic variables. For $((A \land \neg B) \to C)$, the root is $\to$, its right child is $C$, and its left child is $\land$ with children $A$ and $\neg$ (whose child is $B$).

To evaluate a multi-variable formula systematically, write one subformula column directly beneath each connective, working from the leaves upward until the root column is filled. For three variables $A, B, C$, the $2^3 = 8$ rows correspond bijectively to the $8$ disjoint regions of a $3$-circle Venn diagram (inside circle $A$ for $A = T$, outside for $A = F$; outside all three circles is $FFF$, the central overlap is $TTT$). Shading the regions where the root evaluates to $T$ represents the formula geometrically.

::: manim ch01_formula_trees.mp4 | Evaluating a syntax tree from leaves to root
Truth values enter at the variable leaves and combine upward through each connective node to determine the root value.
:::

## 3. Proving or refuting an inference

An **inference** with premises $P_1, \dots, P_m$ and conclusion $C$ is **valid** ($P_1, \dots, P_m \models C$) if the conditional $(P_1 \land \dots \land P_m) \to C$ is valid—that is, no truth assignment makes every premise $T$ and $C$ equal to $F$.

::: outline Deciding an inference $P_1, \dots, P_m \models C$
- **Proof of validity:** Assume an assignment makes all $P_1, \dots, P_m$ true and deduce $C = T$; equivalently, assume $C = F$ together with every $P_i = T$ and derive a contradiction.
- **Disproof of validity:** Exhibit one explicit truth assignment making every premise $T$ and $C$ equal to $F$.
:::

The seven standard inference rules are:
1. **Modus ponens:** $A,\; A \to B \models B$.
2. **Modus tollens:** $\neg B,\; A \to B \models \neg A$ (if $B=F$ and $A\to B = T$, then $A$ cannot be $T$).
3. **Disjunctive syllogism (modus tollendo ponens):** $A \lor B,\; \neg A \models B$.
4. **Chaining (hypothetical syllogism / conditional resolution):** $A \to B,\; B \to C \models A \to C$. In disjunctive form $\neg A \lor B,\; \neg B \lor C \models \neg A \lor C$, this is propositional **resolution**, eliminating $B$ against $\neg B$.
5. **Case distinction:** $A \to C,\; B \to C,\; A \lor B \models C$.
6. **Contraposition:** $A \to B \models \neg B \to \neg A$.
7. **Proof by contradiction:** $\neg A \to B,\; \neg A \to \neg B \models A$ (if $A = F$, then $\neg A = T$ forces $B$ to be both $T$ and $F$).

By contrast, *affirming the consequent* ($A \to B,\; B \models A$) is invalid: setting $A = F, B = T$ makes both premises $T$ while $A = F$.

::: practice Proof by cases on integers
Prove that for every integer $q \in \mathbb N$ not divisible by $2$, $q^2 - 1$ is divisible by $4$.
::: hint
Split into remainder cases modulo $2$ (here only the odd case $q = 2k + 1$ applies) and expand $q^2 - 1$.
::: answer
Because $2 \nmid q$, write $q = 2k + 1$ for some $k \in \mathbb N_0$. Then $q^2 - 1 = (2k + 1)^2 - 1 = 4k^2 + 4k = 4(k^2 + k)$. Since $k^2 + k \in \mathbb N_0$, we conclude $4 \mid (q^2 - 1)$. (For divisibility by $3$ with $3 \nmid q$, split into $q = 3k + 1$ and $q = 3k + 2$, or factor $q^2 - 1 = (q - 1)(q + 1)$.)
:::

## 4. Quantifiers, syllogisms, and quantifier order

Over a domain $D$, $\forall x \in D : P(x)$ holds when every object in $D$ satisfies $P$ (proved for an arbitrary $x \in D$; disproved by one counterexample $x_0$ with $\neg P(x_0)$), while $\exists x \in D : P(x)$ holds when some witness $x_0 \in D$ satisfies $P$ (proved by exhibiting $x_0$; disproved by showing $\neg P(x)$ for every $x \in D$). Negation swaps quantifiers:

$$
\neg(\forall x \in D : P(x)) \;\equiv\; \exists x \in D : \neg P(x), \qquad
\neg(\exists x \in D : P(x)) \;\equiv\; \forall x \in D : \neg P(x).
$$

**Aristotelian syllogisms** use four restricted forms:
- *All $P$ are $Q$:* $\forall x\,(P(x) \to Q(x))$ (circle $P$ inside $Q$).
- *No $P$ are $Q$:* $\forall x\,(P(x) \to \neg Q(x))$ ($P$ and $Q$ disjoint).
- *Some $P$ are $Q$:* $\exists x\,(P(x) \land Q(x))$ (a point in $P \cap Q$).
- *Some $P$ are not $Q$:* $\exists x\,(P(x) \land \neg Q(x))$ (a point in $P \setminus Q$).

::: manim ch01_euler_inference.mp4 | Proving a syllogism versus building a countermodel
A valid syllogism forces the conclusion in every Euler diagram satisfying the premises; one legal diagram violating the conclusion refutes it.
:::

Two rules govern syllogism proofs and countermodels:
1. **Fresh witnesses and existential import:** When instantiating $\exists x\,P(x)$, introduce a fresh, unused name $d$ with $P(d)$ before applying universal premises to $d$. Without extra hypotheses, “All $P$ are $Q$” does not imply “Some $P$ are $Q$” because $P$ may be empty. When a problem explicitly assumes every predicate is nonempty (existential import), you may choose a witness $d$ in any named predicate (for example, from *All horses have hooves* and *No humans have hooves*, pick any human $h$: $h$ has no hooves, so $h$ is not a horse, proving *Some humans are not horses*).
2. **Invalid syllogisms:** To disprove a syllogism, give a concrete universe (or Euler diagram) where every premise holds and the conclusion fails. If a verifying model is also requested, give a second universe where both premises and conclusion hold.

**Quantifier order determines witness dependence.** On $\mathbb N_0 = \{0, 1, 2, \dots\}$:
- $\forall x \in \mathbb N_0\;\exists y \in \mathbb N_0 : y > x$ is true ($y = x + 1$ may depend on $x$), whereas $\exists y \in \mathbb N_0\;\forall x \in \mathbb N_0 : y > x$ is false (no single $y$ exceeds $x = y$).
- For $x \ge y$ on $\mathbb N_0$, both $\forall x\;\exists y\,(x \ge y)$ and $\exists y\;\forall x\,(x \ge y)$ are true because $y = 0$ is the least element of $\mathbb N_0$; over $\mathbb Z$, $\exists y\;\forall x\,(x \ge y)$ becomes false.

The same dependence distinguishes continuity ($\forall x\;\forall \varepsilon > 0\;\exists \delta > 0 \dots$, where $\delta$ may depend on $x$ and $\varepsilon$) from uniform continuity ($\forall \varepsilon > 0\;\exists \delta > 0\;\forall x \dots$, where one $\delta$ must work for every $x$).
