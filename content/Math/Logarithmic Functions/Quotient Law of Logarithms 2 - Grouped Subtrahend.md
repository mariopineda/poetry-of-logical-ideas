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
estimated_minutes: 6
question_format: written-response
cognitive_level:
  - Procedural
  - Conceptual
performance_standard: []
diploma_eligible: true
diploma_ready: false
review_status: author-reviewed-pending-teacher-validation
review_date: 2026-12-01
tags:
  - qod
  - workbook-practice
qod_id: QOD-7C44147B19675761A0DBB72C
title: Quotient Law of Logarithms 2 - Grouped Subtrahend
aliases: []
used_in:
  - 2026-12-02|B2
---

Express the following as a single logarithm. Simplify the argument completely, using positive integer exponents and radicals where necessary.

Assume $x,y,z>0$.

$$
\log_5(x^2)-\left[\log_5(xy^2)-\frac13\log_5(y^4z^3)\right]
$$

> [!info]- Hint 1
> Work inside the brackets first. Recall what happens when you divide by a fraction.

## Solution

> [!example]- Show solution
>
> **Step 1 — Apply the power law.**
>
> Move the coefficient of the third logarithm inside its argument as an exponent.
>
> $$
> = \log_5(x^2)-\left[\log_5(xy^2)-\log_5((y^4z^3)^{\frac13})\right]
> $$
>
> **Step 2 — Apply the quotient law inside the brackets.**
>
> Combine the two logarithms in the brackets by dividing their arguments. Leave the first logarithm unchanged.
>
> $$
> = \log_5(x^2)-\log_5\left(\frac{xy^2}{(y^4z^3)^{\frac13}}\right)
> $$
>
> **Step 3 — Apply the quotient law again.**
>
> Divide the first argument by the entire second argument.
>
> $$
> = \log_5\left(\frac{x^2}{\frac{xy^2}{(y^4z^3)^{\frac13}}}\right)
> $$
>
> **Step 4 — Simplify the complex fraction.**
>
> Dividing by a fraction is equivalent to multiplying by its reciprocal.
>
> $$
> = \log_5\left(\frac{x^2(y^4z^3)^{\frac13}}{xy^2}\right)
> $$
>
> **Step 5 — Apply the exponent laws.**
>
> Distribute the exponent over the product, multiplying $4$ and $3$ by $\frac13$.
>
> $$
> = \log_5\left(\frac{x^2y^{\frac43}z}{xy^2}\right)
> $$
>
> **Step 6 — Simplify the powers.**
>
> Subtract exponents of like bases: $2-1=1$ for $x$ and $\frac43-2=-\frac23$ for $y$. Write the negative exponent as a positive exponent in the denominator.
>
> $$
> = \log_5\left(\frac{xz}{y^{\frac23}}\right)
> $$
>
> **Step 7 — Rewrite the fractional exponent as a radical.**
>
> Since $y^{\frac23}=\sqrt[3]{y^2}$, the final expression is
>
> $$
> \boxed{\log_5\left(\frac{xz}{\sqrt[3]{y^2}}\right)}
> $$

> [!abstract] Review First
> - [[Math/Logarithmic Functions/Condensing paired logarithms|Condensing paired logarithms]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!info] Explore Also
> - [[Math/Logarithmic Functions/Quotient Law of Logarithms 1 - Successive Subtraction|Quotient Law of Logarithms 1 - Successive Subtraction]]
> - [[Math/Logarithmic Functions/Quotient Law of Logarithms 3 - Grouped Initial Difference|Quotient Law of Logarithms 3 - Grouped Initial Difference]]
> - [[Math/Logarithmic Functions/Condensing expressions with coefficients and roots|Condensing expressions with coefficients and roots]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!success] Build Toward
> - [[Math/Logarithmic Functions/Evaluating logarithms using multiple laws|Evaluating logarithms using multiple laws]]
