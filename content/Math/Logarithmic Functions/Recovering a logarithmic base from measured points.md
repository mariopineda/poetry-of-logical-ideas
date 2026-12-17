---
type: qod
publish: true
course:
- Mathematics 30-1
- Mathematics 30-2
topic: Logarithmic Functions
show_solution: false
qod_id: DIP-30-1-201901-NR2
diploma_eligible: true
diploma_ready: true
review_status: certified-batch02-2026-11-22
question_format: written-response
diploma_cognitive_level: Problem Solving
diploma_performance_standard: Excellence
diploma_outcomes: RF 9
tags:
- qod
- diploma-preparation
- written-response
historical_source_percent_correct: 54.1
certified_batch: 2
title: "Recovering a logarithmic base from measured points"
aliases: []
domain: null
learning_order: null
estimated_minutes: null
calculator: null
curriculum_alignment: []
cognitive_level: ["Problem Solving"]
performance_standard: ["Excellence"]
source: null
source_kind: null
source_question: null
source_topic: null
source_format: null
source_equivalence: null
source_percent_correct: 54.1
source_mean_score: null
assessment_metadata_origin: null
review_date: null
curriculum_review_required: null
used_in: []
---

A calibration curve has the form $y=\log_b(x+c)$, where $b>1$. It passes through $(0,0)$ and $(5,1.5)$, as shown in the accompanying graph. Determine $b$ to the nearest hundredth and $c$ exactly.

![diploma 2019 original log base](https://raw.githubusercontent.com/mariopineda/poetry-of-logical-ideas/v5/content/Assets/diploma-2019-original-log-base.svg)

> [!abstract] Review First
> - [[Math/Logarithmic Functions/Evaluating Logarithms 1|Evaluating Logarithms 1]]
> - [[Math/Logarithmic Functions/Estimating mountain altitude from barometric pressure|Estimating mountain altitude from barometric pressure]]
> - [[Math/Logarithmic Functions/Changing a logarithmic equation into exponential form|Changing a logarithmic equation into exponential form]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!info] Explore Also
> _No linked questions yet._

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!success] Build Toward
> _No linked questions yet._

## Solution

> [!example]- Show solution
>
> **Step 1: Determine the value of $c$**
>
> The equation of the function is
>
> $$y=\log_b(x+c)$$
>
> Since the graph passes through $(0,0)$, substitute $x=0$ and $y=0$:
>
> $$0=\log_b(0+c)$$
>
> $$0=\log_b c$$
>
> Rewrite in exponential form:
>
> $$b^0=c$$
>
> Since any positive number raised to the exponent zero equals 1,
>
> $$\boxed{c=1}$$
>
> **Step 2: Determine the value of $b$**
>
> Substitute $c=1$ into the original equation:
>
> $$y=\log_b(x+1)$$
>
> Since the graph passes through $(5,1.5)$, substitute $x=5$ and $y=1.5$:
>
> $$1.5=\log_b(5+1)$$
>
> $$1.5=\log_b6$$
>
> Rewrite in exponential form:
>
> $$b^{1.5}=6$$
>
> Express the decimal exponent as a fraction:
>
> $$b^{\frac32}=6$$
>
> We can solve this equation using either of the following methods.
>
> **Method 1 - Using radicals**
>
> Recall that the denominator determines the root and the numerator determines the power:
>
> $$a^{\frac mn}=\sqrt[n]{a^m}$$
>
> Therefore,
>
> $$\sqrt{b^3}=6$$
>
> Square both sides to eliminate the square root:
>
> $$(\sqrt{b^3})^2=6^2$$
>
> $$b^3=36$$
>
> Take the cube root of both sides:
>
> $$b=\sqrt[3]{36}$$
>
> $$\boxed{b\approx3.30}$$
>
> **Method 2 - Using the reciprocal exponent**
>
> Starting with
>
> $$b^{\frac32}=6$$
>
> Raise both sides to the reciprocal exponent $\frac23$, because
>
> $$\frac32\times\frac23=1$$
>
> Therefore,
>
> $$\left(b^{\frac32}\right)^{\frac23}=6^{\frac23}$$
>
> $$b^1=6^{\frac23}$$
>
> $$\boxed{b\approx3.30}$$
>
> **Step 3: State the final answer**
>
> $$\boxed{b\approx3.30,\qquad c=1}$$
>
> The resulting equation of the logarithmic function is approximately
>
> $$\boxed{y=\log_{3.30}(x+1)}$$
