Propositional connectives, truth tables, syntax trees, Venn diagrams, deductive inferences, restricted quantifiers, syllogisms, and basic proof structures form the formal language of discrete mathematics.

## 1. Propositions, connectives, and truth tables

A **proposition** is the content of a declarative sentence that is either true ($T$) or false ($F$) in a given situation. Questions (*"Did the file arrive?"*) and commands (*"Submit before midnight"*) are not propositions because they assert no truth value. Truth values $T$ and $F$ are kept distinct from the numbers $1$ and $0$ so that logical truth is never confused with arithmetic.

Natural language exhibits both **semantic ambiguity** (*"I saw a bat"*) and **syntactic ambiguity** (*"I saw a man on the hill with a telescope"*). Formal mathematics removes semantic ambiguity through **definitions** and removes syntactic ambiguity through **parentheses** that specify exact grouping.

Replacing concrete propositions by placeholders $A, B, C, \dots$ produces a **propositional form**. With two variables $A$ and $B$, all situations fall into four classes: $C_0$ ($F, F$), $C_1$ ($F, T$), $C_2$ ($T, F$), and $C_3$ ($T, T$). Six standard **connectives** combine truth values: negation (`not`, $\neg$), conjunction (`and`, $\land$), inclusive disjunction (`or`, $\lor$), the material conditional (`if-then`, $\to$), the biconditional (`iff`, $\leftrightarrow$), and exclusive-or (`either-or`, $\oplus$).

Consider the rule: *"If a submission is late ($A$), then it loses one point ($B$)."* Only one case breaks this rule: a late submission ($A=T$) that loses no point ($B=F$). Whenever $A=F$, the rule imposes no restriction on $B$ and evaluates to $T$. In $A\to B$, $A$ is the **antecedent** and $B$ is the **consequent**. Truth tables list assignments in ascending binary order from $(F,F)$ to $(T,T)$:

|$A$|$B$|$\neg A$|$A\land B$|$A\lor B$|$A\to B$|$A\leftrightarrow B$|$A\oplus B$|
|---|---|---|---|---|---|---|---|
|$F$|$F$|$T$|$F$|$F$|$T$|$T$|$F$|
|$F$|$T$|$T$|$F$|$T$|$T$|$F$|$T$|
|$T$|$F$|$F$|$F$|$T$|$F$|$F$|$T$|
|$T$|$T$|$F$|$T$|$T$|$T$|$T$|$F$|

Four conventions govern evaluation and comparison:
- **Precedence:** Exactly one precedence rule applies: **negation ($\neg$, `not`) binds strongest**, so $\neg A\land B$ means $(\neg A)\land B$. Mixed binary connectives always require explicit parentheses.
- **Semantic classification:** A propositional form is **satisfiable** if at least one row yields $T$ (otherwise **unsatisfiable**), and **valid** (a tautology) if every row yields $T$ (otherwise **invalid**).
- **Semantic equivalence (synonymy):** Two forms over the same variables are **semantically equivalent** (synonymous) when their final truth columns match on every row. Evaluate compound forms by adding one intermediate column per subformula from innermost brackets outward.
- **Sufficient and necessary conditions:** When *"if $A$, then $B$"* is valid across a domain, $A$ is **sufficient** for $B$ and $B$ is **necessary** for $A$. For real $x$, $x/2\in\mathbb Z$ suffices for $x\in\mathbb Z$, whereas the converse fails at $x=1$; restricting to $x\in 2\mathbb Z$ makes both directions valid (sufficient and necessary).

For example, compare $A\to B$ with $\neg(A\land\neg B)$ and with the converse $B\to A$:

|$A$|$B$|$\neg B$|$A\land\neg B$|$\neg(A\land\neg B)$|$A\to B$|$B\to A$|
|---|---|---|---|---|---|---|
|$F$|$F$|$T$|$F$|$T$|$T$|$T$|
|$F$|$T$|$F$|$F$|$T$|$T$|$F$|
|$T$|$F$|$T$|$T$|$F$|$F$|$T$|
|$T$|$T$|$F$|$F$|$T$|$T$|$T$|

