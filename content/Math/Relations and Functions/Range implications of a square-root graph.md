---
type: qod
publish: true
course:
- Mathematics 30-1
topic: Relations and Functions
show_solution: true
qod_id: DIP-30-1-2016-MC12
diploma_eligible: true
diploma_ready: true
review_status: certified-batch05
question_format: written-response
diploma_cognitive_level: Problem Solving
diploma_performance_standard: Acceptable
diploma_outcomes: '13'
tags:
- qod
- diploma-preparation
- written-response
certified_batch: 5
diploma_original_percent_correct: 55.7
diploma_original_item_format: multiple-choice
title: "Range implications of a square-root graph"
aliases: []
domain: null
learning_order: null
estimated_minutes: null
calculator: null
curriculum_alignment: []
cognitive_level: ["Problem Solving"]
performance_standard: ["Acceptable"]
source: null
source_kind: null
source_question: null
source_topic: null
source_format: "multiple-choice"
source_equivalence: null
source_percent_correct: 55.7
source_mean_score: null
assessment_metadata_origin: null
review_date: null
curriculum_review_required: null
used_in: []
prerequisites:
  - "Square-root transformation of a parabola"
  - "Square-root transformation of a quadratic graph"
---

The graph of $y=\sqrt{f(x)}$ is shown, where $f$ is a quadratic function.

![diploma batch05 2016 mc12 sqrt graph](https://raw.githubusercontent.com/mariopineda/poetry-of-logical-ideas/v5/content/Assets/diploma-batch05-2016-mc12-sqrt-graph.svg)

Determine the maximum possible output of $f$. Decide, with justification, whether the point $(3,55)$ could lie on the graph of $y=f(x)$. As an additional check, derive a quadratic rule consistent with the three labelled points of the square-root graph.

## Solution

> [!example]- Show solution
>
> The graphed square-root outputs are between $0$ and $7$. Since $\sqrt{f(x)}\le7$ wherever defined, $f(x)\le 7^2=49$ on that domain. A downward-opening quadratic with this maximum cannot reach $55$, so $\boxed{(3,55)\text{ is impossible}}$.
>
> The endpoints of the square-root graph correspond to zeros $f(-6)=f(8)=0$. The axis of symmetry is halfway between them, $x=1$. The maximum is $f(1)=49$, hence
>
> $$
> f(x)=49-(x-1)^2.
> $$
>
> Indeed $f(3)=49-4=45\ne55$, independently confirming the decision. The original quadratic has domain $\mathbb R$ and range $(-\infty,49]$.

> [!abstract] Review First
> - [[Math/Relations and Functions/Square-root transformation of a parabola|Square-root transformation of a parabola]]
> - [[Math/Relations and Functions/Square-root transformation of a quadratic graph|Square-root transformation of a quadratic graph]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!info] Explore Also
> _No linked questions yet._

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!success] Build Toward
> _No linked questions yet._
