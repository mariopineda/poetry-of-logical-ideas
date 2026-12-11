---
type: qod
publish: true
course:
  - "Mathematics 30-1"
topic: "Binomial Theorem"
show_solution: true
qod_id: "QOD-25E0E056514D6B3FBE4D2A69"
title: "Binomial Theorem 1"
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
used_in: []
---

Determine:
1. the third term of $(x+y)^{15}$
2. the middle term of $(p+q)^{12}$
3. the third term of $(3x+2y)^9$
4. the fourth term of $(a^2-2a)^7$
5. the middle term of $\left(2-\frac{\displaystyle x}{\displaystyle 2}\right)^6$

## Solution

> [!example]- Show solution
>
> Use the general term
>
> $$
> T_{k+1}=\binom{n}{k}a^{\,n-k}b^k.
> $$
>
> 1. Third term of $(x+y)^{15}$:
>
> $$
> T_3=\binom{15}{2}x^{13}y^2
> =\boxed{105x^{13}y^2}.
> $$
>
> 2. $(p+q)^{12}$ has $13$ terms, so the middle term is the seventh:
>
> $$
> T_7=\binom{12}{6}p^6q^6
> =\boxed{924p^6q^6}.
> $$
>
> 3. Third term of $(3x+2y)^9$:
>
> $$
> T_3
> =\binom92(3x)^7(2y)^2
> =\boxed{314928x^7y^2}.
> $$
>
> 4. Fourth term of $(a^2-2a)^7$:
>
> $$
> T_4
> =\binom73(a^2)^4(-2a)^3
> =\boxed{-280a^{11}}.
> $$
>
> 5. $\left(2-\frac{x}{2}\right)^6$ has $7$ terms, so the middle term is the fourth:
>
> $$
> T_4
> =\binom63 2^3\left(-\frac{x}{2}\right)^3
> =\boxed{-20x^3}.
> $$

> [!abstract] Review First
> - [[Math/Combinatorics/Pascal's Triangle|Pascal's Triangle]]
> - [[Math/Combinatorics/Combinations 1|Combinations 1]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!info] Explore Also
> - [[Math/Binomial Theorem/Coefficient of a chosen binomial term|Coefficient of a chosen binomial term]]
> - [[Math/Binomial Theorem/Identifying the middle term of a binomial expansion|Identifying the middle term of a binomial expansion]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!success] Build Toward
> - [[Math/Binomial Theorem/Inferring the exponent from expansion length|Inferring the exponent from expansion length]]
> - [[Math/Binomial Theorem/A particular coefficient in a binomial expansion|A particular coefficient in a binomial expansion]]
> - [[Math/Binomial Theorem/A specified coefficient in a binomial expansion|A specified coefficient in a binomial expansion]]
> - [[Math/Binomial Theorem/Exponent in a general binomial term|Exponent in a general binomial term]]
> - [[Math/Binomial Theorem/Finding the coefficient of a binomial term|Finding the coefficient of a binomial term]]
