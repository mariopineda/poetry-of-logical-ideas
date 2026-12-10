---
type: qod
publish: true
course:
- Mathematics 30-2
- Mathematics 30-1
topic: Sinusoidal Functions
show_solution: false
student_solution_hidden: true
qod_id: DIP-30-2-2016-MC27
diploma_eligible: true
diploma_ready: true
review_status: reviewed-batch09
question_format: written-response
diploma_cognitive_level: Conceptual
diploma_performance_standard: Acceptable
diploma_outcomes: '8'
tags:
- qod
- diploma-preparation
- written-response
diploma_original_item_format: multiple-choice
diploma_original_percent_correct: 68.1
diploma_original_topic: RF
certified_batch: 9
title: "Interpreting a zero in a cyclical illumination model"
aliases: []
domain: null
learning_order: null
estimated_minutes: null
calculator: null
curriculum_alignment: []
cognitive_level: ["Conceptual"]
performance_standard: ["Acceptable"]
source: null
source_kind: null
source_question: null
source_topic: "RF"
source_format: "multiple-choice"
source_equivalence: null
source_percent_correct: 68.1
source_mean_score: null
assessment_metadata_origin: null
review_date: null
curriculum_review_required: null
used_in:
  - "2026-12-10 | B4"
---

A rotating light installation is modelled by the following graph of the percentage of its panel that is illuminated over a 24-hour cycle.

![Graph of illuminated area percentage over a 24-hour cycle](https://raw.githubusercontent.com/mariopineda/poetry-of-logical-ideas/81a2b132ed2850cd6219eaf4041b9cff3badae63/content/Assets/batch09-illumination-graph.svg)

Identify **which graphical feature** determines when the panel is completely dark. Estimate the first such time from the graph and explain what the corresponding point means in context. Verify your estimate using $I(t)=50+50\cos(\pi t/12)$.

> [!abstract] Review First
> - [[Math/Trigonometry/Sinusoidal Functions/Sinusoidal Functions - Characteristics from a Graph 1|Sinusoidal Functions - Characteristics from a Graph 1]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!info] Explore Also
> - [[Math/Sinusoidal Functions/Comparing periods of two periodic motion models|Comparing periods of two periodic motion models]]
> - [[Math/Trigonometric Functions/Interpreting a sinusoidal initial value|Interpreting a sinusoidal initial value]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!success] Build Toward
> - [[Math/Trigonometric Functions/Finding an earliest minimum from a sinusoidal model|Finding an earliest minimum from a sinusoidal model]]

## Solution

> [!example]- Show solution
>
> **What does the graph tell us?**
>
> Completely dark means **0% illuminated**. We need the point where the curve reaches the horizontal axis, at about $(12,0)$. The first number tells us **12 hours** have passed; the second means **0% illuminated**.
>
> **Method 1: Verify with a TI-83/84 graphing calculator**
>
> 1. Press `MODE` and select **Radian**.
> 2. Press `Y=` and enter `Y1=50+50cos(Ï€X/12)`.
> 3. Press `WINDOW` and choose `Xmin=0`, `Xmax=24`, `Ymin=-10`, `Ymax=110`.
> 4. Press `GRAPH`. The curve reaches its lowest point at approximately $(12,0)$.
> 5. To find that point, press `2nd` `TRACE` (CALC), then select `3:minimum`. Choose a **left bound** near $10$, a **right bound** near $14$, and a **guess** near $12$, pressing `ENTER` after each. The minimum is approximately $(12,0)$.
> 6. To check the illumination at exactly $12$ hours, press `2nd` `TRACE`, select `1:value`, enter `12`, and press `ENTER`. The calculator returns $Y\approx0$.
>
> **Method 2: Verify algebraically**
>
> Substitute $t=12$ into the formula:
>
> $$
> \begin{aligned}
> I(12)&=50+50\cos\left(\frac{\pi(12)}{12}\right)\\
> &=50+50\cos(\pi)\\
> &=50+50(-1)\\
> &=\boxed{0\%}.
> \end{aligned}
> $$
>
> We can also find the time directly by setting the illumination to zero:
>
> $$
> 0=50+50\cos\left(\frac{\pi t}{12}\right)
> \quad\Longrightarrow\quad
> \cos\left(\frac{\pi t}{12}\right)=-1.
> $$
>
> Since $\cos(\pi)=-1$, the first time this occurs in the 24-hour cycle is when $\frac{\pi t}{12}=\pi$, giving $\boxed{t=12\text{ hours}}$.
>
> **Answer:** The first time the panel is completely dark is **12 hours after the cycle begins**. The point $(12,0)$ is an **$x$-intercept**, and it is also a **minimum**.
>
> **Calculator tip:** Use `3:minimum` here rather than `2:zero`, because the graph **touches** the horizontal axis without crossing it. Some calculators may fail to find a zero when the curve does not change sign.
