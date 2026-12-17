---
type: qod
publish: true
course:
  - "Mathematics 30-2"
  - "Mathematics 30-3"
topic: Polynomial Functions
show_solution: true
qod_id: "QOD-1F1B879B2F4BF3B0EBB0623E"
title: "Polynomial Functions - Linear Regression 1 - Alberta GHG Emissions"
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
  - "2026-09-11|B1"
---

The table shows Alberta's total annual greenhouse gas emissions for selected years. Let $x$ represent the number of years after 2015 and let $y$ represent total greenhouse gas emissions, in megatonnes of carbon dioxide equivalent (Mt CO$_2$e).

| Years after 2015 | GHG emissions (Mt CO2e) |
| ---: | ---: |
| 0 | 288.6 |
| 2 | 284.5 |
| 4 | 285.1 |
| 6 | 266.9 |
| 8 | 260.1 |

a. Determine the **linear regression equation** that models the data. Round all parameters to the nearest thousandth.

b. Use the regression equation to estimate the value in **2020**, to the nearest tenth of a megatonne.

c. According to the regression model, when would the value reach **270.0**? Give the year to the nearest tenth.

Use a graphing calculator.

> [!info] Data source
> **Government of Alberta — Alberta’s greenhouse gas emissions reduction performance**  
> https://www.alberta.ca/albertas-greenhouse-gas-emissions-reduction-performance  
> Source table: Alberta total emissions, based on Environment and Climate Change Canada, 2026 National Inventory Report 1990–2024.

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
> a\approx -3.730
> $$
>
> and
>
> $$
> b\approx 291.960.
> $$
>
> Therefore, the linear regression equation is
>
> $$
> \boxed{y=-3.730x+291.960}.
> $$
>
> The scatter plot with the linear regression line superimposed is shown below.
>
> ![Polynomial Functions   Linear Regression 1   Alberta GHG Emissions Graph](https://raw.githubusercontent.com/mariopineda/poetry-of-logical-ideas/v5/content/Math/Polynomials/Polynomial%20Functions%20-%20Linear%20Regression%201%20-%20Alberta%20GHG%20Emissions%20Graph.png)
>
> ### b. Estimate the value in 2020
>
> For 2020,
>
> $$
> x=5.
> $$
>
> Substitute into the regression equation:
>
> $$
> y=-3.730(5)+291.960
> $$
>
> $$
> y\approx 273.310.
> $$
>
> Therefore, the estimated value is **273.3**.
>
> ### c. Determine when $y=270.0$
>
> Set the regression equation equal to 270.0:
>
> $$
> 270.0=-3.730x+291.960.
> $$
>
> $$
> x\approx 5.887.
> $$
>
> Since $x$ is measured in years after 2015,
>
> $$
> 2015+5.887\approx 2020.9.
> $$
>
> Therefore, according to the linear regression model, the value would reach **270.0** in approximately **2020.9**.
>
> > [!note]
> > A regression equation is a model of the trend in the observed data. It does not imply that the relationship will continue unchanged outside the data set.

> [!abstract] Review First
> - [[Math/Relations and Functions/Function Notation 1|Function Notation 1]]
> - [[Math/Exponential Functions/Exponential Regression - Apartment Rent 1|Exponential Regression - Apartment Rent 1]]
> - [[Math/Exponential Functions/Exponential Regression - Fish Growth 1|Exponential Regression - Fish Growth 1]]
> - [[Math/Exponential Functions/Exponential Regression - Used Camera Prices 1|Exponential Regression - Used Camera Prices 1]]
> - [[Math/Exponential Functions/Exponential Regression - Wetland Coverage 1|Exponential Regression - Wetland Coverage 1]]
> - [[Math/Exponential Functions/Exponential Regression - Wildlife Population 1|Exponential Regression - Wildlife Population 1]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!info] Explore Also
> - [[Math/Polynomials/Polynomial Functions - Linear Regression 2 - Oil Sands Emissions Intensity|Polynomial Functions - Linear Regression 2 - Oil Sands Emissions Intensity]]
> - [[Math/Polynomials/Polynomial Functions - Linear Regression 3 - Oil Sands GHG Emissions|Polynomial Functions - Linear Regression 3 - Oil Sands GHG Emissions]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!success] Build Toward
> _No linked questions yet._
