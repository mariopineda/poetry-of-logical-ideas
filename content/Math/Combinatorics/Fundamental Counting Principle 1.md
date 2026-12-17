---
type: qod
publish: true
course:
  - "Mathematics 30-1"
  - "Mathematics 30-2"
topic: "Fundamental Counting Principle"
show_solution: true
qod_id: "QOD-B69FB38FEFECCE86D304DBF1"
title: "Fundamental Counting Principle 1"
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

Harry Potter is a series of seven fantasy novels published between 1997-2007 by British author J.K. Rowling. The books follow the adventures of young wizard Harry Potter and his best friends Ron Weasley and Hermione Granger. Each book corresponds to one year the trio attends Hogwarts School of Witchcraft and Wizardry.

![Harry Potter](https://raw.githubusercontent.com/mariopineda/poetry-of-logical-ideas/v5/content/Math/Images/Harry%20Potter.jpg)

a) How many ways are there of arranging the Harry Potter books side by side on a shelf?

b) How many ways are there of arranging the Harry Potter books side by side on a shelf in the order they were published?

c) How many ways are there of arranging the Harry Potter books side by side on a shelf starting with the books with green covers? 

d) How many ways are there of arranging the Harry Potter books side by side on a shelf  with the book with red  cover in the middle?

## Solution

> [!example]- Show solution
>
> **a) How many ways are there of arranging the Harry Potter books side by side on a shelf?**
> - We have 7 distinct books.
> - For the first position on the shelf, we have 7 choices.
> - For the second position, we have 6 choices remaining.
> - For the third position, we have 5 choices, and so on.
> - This is a permutation problem, and the number of ways to arrange $n$ distinct items is $n!$ (n factorial).
> - Therefore, the number of ways to arrange the 7 books is $7! = 7 \times 6 \times 5 \times 4 \times 3 \times 2 \times 1 = 5040$.
>
> **b) How many ways are there of arranging the Harry Potter books side by side on a shelf in the order they were published?**
> - There is only one correct order in which the books were published.
> - Therefore, there is only 1 way to arrange the books in the correct published order.
>
> **c) How many ways are there of arranging the Harry Potter books side by side on a shelf starting with the books with green covers?**
> - There are two books with green covers.
> - For the first position, we have 2 choices (either of the green books).
> - For the second position, we 1 choice (the second green book).
> - For the third position, we have 5 remaining books to choose from.
> - This continues until the last position.
> - So, the calculation is... FCP: $2 \times 1 \times 5 \times 4 \times 3 \times 2 \times 1 = 2 \times 5! = 2 \times 120 = 240$
> - There are 240 ways of arranging the Harry Potter books side by side on a shelf starting with the books with green covers
>
> **d) How many ways are there of arranging the Harry Potter books side by side on a shelf with the book with the red cover in the middle?**
>
> - The middle position is fixed with the red-covered book.
> - There are 6 remaining books to arrange in the other 6 positions.
> - For the first position, we have 6 choices.
> - For the second position, we have 5 choices.
> - This continues until the 6th position.
> - So, the calculation is... FCP: $6 \times 5 \times 4 \times 1 \times 3 \times 2 \times 1 = 6! = 720$.
> - There are 720 ways of arranging the Harry Potter books side by side on a shelf with the book with the red cover in the middle
>

> [!abstract] Review First
> - [[Math/Combinatorics/Fundamental Counting Principle - Sample Space 1|Fundamental Counting Principle - Sample Space 1]]
> - [[Math/Combinatorics/Fundamental Counting Principle with Restrictions 1|Fundamental Counting Principle with Restrictions 1]]
> - [[Math/Combinatorics/Fundamental Counting Principle - Sample Space 3|Fundamental Counting Principle - Sample Space 3]]
> - [[Math/Combinatorics/Fundamental Counting Principle - Sample Space 2|Fundamental Counting Principle - Sample Space 2]]
> - [[Math/Combinatorics/Fundamental Counting Principle with Restrictions 2|Fundamental Counting Principle with Restrictions 2]]
> - [[Math/Combinatorics/Fundamental Counting Principle with Restrictions 3|Fundamental Counting Principle with Restrictions 3]]
> - [[Math/Combinatorics/Forgotten digits of a locker code|Forgotten digits of a locker code]]
> - [[Math/Combinatorics/Naming three-part exhibition labels|Naming three-part exhibition labels]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!info] Explore Also
> - [[Math/Combinatorics/Fundamental Counting Principle 2|Fundamental Counting Principle 2]]
> - [[Math/Permutations and Combinations/Pair counts and one-to-one symbol encodings|Pair counts and one-to-one symbol encodings]]

<!-- QOD-RELATIONSHIP-SEPARATOR -->

> [!success] Build Toward
> - [[Math/Combinatorics/Factorial Notation 1|Factorial Notation 1]]
> - [[Math/Combinatorics/Factorial Notation - Applications 1|Factorial Notation - Applications 1]]
> - [[Math/Combinatorics/Factorial Notation - Applications 3|Factorial Notation - Applications 3]]
> - [[Math/Combinatorics/Factorial Notation - Applications 2|Factorial Notation - Applications 2]]
