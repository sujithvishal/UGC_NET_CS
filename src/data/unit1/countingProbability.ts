import { Section } from '../../types/curriculum';

export const countingProbabilitySection: Section = {
  id: 'u1-s3-counting',
  number: 3,
  title: 'Counting, Mathematical Induction & Discrete Probability',
  shortTitle: 'Counting & Probability',
  description: 'Sum/product rules, Pigeonhole Principle, permutations & combinations, Inclusion-Exclusion, induction proofs, probability spaces, and Bayes’ theorem.',
  topics: [
    {
      id: 'basics-of-counting',
      title: 'Basics of Counting',
      summary: 'Product rule, sum rule, subtraction rule, division rule, and bijection counting in discrete structures.',
      readMinutes: 5,
      diagramType: 'combinatorics-pascal',
      diagramCaption: 'Counting Rules & Combinatorial Tree Visualizer — step through branching decisions and rule applications.',
      concepts: [
        {
          heading: 'Fundamental Counting Principles',
          body: 'Complex enumeration breaks down into sequential stages or mutually disjoint cases.',
          points: [
            'Product Rule: If a task consists of k independent steps with n₁, n₂, ..., n_k choices, total ways = n₁ · n₂ · ... · n_k.',
            'Sum Rule: If a task can be done in EITHER n₁ ways OR n₂ disjoint ways, total = n₁ + n₂.',
            'Division Rule: If a procedure produces each distinct outcome d times, divide total count by d.'
          ]
        },
        {
          heading: 'Tree Diagrams & Bit Strings',
          body: 'Bit strings of length n have 2ⁿ outcomes. Strings with symmetry (palindromes of length n) are fixed by their first ⌈n/2⌉ positions, yielding 2^⌈n/2⌉ palindromes.'
        }
      ],
      formulas: [
        { label: 'Functions A → B', expression: '|B|^|A|', note: '|A| = m, |B| = n ⇒ n^m' },
        { label: 'Injective (1-1) Functions', expression: 'P(n, m) = n! / (n − m)!', note: 'requires m ≤ n' },
        { label: 'Palindromes of Length n', expression: 'k^⌈n/2⌉', note: 'over alphabet of size k' }
      ],
      examTips: [
        'Always verify whether choices are sequential (multiply) or mutually exclusive alternatives (add).',
        'For "at least one" problems, count the complement: Total − (none).'
      ],
      examples: [
        {
          title: 'Counting Functions vs One-to-One Functions',
          problem: 'Let |A| = 4 and |B| = 6. How many total functions and how many injective functions exist from A to B?',
          steps: [
            'Each of the 4 elements in A can independently map to any of 6 elements in B: 6⁴ = 1296 total functions.',
            'For 1-to-1 (injective), first element has 6 choices, second 5, third 4, fourth 3.',
            '6 × 5 × 4 × 3 = 360 injective functions.'
          ],
          answer: '1296 total functions; 360 injective functions.'
        }
      ],
      quiz: [
        {
          id: 'cnt-q1',
          topicId: 'basics-of-counting',
          question: 'How many bit strings of length 8 either start with a 1 bit or end with the two bits 00?',
          options: ['128', '160', '192', '224'],
          correctIndex: 1,
          explanation: 'Start with 1: 2⁷ = 128. End with 00: 2⁶ = 64. Both (start with 1 and end with 00): 2⁵ = 32. By Sum-Subtraction rule: 128 + 64 − 32 = 160.',
          difficulty: 'Core'
        },
        {
          id: 'cnt-q2',
          topicId: 'basics-of-counting',
          question: 'How many 6-letter palindromes can be formed using the 26 English uppercase letters?',
          options: ['26³', '26⁴', '26⁶', '26 × 25 × 24'],
          correctIndex: 0,
          explanation: 'The first ⌈6/2⌉ = 3 letters uniquely determine the remaining 3 in reverse, giving 26³.',
          difficulty: 'Core'
        },
        {
          id: 'cnt-q3',
          topicId: 'basics-of-counting',
          question: 'How many functions from a 3-element set to a 5-element set are NOT one-to-one?',
          options: ['60', '65', '125', '243'],
          correctIndex: 1,
          explanation: 'Total functions = 5³ = 125. One-to-one functions = 5 × 4 × 3 = 60. Non-injective = 125 − 60 = 65.',
          difficulty: 'Moderate'
        }
      ]
    },
    {
      id: 'pigeonhole-principle',
      title: 'Pigeonhole Principle',
      summary: 'Basic and Generalized Pigeonhole Principle, worst-case guarantee bounds, and applications to Ramsey theory & sequences.',
      readMinutes: 5,
      diagramType: 'pigeonhole-counting',
      diagramCaption: 'Interactive Pigeonhole Distributor — adjust Pigeons (N) and Boxes (k) to see the minimum guaranteed max-box occupancy ⌈N/k⌉.',
      concepts: [
        {
          heading: 'Basic & Generalized Forms',
          body: 'The Pigeonhole Principle (Dirichlet’s drawer principle) yields existence proofs without constructing explicit objects.',
          points: [
            'Basic PHP: If k + 1 or more objects are placed into k boxes, at least one box contains ≥ 2 objects.',
            'Generalized PHP: If N objects are placed into k boxes, at least one box contains at least ⌈N / k⌉ objects.'
          ]
        },
        {
          heading: 'Reverse / Minimum-Objects Formula',
          body: 'To guarantee at least r objects in one box across k boxes, the minimum N needed in the worst case is N = k(r − 1) + 1.'
        }
      ],
      formulas: [
        { label: 'Generalized PHP', expression: 'max box ≥ ⌈N / k⌉' },
        { label: 'Minimum N for r in 1 box', expression: 'N_min = k(r − 1) + 1' },
        { label: 'Erdős–Szekeres Theorem', expression: 'Sequence of n² + 1 distinct reals has monotone subseq ≥ n + 1' }
      ],
      examTips: [
        'For "how many items must be drawn in the dark to guarantee r of the SAME color", place (r − 1) of every color first, then add 1: N = k(r − 1) + 1.',
        'Watch out for subset-sum / remainder mod k problems: use k boxes representing remainders {0, 1, ..., k − 1}.'
      ],
      examples: [
        {
          title: 'Worst-Case Sock/Ball Guarantee',
          problem: 'A box contains 10 red, 12 blue, and 15 green balls. What is the minimum number of balls to draw blindly to guarantee at least 4 balls of the same color?',
          steps: [
            'Here k = 3 colors, desired r = 4.',
            'Worst-case scenario before reaching 4 of any color: draw 3 red, 3 blue, and 3 green (total 9).',
            'The very next ball (10th) MUST make some color reach 4.',
            'Formula: 3(4 − 1) + 1 = 10.'
          ],
          answer: '10 balls'
        }
      ],
      quiz: [
        {
          id: 'php-q1',
          topicId: 'pigeonhole-principle',
          question: 'What is the minimum number of students required in a class to be sure that at least 6 receive the same grade out of 5 possible grades (A, B, C, D, F)?',
          options: ['25', '26', '30', '31'],
          correctIndex: 1,
          explanation: 'Using N = k(r − 1) + 1 with k = 5 grades and r = 6 students: 5(6 − 1) + 1 = 26.',
          difficulty: 'Core',
          yearTag: 'UGC NET PYQ'
        },
        {
          id: 'php-q2',
          topicId: 'pigeonhole-principle',
          question: 'Among any set of n + 1 integers chosen from {1, 2, ..., 2n}, there must exist two integers such that:',
          options: [
            'Their sum is prime',
            'One divides the other',
            'Their difference is n',
            'Both are odd'
          ],
          correctIndex: 1,
          explanation: 'Write each number as 2^k · m where m is odd (n possible odd parts in {1..2n}). With n + 1 numbers, two share the same odd part m, so the smaller divides the larger.',
          difficulty: 'Exam Level'
        },
        {
          id: 'php-q3',
          topicId: 'pigeonhole-principle',
          question: 'Any sequence of 17 distinct real numbers must contain a strictly increasing or strictly decreasing subsequence of length at least:',
          options: ['4', '5', '6', '8'],
          correctIndex: 1,
          explanation: 'By Erdős–Szekeres theorem, 17 = 4² + 1 guarantees a monotone subsequence of length ≥ 4 + 1 = 5.',
          difficulty: 'Moderate'
        }
      ]
    },
    {
      id: 'permutations-combinations',
      title: 'Permutations and Combinations',
      summary: 'r-permutations, r-combinations, Stars-and-Bars (combinations with repetition), circular permutations, and Binomial/Multinomial theorems.',
      readMinutes: 6,
      diagramType: 'combinatorics-pascal',
      diagramCaption: 'Interactive Pascal Triangle & Stars-and-Bars Visualizer — explore C(n, r) identities and integer solutions.',
      concepts: [
        {
          heading: 'Four Canonical Selection Models',
          body: 'Choosing r elements from n types depends on whether order matters and whether repetition is permitted.',
          points: [
            'Order matters, no repetition: P(n, r) = n! / (n − r)!',
            'Order irrelevant, no repetition: C(n, r) = n! / (r!(n − r)!)',
            'Order matters, with repetition: n^r',
            'Order irrelevant, with repetition (Stars & Bars): C(n + r − 1, r)'
          ]
        },
        {
          heading: 'Circular Permutations & Multinomial Coefficients',
          body: 'Arranging n distinct items in a circle gives (n − 1)! arrangements (or (n − 1)!/2 if reflections/necklaces are identical). Permuting n items with groups of identical elements n₁, ..., n_k gives n! / (n₁! n₂! ... n_k!).'
        }
      ],
      formulas: [
        { label: 'Stars & Bars (xᵢ ≥ 0)', expression: 'C(n + r − 1, r)', note: '∑ xᵢ = r with n vars' },
        { label: 'Positive Solutions (xᵢ ≥ 1)', expression: 'C(r − 1, n − 1)', note: 'pre-assign 1 to each var' },
        { label: 'Pascal Identity', expression: 'C(n, r) = C(n − 1, r − 1) + C(n − 1, r)' }
      ],
      examTips: [
        'For "non-negative integer solutions to x₁ + x₂ + x₃ = 10", use C(10 + 3 − 1, 10) = C(12, 2) = 66.',
        'For "positive integer solutions to x₁ + x₂ + x₃ = 10", first give 1 to each variable leaving 7: C(7 + 3 − 1, 7) = C(9, 2) = 36.'
      ],
      examples: [
        {
          title: 'Integer Solutions with Lower Bounds',
          problem: 'Find the number of integer solutions to x₁ + x₂ + x₃ + x₄ = 20 where x₁ ≥ 2, x₂ ≥ 1, x₃ ≥ 0, x₄ ≥ 3.',
          steps: [
            'Substitute y₁ = x₁ − 2, y₂ = x₂ − 1, y₃ = x₃, y₄ = x₄ − 3 so all yᵢ ≥ 0.',
            'Sum becomes y₁ + y₂ + y₃ + y₄ = 20 − (2 + 1 + 0 + 3) = 14.',
            'Apply Stars & Bars with n = 4, r = 14: C(4 + 14 − 1, 14) = C(17, 3).',
            'C(17, 3) = (17 × 16 × 15) / 6 = 680.'
          ],
          answer: '680'
        }
      ],
      quiz: [
        {
          id: 'pc-q1',
          topicId: 'permutations-combinations',
          question: 'How many non-negative integer solutions satisfy x₁ + x₂ + x₃ + x₄ = 12?',
          options: ['220', '455', '495', '165'],
          correctIndex: 1,
          explanation: 'Using Stars & Bars: C(12 + 4 − 1, 4 − 1) = C(15, 3) = (15 × 14 × 13) / 6 = 455.',
          difficulty: 'Core'
        },
        {
          id: 'pc-q2',
          topicId: 'permutations-combinations',
          question: 'In how many ways can 6 people be seated around a round table if two particular people must sit next to each other?',
          options: ['48', '120', '240', '720'],
          correctIndex: 0,
          explanation: 'Treat the pair as 1 unit → 5 units around a circle = (5 − 1)! = 24 ways. The pair can swap internally in 2! ways → 24 × 2 = 48.',
          difficulty: 'Moderate'
        },
        {
          id: 'pc-q3',
          topicId: 'permutations-combinations',
          question: 'How many distinct permutations can be made from the letters of the word MISSISSIPPI?',
          options: ['34,650', '69,300', '17,325', '11!'],
          correctIndex: 0,
          explanation: '11 letters total: M(1), I(4), S(4), P(2). Multinomial count = 11! / (4! 4! 2! 1!) = 34,650.',
          difficulty: 'Core'
        }
      ]
    },
    {
      id: 'inclusion-exclusion',
      title: 'Inclusion-Exclusion Principle',
      summary: 'Principle of Inclusion-Exclusion (PIE) for 2, 3, and n sets, Derangements D_n, Euler’s totient φ(n), and counting onto (surjective) functions.',
      readMinutes: 6,
      diagramType: 'set-venn',
      diagramCaption: 'Inclusion-Exclusion Overlap Visualizer — observe alternating + / − parity across overlapping regions.',
      concepts: [
        {
          heading: 'General PIE Formula',
          body: 'To find the size of a union of overlapping sets, add singletons, subtract pairwise intersections, add triple intersections, and alternate signs.',
          points: [
            '|A ∪ B ∪ C| = |A| + |B| + |C| − |A∩B| − |A∩C| − |B∩C| + |A∩B∩C|.',
            'Complement form: |A₁ᶜ ∩ ... ∩ Aₙᶜ| = |U| − ∑|Aᵢ| + ∑|Aᵢ∩Aⱼ| − ... + (−1)ⁿ|∩Aᵢ|.'
          ]
        },
        {
          heading: 'Derangements & Onto Functions',
          body: 'Two famous UGC NET applications of PIE are Derangements (permutations with NO fixed point) and Surjections.',
          points: [
            'Derangement D_n: n! · (1 − 1/1! + 1/2! − 1/3! + ... + (−1)ⁿ/n!).',
            'Quick values: D₁ = 0, D₂ = 1, D₃ = 2, D₄ = 9, D₅ = 44.',
            'Surjective (Onto) functions from m elements to n elements: ∑_{k=0}^n (−1)^k C(n, k) (n − k)^m = n! · S(m, n).'
          ]
        }
      ],
      formulas: [
        { label: 'Derangement Recurrence', expression: 'D_n = (n − 1)(D_{n−1} + D_{n−2})' },
        { label: 'Asymptotic Derangement Ratio', expression: 'D_n / n! → 1/e ≈ 0.3679' },
        { label: 'Euler Totient via PIE', expression: 'φ(n) = n ∏_{p|n} (1 − 1/p)' }
      ],
      examTips: [
        'Memorize D₁=0, D₂=1, D₃=2, D₄=9, D₅=44! Questions like "5 letters placed in 5 addressed envelopes so none goes to the right one" ask directly for D₅ = 44.',
        'Number of onto functions from a set of size 4 to size 3 is 3!·S(4,3) = 6 × 6 = 36.'
      ],
      examples: [
        {
          title: 'Counting Onto Functions via PIE',
          problem: 'How many surjective (onto) functions exist from set A (|A| = 4) to set B (|B| = 3)?',
          steps: [
            'Total functions from A to B: 3⁴ = 81.',
            'Functions missing at least 1 element of B: C(3, 1)·2⁴ = 3 × 16 = 48.',
            'Functions missing at least 2 elements: C(3, 2)·1⁴ = 3 × 1 = 3.',
            'By PIE: 81 − 48 + 3 = 36.'
          ],
          answer: '36 onto functions'
        }
      ],
      quiz: [
        {
          id: 'pie-q1',
          topicId: 'inclusion-exclusion',
          question: 'In how many ways can 4 different letters be placed into 4 addressed envelopes such that NO letter goes into its correct envelope?',
          options: ['6', '9', '15', '24'],
          correctIndex: 1,
          explanation: 'This is the derangement D₄ = 4!(1 − 1 + 1/2 − 1/6 + 1/24) = 9.',
          difficulty: 'Core',
          yearTag: 'UGC NET PYQ'
        },
        {
          id: 'pie-q2',
          topicId: 'inclusion-exclusion',
          question: 'How many integers between 1 and 100 (inclusive) are divisible by 2, 3, or 5?',
          options: ['72', '74', '76', '80'],
          correctIndex: 1,
          explanation: '⌊100/2⌋+⌊100/3⌋+⌊100/5⌋ − ⌊100/6⌋−⌊100/10⌋−⌊100/15⌋ + ⌊100/30⌋ = 50+33+20 − 16−10−6 + 3 = 74.',
          difficulty: 'Core'
        },
        {
          id: 'pie-q3',
          topicId: 'inclusion-exclusion',
          question: 'How many surjective (onto) functions are there from a set of 5 elements onto a set of 3 elements?',
          options: ['125', '150', '180', '243'],
          correctIndex: 1,
          explanation: 'By PIE: 3⁵ − 3·2⁵ + 3·1⁵ = 243 − 96 + 3 = 150.',
          difficulty: 'Exam Level'
        }
      ]
    },
    {
      id: 'mathematical-induction',
      title: 'Mathematical Induction',
      summary: 'Weak (First) Induction, Strong (Second) Induction, Structural Induction on trees/strings, and Well-Ordering Principle.',
      readMinutes: 5,
      diagramType: 'combinatorics-pascal',
      diagramCaption: 'Inductive Domino & Recurrence Ladder — inspect base case anchoring and inductive step propagation.',
      concepts: [
        {
          heading: 'Weak vs Strong Induction',
          body: 'Both Weak Induction, Strong Induction, and the Well-Ordering Principle are logically equivalent proof techniques over ℕ.',
          points: [
            'Weak Induction: Prove P(n₀) (Base Case), then prove P(k) → P(k + 1) for all k ≥ n₀.',
            'Strong Induction: Prove Base Case(s), then assume ALL of P(n₀) ∧ P(n₀+1) ∧ ... ∧ P(k) to prove P(k + 1). Essential for recurrence relations like Fibonacci or prime factorization.'
          ]
        },
        {
          heading: 'Structural Induction',
          body: 'Used on recursively defined structures (binary trees, well-formed formulas, strings). Prove the property holds for base structures, then show it is preserved by every constructor rule (e.g., internal nodes = leaves − 1 in full binary trees).'
        }
      ],
      formulas: [
        { label: 'Sum of First n Integers', expression: '∑_{i=1}^n i = n(n + 1)/2' },
        { label: 'Sum of Squares', expression: '∑_{i=1}^n i² = n(n + 1)(2n + 1)/6' },
        { label: 'Geometric Sum', expression: '∑_{i=0}^n r^i = (r^{n+1} − 1)/(r − 1)' }
      ],
      examTips: [
        'Every classic inductive bug (like "all horses are the same color") happens when the inductive step fails to bridge n = 1 to n = 2 (no overlap between subsets)!',
        'Strong induction is required when a step splits n into smaller arbitrary pieces like ⌊n/2⌋ and ⌈n/2⌉.'
      ],
      examples: [
        {
          title: 'Proving Divisibility by Induction',
          problem: 'Show that 6ⁿ − 1 is divisible by 5 for all n ≥ 1.',
          steps: [
            'Base case n = 1: 6¹ − 1 = 5, divisible by 5.',
            'Inductive Hypothesis: Assume 6^k − 1 = 5m for some integer m.',
            'Inductive Step (n = k + 1): 6^{k+1} − 1 = 6·6^k − 1 = 6(5m + 1) − 1 = 30m + 5 = 5(6m + 1), which is divisible by 5.'
          ],
          answer: 'Proven by Weak Mathematical Induction.'
        }
      ],
      quiz: [
        {
          id: 'ind-q1',
          topicId: 'mathematical-induction',
          question: 'Which principle is logically equivalent to both Weak and Strong Mathematical Induction?',
          options: [
            'Pigeonhole Principle',
            'Well-Ordering Principle',
            'Inclusion-Exclusion Principle',
            'Archimedean Property'
          ],
          correctIndex: 1,
          explanation: 'The Well-Ordering Principle (every non-empty subset of non-negative integers has a least element) is mathematically equivalent to induction.',
          difficulty: 'Core'
        },
        {
          id: 'ind-q2',
          topicId: 'mathematical-induction',
          question: 'In the infamous "All horses have the same color" induction proof, where does the fallacy occur?',
          options: [
            'The base case n = 1 fails',
            'The inductive step P(1) → P(2) fails due to empty overlap',
            'Strong induction is disallowed on finite sets',
            'The well-ordering property does not apply'
          ],
          correctIndex: 1,
          explanation: 'For n = 2, the two subsets {horse 1} and {horse 2} of size 1 have NO common horse in their intersection, breaking the transitivity bridge.',
          difficulty: 'Moderate'
        },
        {
          id: 'ind-q3',
          topicId: 'mathematical-induction',
          question: 'What is the closed form of 1³ + 2³ + ... + n³?',
          options: [
            'n(n + 1)(2n + 1)/6',
            '[n(n + 1)/2]²',
            'n²(n + 1)/2',
            '2ⁿ − 1'
          ],
          correctIndex: 1,
          explanation: 'By Nicomachus’s theorem (proven by induction), the sum of cubes equals the square of the sum of integers: [n(n+1)/2]².',
          difficulty: 'Core'
        }
      ]
    },
    {
      id: 'probability',
      title: 'Probability',
      summary: 'Sample spaces, axioms of probability, conditional probability, independent events, random variables, expectation, and variance.',
      readMinutes: 6,
      diagramType: 'bayes-tree',
      diagramCaption: 'Conditional Probability & Expected Value Explorer — adjust event probabilities to verify independence and axioms.',
      concepts: [
        {
          heading: 'Probability Axioms & Conditional Events',
          body: 'For sample space S and events E, F ⊆ S, 0 ≤ P(E) ≤ 1, P(S) = 1, and P(E ∪ F) = P(E) + P(F) − P(E ∩ F).',
          points: [
            'Conditional Probability: P(E | F) = P(E ∩ F) / P(F), provided P(F) > 0.',
            'Independence: E and F are independent iff P(E ∩ F) = P(E) · P(F).'
          ]
        },
        {
          heading: 'Expectation & Variance',
          body: 'Expectation E[X] = ∑ x · P(X = x) is ALWAYS linear: E[X + Y] = E[X] + E[Y], EVEN when X and Y are dependent!',
          points: [
            'Variance: Var(X) = E[X²] − (E[X])².',
            'If X and Y are independent, Var(X + Y) = Var(X) + Var(Y), and Var(aX + b) = a² Var(X).'
          ]
        }
      ],
      formulas: [
        { label: 'Linearity of Expectation', expression: 'E[aX + bY] = aE[X] + bE[Y]' },
        { label: 'Variance Identity', expression: 'Var(X) = E[X²] − (E[X])²' },
        { label: 'Binomial Distribution', expression: 'E[X] = np, Var(X) = np(1 − p)' },
        { label: 'Geometric Distribution', expression: 'E[X] = 1/p (trials until 1st success)' }
      ],
      examTips: [
        'Mutually exclusive events with positive probabilities are NEVER independent! Because P(E∩F) = 0 ≠ P(E)·P(F).',
        'Linearity of expectation solves expected fixed-points in a random permutation effortlessly: E[fixed points] = n · (1/n) = 1 regardless of n.'
      ],
      examples: [
        {
          title: 'Expected Trials in Geometric Distribution',
          problem: 'A fair 6-sided die is rolled repeatedly until a 6 appears. What is the expected number of rolls?',
          steps: [
            'Success probability on each independent roll is p = 1/6.',
            'This follows a Geometric distribution.',
            'Expected value E[X] = 1 / p = 1 / (1/6) = 6 rolls.'
          ],
          answer: '6 rolls'
        }
      ],
      quiz: [
        {
          id: 'prob-q1',
          topicId: 'probability',
          question: 'If E and F are mutually exclusive events with P(E) = 0.3 and P(F) = 0.4, then E and F are:',
          options: [
            'Independent',
            'Dependent',
            'Complementary',
            'Exhaustive'
          ],
          correctIndex: 1,
          explanation: 'Mutually exclusive means P(E ∩ F) = 0, while P(E)·P(F) = 0.12 ≠ 0, so they cannot be independent—they are dependent.',
          difficulty: 'Core'
        },
        {
          id: 'prob-q2',
          topicId: 'probability',
          question: 'A random permutation of n distinct items is chosen uniformly at random. What is the expected number of items that remain in their original position?',
          options: ['1/n', '1', 'ln n', 'n/2'],
          correctIndex: 1,
          explanation: 'Let Xᵢ = 1 if item i stays at position i (prob 1/n), else 0. By linearity of expectation, E[∑ Xᵢ] = ∑ (1/n) = n · (1/n) = 1.',
          difficulty: 'Exam Level',
          yearTag: 'UGC NET Classic'
        },
        {
          id: 'prob-q3',
          topicId: 'probability',
          question: 'If Var(X) = 4, what is Var(3X − 5)?',
          options: ['7', '12', '31', '36'],
          correctIndex: 3,
          explanation: 'Shifting by a constant (−5) does not affect variance, and scaling by 3 multiplies variance by 3²: Var(3X − 5) = 9 · Var(X) = 36.',
          difficulty: 'Core'
        }
      ]
    },
    {
      id: 'bayes-theorem',
      title: "Bayes' Theorem",
      summary: 'Law of Total Probability, posterior probability updates, prior vs likelihood, and diagnostic testing / spam filtering applications.',
      readMinutes: 6,
      diagramType: 'bayes-tree',
      diagramCaption: 'Interactive Bayes’ Theorem Tree — adjust Prior P(H), Sensitivity P(E|H), and False Positive P(E|¬H) to see Posterior P(H|E).',
      concepts: [
        {
          heading: 'Posterior Inference from Evidence',
          body: 'Bayes’ Theorem reverses conditional probabilities—allowing us to infer the probability of a hidden cause (hypothesis H) given observed evidence E.',
          points: [
            'Prior: P(H) — initial belief before observing evidence.',
            'Likelihood: P(E | H) — probability of seeing evidence E if H is true.',
            'Marginal Evidence (Law of Total Probability): P(E) = ∑ P(E | Hᵢ) · P(Hᵢ).',
            'Posterior: P(H | E) = [P(E | H) · P(H)] / P(E).'
          ]
        },
        {
          heading: 'Base Rate Fallacy',
          body: 'When a condition is rare (very low prior P(H)), even a highly accurate test (99% sensitivity, 1% false positive) can yield a surprisingly low posterior P(H | Positive) because false positives from the huge healthy population outnumber true positives.'
        }
      ],
      formulas: [
        { label: "Bayes' Rule (Binary)", expression: 'P(H|E) = P(E|H)P(H) / [P(E|H)P(H) + P(E|¬H)P(¬H)]' },
        { label: 'Total Probability', expression: 'P(E) = ∑_{i=1}^k P(E|Bᵢ)P(Bᵢ)' }
      ],
      examTips: [
        'Draw a 2-level probability tree whenever solving UGC NET Bayes problems: multiply along branches to get joint probabilities, then divide the target branch by the sum of all branches ending in the observed event.',
        'Check denominator first: P(E) is always the sum of ALL ways event E can occur.'
      ],
      examples: [
        {
          title: 'Two-Factory Defective Item Problem',
          problem: 'Factory A produces 60% of items (2% defective) and Factory B produces 40% (5% defective). An item picked at random is defective. Find the probability it came from Factory B.',
          steps: [
            'P(A) = 0.60, P(D|A) = 0.02 ⇒ P(A ∩ D) = 0.60 × 0.02 = 0.012.',
            'P(B) = 0.40, P(D|B) = 0.05 ⇒ P(B ∩ D) = 0.40 × 0.05 = 0.020.',
            'Total P(D) = 0.012 + 0.020 = 0.032.',
            'P(B | D) = 0.020 / 0.032 = 20 / 32 = 5 / 8 = 0.625.'
          ],
          answer: '5/8 (62.5%)'
        }
      ],
      quiz: [
        {
          id: 'bay-q1',
          topicId: 'bayes-theorem',
          question: 'Box 1 has 2 white and 3 black balls; Box 2 has 4 white and 1 black ball. A box is chosen uniformly at random and a ball drawn is white. What is the probability it came from Box 1?',
          options: ['1/3', '2/5', '1/2', '2/3'],
          correctIndex: 0,
          explanation: 'P(W|B₁) = 2/5, P(W|B₂) = 4/5. With equal priors 1/2: P(B₁|W) = (2/5) / (2/5 + 4/5) = 2/6 = 1/3.',
          difficulty: 'Core',
          yearTag: 'UGC NET PYQ'
        },
        {
          id: 'bay-q2',
          topicId: 'bayes-theorem',
          question: 'A disease affects 1% of a population. A test has 90% true positive rate and 10% false positive rate. If a person tests positive, what is the approximate probability they have the disease?',
          options: ['~8.3%', '~50%', '~81.8%', '~90%'],
          correctIndex: 0,
          explanation: 'P(D|+) = (0.9×0.01) / (0.9×0.01 + 0.1×0.99) = 0.009 / (0.009 + 0.099) = 0.009 / 0.108 = 1/12 ≈ 8.33%.',
          difficulty: 'Exam Level'
        },
        {
          id: 'bay-q3',
          topicId: 'bayes-theorem',
          question: 'In Bayes’ formula P(H|E) = P(E|H)P(H)/P(E), the term P(E|H) is known as the:',
          options: ['Prior probability', 'Posterior probability', 'Likelihood', 'Marginal evidence'],
          correctIndex: 2,
          explanation: 'P(H) is prior, P(H|E) is posterior, P(E) is marginal evidence, and P(E|H) is the likelihood.',
          difficulty: 'Core'
        }
      ]
    }
  ]
};
