---
type: qod
publish: true
course:
  - "Mathematics 30-2"
topic: Polynomial Functions
show_solution: true
qod_id: "QOD-0863267FA68971DBAF05618B"
title: "Polynomial Functions - Linear Regression 2 - Oil Sands Emissions Intensity"
aliases: []
domain: null
tags: []
learning_order: null
estimated_minutes: null
calculator: null
question_format: null
curriculum_alignment: []
cognitive_level: []
performance_standard: []
diploma_eligible: null
diploma_ready: null
source: null
source_kind: null
source_question: null
source_topic: null
source_format: null
source_equivalence: null
source_percent_correct: null
source_mean_score: null
assessment_metadata_origin: null
review_status: null
review_date: null
curriculum_review_required: null
used_in:
  - "2026-09-11|B2"
---

The table shows the total greenhouse gas emissions intensity of Alberta oil sands bitumen production for selected years. Let $x$ represent the number of years after 2012 and let $y$ represent emissions intensity, in tonnes of CO$_2$e per cubic metre of bitumen.

| Years after 2012 | Emissions intensity (t CO2e/m³) |
| ---: | ---: |
| 0 | 0.542 |
| 3 | 0.452 |
| 6 | 0.421 |
| 9 | 0.411 |
| 12 | 0.391 |

a. Determine the **linear regression equation** that models the data. Round all parameters to the nearest thousandth.

b. Use the regression equation to estimate the value in **2020**, to the nearest thousandth.

c. According to the regression model, when would the value reach **0.400**? Give the year to the nearest tenth.

Use a graphing calculator.

> [!info] Data source
> **Government of Alberta — Alberta’s greenhouse gas emissions reduction performance**  
> https://www.alberta.ca/albertas-greenhouse-gas-emissions-reduction-performance  
> Source table: Alberta oil sands emissions intensity, from the Alberta Oil Sands Greenhouse Gas Emission Intensity Analysis.

## Solution

> [!example]- Show solution
>
> ### a. Linear regression equation
>
> Enter the $x$-values into $L_1$ and the $y$-values into $L_2$, then perform a linear regression.
>
> The calculator gives
>
> $$
> y=ax+b
> $$
>
> where
>
> $$
> a\approx -0.011
> $$
>
> and
>
> $$
> b\approx 0.512.
> $$
>
> Therefore, the linear regression equation is
>
> $$
> \boxed{y=-0.011x+0.512}.
> $$
>
> The scatter plot with the linear regression line superimposed is shown below.
>
> ![Polynomial Functions   Linear Regression 2   Oil Sands Emissions Intensity Graph](https://raw.githubusercontent.com/mariopineda/poetry-of-logical-ideas/v5/content/Math/Polynomials/Polynomial%20Functions%20-%20Linear%20Regression%202%20-%20Oil%20Sands%20Emissions%20Intensity%20Graph.png)
>
> ### b. Estimate the value in 2020
>
> For 2020,
>
> $$
> x=8.
> $$
>
> Substitute into the regression equation:
>
> $$
> y=-0.011(8)+0.512
> $$
>
> $$
> y\approx 0.421.
> $$
>
> Therefore, the estimated value is **0.421**.
>
> ### c. Determine when $y=0.400$
>
> Set the regression equation equal to 0.400:
>
> $$
> 0.400=-0.011x+0.512.
> $$
>
> $$
> x\approx 9.796.
> $$
>
> Since $x$ is measured in years after 2012,
>
> $$
> 2012+9.796\approx 2021.8.
> $$
>
> Therefore, according to the linear regression model, the value would reach **0.400** in approximately **2021.8**.
>
> > [!note]
> > A regression equation is a model of the trend in the observed data. It does not imply that the relationship will continue unchanged outside the data set.

> [!abstract] Review First
> - [[Math/Relations and Functions/Function Notation 1|Function Notation 1]]
> - [[Math/Exponential Functions/Exponential Regression - Plant Growth 1|Exponential Regression - Plant Growth 1]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!info] Explore Also
> - [[Math/Polynomials/Polynomial Functions - Linear Regression 1 - Alberta GHG Emissions|Polynomial Functions - Linear Regression 1 - Alberta GHG Emissions]]
> - [[Math/Polynomials/Polynomial Functions - Linear Regression 3 - Oil Sands GHG Emissions|Polynomial Functions - Linear Regression 3 - Oil Sands GHG Emissions]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!success] Build Toward
> _No linked questions yet._
