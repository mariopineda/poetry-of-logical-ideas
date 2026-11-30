---
type: qod
publish: true
course:
- Mathematics 30-2
topic: Logarithmic Regression
domain: Logarithmic Functions
learning_order: 4004
show_solution: true
source: Original skill-equivalent exercise for CHC Mathematics 30-2 Logarithmic Functions (January 2024), Topic 5 Practice,
  Question 4
source_kind: workbook-adaptation
source_question: 4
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
estimated_minutes: 9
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
qod_id: QOD-6D754AF1508B024BEF66506F
title: Modelling the timing of electric vehicle adoption
aliases: []
used_in: []
---

A municipality follows the growth of electric vehicle registrations after introducing a clean-transport initiative. The following **invented** data are illustrative: $n$ is cumulative registrations in hundreds of vehicles, and $t$ is months since launch.

| Registrations $n$ (hundreds) | Months $t$ |
| ---: | ---: |
| 2 | 4 |
| 5 | 12 |
| 12 | 21 |
| 24 | 28 |
| 45 | 34 |
| 80 | 40 |
| 130 | 45 |
| 210 | 50 |

(a) Draw a scatter plot with registrations on the horizontal axis and time on the vertical axis.

(b) Fit $t=a+b\ln n$ using logarithmic regression. Round coefficients to the nearest thousandth.

(c) Interpolate the estimated month when cumulative registrations reach $17000$ vehicles. Report to the nearest tenth of a month using unrounded coefficients.

## Hint

> [!hint]- Show hint
>
> Use registrations in hundreds, so $17000$ vehicles corresponds to $n=170$. Compare this with the range of your data.

## Solution

> [!example]- Show solution
>
> **Graphing calculator method (TI-83/TI-84):** Enter independent values in `L1` and dependent values in `L2` (`STAT` → `Edit`). Use `STAT` → `CALC` → `LnReg` with `L1,L2`; store in `Y1` if available. To view, turn on a scatter plot and choose `ZoomStat`. Use the full-precision regression coefficients for predictions; round only when reporting.
>
> (a) Plot the eight ordered pairs $(n,t)$.
>
> ![[QOD-LGF-T5-Q04-Scatter-Solution.png]]
>
> (b) Regression gives $a\approx-3.529470$ and $b\approx9.944897$, so $\boxed{t=-3.529+9.945\ln n}$.
>
> (c) $t=a+b\ln170\approx\boxed{47.5\text{ months}}$. Since $130<170<210$, this is interpolation. The model is descriptive over the example interval; it does not establish that registrations will grow exponentially indefinitely.

## Sources

- **Skill alignment:** Centre High Campus, *Mathematics 30-2: Logarithmic Functions Course Book*, revised January 2024, Topic 5, Practice Q4, p. 42. Independently authored replacement, with new numerical values and illustrations where applicable; not a reproduction.
- [Alberta Education — Mathematics 30-2 Assessment Standards & Exemplars](https://www.alberta.ca/system/files/custom_downloaded_images/edc-math30-2-assessment-standards-exemplars.pdf): RF6.
- [IEA — Electric vehicles: stock and sales](https://www.iea.org/energy-system/transport/electric-vehicles) — context for tracking electric-vehicle adoption; the local data are invented for practice.
- Unless otherwise specified, the scenario, inputs and datasets are independently authored teaching examples; the contextual references support the model or subject, not the invented measurements.

> [!abstract] Review First
> - [[Math/Exponential Functions/Exponential Regression - Culture Growth 1|Exponential Regression - Culture Growth 1]]
> - [[Math/Logarithmic Functions/Estimating mountain altitude from barometric pressure|Estimating mountain altitude from barometric pressure]]
> - [[Math/Logarithmic Functions/Interpreting a logarithmic carbon dioxide forcing curve|Interpreting a logarithmic carbon dioxide forcing curve]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!info] Explore Also
> - [[Math/Logarithmic Functions/Predicting from a logarithmic regression table|Predicting from a logarithmic regression table]]
> - [[Math/Logarithmic Functions/Predicting size with logarithmic regression|Predicting size with logarithmic regression]]
> - [[Math/Logarithmic Functions/Radiocarbon regression for archaeological wood samples|Radiocarbon regression for archaeological wood samples]]
> - [[Math/Logarithmic Functions/Regression of time against a community investment balance|Regression of time against a community investment balance]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!success] Build Toward
> - [[Math/Logarithmic Functions/Estimating an input from logarithmic growth data|Estimating an input from logarithmic growth data]]
