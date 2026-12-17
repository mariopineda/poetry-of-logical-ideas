---
type: qod
publish: true
course:
  - Mathematics 30-2
  - Mathematics 30-1
topic: "Combinations"
show_solution: true
prerequisites:
  - "Combinations - Practice 6 - Chords and Triangles on a Circle"
related:
  - "Combinations - Practice 6 - Chords and Triangles on a Circle"
diploma_eligible: true
diploma_ready: false
diploma_screening: strong-candidate-2026-11-22
tags:
  - qod
  - diploma-preparation
qod_id: "QOD-51080D6EDFCA2B7EEB2450B4"
title: "Combinations - Practice 7 - Counting Polygon Diagonals"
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
used_in: []
---

A diagonal is a segment joining two **nonadjacent** vertices of a polygon.

### A.

How many diagonals are in a **regular 11-sided polygon**?

### B.

How many diagonals are in a **17-sided polygon**?

### C.

Use combinations to derive a formula for the number of diagonals in an arbitrary $n$-sided polygon.

![Counting   CO 07   Question](https://raw.githubusercontent.com/mariopineda/poetry-of-logical-ideas/v5/content/Assets/Counting%20-%20CO-07%20-%20Question.png)

## Solution

> [!example]- Show solution
>
> A pair of vertices determines a segment. There are $\binom n2$ segments, but the $n$ sides are not diagonals.
>
> ### A.
>
> $$\binom{11}2-11=55-11=\boxed{44}.$$
>
> ### B.
>
> $$\binom{17}2-17=136-17=\boxed{119}.$$
>
> ### C.
>
> $$\binom n2-n=\frac{n(n-1)}2-n=\boxed{\frac{n(n-3)}2}.$$

> [!abstract] Review First
> - [[Math/Combinatorics/Combinations - Practice 6 - Chords and Triangles on a Circle|Combinations - Practice 6 - Chords and Triangles on a Circle]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!info] Explore Also
> - [[Math/Combinatorics/Counting polygons from marked points|Counting polygons from marked points]]
> - [[Math/Permutations and Combinations/Counting unordered pairs of flavours|Counting unordered pairs of flavours]]
> - [[Math/Permutations and Combinations/Selecting a team from two categories|Selecting a team from two categories]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!success] Build Toward
> _No linked questions yet._