The columns for $\neg(A\land\neg B)$ and $A\to B$ agree on all four rows (they are synonymous), whereas $B\to A$ disagrees on $(F,T)$ and $(T,F)$.

## 2. Syntax trees, multi-variable tables, and Venn diagrams

Matching parentheses inside a formula define a rooted **syntax tree**:
- The **leaves** are atomic variables ($A, B, C, \dots$).
- Each unary $\neg$ node has **one** child; each binary connective has a **left** child and a **right** child.
- The **root** is the outermost connective, evaluated **last**.

Take the ternary conditional *"if $A$, then $B$, else $C$"*, written

$$
((A \to B) \land ((\neg A) \to C)).
$$

Its root is $\land$. Its left child is $\to$ with leaves $A$ and $B$. Its right child is $\to$, whose left child is $\neg$ (with child $A$) and whose right child is $C$. Stripping outer brackets splits each internal node into its children.

::: manim ch01_formula_trees.mp4 | Evaluating a syntax tree from leaves to root
Truth values enter at the variable leaves and combine upward through each connective node to determine the root value.
:::

For three variables $A, B, C$, list all $2^3=8$ rows in ascending binary order from $(F,F,F)$ to $(T,T,T)$ and compute one column per connective from leaves up to the root:

|$A$|$B$|$C$|$A\to B$|$\neg A$|$(\neg A)\to C$|$((A\to B)\land((\neg A)\to C))$|
|---|---|---|---|---|---|---|
|$F$|$F$|$F$|$T$|$T$|$F$|$F$|
|$F$|$F$|$T$|$T$|$T$|$T$|$T$|
|$F$|$T$|$F$|$T$|$T$|$F$|$F$|
|$F$|$T$|$T$|$T$|$T$|$T$|$T$|
|$T$|$F$|$F$|$F$|$F$|$T$|$F$|
|$T$|$F$|$T$|$F$|$F$|$T$|$F$|
|$T$|$T$|$F$|$T$|$F$|$T$|$T$|
|$T$|$T$|$T$|$T$|$F$|$T$|$T$|

The root column returns $C$ whenever $A=F$ and $B$ whenever $A=T$.

These $8$ rows map bijectively onto the $8$ disjoint regions of a three-circle **Venn diagram** inside a bounding box: inside circle $A$ encodes $A=T$, outside encodes $A=F$, and similarly for $B$ and $C$. The region outside all three circles is $(F,F,F)$; the three single-circle crescents are $(T,F,F)$, $(F,T,F)$, $(F,F,T)$; the three pairwise overlaps excluding the third circle are $(T,T,F)$, $(T,F,T)$, $(F,T,T)$; and the central triple overlap is $(T,T,T)$. Shading every region whose row evaluates to $T$ represents the formula geometrically—for $((A\to B)\land((\neg A)\to C))$, the shaded regions are the portion of $C$ outside $A$ together with the overlap of $A$ and $B$.

## 3. Deductive inferences and proving or refuting validity

A **deductive inference** separates **premises** $P_1, \dots, P_m$ above a horizontal bar from a **conclusion** $C$ below:

$$
\frac{P_1 \qquad \cdots \qquad P_m}{C}
$$

The inference is **valid** ($P_1, \dots, P_m \models C$) iff the conditional

$$
((P_1 \land \dots \land P_m) \to C)
$$

is valid—meaning no situation makes every premise $T$ while making $C$ equal to $F$. Premise order does not matter, extra premises preserve validity, and contradictory premises make every conclusion follow vacuously.

For quantifier-free propositional forms with $k$ variables, a truth table lists all $2^k$ combinations of truth values for those variables and computes the resulting truth value of the compound form on every row.

