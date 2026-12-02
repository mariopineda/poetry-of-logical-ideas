---
type: qod
publish: true
course:
  - Mathematics 30-2
  - Mathematics 30-1
topic: Laws of Logarithms
domain: Logarithmic Functions
learning_order: 3703
show_solution: true
source: Original classroom exercise inspired by CHC Mathematics 30-2 Logarithmic Functions, Topic 2, Example 3f (teacher-provided reference).
source_kind: workbook-adaptation
source_question: Example 3f
source_topic: "Topic 2: Laws of Logarithms"
source_format: written-response
source_equivalence: skill-equivalent
source_percent_correct:
source_mean_score:
assessment_metadata_origin: author_estimated
curriculum_alignment:
  - Mathematics 30-2 RF4
  - Mathematics 30-1 RF8
curriculum_review_required: false
calculator: not-required
estimated_minutes: 5
question_format: written-response
cognitive_level:
  - Procedural
performance_standard: []
diploma_eligible: true
diploma_ready: false
review_status: author-reviewed-pending-teacher-validation
review_date: 2026-12-01
tags:
  - qod
  - workbook-practice
qod_id: QOD-509EC6B97860500FBC050B5E
title: Quotient Law of Logarithms 1 - Successive Subtraction
aliases: []
used_in:
  - 2026-12-02|B1
---

Express the following as a single logarithm. Simplify the argument completely, using positive integer exponents and radicals where necessary.

Assume $x,y,z>0$.

$$
\log_3(x^3y)-\frac12\log_3(yz^2)-\log_3(xz)
$$

> [!info]- Hint 1
> Consider how the power law can be used to eliminate the coefficient of the second logarithm.

## Solution

> [!example]- Show solution
>
> **Step 1 — Apply the power law.**
>
> Move the coefficient of the second logarithm inside its argument as an exponent.
>
> $$
> = \log_3(x^3y)-\log_3((yz^2)^{\frac12})-\log_3(xz)
> $$
>
> **Step 2 — Apply the quotient law.**
>
> Combine only the first two logarithms by dividing their arguments. The third logarithm remains unchanged.
>
> $$
> = \log_3\left(\frac{x^3y}{(yz^2)^{\frac12}}\right)-\log_3(xz)
> $$
>
> **Step 3 — Apply the quotient law again.**
>
> Divide the argument of the first logarithm by the argument of the remaining logarithm.
>
> $$
> = \log_3\left(\frac{\frac{x^3y}{(yz^2)^{\frac12}}}{xz}\right)
> $$
>
> **Step 4 — Simplify the fraction.**
>
> Dividing by $xz$ adds that factor to the denominator.
>
> $$
> = \log_3\left(\frac{x^3y}{(yz^2)^{\frac12}\cdot xz}\right)
> $$
>
> **Step 5 — Apply the exponent laws.**
>
> Distribute the exponent over the product and multiply the exponents in the power of $z$.
>
> $$
> = \log_3\left(\frac{x^3y}{y^{\frac12}z\cdot xz}\right)
> $$
>
> **Step 6 — Simplify the powers.**
>
> Multiply the denominator factors and subtract exponents of like bases when dividing: $3-1=2$ for $x$, $1-\frac12=\frac12$ for $y$, and $1+1=2$ for the denominator powers of $z$.
>
> $$
> = \log_3\left(\frac{x^2y^{\frac12}}{z^2}\right)
> $$
>
> **Step 7 — Rewrite the fractional exponent as a radical.**
>
> Since $y^{\frac12}=\sqrt{y}$, the final expression is
>
> $$
> \boxed{\log_3\left(\frac{x^2\sqrt y}{z^2}\right)}
> $$

> [!abstract] Review First
> - [[Math/Logarithmic Functions/Condensing paired logarithms|Condensing paired logarithms]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!info] Explore Also
> - [[Math/Logarithmic Functions/Quotient Law of Logarithms 2 - Grouped Subtrahend|Quotient Law of Logarithms 2 - Grouped Subtrahend]]
> - [[Math/Logarithmic Functions/Quotient Law of Logarithms 3 - Grouped Initial Difference|Quotient Law of Logarithms 3 - Grouped Initial Difference]]
> - [[Math/Logarithmic Functions/Condensing expressions with coefficients and roots|Condensing expressions with coefficients and roots]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!success] Build Toward
> - [[Math/Logarithmic Functions/Evaluating logarithms using multiple laws|Evaluating logarithms using multiple laws]]
