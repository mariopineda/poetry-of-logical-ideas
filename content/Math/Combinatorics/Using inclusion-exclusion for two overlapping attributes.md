---
type: qod
publish: true
course:
- Mathematics 30-2
topic: Probability
show_solution: true
qod_id: DIP-30-2-EX010
diploma_eligible: true
diploma_ready: true
review_status: ai-reviewed-question-and-solution-batch15
question_format: written-response
diploma_cognitive_level: Conceptual
diploma_performance_standard: Excellence
diploma_outcomes: '2'
tags:
- qod
- diploma-preparation
- written-response
diploma_origin: supplementary
diploma_source_equivalence: not_applicable
assessment_metadata_status: author_estimated
certified_batch: 15
review_date: '2026-11-22'
title: "Using inclusion-exclusion for two overlapping attributes"
aliases: []
domain: null
learning_order: null
estimated_minutes: null
calculator: null
curriculum_alignment: []
cognitive_level: ["Conceptual"]
performance_standard: ["Excellence"]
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
  - "Union probability in a balanced token collection"
  - "Either a triangle or a blue token"
prerequisites:
  - "Probability of selecting one of two colours"
  - "Identifying mutually exclusive event pairs"
---

A bag contains $24$ equally likely tokens. Eight have a star, six are green, and exactly three have both attributes. Determine the probability that a randomly drawn token **has a star or is green**. Explain why adding the two category probabilities without adjustment would be incorrect.

## Solution

> [!example]- Show solution
> For the inclusive 'or' event, $|S\cup G|=|S|+|G|-|S\cap G|=8+6-3=11$. Thus $\boxed{P(S\cup G)=11/24}$. The intersection of three tokens must be subtracted to avoid double counting.

> [!abstract] Review First
> - [[Math/Probability/Probability of selecting one of two colours|Probability of selecting one of two colours]]
> - [[Math/Probability/Identifying mutually exclusive event pairs|Identifying mutually exclusive event pairs]]
> - [[Math/Set Theory/Set Theory - Venn - Practice 3 - Union and Intersection of Integers|Set Theory - Venn - Practice 3 - Union and Intersection of Integers]]
> - [[Math/Set Theory/Set Theory - Venn - Practice 12 - What the Union Equations Reveal|Set Theory - Venn - Practice 12 - What the Union Equations Reveal]]
> - [[Math/Set Theory/Set Theory - Venn - Practice 4 - Overlapping Number Lists|Set Theory - Venn - Practice 4 - Overlapping Number Lists]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!info] Explore Also
> - [[Math/Probability/Union probability in a balanced token collection|Union probability in a balanced token collection]]
> - [[Math/Combinatorics/Either a triangle or a blue token|Either a triangle or a blue token]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!success] Build Toward
> - [[Math/Combinatorics/Probability of membership in exactly one club|Probability of membership in exactly one club]]
> - [[Math/Probability/Finding only-one-event probability from survey totals|Finding only-one-event probability from survey totals]]
