---
type: qod
publish: true
course:
  - Mathematics 30-2
  - Mathematics 30-1
topic: Evaluating Logarithmic Expressions
domain: Logarithmic Functions
learning_order: 3610
show_solution: true
source: Original skill-equivalent exercise for CHC Mathematics 30-2 Logarithmic Functions (January 2024), Topic 1 Practice, Question 10
source_kind: workbook-adaptation
source_question: 10
source_topic: "Topic 1: Evaluating Logarithmic Expressions"
source_format: written-response
source_equivalence: skill-equivalent
source_percent_correct:
source_mean_score:
assessment_metadata_origin: author_estimated
curriculum_alignment:
  - Mathematics 30-2 RF4
  - Mathematics 30-2 RF5
  - Mathematics 30-2 RF6
  - Mathematics 30-1 RF10
curriculum_review_required: false
calculator: required
estimated_minutes: 7
question_format: written-response
cognitive_level:
  - Problem Solving
performance_standard:
  - Acceptable
diploma_eligible: true
diploma_ready: false
review_status: author-reviewed-pending-teacher-validation
review_date: 2026-11-30
tags:
  - qod
  - workbook-practice
  - diploma-preparation
qod_id: QOD-2960BC50D95F4E55FC800C10
title: Hydrogen-ion concentration and ocean acidification
aliases: []
used_in:
  - 2026-12-01|B4
---

When carbon dioxide dissolves in seawater, it changes the water's chemistry, increasing its hydrogen-ion concentration and decreasing its pH. This process is known as **ocean acidification**.

Scientists use a logarithmic scale to express hydrogen-ion concentrations because these concentrations are typically very small.

For seawater, using the same marine pH scale for both samples, the relationship can be expressed as

$$\mathrm{pH}=-\log_{10}\left(\frac{H}{H_0}\right),$$

where $H$ is the hydrogen-ion concentration in moles per gram of seawater ($\mathrm{mol/g}$), $H_0=10^{-3}\,\mathrm{mol/g}$ is the reference concentration, and $\mathrm{pH}$ is a dimensionless measure of acidity. A lower pH indicates a greater hydrogen-ion concentration.

Scientists examine two hypothetical seawater samples collected from a coastal monitoring station at different times.

1. Sample A has a hydrogen-ion concentration of $6.2\times10^{-12}\,\mathrm{mol/g}$. Determine its pH to the nearest tenth.
2. Sample B has a pH of $7.8$. Determine its hydrogen-ion concentration in $\mathrm{mol/g}$. Express your answer in scientific notation, rounding the coefficient to the nearest tenth.
3. Calculate the ratio of the hydrogen-ion concentration of Sample B to that of Sample A. Round your answer to the nearest tenth and explain what it means in the context of ocean acidification.

Use unrounded values in subsequent calculations.

> [!info]- Hint 1
> A lower pH does not mean a lower hydrogen-ion concentration. Pay attention to the negative sign in the logarithmic model. When comparing the samples, distinguish between their pH values and their actual hydrogen-ion concentrations.

> [!info]- Scientific references
> **Fassbender, A. J., Orr, J. C., & Dickson, A. G. (2021). Technical note: Interpreting pH changes.** *Biogeosciences*, 18, 1407–1415.  
> https://doi.org/10.5194/bg-18-1407-2021  
> **Buck, R. P., et al. (2002). Measurement of pH: Definition, standards, and procedures (IUPAC Recommendations 2002).** *Pure and Applied Chemistry*, 74(11), 2169–2200.  
> https://doi.org/10.1351/pac200274112169  
> The first paper discusses the concentration-based total hydrogen-ion pH scale used in ocean science (mol/kg of seawater); the second describes the general activity-based definition. This exercise uses the marine concentration scale, not an activity calculation. Concentrations and the reference concentration are expressed in mol/g rather than the conventional mol/kg; both are divided by 1000, leaving their dimensionless ratio and pH unchanged. The scenario and numerical values are illustrative, not published observations.

## Solution

> [!example]- Show solution
> **1. Determine Sample A's pH.**
>
> $$\begin{aligned}\mathrm{pH}_A&=-\log_{10}\left(\frac{6.2\times10^{-12}}{10^{-3}}\right)\\&=-\log_{10}(6.2\times10^{-9})\\&\approx8.207608.\end{aligned}$$
>
> Therefore, $\boxed{\mathrm{pH}_A\approx8.2}$. The ratio inside the logarithm and the pH are dimensionless.
>
> **2. Determine Sample B's hydrogen-ion concentration.**
>
> $$\begin{aligned}7.8&=-\log_{10}\left(\frac{H_B}{H_0}\right)\\-7.8&=\log_{10}\left(\frac{H_B}{H_0}\right)\\10^{-7.8}&=\frac{H_B}{H_0}\\H_B&=10^{-7.8}(10^{-3}\,\mathrm{mol/g})\\&\approx1.584893\times10^{-11}\,\mathrm{mol/g}.\end{aligned}$$
>
> Thus $\boxed{H_B\approx1.6\times10^{-11}\,\mathrm{mol/g}}$.
>
> **3. Compare the hydrogen-ion concentrations.**
>
> $$\frac{H_B}{H_A}=\frac{10^{-7.8}(10^{-3})}{6.2\times10^{-12}}\approx2.556279\approx\boxed{2.6}.$$
>
> Sample B has about 2.6 times the hydrogen-ion concentration of Sample A. Its lower pH is consistent with increased acidity (acidification); the comparison alone does not establish the cause of the change. The ratio has no units and is not a ratio of pH values.

> [!abstract] Review First
> - [[Math/Logarithmic Functions/Calculating noise levels near a wildlife refuge|Calculating noise levels near a wildlife refuge]]
> - [[Math/Logarithmic Functions/Comparing construction and background noise intensities|Comparing construction and background noise intensities]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!info] Explore Also
> - [[Math/Logarithmic Functions/Apparent magnitude and stellar brightness|Apparent magnitude and stellar brightness]]
> - [[Math/Logarithmic Functions/Comparing earthquake intensities logarithmically|Comparing earthquake intensities logarithmically]]
> - [[Math/Logarithmic Functions/Comparing sound pressure intensity levels|Comparing sound pressure intensity levels]]
> - [[Math/Logarithmic Functions/Orbital periods of hypothetical exoplanets|Orbital periods of hypothetical exoplanets]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!success] Build Toward
> - [[Math/Logarithmic Functions/Predicting acidification trends from a logarithmic model|Predicting acidification trends from a logarithmic model]]
