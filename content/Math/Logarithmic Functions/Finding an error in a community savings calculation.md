---
type: qod
publish: true
course:
- Mathematics 30-2
- Mathematics 30-1
topic: Solving Exponential Equations Using Logarithms
domain: Logarithmic Functions
learning_order: 3805
show_solution: true
source: Original skill-equivalent exercise for CHC Mathematics 30-2 Logarithmic Functions (January 2024), Topic 3 Practice,
  Question 5
source_kind: workbook-adaptation
source_question: 5
source_topic: 'Topic 3: Solving Exponential Equations Using Logarithms'
source_format: written-response
source_equivalence: skill-equivalent
source_percent_correct: null
source_mean_score: null
assessment_metadata_origin: author_estimated
curriculum_alignment:
- Mathematics 30-2 RF5
- Mathematics 30-2 RF6
- Mathematics 30-1 RF10
curriculum_review_required: false
calculator: required
estimated_minutes: 6
question_format: written-response
cognitive_level:
- Conceptual
performance_standard:
- Acceptable
diploma_eligible: true
diploma_ready: false
review_status: author-reviewed-pending-teacher-validation
review_date: '2026-11-29'
tags:
- qod
- workbook-practice
- diploma-preparation
qod_id: QOD-67AEE25FE40198E069C51E96
title: Finding an error in a community savings calculation
aliases: []
used_in: []
---

A community garden has $\$4800$ in a reserve account earning $3.1\%$ annually, compounded once per year. The goal is $\$7500$, with no further deposits. A volunteer writes:

$$7500=4800(1.031)^n$$
$$7500/4800=(1.031)^n$$
$$\log(7500/4800)=n\log(1.031)$$
$$n=\frac{\log7500}{4800\log(1.031)}.$$

Find the first incorrect step, correct the calculation, and determine the first whole annual compounding period at which the reserve reaches its goal.

## Hint

> [!hint]- Show hint
>
> The logarithm of a quotient is not the logarithm of the numerator divided by the denominator.

## Solution

> [!example]- Show solution
>
> The final equality is incorrect: the entire quotient must remain inside the logarithm (or be expanded as a difference).
>
> $$n=\frac{\log(7500/4800)}{\log1.031}\approx14.618.$$
>
> The first whole annual compounding period is $\boxed{15\text{ years}}$; the account must actually reach the target, so round up rather than to the nearest year.

## Sources

- **Skill alignment:** Centre High Campus, *Mathematics 30-2: Logarithmic Functions Course Book*, revised January 2024, Topic 3, Practice Q5, p. 27. Independently authored replacement, with new numerical values and illustrations where applicable; not a reproduction.
- [Alberta Education — Mathematics 30-2 Assessment Standards & Exemplars](https://www.alberta.ca/system/files/custom_downloaded_images/edc-math30-2-assessment-standards-exemplars.pdf): RF5, RF6.
- [Alberta Education — Mathematics 30-1 Assessment Standards & Exemplars](https://www.alberta.ca/system/files/custom_downloaded_images/edc-math30-1-assessment-standards-exemplars.pdf): RF10.
- [Financial Consumer Agency of Canada — Savings accounts](https://www.canada.ca/en/financial-consumer-agency/services/banking/bank-accounts/savings-account.html) — savings and compound interest.
- Unless otherwise specified, the scenario, inputs and datasets are independently authored teaching examples; the contextual references support the model or subject, not the invented measurements.

> [!abstract] Review First
> - [[Math/Exponential Functions/Compound Interest - Annual Savings 1|Compound Interest - Annual Savings 1]]
> - [[Math/Logarithmic Functions/Diagnosing a quotient law misconception|Diagnosing a quotient law misconception]]
> - [[Math/Logarithmic Functions/Solving basic exponential equations using logarithms|Solving basic exponential equations using logarithms]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!info] Explore Also
> - [[Math/Exponential Functions/Compound Interest - Loan Duration 1|Compound Interest - Loan Duration 1]]
> - [[Math/Logarithmic Functions/Doubling time of a conservation reserve|Doubling time of a conservation reserve]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!success] Build Toward
> - [[Math/Logarithmic Functions/Time to reach a home energy retrofit savings goal|Time to reach a home energy retrofit savings goal]]
