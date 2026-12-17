---
type: qod
publish: true
course:
  - "Mathematics 30-1"
topic: "Pathway Problems"
show_solution: true
diploma_eligible: true
diploma_ready: false
diploma_screening: strong-candidate-2026-11-22
tags:
  - qod
  - diploma-preparation
qod_id: "QOD-7AA0F6CB19E5CF5E2839E6EF"
title: "Pascal's Triangle - Map Pathways 2"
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

The map shows a pedestrian travelling from the **Bus Terminal** to the **Museum**. The intersection marked **Road Closure** cannot be used.

At every intersection, the pedestrian may move only **one block right** or **one block up**.

Using **Pascal's Triangle**, determine the number of distinct shortest pathways from the Bus Terminal to the Museum that **avoid the Road Closure**.

![Pascal Pathway Map Grid 2](https://raw.githubusercontent.com/mariopineda/poetry-of-logical-ideas/v5/content/Assets/Pascal%20Pathway%20Map%20Grid%202.png)

## Solution

> [!example]- Show solution
>
> A shortest pathway that avoids the **Road Closure** must go in one of two ways:
>
> 1. **above** the Road Closure, or
> 2. **below** the Road Closure.
>
> These two cases are mutually exclusive, so we can count each case separately and then add the results.
>
> ### Case 1: Pathways above the Road Closure
>
> Count only the junctions that can contribute to a shortest pathway passing **above** the Road Closure. Start at the **Bus Terminal** with $1$, and use Pascal's Triangle counting: each relevant interior number is the sum of the relevant numbers from the junction directly to the **left** and directly **below**.
>
> ![Pascal Pathway Solution Map 2 Upper](https://raw.githubusercontent.com/mariopineda/poetry-of-logical-ideas/v5/content/Assets/Pascal%20Pathway%20Solution%20Map%202%20Upper.png)
>
> The number at the **Museum** is $55$, so there are $55$ shortest pathways that go above the Road Closure.
>
> ### Case 2: Pathways below the Road Closure
>
> Now count only the junctions that can contribute to a shortest pathway passing **below** the Road Closure.
>
> ![Pascal Pathway Solution Map 2 Lower](https://raw.githubusercontent.com/mariopineda/poetry-of-logical-ideas/v5/content/Assets/Pascal%20Pathway%20Solution%20Map%202%20Lower.png)
>
> The number at the **Museum** is again $55$, so there are $55$ shortest pathways that go below the Road Closure.
>
> Therefore, by the Addition Principle,
>
> $$
> 55+55=\boxed{110}.
> $$

> [!abstract] Review First
> - [[Math/Combinatorics/Pascal's Triangle - Map Pathways 1|Pascal's Triangle - Map Pathways 1]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!info] Explore Also
> - [[Math/Combinatorics/Permutations - Map Pathways 2|Permutations - Map Pathways 2]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!success] Build Toward
> _No linked questions yet._
