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
qod_id: QOD-4105CC8B12DB5BC4A39949C2
title: Quotient Law of Logarithms 3 - Grouped Initial Difference
aliases: []
used_in:
  - 2026-12-02|B4
---

Express the following as a single logarithm. Simplify the argument completely, using positive integer exponents and radicals where necessary.

Assume $x,y,z>0$.

$$
\left[\frac12\log_2(x^3y^2)-\log_2(xz)\right]-\log_2(y^2)
$$

> [!info]- Hint 1
> Eliminate the fractional coefficient before combining the logarithms inside the brackets.

## Solution

> [!example]- Show solution
>
> **Step 1 — Apply the power law.**
>
> Move the coefficient of the first logarithm inside its argument as an exponent.
>
> $$
> = \left[\log_2((x^3y^2)^{\frac12})-\log_2(xz)\right]-\log_2(y^2)
> $$
>
> **Step 2 — Apply the quotient law inside the brackets.**
>
> Combine the first two logarithms by dividing their arguments. The final logarithm remains unchanged.
>
> $$
> = \log_2\left(\frac{(x^3y^2)^{\frac12}}{xz}\right)-\log_2(y^2)
> $$
>
> **Step 3 — Apply the quotient law again.**
>
> Divide the resulting argument by the argument of the remaining logarithm.
>
> $$
> = \log_2\left(\frac{\frac{(x^3y^2)^{\frac12}}{xz}}{y^2}\right)
> $$
>
> **Step 4 — Simplify the fraction.**
>
> Dividing by $y^2$ adds that factor to the denominator.
>
> $$
> = \log_2\left(\frac{(x^3y^2)^{\frac12}}{xz\cdot y^2}\right)
> $$
>
> **Step 5 — Apply the exponent laws.**
>
> Distribute the exponent over the product and multiply the individual exponents by $\frac12$.
>
> $$
> = \log_2\left(\frac{x^{\frac32}y}{xy^2z}\right)
> $$
>
> **Step 6 — Simplify the powers.**
>
> Subtract exponents of like bases: $\frac32-1=\frac12$ for $x$ and $1-2=-1$ for $y$. The negative exponent places $y$ in the denominator.
>
> $$
> = \log_2\left(\frac{x^{\frac12}}{yz}\right)
> $$
>
> **Step 7 — Rewrite the fractional exponent as a radical.**
>
> Since $x^{\frac12}=\sqrt{x}$, the final expression is
>
> $$
> \boxed{\log_2\left(\frac{\sqrt x}{yz}\right)}
> $$

> [!abstract] Review First
> - [[Math/Logarithmic Functions/Condensing paired logarithms|Condensing paired logarithms]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!info] Explore Also
> - [[Math/Logarithmic Functions/Quotient Law of Logarithms 1 - Successive Subtraction|Quotient Law of Logarithms 1 - Successive Subtraction]]
> - [[Math/Logarithmic Functions/Quotient Law of Logarithms 2 - Grouped Subtrahend|Quotient Law of Logarithms 2 - Grouped Subtrahend]]
> - [[Math/Logarithmic Functions/Condensing expressions with coefficients and roots|Condensing expressions with coefficients and roots]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!success] Build Toward
> - [[Math/Logarithmic Functions/Evaluating logarithms using multiple laws|Evaluating logarithms using multiple laws]]
