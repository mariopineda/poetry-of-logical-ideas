---
type: qod
publish: true
course:
  - Mathematics 30-2
  - Mathematics 30-1
topic: Combinations
show_solution: true
diploma_eligible: true
diploma_ready: false
diploma_screening: strong-candidate-2026-11-22
tags:
  - qod
  - diploma-preparation
qod_id: "QOD-E7794A8827821FA9BC9B1D3B"
title: "Combinations - Polygon Diagonals 1"
aliases: []
domain: null
learning_order: null
estimated_minutes: null
calculator: null
question_format: null
curriculum_alignment: []
cognitive_level: []
performance_standard: []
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
  - "2026-11-05|B1"
---

| | |
| :--- | ---: |
| A **dodecagon** is a polygon with 12 sides. Consider the regular dodecagon shown here. | ![[Combinations - Dodecagon.png\|180]] |
**A.** How many different line segments can be drawn by connecting any two vertices of the polygon?
**B.** How many **diagonals** does the polygon have? Explain how you determined your answer.

> [!info]- Hint 1
> Every pair of vertices determines a segment, but not every segment is a diagonal. Which pairs must be excluded?

## Solution

> [!example]- Show solution
>
> ### A.
>
> A dodecagon has 12 vertices. Selecting any two vertices determines one line segment.
>
> Since the order of selection does not matter, use combinations:
>
> $$
> \begin{aligned}
> \binom{12}{2}
> &=\frac{12!}{2!(12-2)!}\\
> &=\frac{12(11)}{2}\\
> &=\boxed{66}
> \end{aligned}
> $$
>
> Therefore, **66 different line segments** can be drawn.
>
> ### B.
>
> A diagonal joins two **nonadjacent vertices**.
>
> Of the 66 line segments, 12 are sides of the dodecagon and are therefore not diagonals.
>
> $$
> 66-12=\boxed{54}
> $$
>
> Therefore, the dodecagon has **54 diagonals**.

> [!abstract] Review First
> _No linked questions yet._

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!info] Explore Also
> - [[Math/Combinatorics/Combinations - Playing Card Hands 1|Combinations - Playing Card Hands 1]]
> - [[Math/Combinatorics/Combinations - Research Team 1|Combinations - Research Team 1]]
> - [[Math/Combinatorics/Combinations 3|Combinations 3]]
> - [[Math/Combinatorics/Combinations 1|Combinations 1]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!success] Build Toward
> _No linked questions yet._
