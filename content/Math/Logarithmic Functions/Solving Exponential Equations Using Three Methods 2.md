---
type: qod
publish: true
course:
- Mathematics 30-2
- Mathematics 30-1
topic: Solving Exponential Equations Using Logarithms
domain: Logarithmic Functions
learning_order: 3800
show_solution: false
source: Original skill-equivalent exercise for CHC Mathematics 30-2 Logarithmic Functions (January 2024), Topic 3, Example
  1, p. 23
source_kind: workbook-adaptation
source_question: Example 1 (p. 23)
source_topic: 'Topic 3: Solving Exponential Equations Using Logarithms'
source_format: written-response
source_equivalence: skill-equivalent
source_percent_correct: null
source_mean_score: null
assessment_metadata_origin: author_estimated
curriculum_alignment:
- Mathematics 30-2 RF5
- Mathematics 30-1 RF10
curriculum_review_required: false
calculator: mixed
estimated_minutes: 10
question_format: written-response
cognitive_level:
- Procedural
- Conceptual
performance_standard:
- Acceptable
diploma_eligible: true
diploma_ready: false
review_status: author-reviewed-pending-teacher-validation
review_date: '2026-12-02'
tags:
- qod
- workbook-practice
qod_id: QOD-C4FF3D1FD58D511CAC866C2E
title: Solving Exponential Equations Using Three Methods 2
aliases: []
used_in:
  - "2026-12-03|B2|#1"
---

Solve the following exponential equation using each of the three methods listed below.

$$
125=5^{x+6}
$$

a) Rewrite both sides as powers of a common base and solve algebraically.

b) Solve graphically using technology. State the two equations entered, an appropriate viewing window, and the coordinates of the intersection.

c) Solve algebraically using common logarithms. Show the logarithmic steps.

> [!info]- Hint 1 (a)
> Can the constant on the left be written as a power of the base on the right?

> [!info]- Hint 2 (b)
> The solution is the $x$-coordinate where the two sides have equal values. If the intersection is not visible, adjust both axes of the viewing window.

> [!info]- Hint 3 (c)
> When you take the logarithm of a power, the power law applies to the entire exponent, including the constant term.

> [!abstract] Review First
> - [[Math/Exponential Functions/Exponential Equations 6|Exponential Equations 6]]
> - [[Math/Exponential Functions/Solving Exponential Graphs 1|Solving Exponential Graphs 1]]
> - [[Math/Logarithmic Functions/Expanding products quotients and powers|Expanding products quotients and powers]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!info] Explore Also
> - [[Math/Logarithmic Functions/Solving Exponential Equations Using Three Methods 1|Solving Exponential Equations Using Three Methods 1]]
> - [[Math/Logarithmic Functions/Solving Exponential Equations Using Three Methods 3|Solving Exponential Equations Using Three Methods 3]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!success] Build Toward
> - [[Math/Logarithmic Functions/Three methods for one exponential equation|Three methods for one exponential equation]]

## Solution

> [!example]- Show solution
>
> **a) Common base**
>
> Since $125=5^3$,
>
> $$
> 5^3=5^{x+6}.
> $$
>
> The bases are equal and greater than 1, so equate the exponents:
>
> $$
> \begin{aligned}
> 3&=x+6\\
> x&=3-6\\
> x&=\boxed{-3}.
> \end{aligned}
> $$
>
> **b) Graphical solution**
>
> Enter $Y_1=125$ and $Y_2=5^{x+6}$ in the graphing calculator.
>
> One suitable window is $X:[-5,-1,1]$ and $Y:[0,250,31]$.
>
> Use the intersect command (TI-83/84: `2nd` → `TRACE` → `5:intersect`). Select both curves and confirm a guess near their intersection.
>
> The intersection is $(-3,125)$. Therefore, $\boxed{x=-3}$.
>
> **c) Common logarithms**
>
> Take the common logarithm of both sides:
>
> $$
> \log 125=\log\left(5^{x+6}\right).
> $$
>
> Apply the power law to the entire exponent and isolate $x$:
>
> $$
> \begin{aligned}
> \log 125&=(x+6)\log 5\\
> \frac{\log 125}{\log 5}&=x+6\\
> x&=\frac{\log 125}{\log 5}-6\\
> x&=3-6\\
> x&=\boxed{-3}.
> \end{aligned}
> $$
>
> All three methods produce the same solution. Substituting $x=-3$ into the original equation gives $5^{-3+6}=5^3=125$, confirming the answer.