::: outline Deciding an inference $P_1, \dots, P_m \models C$
- **Truth-table proof:** Build the table for $((P_1 \land \dots \land P_m) \to C)$. All $T$ in the final column proves validity; any $F$ refutes it.
- **Semantic proof:** Assume a situation where all $P_1, \dots, P_m$ are $T$ (otherwise the conditional holds automatically) and deduce $C=T$ from the connective definitions—or assume also $C=F$ and derive a contradiction.
- **Disproof:** Give one explicit truth assignment making every premise $T$ and $C$ equal to $F$.
:::

**Worked example 1 (modus ponens, valid):** From premises $A\to B$ and $A$, conclude $B$. Evaluating $(((A\to B)\land A)\to B)$:

|$A$|$B$|$A\to B$|$(A\to B)\land A$|$((A\to B)\land A)\to B$|
|---|---|---|---|---|
|$F$|$F$|$T$|$F$|$T$|
|$F$|$T$|$T$|$F$|$T$|
|$T$|$F$|$F$|$F$|$T$|
|$T$|$T$|$T$|$T$|$T$|

Every row yields $T$. Semantically: if $A=T$ and $A\to B=T$, the sole failure row $(T,F)$ is excluded, forcing $B=T$.

**Worked example 2 (affirming the consequent, invalid):** From premises $A\to B$ and $B$, conclude $A$. Setting $A=F$ and $B=T$ makes both premises $T$ while $A=F$, refuting validity in one step.

## 4. Predicates, restricted quantifiers, and Aristotelian syllogisms

A **predicate** $P(x)$ describes a property of an object $x$ over a domain $D$. Binding $x$ yields a quantified statement: $\forall x\in D: P(x)$ holds when every $d\in D$ satisfies $P(d)$ (refuted by one **counterexample** $d$ with $\neg P(d)$), while $\exists x\in D: P(x)$ holds when some **witness** $d\in D$ satisfies $P(d)$ (refuted by showing $\neg P(x)$ for all $x\in D$). Renaming a bound variable throughout its scope ($x\mapsto y$ or $z$) leaves meaning unchanged. Negation swaps quantifiers:

$$
\neg(\forall x \in D : P(x)) \;\equiv\; \exists x \in D : \neg P(x), \qquad
\neg(\exists x \in D : P(x)) \;\equiv\; \forall x \in D : \neg P(x).
$$

**Aristotelian syllogisms** use four **restricted quantifier** forms over predicates $P, Q$:

|Natural language|Restricted form|Symbolic form|Euler diagram|
|---|---|---|---|
|All $P$ are $Q$|$\text{for all }x\text{ with }P(x): Q(x)$|$\forall x\,(P(x)\to Q(x))$|$P$ inside $Q$|
|No $P$ are $Q$|$\text{for all }x\text{ with }P(x): \neg Q(x)$|$\forall x\,(P(x)\to \neg Q(x))$|$P$ and $Q$ disjoint|
|Some $P$ are $Q$|$\text{exists }x\text{ with }P(x): Q(x)$|$\exists x\,(P(x)\land Q(x))$|Dot in $P\cap Q$|
|Some $P$ are not $Q$|$\text{exists }x\text{ with }P(x): \neg Q(x)$|$\exists x\,(P(x)\land \neg Q(x))$|Dot in $P$ outside $Q$|

Universal restriction pairs with $\to$, whereas existential restriction pairs with $\land$.

::: manim ch01_euler_inference.mp4 | Proving a syllogism versus building a countermodel
A valid syllogism forces the conclusion in every Euler diagram satisfying the premises; one legal diagram violating the conclusion refutes it.
:::

