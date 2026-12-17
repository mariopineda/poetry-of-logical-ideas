---
type: qod
publish: true
course:
- Mathematics 30-2
topic: Logarithmic Regression
domain: Logarithmic Functions
learning_order: 4002
show_solution: true
source: Original skill-equivalent exercise for CHC Mathematics 30-2 Logarithmic Functions (January 2024), Topic 5 Practice,
  Question 2
source_kind: workbook-adaptation
source_question: 2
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
estimated_minutes: 10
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
qod_id: QOD-DEEF87C1D95BDA07B5B80DB0
title: Radiocarbon regression for archaeological wood samples
aliases: []
used_in: []
---

Retreating mountain ice in Norway can expose archaeological material that was previously preserved in ice. Archaeologists can estimate the age of formerly living materials using their remaining carbon-14. The following **simulated** laboratory exercise gives the percentage $P$ remaining and estimated age $t$ in years of six reference wood samples.

| Carbon-14 remaining $P$ (%) | Age $t$ (years) |
| ---: | ---: |
| 14 | 16278 |
| 21 | 12866 |
| 35 | 8719 |
| 49 | 5887 |
| 66 | 3465 |
| 82 | 1621 |

(a) Create a scatter plot and fit $t=a+b\ln P$; report coefficients to two decimals.

(b) Estimate the age of a hypothetical wooden artifact retaining $91.5\%$ of its original carbon-14, to the nearest year.

(c) Use your regression to estimate the carbon-14 half-life to the nearest year. Use unrounded coefficients.

## Hint

> [!hint]- Show hint
>
> Use percentages (for example $14$, not $0.14$) as inputs. A half-life corresponds to $50\%$ remaining.

## Solution

> [!example]- Show solution
>
> **Graphing calculator method (TI-83/TI-84):** Enter independent values in `L1` and dependent values in `L2` (`STAT` → `Edit`). Use `STAT` → `CALC` → `LnReg` with `L1,L2`; store in `Y1` if available. To view, turn on a scatter plot and choose `ZoomStat`. Use the full-precision regression coefficients for predictions; round only when reporting.
>
> (a) The fit gives $a\approx38086.355023$, $b\approx-8269.946161$, so $\boxed{t=38086.36-8269.95\ln P}$.
>
> ![QOD LGF T5 Q02 Scatter Solution](https://raw.githubusercontent.com/mariopineda/poetry-of-logical-ideas/v5/content/Assets/QOD-LGF-T5-Q02-Scatter-Solution.png)
>
> (b) $t=a+b\ln91.5\approx\boxed{736\text{ years}}$. This is extrapolation beyond the supplied reference percentages.
>
> (c) $t=a+b\ln50\approx\boxed{5734\text{ years}}$, close to the physical half-life of about $5730$ years. Real radiocarbon dates require calibration and other corrections; the values here are synthetic.

> [!abstract] Review First
> - [[Math/Exponential Functions/Half-Life - Carbon Dating 1|Half-Life - Carbon Dating 1]]
> - [[Math/Logarithmic Functions/Estimating mountain altitude from barometric pressure|Estimating mountain altitude from barometric pressure]]
> - [[Math/Logarithmic Functions/Estimating the half-life of environmental radioactivity|Estimating the half-life of environmental radioactivity]]
> - [[Math/Logarithmic Functions/Predicting acidification trends from a logarithmic model|Predicting acidification trends from a logarithmic model]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!info] Explore Also
> - [[Math/Logarithmic Functions/Modelling the timing of electric vehicle adoption|Modelling the timing of electric vehicle adoption]]
> - [[Math/Logarithmic Functions/Predicting from a logarithmic regression table|Predicting from a logarithmic regression table]]
> - [[Math/Logarithmic Functions/Regression of time against a community investment balance|Regression of time against a community investment balance]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!success] Build Toward
> - [[Math/Logarithmic Functions/Estimating an input from logarithmic growth data|Estimating an input from logarithmic growth data]]
