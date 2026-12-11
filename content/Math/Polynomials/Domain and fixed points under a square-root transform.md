---
type: qod
publish: true
course:
- Mathematics 30-1
- Mathematics 31
topic: Polynomial and Radical Functions
show_solution: true
qod_id: DIP-30-1-X024
diploma_eligible: true
diploma_ready: true
review_status: ai-reviewed-question-and-solution-batch15
question_format: written-response
diploma_cognitive_level: Conceptual
diploma_performance_standard: Acceptable
diploma_outcomes: '13'
tags:
- qod
- diploma-preparation
- written-response
diploma_origin: supplementary
diploma_source_equivalence: not_applicable
assessment_metadata_status: author_estimated
certified_batch: 15
review_date: '2026-11-22'
title: "Domain and fixed points under a square-root transform"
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
source_topic: null
source_format: null
source_equivalence: null
source_percent_correct: null
source_mean_score: null
assessment_metadata_origin: null
curriculum_review_required: null
used_in: []
related:
  - "Square-root transformation of a parabola"
  - "Square-root transformation of a quadratic graph"
---

Let $f(x)=(x+4)(x-2)$ and define $g(x)=\sqrt{f(x)}$. Determine the domain of $g$. Then determine **every** point on the graph of $f$ whose coordinates are unchanged by the transformation $y\mapsto\sqrt y$. Explain both conditions.

## Solution

> [!example]- Show solution
> The square root is real precisely when
>
> $$(x+4)(x-2)\ge 0,$$
>
> so the domain of $g$ is $\boxed{(-\infty,-4]\cup[2,\infty)}$.
>
> A point $(x,y)$ on $f$ is unchanged under $y\mapsto\sqrt y$ only if $y=\sqrt y$. This requires $y\ge0$. Squaring gives $y^2=y$, so $y=0$ or $y=1$; both satisfy the original condition.
>
> - $y=0$: $(x+4)(x-2)=0$, giving $x=-4$ or $x=2$.
> - $y=1$: $x^2+2x-8=1$, so $(x+1)^2=10$ and $x=-1\pm\sqrt{10}$.
>
> All four points lie in the domain of $g$ because their original $y$-values are $0$ or $1$.
>
> **Answer:** $\boxed{(-4,0),\ (2,0),\ (-1-\sqrt{10},1),\ (-1+\sqrt{10},1)}$.

> [!abstract] Review First
> _No linked questions yet._

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!info] Explore Also
> - [[Math/Relations and Functions/Square-root transformation of a parabola|Square-root transformation of a parabola]]
> - [[Math/Relations and Functions/Square-root transformation of a quadratic graph|Square-root transformation of a quadratic graph]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!success] Build Toward
> _No linked questions yet._