Three standard arguments illustrate syllogistic proofs and refutations:
1. **Universal chain (valid):** *All bandersnatches ($P$) are borogoves ($Q$); All borogoves ($Q$) are slithy ($R$) $\models$ All bandersnatches ($P$) are slithy ($R$).* Assume both premises and pick an arbitrary object $d$ with $P(d)$. Premise 1 yields $Q(d)$, and Premise 2 yields $R(d)$. Because $d$ was arbitrary, every $P$ is $R$ (circle $P$ sits inside $Q$, which sits inside $R$). Validity depends purely on logical form, not on the meanings of the words.
2. **Existential plus universal (valid):** *Some pigs ($P$) can fly ($Q$); All pigs ($P$) are animals ($R$) $\models$ Some animals ($R$) can fly ($Q$).* From Premise 1, introduce a **fresh witness** $d$ satisfying $P(d)$ and $Q(d)$. Applying Premise 2 to $d$ yields $R(d)$, so $d$ witnesses *"some $R$ are $Q$"*.
3. **Invalid syllogism:** *All pigs ($P$) can fly ($Q$); Miss Piggy ($d$) can fly ($Q(d)$) $\not\models$ Miss Piggy is a pig ($P(d)$).* Placing $P$ inside $Q$ and putting $d$ inside $Q$ outside $P$ satisfies both premises while falsifying the conclusion.

Distinguish **vacuous truth** from **existential import**. Without extra hypotheses, *"All $P$ are $Q$"* holds vacuously when $P$ is empty, so universal premises alone never imply an existential conclusion. When a problem explicitly assumes **existential import**—that every named predicate holds for at least one object—a proof may choose a fresh witness $d$ satisfying any named predicate and apply the universal premises to $d$.

## 5. Alternating quantifiers and foundational proof methods

When two different quantifiers bind $P(x, y)$, **quantifier order determines witness dependence**:

$$
\forall x \in D\;\exists y \in D : P(x, y)
\qquad\text{versus}\qquad
\exists y \in D\;\forall x \in D : P(x, y).
$$

Read alternating quantifiers left to right as a two-player game. For $\forall$, an opponent chooses any value in $D$; for $\exists$, the prover chooses a value in $D$ knowing all earlier choices. In $\forall x\,\exists y: P(x,y)$, the witness $y$ may depend on $x$; in $\exists y\,\forall x: P(x,y)$, one **uniform witness** $y$ must work for every $x\in D$.

- **Order changes truth:** Over $D=\mathbb Z$ with $P(x,y)$ defined as $x+y=0$, the claim $\forall x\in\mathbb Z\;\exists y\in\mathbb Z: x+y=0$ is **true** (choose $y=-x$, depending on $x$), whereas $\exists y\in\mathbb Z\;\forall x\in\mathbb Z: x+y=0$ is **false** (for any fixed $y$, the opponent picks $x=1-y$, giving $x+y=1\ne 0$). Domain properties matter as well: replacing $\mathbb Z$ by $\mathbb N_0 = \{0, 1, 2, \dots\}$ makes even the first claim false at $x=1$.
- **Both orders hold:** Over $D=\mathbb R$ with $x\cdot y=0$, the uniform witness $y=0$ works for all $x\in\mathbb R$, making both $\exists y\,\forall x$ and $\forall x\,\exists y$ true. In general, $\exists y\,\forall x: P(x,y)$ always implies $\forall x\,\exists y: P(x,y)$, while the converse fails in general.

Two foundational proof structures organize general mathematical arguments:
- **Direct proof:** To prove $\forall x\in D: (P(x)\to Q(x))$, fix an arbitrary $x\in D$, assume $P(x)$, and deduce $Q(x)$.
- **Proof by contradiction:** To prove $S$, assume $\neg S$ holds and derive both $B$ and $\neg B$ for some proposition $B$. For instance, to prove $\forall x\in\mathbb R: x^2\ne -1$, assume a witness $x_0\in\mathbb R$ satisfies $x_0^2=-1$; then $-1=x_0^2=|x_0^2|=|-1|=1$, contradicting $-1\ne 1$. Likewise, assuming $\sqrt{2}=m/n$ in lowest terms ($\gcd(m,n)=1$) yields $m^2=2n^2$, forcing $2$ to divide both $m$ and $n$, contradicting $\gcd(m,n)=1$.

Proved statements are labeled by role: a **definition** fixes terminology, an **axiom** postulates a base property, a **lemma** is an auxiliary result, a **theorem** is a main result, a **corollary** follows directly from a prior result, and a **fact** is a brief elementary observation.
