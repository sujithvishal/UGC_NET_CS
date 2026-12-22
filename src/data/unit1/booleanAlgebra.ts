import { Section } from '../../types/curriculum';

export const booleanAlgebraSection: Section = {
  id: 'u1-s6-boolean',
  number: 6,
  title: 'Boolean Algebra',
  shortTitle: 'Boolean Algebra',
  description: 'Boolean functions, algebraic axioms, canonical SOP/POS forms, universal gates (NAND/NOR), and Karnaugh Map (K-Map) minimization.',
  topics: [
    {
      id: 'boolean-functions',
      title: 'Boolean Functions and its Representation',
      summary: 'Huntington postulates, n-variable Boolean function counts (2^{2^n}), SOP, POS, Minterms, Maxterms, Self-dual functions, and Functional Completeness.',
      readMinutes: 6,
      diagramType: 'kmap-boolean',
      diagramCaption: 'Boolean Function & Minterm Matrix — toggle minterms m₀..m₇ to observe live SOP, POS, and dual expressions.',
      concepts: [
        {
          heading: 'Boolean Algebra & Counting Functions',
          body: 'A Boolean algebra (B, +, ·, ′, 0, 1) satisfies Closure, Commutativity, Distributivity (+ over · AND · over +), Identity (0 and 1), and Complement laws.',
          points: [
            'Total distinct Boolean functions of n variables: 2^{2^n}. (For n=2: 16; for n=3: 256; for n=4: 65,536).',
            'Self-Dual Function: f(x₁, ..., x_n) = f′(x₁′, ..., x_n′). Number of self-dual functions of n variables is 2^{2^{n−1}}.',
            'Symmetric Function: unchanged under any permutation of variables; total = 2^{n+1}.'
          ]
        },
        {
          heading: 'Canonical SOP, POS & Universal Gates',
          body: 'Canonical Sum of Products (SOP) sums minterms ∑ m(...); Canonical Product of Sums (POS) multiplies maxterms ∏ M(...). Universal gate sets {NAND} and {NOR} are each functionally complete on their own (Post’s Completeness Theorem).'
        }
      ],
      formulas: [
        { label: 'Total n-Var Functions', expression: '2^{2^n}' },
        { label: 'Self-Dual Functions', expression: '2^{2^{n−1}}' },
        { label: 'Neutral Functions', expression: 'C(2^n, 2^{n−1}) (equal 0s and 1s)' },
        { label: 'Consensus Theorem', expression: 'XY + X′Z + YZ = XY + X′Z' }
      ],
      examTips: [
        'For a 3-variable function, how many self-dual functions exist? 2^{2²} = 2⁴ = 16!',
        'To test if a set of gates is functionally complete (Post’s Theorem), it must NOT be completely: T₀-preserving, T₁-preserving, monotone, linear (XOR), or self-dual.'
      ],
      examples: [
        {
          title: 'Converting Canonical SOP to Canonical POS',
          problem: 'Given F(A, B, C) = ∑ m(0, 2, 5, 7), write F in Canonical POS and find F′.',
          steps: [
            'For 3 variables, minterm indices run from 0 to 7.',
            'Missing indices from {0,1,2,3,4,5,6,7} are {1, 3, 4, 6}.',
            'Therefore F = ∏ M(1, 3, 4, 6).',
            'Complement F′ = ∑ m(1, 3, 4, 6) = ∏ M(0, 2, 5, 7).'
          ],
          answer: 'F = ∏ M(1, 3, 4, 6); F′ = ∑ m(1, 3, 4, 6).'
        }
      ],
      quiz: [
        {
          id: 'bool-q1',
          topicId: 'boolean-functions',
          question: 'How many self-dual Boolean functions exist for n = 3 Boolean variables?',
          options: ['8', '16', '64', '256'],
          correctIndex: 1,
          explanation: 'Number of self-dual functions on n variables is 2^{2^{n−1}} = 2^{2²} = 2⁴ = 16.',
          difficulty: 'Moderate',
          yearTag: 'UGC NET PYQ'
        },
        {
          id: 'bool-q2',
          topicId: 'boolean-functions',
          question: 'Which of the following Boolean gate sets is NOT functionally complete?',
          options: ['{NAND}', '{NOR}', '{AND, NOT}', '{AND, XOR}'],
          correctIndex: 3,
          explanation: 'Both AND(0,0)=0 and XOR(0,0)=0 preserve 0 (T₀-preserving), so {AND, XOR} can NEVER produce the constant 1 from all-zero inputs (cannot synthesize NOT).',
          difficulty: 'Exam Level'
        },
        {
          id: 'bool-q3',
          topicId: 'boolean-functions',
          question: 'By the Consensus Theorem, the expression AB + A′C + BC simplifies to:',
          options: ['AB + BC', 'AB + A′C', 'A′C + BC', 'A + B + C'],
          correctIndex: 1,
          explanation: 'BC is the consensus term of AB and A′C and is redundant: AB + A′C + BC = AB + A′C.',
          difficulty: 'Core'
        }
      ]
    },
    {
      id: 'simplification-boolean',
      title: 'Simplifications of Boolean Functions',
      summary: 'Karnaugh Maps (K-Maps), Prime Implicants (PI), Essential Prime Implicants (EPI), Don’t Care conditions, and Quine-McCluskey tabular minimization.',
      readMinutes: 6,
      diagramType: 'kmap-boolean',
      diagramCaption: 'Interactive 3-Var & 4-Var Karnaugh Map Simplifier — click cells to toggle 1/0, detect Prime Implicants, and read minimal SOP.',
      concepts: [
        {
          heading: 'K-Map Adjacency & Gray Code Ordering',
          body: 'Karnaugh Maps arrange minterms in Gray Code order (00, 01, 11, 10) so adjacent cells (including wrap-around edges and corners!) differ in exactly 1 variable.',
          points: [
            'Valid group sizes are powers of 2: 1, 2, 4, 8, 16. Larger groups eliminate more literals (a group of 2^k cells in an n-variable K-map leaves n − k literals).',
            'Prime Implicant (PI): a product term formed by combining the MAXIMUM possible power-of-2 group of 1s.',
            'Essential Prime Implicant (EPI): a PI that covers at least one minterm NOT covered by any other PI. Every EPI MUST appear in the minimal SOP!'
          ]
        },
        {
          heading: 'Don’t-Care Conditions & Quine-McCluskey',
          body: 'Don’t-care states (d) can be treated as 1 if they help enlarge a K-map group, or 0 otherwise (never create a group containing ONLY don’t-cares). For n > 4 variables, Quine-McCluskey systematically tabulates minterms by Hamming weight (number of 1s) and solves a Prime Implicant Chart (Petrick’s method).'
        }
      ],
      formulas: [
        { label: 'Group of 2^k cells', expression: 'Eliminates k variables (n − k literals left)' },
        { label: 'Gray Code Sequence', expression: '00 → 01 → 11 → 10 (1-bit transitions)' },
        { label: 'Absorption Simplification', expression: 'A + A′B = A + B' }
      ],
      examTips: [
        'UGC NET frequently asks: "Find the number of Prime Implicants and Essential Prime Implicants of F(A,B,C,D) = ∑ m(...)". Always check ALL wrap-around pairs and 4-corners!',
        'Watch out for cyclic K-maps (e.g., ∑ m(0, 1, 2, 5, 6, 7) in 3 variables) which have 0 Essential Prime Implicants and 2 distinct minimal SOP solutions!'
      ],
      examples: [
        {
          title: 'Identifying Prime vs Essential Prime Implicants',
          problem: 'Minimize F(A, B, C, D) = ∑ m(0, 1, 2, 5, 7, 8, 9, 10, 13, 15).',
          steps: [
            'Corners m(0, 2, 8, 10) form a 4-cell wrap-around quad ⇒ B′D′.',
            'Minterms m(0, 1, 8, 9) form a 4-cell quad ⇒ B′C′.',
            'Minterms m(5, 7, 13, 15) form a 4-cell quad ⇒ BD.',
            'Check uniqueness: m2, m10 are covered ONLY by B′D′ (EPI); m1, m9 only by B′C′ (EPI); m7, m15 only by BD (EPI).',
            'All 1s are covered by these 3 EPIs!'
          ],
          answer: 'F = B′D′ + B′C′ + BD (3 EPIs)'
        }
      ],
      quiz: [
        {
          id: 'simp-q1',
          topicId: 'simplification-boolean',
          question: 'In a 4-variable K-Map, a group of 8 adjacent 1s (an octet) reduces to a product term containing how many literals?',
          options: ['1 literal', '2 literals', '3 literals', '4 literals'],
          correctIndex: 0,
          explanation: 'An octet has 8 = 2³ cells, eliminating 3 variables and leaving 4 − 3 = 1 literal.',
          difficulty: 'Core'
        },
        {
          id: 'simp-q2',
          topicId: 'simplification-boolean',
          question: 'Simplify the Boolean function F(A, B, C) = ∑ m(0, 2, 4, 6).',
          options: ['C', 'C′', 'A′ + B′', 'B′C′'],
          correctIndex: 1,
          explanation: 'Minterms 0(000), 2(010), 4(100), 6(110) are all the even minterms where C = 0, forming a 4-cell group equal to C′.',
          difficulty: 'Core'
        },
        {
          id: 'simp-q3',
          topicId: 'simplification-boolean',
          question: 'Which statement about Don’t Care conditions (d) in K-map minimization is TRUE?',
          options: [
            'Every don’t-care cell must be included in the final cover.',
            'Don’t-care cells may be used to enlarge groups of 1s, but no group should consist solely of don’t-cares.',
            'Don’t-care cells always represent invalid binary inputs that evaluate to 1.',
            'Don’t-care cells cannot participate in Prime Implicants.'
          ],
          correctIndex: 1,
          explanation: 'Don’t cares act as wildcards (0 or 1) to enlarge groups of actual 1-minterms; covering an isolated don’t-care adds unnecessary hardware.',
          difficulty: 'Moderate'
        }
      ]
    }
  ]
};
