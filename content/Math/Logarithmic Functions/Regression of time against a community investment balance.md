---
type: qod
publish: true
course:
- Mathematics 30-2
topic: Logarithmic Regression
domain: Logarithmic Functions
learning_order: 4003
show_solution: true
source: Original skill-equivalent exercise for CHC Mathematics 30-2 Logarithmic Functions (January 2024), Topic 5 Practice,
  Question 3
source_kind: workbook-adaptation
source_question: 3
source_topic: 'Topic 5: Logarithmic Regression'
source_format: written-response
source_equivalence: skill-equivalent
source_percent_correct: null
source_mean_score: null
assessment_metadata_origin: author_estimated
curriculum_alignment:
- Mathematics 30-2 RF6
curriculum_review_required: false
calculator: required
estimated_minutes: 8
question_format: written-response
cognitive_level:
- Problem Solving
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
qod_id: QOD-A7D4FAC73F944D8F2126A303
title: Regression of time against a community investment balance
aliases: []
used_in: []
---

A nonprofit places $\$22000$ in an investment that earns $3.8\%$ per year, compounded annually. It hopes to use $\$34000$ to improve an accessible community space. Its illustrative annual balances, rounded to the nearest dollar, are shown below.

| Balance $A$ (CAD) | Time $t$ (years) |
| ---: | ---: |
| 22000 | 0 |
| 22836 | 1 |
| 23704 | 2 |
| 24605 | 3 |
| 25539 | 4 |
| 26510 | 5 |

(a) Use logarithmic regression to model time as a function of balance: $t=a+b\ln A$. Round coefficients to the nearest hundredth.

(b) Estimate when the balance reaches $\$34000$, to the nearest tenth of a year. Use unrounded regression coefficients.

## Hint

> [!hint]- Show hint
>
> Enter the balance as the independent variable and time as the dependent variable; evaluate the model at $A=34000$.

## Solution

> [!example]- Show solution
>
> **Graphing calculator method (TI-83/TI-84):** Enter independent values in `L1` and dependent values in `L2` (`STAT` → `Edit`). Use `STAT` → `CALC` → `LnReg` with `L1,L2`; store in `Y1` if available. To view, turn on a scatter plot and choose `ZoomStat`. Use the full-precision regression coefficients for predictions; round only when reporting.
>
> (a) Least squares of $t$ against $\ln A$ gives $a\approx-268.103618$ and $b\approx26.813572$. Therefore $\boxed{t=-268.10+26.81\ln A}$.
>
> (b) $t=a+b\ln34000\approx\boxed{11.7\text{ years}}$. This extrapolates beyond five years. Under annual compounding the actual first annual crediting period meeting the target is year $12$.

## Sources

- **Skill alignment:** Centre High Campus, *Mathematics 30-2: Logarithmic Functions Course Book*, revised January 2024, Topic 5, Practice Q3, p. 41. Independently authored replacement, with new numerical values and illustrations where applicable; not a reproduction.
- [Alberta Education — Mathematics 30-2 Assessment Standards & Exemplars](https://www.alberta.ca/system/files/custom_downloaded_images/edc-math30-2-assessment-standards-exemplars.pdf): RF6.
- [Financial Consumer Agency of Canada — Savings accounts](https://www.canada.ca/en/financial-consumer-agency/services/banking/bank-accounts/savings-account.html) — savings and compound interest.
- Unless otherwise specified, the scenario, inputs and datasets are independently authored teaching examples; the contextual references support the model or subject, not the invented measurements.

> [!abstract] Review First
> - [[Math/Exponential Functions/Exponential Regression - Culture Growth 1|Exponential Regression - Culture Growth 1]]
> - [[Math/Logarithmic Functions/Estimating mountain altitude from barometric pressure|Estimating mountain altitude from barometric pressure]]
> - [[Math/Logarithmic Functions/Interpreting time to reach a savings target|Interpreting time to reach a savings target]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!info] Explore Also
> - [[Math/Logarithmic Functions/Modelling the timing of electric vehicle adoption|Modelling the timing of electric vehicle adoption]]
> - [[Math/Logarithmic Functions/Predicting size with logarithmic regression|Predicting size with logarithmic regression]]
> - [[Math/Logarithmic Functions/Radiocarbon regression for archaeological wood samples|Radiocarbon regression for archaeological wood samples]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!success] Build Toward
> - [[Math/Logarithmic Functions/Estimating an input from logarithmic growth data|Estimating an input from logarithmic growth data]]
