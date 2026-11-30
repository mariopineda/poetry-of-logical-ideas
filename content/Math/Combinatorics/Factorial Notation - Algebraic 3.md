---
type: qod
publish: true
course:
  - Mathematics 30-2
  - Mathematics 30-1
topic: Factorial Notation
show_solution: true
qod_id: "QOD-C281AACC437B4D92B0640DEE"
title: "Factorial Notation - Algebraic 3"
aliases: []
domain: null
tags: []
learning_order: null
estimated_minutes: null
calculator: null
question_format: null
curriculum_alignment: []
cognitive_level: []
performance_standard: []
diploma_eligible: null
diploma_ready: null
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
  - "2026-10-28|B4"
---

### A.

Simplify:

$$
\frac{(n+3)!}{(n+1)!}
$$

### B.

Solve:

$$
\frac{(n+2)!}{n!}=56
$$

> [!info]- Hint 1
> Expand only the factors above the smaller factorial. Which integer values make every factorial in the original expression valid?

## Solution

> [!example]- Show solution
>
> ### A.
>
> $$
> \begin{aligned}
> \frac{(n+3)!}{(n+1)!}
> &=
> \frac{(n+3)(n+2)(n+1)!}{(n+1)!}\\
> &=(n+3)(n+2)
> \end{aligned}
> $$
>
> $$
> \boxed{(n+3)(n+2)}
> $$
>
> ### B.
>
> $$
> \begin{aligned}
> \frac{(n+2)!}{n!}&=56\\
> \frac{(n+2)(n+1)n!}{n!}&=56\\
> (n+2)(n+1)&=56\\
> n^2+3n-54&=0\\
> (n+9)(n-6)&=0
> \end{aligned}
> $$
>
> Since factorials require valid non-negative integer inputs,
>
> $$
> \boxed{n=6}
> $$

> [!abstract] Review First
> - [[Math/Combinatorics/Factorial Notation - Applications 3|Factorial Notation - Applications 3]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!info] Explore Also
> - [[Math/Combinatorics/Factorial Notation - Algebraic 1|Factorial Notation - Algebraic 1]]
> - [[Math/Combinatorics/Factorial Notation - Algebraic 2|Factorial Notation - Algebraic 2]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!success] Build Toward
> - [[Math/Combinatorics/Factorial Notation 1|Factorial Notation 1]]
> - [[Math/Combinatorics/Permutations 1|Permutations 1]]
