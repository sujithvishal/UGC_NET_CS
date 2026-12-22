import { Section } from '../../types/curriculum';

export const countingProbabilitySection: Section = {
  id: 'u1-s3-counting',
  number: 3,
  title: 'Counting, Mathematical Induction & Discrete Probability',
  shortTitle: 'Counting & Probability',
  description: 'Counting principles calculate the number of outcomes; probability assigns likelihood to events. The key is translating the wording into the correct structure before calculating.',
  topics: [
    {
      id: 'basics-of-counting',
      title: 'Basics of Counting',
      summary: 'Addition principle for mutually exclusive alternatives, Multiplication principle for successive stages, and factorial foundations.',
      readMinutes: 5,
      diagramType: 'combinatorics-pascal',
      diagramCaption: 'Counting Rules & Combinatorial Explorer — inspect decision structures and subset sums.',
      concepts: [
        {
          heading: '3.1 Addition & Multiplication Principles',
          body: 'Counting questions become straightforward once you identify the decision structure before calculating.',
          points: [
            'Addition principle: if mutually exclusive alternatives can happen in m and n ways, total ways = m + n.',
            'Multiplication principle: if a process has successive stages with m and n choices, total ways = m × n.',
            'Factorial: n! = n(n − 1)…2·1 with 0! = 1. Factorials count arrangements of n distinct objects.'
          ]
        }
      ],
      formulas: [
        { label: 'Multiplication Principle', expression: 'Stage 1 (m) × Stage 2 (n) = m · n ways' },
        { label: 'Addition Principle', expression: 'Disjoint Option 1 (m) + Option 2 (n) = m + n ways' },
        { label: 'Factorial Base', expression: '0! = 1 ; n! = n(n − 1)!' }
      ],
      examTips: [
        'First identify whether choices are successive stages (multiply) or mutually exclusive alternatives (add).',
        'For "at least one," consider complement counting: Total − (none).'
      ],
      examples: [
        {
          title: 'Worked Example — Alphanumeric Codes',
          problem: 'A code has 2 uppercase letters followed by 3 digits, with repetition allowed. How many codes exist?',
          steps: [
            'Stage 1 & 2 (letters): 26 choices each.',
            'Stages 3, 4 & 5 (digits 0–9): 10 choices each.',
            'By the multiplication principle: 26 × 26 × 10 × 10 × 10 = 676,000 codes.'
          ],
          answer: '676,000 codes'
        }
      ],
      quiz: [
        {
          id: 'cnt-q1',
          topicId: 'basics-of-counting',
          question: 'How many bit strings of length 8 either start with a 1 bit or end with the two bits 00?',
          options: ['128', '160', '192', '224'],
          correctIndex: 1,
          explanation: 'Start with 1: 2⁷ = 128. End with 00: 2⁶ = 64. Both: 2⁵ = 32. Total = 128 + 64 − 32 = 160.',
          difficulty: 'Core'
        },
        {
          id: 'cnt-q2',
          topicId: 'basics-of-counting',
          question: 'How many 6-letter palindromes can be formed using the 26 English uppercase letters?',
          options: ['26³', '26⁴', '26⁶', '26 × 25 × 24'],
          correctIndex: 0,
          explanation: 'The first 3 letters uniquely determine the remaining 3 in reverse, giving 26³.',
          difficulty: 'Core'
        },
        {
          id: 'cnt-q3',
          topicId: 'basics-of-counting',
          question: 'How many functions from a 3-element set to a 5-element set are NOT one-to-one?',
          options: ['60', '65', '125', '243'],
          correctIndex: 1,
          explanation: 'Total functions = 5³ = 125. One-to-one = 5 × 4 × 3 = 60. Non-injective = 125 − 60 = 65.',
          difficulty: 'Moderate'
        }
      ]
    },
    {
      id: 'pigeonhole-principle',
      title: 'Pigeonhole Principle',
      summary: 'A worst-case guarantee (not a probability statement): distributing N objects into k boxes forces at least ⌈N/k⌉ objects into some box.',
      readMinutes: 5,
      diagramType: 'pigeonhole-counting',
      diagramCaption: 'Interactive Pigeonhole Distributor — adjust Pigeons (N) and Boxes (k) to see the guaranteed max-box occupancy ⌈N/k⌉.',
      concepts: [
        {
          heading: '3.4 Guarantee, Not Probability',
          body: 'If more objects than boxes are distributed among boxes, at least one box contains more than one object. The pigeonhole principle provides a worst-case mathematical guarantee: even in the most spread-out arrangement, one box must reach the threshold.'
        }
      ],
      formulas: [
        { label: 'Generalized Pigeonhole', expression: 'N objects in k boxes ⇒ some box has ≥ ⌈N / k⌉ objects' },
        { label: 'Guarantee r in One Box', expression: 'Minimum N = k(r − 1) + 1' }
      ],
      examTips: [
        'To construct the worst case, place (r − 1) objects in each of the k boxes first (k(r − 1) total), then add 1 more object to force one box to reach r.'
      ],
      examples: [
        {
          title: 'Worked Example — Birth Months Guarantee',
          problem: 'How many people guarantee that (a) at least 4 share a birth month, and (b) at least 3 share a birth month?',
          steps: [
            'There are k = 12 birth months.',
            '(a) For r = 4: 12(4 − 1) + 1 = 36 + 1 = 37 people.',
            '(b) For r = 3: put 2 in each month (24 people); one more forces 3 ⇒ 12(3 − 1) + 1 = 25 people.'
          ],
          answer: '(a) 37 people; (b) 25 people.'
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
          explanation: 'Write each number as 2^k · m where m is odd; two share the same odd part m, so the smaller divides the larger.',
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
      summary: 'Use permutations when order matters (arrangements, assigned offices) and combinations when only the selected group matters (committees).',
      readMinutes: 6,
      diagramType: 'combinatorics-pascal',
      diagramCaption: 'Interactive Pascal Triangle Explorer — verify C(n, r) symmetry and Pascal’s identity.',
      concepts: [
        {
          heading: '3.2 Permutations (Order Matters)',
          body: 'A permutation is an arrangement where order matters. Arranging all n distinct objects gives n!. If objects repeat with multiplicities p, q, r, …, divide n! by p!q!r!…. Circular arrangements of n distinct objects around a circle (where rotations are considered identical) are (n − 1)!.'
        },
        {
          heading: '3.3 Combinations (Order Does Not Matter)',
          body: 'A combination is a selection where order does not matter. Useful identities: ⁿCᵣ = ⁿCₙ₋ᵣ, ⁿC₀ = ⁿCₙ = 1, and Pascal’s identity ⁿCᵣ + ⁿCᵣ₋₁ = ⁿ⁺¹Cᵣ.'
        }
      ],
      formulas: [
        { label: 'Permutations', expression: 'ⁿPᵣ = n! / (n − r)!' },
        { label: 'Repeated Objects', expression: 'n! / (p! · q! · r! …)' },
        { label: 'Circular Arrangements', expression: '(n − 1)!' },
        { label: 'Combinations & Link', expression: 'ⁿCᵣ = n! / [r!(n − r)!] ; ⁿPᵣ = ⁿCᵣ × r!' }
      ],
      examTips: [
        '"Select a committee" usually means combination. "Arrange in a row" means permutation. If positions or roles (president, secretary, treasurer) differ, order matters!'
      ],
      examples: [
        {
          title: 'Worked Example — Committee vs Officer Positions',
          problem: 'From 8 students: (a) choose 3 for a committee; (b) choose a president, secretary, and treasurer.',
          steps: [
            '(a) Order does not matter for a committee: C(8, 3) = (8×7×6)/(3×2×1) = 56.',
            '(b) Assigning the same people to different offices gives different outcomes: P(8, 3) = 8 × 7 × 6 = 336.'
          ],
          answer: '(a) 56 committees; (b) 336 officer assignments.'
        },
        {
          title: 'Worked Example — Repeated Letters & Team Selection',
          problem: '(a) Count distinct arrangements of LEVEL. (b) Form a 4-person team with 2 women from 3 and 2 men from 5.',
          steps: [
            '(a) LEVEL has 5 letters with L repeated twice and E repeated twice: 5! / (2! × 2!) = 120 / 4 = 30.',
            '(b) Multiply independent selections: ³C₂ × ⁵C₂ = 3 × 10 = 30.'
          ],
          answer: '(a) 30 arrangements; (b) 30 teams.'
        }
      ],
      quiz: [
        {
          id: 'pc-q1',
          topicId: 'permutations-combinations',
          question: 'How many non-negative integer solutions satisfy x₁ + x₂ + x₃ + x₄ = 12?',
          options: ['220', '455', '495', '165'],
          correctIndex: 1,
          explanation: 'Using Stars & Bars: C(12 + 4 − 1, 4 − 1) = C(15, 3) = 455.',
          difficulty: 'Core'
        },
        {
          id: 'pc-q2',
          topicId: 'permutations-combinations',
          question: 'In how many ways can 6 people be seated around a round table if two particular people must sit next to each other?',
          options: ['48', '120', '240', '720'],
          correctIndex: 0,
          explanation: 'Treat the pair as 1 unit → (5 − 1)! = 24 circular ways × 2! internal swaps = 48.',
          difficulty: 'Moderate'
        },
        {
          id: 'pc-q3',
          topicId: 'permutations-combinations',
          question: 'How many distinct permutations can be made from the letters of the word MISSISSIPPI?',
          options: ['34,650', '69,300', '17,325', '11!'],
          correctIndex: 0,
          explanation: '11! / (4! 4! 2! 1!) = 34,650.',
          difficulty: 'Core'
        }
      ]
    },
    {
      id: 'inclusion-exclusion',
      title: 'Inclusion-Exclusion Principle',
      summary: 'When counting "A or B", adding |A| and |B| counts the overlap twice; inclusion-exclusion corrects double counting across two, three, or more sets.',
      readMinutes: 5,
      diagramType: 'set-venn',
      diagramCaption: 'Inclusion-Exclusion Overlap Visualizer — inspect how |A ∪ B| subtracts |A ∩ B| once.',
      concepts: [
        {
          heading: '3.5 Avoiding Double Counting',
          body: 'For two finite sets, add their sizes and subtract the overlap: |A ∪ B| = |A| + |B| − |A ∩ B|. For three sets, add individual sizes, subtract pairwise overlaps, then add the triple overlap back. For integers 1 to N, count multiples of a by ⌊N/a⌋ and multiples of both a and b using LCM(a, b).'
        }
      ],
      formulas: [
        { label: 'Two Sets', expression: '|A ∪ B| = |A| + |B| − |A ∩ B|' },
        { label: 'Multiples up to N', expression: '⌊N/a⌋ + ⌊N/b⌋ − ⌊N / LCM(a, b)⌋' }
      ],
      examTips: [
        'When finding multiples of BOTH a and b, always use LCM(a, b) rather than blindly multiplying a × b (e.g., LCM(4, 6) = 12, not 24!).'
      ],
      examples: [
        {
          title: 'Worked Example — Multiples of 4 or 6 from 1 to 100',
          problem: 'How many integers from 1 to 100 are divisible by 4 or 6?',
          steps: [
            'Multiples of 4: ⌊100 / 4⌋ = 25.',
            'Multiples of 6: ⌊100 / 6⌋ = 16.',
            'Multiples of both are multiples of LCM(4, 6) = 12: ⌊100 / 12⌋ = 8.',
            'Total = 25 + 16 − 8 = 33.'
          ],
          answer: '33 integers'
        }
      ],
      quiz: [
        {
          id: 'pie-q1',
          topicId: 'inclusion-exclusion',
          question: 'In how many ways can 4 different letters be placed into 4 addressed envelopes such that NO letter goes into its correct envelope?',
          options: ['6', '9', '15', '24'],
          correctIndex: 1,
          explanation: 'Derangement D₄ = 4!(1 − 1 + 1/2 − 1/6 + 1/24) = 9.',
          difficulty: 'Core',
          yearTag: 'UGC NET PYQ'
        },
        {
          id: 'pie-q2',
          topicId: 'inclusion-exclusion',
          question: 'How many integers between 1 and 100 (inclusive) are divisible by 2, 3, or 5?',
          options: ['72', '74', '76', '80'],
          correctIndex: 1,
          explanation: '50 + 33 + 20 − 16 − 10 − 6 + 3 = 74.',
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
      summary: 'Induction proves a statement P(n) for every integer n ≥ n₀ using a Base Case, Induction Hypothesis, and Inductive Step.',
      readMinutes: 5,
      diagramType: 'combinatorics-pascal',
      diagramCaption: 'Inductive Step & Summation Explorer — trace base case anchoring and k → k + 1 transitions.',
      concepts: [
        {
          heading: '3.6 Weak & Strong Mathematical Induction',
          body: 'To prove P(n) for all integers n ≥ n₀:',
          points: [
            '1. Base case: verify P(n₀).',
            '2. Induction hypothesis: assume P(k) for an arbitrary k ≥ n₀ (a temporary assumption inside the proof, not an assertion that the result is already established for all n).',
            '3. Inductive step: use the hypothesis to prove P(k + 1).',
            'Strong induction assumes ALL of P(n₀), …, P(k) to prove P(k + 1); useful when the next case depends on multiple earlier cases.'
          ]
        }
      ],
      formulas: [
        { label: 'Sum of First n Integers', expression: '1 + 2 + … + n = n(n + 1)/2' },
        { label: 'Strong Induction Hypothesis', expression: '(∀j ∈ [n₀, k], P(j)) ⇒ P(k + 1)' }
      ],
      examTips: [
        'Make sure the inductive step explicitly uses the induction hypothesis P(k) to reach P(k + 1).'
      ],
      examples: [
        {
          title: 'Worked Example — Sum of First n Integers',
          problem: 'Prove 1 + 2 + … + n = n(n + 1)/2 for all n ≥ 1.',
          steps: [
            'Base case n = 1: LHS = 1 and RHS = 1(2)/2 = 1. Holds.',
            'Induction hypothesis: assume 1 + 2 + … + k = k(k + 1)/2.',
            'Inductive step (n = k + 1): sum to k + 1 is k(k + 1)/2 + (k + 1) = (k + 1)(k/2 + 1) = (k + 1)(k + 2)/2.',
            'This matches the formula at n = k + 1, completing the proof.'
          ],
          answer: 'Proven for all integers n ≥ 1.'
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
          explanation: 'The Well-Ordering Principle is mathematically equivalent to induction.',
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
          explanation: 'For n = 2, the two subsets of size 1 have no common element in their intersection.',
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
          explanation: 'The sum of cubes equals [n(n+1)/2]².',
          difficulty: 'Core'
        }
      ]
    },
    {
      id: 'probability',
      title: 'Probability',
      summary: 'Sample spaces, probability axioms, addition & complement rules, conditional probability P(A|B), and independence vs mutual exclusivity.',
      readMinutes: 6,
      diagramType: 'bayes-tree',
      diagramCaption: 'Conditional Probability Explorer — adjust prior and conditional branches.',
      concepts: [
        {
          heading: '3.7 Probability Foundations',
          body: 'A sample space S contains all possible outcomes, and an event A is a subset of S. For equally likely outcomes, P(A) = |A| / |S|.',
          points: [
            '0 ≤ P(A) ≤ 1; P(S) = 1; P(∅) = 0.',
            'Complement rule: P(A′) = 1 − P(A).',
            'Addition rule: P(A ∪ B) = P(A) + P(B) − P(A ∩ B).',
            'If A and B are mutually exclusive, P(A ∩ B) = 0.'
          ]
        },
        {
          heading: '3.8 Conditional Probability & Independence',
          body: 'Conditional probability updates the sample space after learning that B occurred. A and B are independent if P(A ∩ B) = P(A)P(B), equivalently P(A | B) = P(A). With replacement, successive draws are often independent; without replacement, probabilities usually change after each draw.'
        }
      ],
      formulas: [
        { label: 'Conditional Probability', expression: 'P(A | B) = P(A ∩ B) / P(B), provided P(B) > 0' },
        { label: 'Multiplication Rule', expression: 'P(A ∩ B) = P(A | B)P(B) = P(B | A)P(A)' },
        { label: 'Independence Condition', expression: 'P(A ∩ B) = P(A) · P(B)' }
      ],
      examTips: [
        'Do not add probabilities without subtracting overlap unless events are disjoint (mutually exclusive).',
        'Independent does NOT mean mutually exclusive: mutually exclusive events with positive probabilities are NOT independent!'
      ],
      examples: [
        {
          title: 'Worked Example — Mutual Exclusivity vs Independence',
          problem: 'Suppose A and B are mutually exclusive with P(A) = 0.2 and P(B) = 0.5. Are they independent?',
          steps: [
            'Mutually exclusive means P(A ∩ B) = 0.',
            'Check independence: P(A) · P(B) = 0.2 × 0.5 = 0.10 ≠ 0.',
            'Since P(A ∩ B) ≠ P(A)P(B), they are dependent.'
          ],
          answer: 'Not independent (they are dependent).'
        }
      ],
      quiz: [
        {
          id: 'prob-q1',
          topicId: 'probability',
          question: 'If E and F are mutually exclusive events with P(E) = 0.3 and P(F) = 0.4, then E and F are:',
          options: ['Independent', 'Dependent', 'Complementary', 'Exhaustive'],
          correctIndex: 1,
          explanation: 'Mutually exclusive means P(E ∩ F) = 0, while P(E)·P(F) = 0.12 ≠ 0, so they are dependent.',
          difficulty: 'Core'
        },
        {
          id: 'prob-q2',
          topicId: 'probability',
          question: 'A random permutation of n distinct items is chosen uniformly at random. What is the expected number of items that remain in their original position?',
          options: ['1/n', '1', 'ln n', 'n/2'],
          correctIndex: 1,
          explanation: 'By linearity of expectation, E[∑ Xᵢ] = n · (1/n) = 1.',
          difficulty: 'Exam Level',
          yearTag: 'UGC NET Classic'
        },
        {
          id: 'prob-q3',
          topicId: 'probability',
          question: 'If Var(X) = 4, what is Var(3X − 5)?',
          options: ['7', '12', '31', '36'],
          correctIndex: 3,
          explanation: 'Var(3X − 5) = 3² · Var(X) = 9 × 4 = 36.',
          difficulty: 'Core'
        }
      ]
    },
    {
      id: 'bayes-theorem',
      title: "Bayes' Theorem",
      summary: 'Law of Total Probability over a partition B₁,…,Bₙ and Bayes’ theorem for reversing conditional probabilities using prior and likelihood.',
      readMinutes: 6,
      diagramType: 'bayes-tree',
      diagramCaption: 'Interactive Bayes’ Theorem Tree — adjust Prior P(H), Sensitivity P(E|H), and False Positive P(E|¬H) to match the medical test example.',
      concepts: [
        {
          heading: '3.9 Total Probability & Posterior Updating',
          body: 'If B₁, …, Bₙ form a mutually exclusive and exhaustive partition of the sample space, the Law of Total Probability gives P(A) = Σᵢ P(A | Bᵢ)P(Bᵢ). Bayes’ theorem reverses a conditional probability by combining the likelihood with the prior probability.',
          points: [
            'Prior: P(Bⱼ)',
            'Likelihood: P(A | Bⱼ)',
            'Evidence: P(A) = Σᵢ P(A | Bᵢ)P(Bᵢ)',
            'Posterior: P(Bⱼ | A)'
          ]
        }
      ],
      formulas: [
        { label: 'Law of Total Probability', expression: 'P(A) = Σᵢ P(A | Bᵢ) · P(Bᵢ)' },
        { label: "Bayes' Theorem", expression: 'P(Bⱼ | A) = [P(A | Bⱼ) · P(Bⱼ)] / Σᵢ P(A | Bᵢ)P(Bᵢ)' }
      ],
      examTips: [
        'For Bayes problems, carefully identify the condition after the vertical bar: what event is already observed?',
        'Always check that the prior probabilities across a partition sum to 1.'
      ],
      examples: [
        {
          title: 'Worked Example — Rare Condition Medical Test',
          problem: 'Suppose 1% of a population has a condition. A test is positive for 99% of affected people (sensitivity) and falsely positive for 5% of unaffected people. Find P(condition | positive).',
          steps: [
            'In 10,000 people: ~100 are affected (99 test positive) and 9,900 are unaffected (495 test positive falsely).',
            'Probability form: P(positive) = 0.99×0.01 + 0.05×0.99 = 0.0099 + 0.0495 = 0.0594 (594 positives out of 10,000).',
            'Posterior P(condition | positive) = 0.0099 / 0.0594 = 99 / 594 ≈ 16.67%.',
            'Notice that even a highly sensitive test yields a modest posterior when the condition is rare!'
          ],
          answer: '≈ 16.67% (99 / 594)'
        }
      ],
      quiz: [
        {
          id: 'bay-q1',
          topicId: 'bayes-theorem',
          question: 'Box 1 has 2 white and 3 black balls; Box 2 has 4 white and 1 black ball. A box is chosen uniformly at random and a ball drawn is white. What is the probability it came from Box 1?',
          options: ['1/3', '2/5', '1/2', '2/3'],
          correctIndex: 0,
          explanation: 'P(B₁|W) = (2/5) / (2/5 + 4/5) = 2/6 = 1/3.',
          difficulty: 'Core',
          yearTag: 'UGC NET PYQ'
        },
        {
          id: 'bay-q2',
          topicId: 'bayes-theorem',
          question: 'A disease affects 1% of a population. A test has 90% true positive rate and 10% false positive rate. If a person tests positive, what is the approximate probability they have the disease?',
          options: ['~8.3%', '~50%', '~81.8%', '~90%'],
          correctIndex: 0,
          explanation: 'P(D|+) = 0.009 / (0.009 + 0.099) = 1/12 ≈ 8.33%.',
          difficulty: 'Exam Level'
        },
        {
          id: 'bay-q3',
          topicId: 'bayes-theorem',
          question: 'In Bayes’ formula P(B|A) = P(A|B)P(B)/P(A), the term P(A|B) is known as the:',
          options: ['Prior probability', 'Posterior probability', 'Likelihood', 'Marginal evidence'],
          correctIndex: 2,
          explanation: 'P(B) is prior, P(B|A) is posterior, P(A) is evidence, and P(A|B) is the likelihood.',
          difficulty: 'Core'
        }
      ]
    }
  ]
};
