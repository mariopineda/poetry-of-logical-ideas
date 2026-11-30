---
type: qod
publish: true
course:
- Mathematics 30-2
topic: Logarithmic Regression
domain: Logarithmic Functions
learning_order: 4001
show_solution: true
source: Original skill-equivalent exercise for CHC Mathematics 30-2 Logarithmic Functions (January 2024), Topic 5 Practice,
  Question 1
source_kind: workbook-adaptation
source_question: 1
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
estimated_minutes: 12
question_format: written-response
cognitive_level:
- Problem Solving
performance_standard:
- Excellence
diploma_eligible: true
diploma_ready: false
review_status: author-reviewed-pending-teacher-validation
review_date: '2026-11-29'
tags:
- qod
- workbook-practice
- diploma-preparation
qod_id: QOD-F8E9ED85D8636895BAEE227C
title: Estimating mountain altitude from barometric pressure
aliases: []
used_in: []
---

A field-science team calibrates a barometric altimeter using six simulated observations. Atmospheric pressure $P$ is in kilopascals; altitude $h$ is in metres above sea level.

| Pressure $P$ (kPa) | Altitude $h$ (m) |
| ---: | ---: |
| 100.8 | 40 |
| 93.6 | 660 |
| 84.5 | 1510 |
| 73.8 | 2650 |
| 60.5 | 4290 |
| 48.2 | 6130 |

(a) Fit $h=a+b\ln P$ using logarithmic regression. Report the coefficients to the nearest hundredth.

(b) State the mathematical intercepts, end behaviour, domain, range and whether the model increases or decreases.

(c) Estimate the pressure corresponding to an altitude of $720\,\mathrm{m}$.

(d) Estimate the pressure at an altitude of $7950\,\mathrm{m}$. Give pressure answers to the nearest tenth of a kilopascal. Use unrounded regression coefficients.

## Hint

> [!hint]- Show hint
>
> Use pressure as the independent list. To find pressure for a known altitude, isolate $\ln P$ and apply the exponential inverse.

## Solution

> [!example]- Show solution
>
> **Graphing calculator method (TI-83/TI-84):** Enter independent values in `L1` and dependent values in `L2` (`STAT` → `Edit`). Use `STAT` → `CALC` → `LnReg` with `L1,L2`; store in `Y1` if available. To view, turn on a scatter plot and choose `ZoomStat`. Use the full-precision regression coefficients for predictions; round only when reporting.
>
> (a) Logarithmic regression (least squares of $h$ against $\ln P$) gives $a\approx38181.800150$, $b\approx-8265.365513$. Thus $\boxed{h=38181.80-8265.37\ln P}$.
>
> (b) The $P$-intercept occurs when $h=0$: $P=e^{-a/b}\approx101.44\,\mathrm{kPa}$. No $h$-intercept; domain $(0,\infty)$, range $\mathbb R$. Decreasing; as $P\to0^+$, $h\to\infty$, and as $P\to\infty$, $h\to-\infty$. The physical calibration range is much narrower.
>
> (c) $P=e^{(720-a)/b}\approx\boxed{93.0\,\mathrm{kPa}}$ (interpolation).
>
> (d) $P=e^{(7950-a)/b}\approx\boxed{38.8\,\mathrm{kPa}}$ (extrapolation; the simple model may not be reliable at this altitude).

## Sources

- **Skill alignment:** Centre High Campus, *Mathematics 30-2: Logarithmic Functions Course Book*, revised January 2024, Topic 5, Practice Q1, p. 40–41. Independently authored replacement, with new numerical values and illustrations where applicable; not a reproduction.
- [Alberta Education — Mathematics 30-2 Assessment Standards & Exemplars](https://www.alberta.ca/system/files/custom_downloaded_images/edc-math30-2-assessment-standards-exemplars.pdf): RF6.
- [NASA Glenn — Earth Atmosphere Equation (metric)](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/earth-atmosphere-equation-metric/) — pressure decreases with altitude; the exercise uses a simplified log regression, not the NASA standard-atmosphere model.
- Unless otherwise specified, the scenario, inputs and datasets are independently authored teaching examples; the contextual references support the model or subject, not the invented measurements.

> [!abstract] Review First
> - [[Math/Exponential Functions/Exponential Regression - Culture Growth 1|Exponential Regression - Culture Growth 1]]
> - [[Math/Logarithmic Functions/Interpreting time to reach a savings target|Interpreting time to reach a savings target]]
> - [[Math/Logarithmic Functions/Matching equations to logarithmic and exponential graphs|Matching equations to logarithmic and exponential graphs]]
> - [[Math/Logarithmic Functions/Predicting logarithmic characteristics from equations|Predicting logarithmic characteristics from equations]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!info] Explore Also
> - [[Math/Logarithmic Functions/Estimating an input from logarithmic growth data|Estimating an input from logarithmic growth data]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!success] Build Toward
> - [[Math/Logarithmic Functions/Modelling the timing of electric vehicle adoption|Modelling the timing of electric vehicle adoption]]
> - [[Math/Logarithmic Functions/Radiocarbon regression for archaeological wood samples|Radiocarbon regression for archaeological wood samples]]
> - [[Math/Logarithmic Functions/Recovering a logarithmic base from measured points|Recovering a logarithmic base from measured points]]
> - [[Math/Logarithmic Functions/Regression of time against a community investment balance|Regression of time against a community investment balance]]
