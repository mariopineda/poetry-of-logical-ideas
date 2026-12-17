---
type: qod
publish: true
course:
- Mathematics 30-2
topic: Set Theory
show_solution: true
qod_id: DIP-30-2-2016-MC5
diploma_eligible: true
diploma_ready: true
review_status: certified-batch08
question_format: written-response
diploma_cognitive_level: Problem Solving
diploma_performance_standard: Excellence
diploma_outcomes: '2'
tags:
- qod
- diploma-preparation
- written-response
diploma_original_percent_correct: 81.6
diploma_original_item_format: multiple-choice
diploma_original_topic: LR
certified_batch: 8
title: "Counting members in two electives but not a third"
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
source_topic: "LR"
source_format: "multiple-choice"
source_equivalence: null
source_percent_correct: 81.6
source_mean_score: null
assessment_metadata_origin: null
review_date: null
curriculum_review_required: null
used_in: []
related:
  - "Union of overlapping activities from a Venn classification"
  - "Locating categories in a three-set diagram"
prerequisites:
  - "Interpreting three Venn shading instructions"
---

A school records participation in pottery ($P$), dance ($D$), and robotics ($R$). The diagram shows the number of students in each **disjoint** region.

![diploma batch08 2016 mc5 three electives](https://raw.githubusercontent.com/mariopineda/poetry-of-logical-ideas/v5/content/Assets/diploma-batch08-2016-mc5-three-electives.svg)

How many students participate in **pottery or dance, but not robotics**? Name the qualifying regions and show that no student is counted twice.

## Solution

> [!example]- Show solution
> We seek $(P\cup D)\cap R^c$. This includes the **pottery-only** region ($37$), **dance-only** ($29$), and the shared pottery-and-dance region **outside robotics** ($12$).
>
> The regions are mutually exclusive, so their counts add:
>
> $$37+29+12=\boxed{78\text{ students}}.$$
>
> The pottery-and-robotics ($9$), dance-and-robotics ($7$), all-three ($5$), and robotics-only ($41$) regions are excluded.

> [!abstract] Review First
> - [[Math/Set Theory/Interpreting three Venn shading instructions|Interpreting three Venn shading instructions]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!info] Explore Also
> - [[Math/Sets and Logic/Union of overlapping activities from a Venn classification|Union of overlapping activities from a Venn classification]]
> - [[Math/Reasoning/Locating categories in a three-set diagram|Locating categories in a three-set diagram]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!success] Build Toward
> - [[Math/Set Theory/Set Theory - Venn - Practice 13 - Eight Set-Shading Challenges|Set Theory - Venn - Practice 13 - Eight Set-Shading Challenges]]
