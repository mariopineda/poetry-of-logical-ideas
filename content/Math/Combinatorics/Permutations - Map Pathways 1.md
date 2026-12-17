---
type: qod
publish: true
course:
  - Mathematics 30-2
  - Mathematics 30-1
topic: Pathway Problems
show_solution: true
diploma_eligible: true
diploma_ready: false
diploma_screening: strong-candidate-2026-11-22
tags:
  - qod
  - diploma-preparation
qod_id: "QOD-2D50FA767EDAE97517675BBA"
title: "Permutations - Map Pathways 1"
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
  - "2026-11-04|B1"
---

The map shows a cyclist travelling from **Home** to the **Arena**. The cyclist must pass through the **Library**.

At every intersection, the cyclist may move only **one block right** or **one block up**.

Using **permutations and factorial notation**, determine the number of distinct shortest pathways from Home to the Arena that pass through the Library.

![Pathway Map Grid 1](https://raw.githubusercontent.com/mariopineda/poetry-of-logical-ideas/v5/content/Assets/Pathway%20Map%20Grid%201.png)

## Solution

> [!example]- Show solution
>
> Count the trip in two sections.
>
> From **Home to the Library**, the cyclist must travel:
>
> - $2$ blocks right
> - $2$ blocks up
>
> There are $4$ moves altogether, so the number of distinct arrangements is
>
> $$
> \frac{4!}{2!2!}=6.
> $$
>
> From the **Library to the Arena**, the cyclist must travel:
>
> - $3$ blocks right
> - $2$ blocks up
>
> There are $5$ moves altogether, so the number of distinct arrangements is
>
> $$
> \frac{5!}{3!2!}=10.
> $$
>
> Therefore,
>
> $$
> 6(10)=\boxed{60}.
> $$

> [!abstract] Review First
> - [[Math/Combinatorics/Permutations 2|Permutations 2]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!info] Explore Also
> - [[Math/Combinatorics/Pascal's Triangle - Map Pathways 1|Pascal's Triangle - Map Pathways 1]]
> - [[Math/Combinatorics/Permutations - Map Pathways 2|Permutations - Map Pathways 2]]
> - [[Math/Combinatorics/Permutations - Map Pathways 3|Permutations - Map Pathways 3]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!success] Build Toward
> - [[Math/Combinatorics/Identical-Object Permutations - Practice 5 - Monotone Grid Walks|Identical-Object Permutations - Practice 5 - Monotone Grid Walks]]
> - [[Math/Combinatorics/Permutations 3|Permutations 3]]
