import { Section } from '../../types/curriculum';

export const setsRelationsSection: Section = {
  id: 'u1-s2-sets',
  number: 2,
  title: 'Sets and Relations',
  shortTitle: 'Sets & Relations',
  description: 'Set algebra, Cartesian products, relation representations, properties, equivalence classes, partitions, and posets with Hasse diagrams.',
  topics: [
    {
      id: 'set-operations',
      title: 'Set Operations',
      summary: 'Union, intersection, difference, symmetric difference, power sets, Cartesian products, and set identities.',
      readMinutes: 5,
      diagramType: 'set-venn',
      diagramCaption: 'Interactive Venn Diagram Explorer — toggle set operations (A∪B, A∩B, A−B, A⊕B, (A∪B)ᶜ) to inspect shaded regions.',
      concepts: [
        {
          heading: 'Algebra of Sets',
          body: 'Sets are unordered collections of distinct objects. Power set P(A) contains all subsets of A, including ∅ and A itself.',
          points: [
            'Symmetric Difference: A ⊕ B = (A − B) ∪ (B − A) = (A ∪ B) − (A ∩ B).',
            'Power Set Cardinality: If |A| = n, then |P(A)| = 2ⁿ.',
            'Cartesian Product: |A × B| = |A| · |B|, and A × (B ∪ C) = (A × B) ∪ (A × C).'
          ]
        },
        {
          heading: 'Countable vs Uncountable Sets',
          body: 'A set is countable if it is finite or has the same cardinality as ℕ (ℤ and ℚ are countable). By Cantor’s diagonal argument, ℝ and P(ℕ) are uncountable.'
        }
      ],
      formulas: [
        { label: 'Power Set Size', expression: '|P(A)| = 2^|A|' },
        { label: 'Symmetric Diff Identity', expression: '|A ⊕ B| = |A| + |B| − 2|A ∩ B|' },
        { label: 'Nested Power Set', expression: '|P(P(∅))| = 2^(2^0) = 2' }
      ],
      examTips: [
        'Remember P(∅) = {∅}, which has cardinality 1 (NOT 0). Therefore |P(P(∅))| = 2 and |P(P(P(∅)))| = 4.',
        'Symmetric difference ⊕ is both commutative and associative, with ∅ as identity and every set as its own inverse (A ⊕ A = ∅).'
      ],
      examples: [
        {
          title: 'Nested Power Set Cardinality',
          problem: 'Find the cardinality of P(P(P({a}))).',
          steps: [
            '|{a}| = 1.',
            '|P({a})| = 2¹ = 2.',
            '|P(P({a}))| = 2² = 4.',
            '|P(P(P({a})))| = 2⁴ = 16.'
          ],
          answer: '16'
        }
      ],
      quiz: [
        {
          id: 'set-q1',
          topicId: 'set-operations',
          question: 'What is the cardinality of the set P(P(P(∅)))?',
          options: ['1', '2', '4', '8'],
          correctIndex: 2,
          explanation: '|∅| = 0 → |P(∅)| = 2⁰ = 1 → |P(P(∅))| = 2¹ = 2 → |P(P(P(∅)))| = 2² = 4.',
          difficulty: 'Core'
        },
        {
          id: 'set-q2',
          topicId: 'set-operations',
          question: 'If A ⊕ B = A ⊕ C, which of the following MUST be true?',
          options: ['B ∩ C = ∅', 'B = C', 'A = ∅', 'B ∪ C = A'],
          correctIndex: 1,
          explanation: 'Since (P(U), ⊕) forms an abelian group where every element is its own inverse, A ⊕ A ⊕ B = A ⊕ A ⊕ C ⇒ B = C.',
          difficulty: 'Moderate'
        },
        {
          id: 'set-q3',
          topicId: 'set-operations',
          question: 'If |A| = 3 and |B| = 4, how many binary relations exist from A to B?',
          options: ['12', '2⁷', '2¹²', '4³'],
          correctIndex: 2,
          explanation: 'A binary relation from A to B is any subset of A × B. Since |A × B| = 3 × 4 = 12, there are 2¹² subsets.',
          difficulty: 'Core'
        }
      ]
    },
    {
      id: 'relations-properties',
      title: 'Representation and Properties of Relations',
      summary: 'Zero-one matrix and digraph representations, counting reflexive, symmetric, antisymmetric, and transitive relations, plus closures.',
      readMinutes: 7,
      diagramType: 'relation-matrix',
      diagramCaption: 'Interactive Relation Matrix & Digraph Analyzer — click matrix cells to toggle edges and test Reflexive, Symmetric, Antisymmetric, and Transitive properties live.',
      concepts: [
        {
          heading: 'Matrix & Digraph Properties',
          body: 'A relation R on finite set A (|A| = n) is represented by an n × n Boolean matrix M_R or a directed graph.',
          points: [
            'Reflexive: (a, a) ∈ R for all a ∈ A (all main diagonal entries are 1; self-loops at every vertex).',
            'Irreflexive: (a, a) ∉ R for all a ∈ A (all diagonal entries are 0). Note: a relation can be neither reflexive nor irreflexive!',
            'Symmetric: (a, b) ∈ R ⇒ (b, a) ∈ R (M_R = M_R^T).',
            'Antisymmetric: (a, b) ∈ R ∧ (b, a) ∈ R ⇒ a = b (no pair of distinct vertices has bidirectional edges).',
            'Asymmetric: Irreflexive AND Antisymmetric.',
            'Transitive: (a, b) ∈ R ∧ (b, c) ∈ R ⇒ (a, c) ∈ R (M_R^{[2]} ≤ M_R).'
          ]
        },
        {
          heading: 'Counting Relations on an n-Element Set',
          body: 'UGC NET loves counting formulas for relations satisfying specific properties on a set of size n.',
          points: [
            'Total relations: 2^(n²).',
            'Reflexive relations: 2^(n² − n) (diagonal fixed to 1).',
            'Symmetric relations: 2^(n(n+1)/2).',
            'Reflexive & Symmetric: 2^(n(n−1)/2).',
            'Antisymmetric relations: 2ⁿ · 3^(n(n−1)/2).'
          ]
        }
      ],
      formulas: [
        { label: 'Reflexive Count', expression: '2^(n² − n)' },
        { label: 'Symmetric Count', expression: '2^(n(n + 1)/2)' },
        { label: 'Antisymmetric Count', expression: '2^n · 3^(n(n − 1)/2)' },
        { label: 'Transitive Closure (Warshall)', expression: 'R⁺ = R ∪ R² ∪ ... ∪ Rⁿ' }
      ],
      examTips: [
        'Empty relation ∅ on a non-empty set is Irreflexive, Symmetric, Antisymmetric, AND Transitive (vacuously)! It is NOT Reflexive.',
        'A relation can be BOTH Symmetric and Antisymmetric—namely any subset of the identity relation {(a, a) | a ∈ A}.'
      ],
      examples: [
        {
          title: 'Counting Reflexive and Symmetric Relations',
          problem: 'How many relations on A = {1, 2, 3, 4} are both reflexive and symmetric?',
          steps: [
            'Here n = 4.',
            'All 4 diagonal entries must be 1 (1 choice each).',
            'Above the diagonal, there are n(n − 1)/2 = 4(3)/2 = 6 pairs.',
            'Each pair (i, j) with i < j can be either included (with its mirror (j, i)) or excluded: 2 choices.',
            'Total = 2⁶ = 64.'
          ],
          answer: '64'
        }
      ],
      quiz: [
        {
          id: 'rel-q1',
          topicId: 'relations-properties',
          question: 'How many antisymmetric relations exist on a set with n = 3 elements?',
          options: ['64', '216', '512', '27'],
          correctIndex: 1,
          explanation: 'Formula: 2ⁿ · 3^(n(n−1)/2) = 2³ · 3³ = 8 × 27 = 216.',
          difficulty: 'Exam Level',
          yearTag: 'UGC NET PYQ'
        },
        {
          id: 'rel-q2',
          topicId: 'relations-properties',
          question: 'Which property holds for the relation R = {(1, 1), (2, 2)} on A = {1, 2, 3}?',
          options: [
            'Reflexive and Symmetric',
            'Symmetric, Antisymmetric, and Transitive',
            'Irreflexive and Transitive',
            'Asymmetric and Reflexive'
          ],
          correctIndex: 1,
          explanation: 'Missing (3,3) means not reflexive; having (1,1) means not irreflexive. Every pair is (a,a), so it is symmetric, antisymmetric, and transitive.',
          difficulty: 'Moderate'
        },
        {
          id: 'rel-q3',
          topicId: 'relations-properties',
          question: 'What is the time complexity of Warshall’s algorithm to compute the transitive closure of a relation on n elements?',
          options: ['O(n²)', 'O(n² log n)', 'O(n³)', 'O(2ⁿ)'],
          correctIndex: 2,
          explanation: 'Warshall’s algorithm uses 3 nested loops over k, i, j ∈ {1..n}, taking Θ(n³) time.',
          difficulty: 'Core'
        }
      ]
    },
    {
      id: 'equivalence-relations',
      title: 'Equivalence Relations',
      summary: 'Reflexive, symmetric, and transitive relations; equivalence classes, quotient sets, partitions, and Bell numbers.',
      readMinutes: 5,
      diagramType: 'relation-matrix',
      diagramCaption: 'Equivalence Partition Visualizer — view how equivalence classes partition a set into disjoint cliques.',
      concepts: [
        {
          heading: 'Equivalence Classes & Partitions',
          body: 'A relation R on set A is an Equivalence Relation iff it is Reflexive, Symmetric, and Transitive. Equivalence relations induce a Partition of A into non-empty, pairwise disjoint equivalence classes.',
          points: [
            'Equivalence class of a: [a]_R = {x ∈ A | (a, x) ∈ R}.',
            'Either [a] = [b] or [a] ∩ [b] = ∅ for any a, b ∈ A.',
            'Fundamental Theorem: There is a 1-to-1 correspondence between Equivalence Relations on A and Partitions of A.'
          ]
        },
        {
          heading: 'Counting Equivalence Relations (Bell Numbers)',
          body: 'The number of equivalence relations (partitions) on an n-element set is the Bell number B_n = ∑ S(n, k) where S(n, k) are Stirling numbers of the second kind.',
          points: [
            'B₀ = 1, B₁ = 1, B₂ = 2, B₃ = 5, B₄ = 15, B₅ = 52.'
          ]
        }
      ],
      formulas: [
        { label: 'Bell Recurrence', expression: 'B_{n+1} = ∑_{k=0}^n C(n, k) · B_k' },
        { label: 'Stirling 2nd Kind', expression: 'S(n, k) = k·S(n−1, k) + S(n−1, k−1)' },
        { label: 'Congruence Mod m', expression: 'a ≡ b (mod m) ⇔ m | (a − b)', note: 'm equivalence classes' }
      ],
      examTips: [
        'Memorize Bell numbers up to B₅: 1, 1, 2, 5, 15, 52. They appear repeatedly in UGC NET!',
        'Intersection of two equivalence relations is ALWAYS an equivalence relation, whereas their union is NOT necessarily transitive.'
      ],
      examples: [
        {
          title: 'Finding Number of Equivalence Relations',
          problem: 'How many equivalence relations exist on A = {1, 2, 3, 4}?',
          steps: [
            'Count partitions using Stirling numbers S(4, k):',
            'k = 1 block: S(4, 1) = 1',
            'k = 2 blocks: S(4, 2) = 7 (splits of 3+1 [4 ways] and 2+2 [3 ways])',
            'k = 3 blocks: S(4, 3) = C(4, 2) = 6',
            'k = 4 blocks: S(4, 4) = 1',
            'Total B₄ = 1 + 7 + 6 + 1 = 15.'
          ],
          answer: '15'
        }
      ],
      quiz: [
        {
          id: 'eqr-q1',
          topicId: 'equivalence-relations',
          question: 'How many distinct equivalence relations can be defined on a set of 4 elements?',
          options: ['12', '15', '16', '24'],
          correctIndex: 1,
          explanation: 'The number of equivalence relations on 4 elements equals Bell number B₄ = 15.',
          difficulty: 'Core',
          yearTag: 'UGC NET PYQ'
        },
        {
          id: 'eqr-q2',
          topicId: 'equivalence-relations',
          question: 'If R and S are two equivalence relations on set A, which of the following is ALWAYS an equivalence relation?',
          options: ['R ∪ S', 'R ∩ S', 'R − S', 'R ⊕ S'],
          correctIndex: 1,
          explanation: 'Reflexivity, symmetry, and transitivity are all preserved under set intersection (R ∩ S). R ∪ S may violate transitivity.',
          difficulty: 'Moderate'
        },
        {
          id: 'eqr-q3',
          topicId: 'equivalence-relations',
          question: 'What is the size of the quotient set ℤ / ≡ (mod 5)?',
          options: ['1', '4', '5', 'Infinite'],
          correctIndex: 2,
          explanation: 'Congruence modulo 5 partitions ℤ into exactly 5 residue classes: [0], [1], [2], [3], [4].',
          difficulty: 'Core'
        }
      ]
    },
    {
      id: 'partially-ordering',
      title: 'Partially Ordering',
      summary: 'Posets, Hasse diagrams, maximal/minimal/greatest/least elements, LUB, GLB, Lattices, and Distributive/Complemented lattices.',
      readMinutes: 7,
      diagramType: 'hasse-poset',
      diagramCaption: 'Interactive Hasse Diagram Explorer — click elements in Divisibility Poset D₁₂ or D₃₀ to inspect upper/lower bounds, LUB, GLB, and complements.',
      concepts: [
        {
          heading: 'Posets & Hasse Diagrams',
          body: 'A relation R on S is a Partial Order if it is Reflexive, Antisymmetric, and Transitive. (S, ⪯) is a Poset. A Hasse diagram simplifies the digraph by removing self-loops, transitive edges, and arrowheads (edges always point upward).',
          points: [
            'Maximal element: no element strictly above it (can be multiple). Greatest element: above ALL elements (unique if it exists).',
            'Minimal element: no element strictly below it. Least element: below ALL elements.',
            'Upper Bound / Least Upper Bound (Join, a ∨ b) and Lower Bound / Greatest Lower Bound (Meet, a ∧ b).'
          ]
        },
        {
          heading: 'Lattices & Special Posets',
          body: 'A poset in which every pair of elements has both a Join (LUB) and a Meet (GLB) is a Lattice.',
          points: [
            'Total Order (Chain): every two elements are comparable (a ⪯ b or b ⪯ a).',
            'Distributive Lattice: contains no sublattice isomorphic to M₃ (diamond) or N₅ (pentagon).',
            'Boolean Algebra: a finite, complemented, distributive lattice (size must be 2ⁿ).'
          ]
        }
      ],
      formulas: [
        { label: 'Divisibility Poset D_n', expression: 'D_n is Boolean iff n is square-free' },
        { label: 'Boolean Lattice Size', expression: '|L| = 2^k for some k ≥ 0' },
        { label: 'M₃ and N₅ Theorem', expression: 'Distributive ⇔ no M₃ or N₅ sublattice' }
      ],
      examTips: [
        'Every finite Total Order is a Distributive Lattice, though not necessarily complemented (unless size ≤ 2).',
        'To test if divisibility poset (D_n, |) is a Boolean Algebra, factorize n: if any prime has exponent ≥ 2 (like 12 = 2²·3), it is NOT complemented, hence NOT a Boolean algebra!'
      ],
      examples: [
        {
          title: 'Analyzing Divisibility Poset D₁₂',
          problem: 'For D₁₂ = {1, 2, 3, 4, 6, 12} under divisibility (|), find LUB(4, 6), GLB(4, 6), and check if D₁₂ is a Boolean algebra.',
          steps: [
            'In divisibility posets, LUB(a, b) = lcm(a, b) and GLB(a, b) = gcd(a, b).',
            'LUB(4, 6) = lcm(4, 6) = 12; GLB(4, 6) = gcd(4, 6) = 2.',
            'Check size: |D₁₂| = 6, which is not a power of 2 (and 12 = 2² · 3 is not square-free; element 2 has no complement).'
          ],
          answer: 'LUB = 12, GLB = 2; D₁₂ is a distributive lattice but NOT a Boolean algebra.'
        }
      ],
      quiz: [
        {
          id: 'po-q1',
          topicId: 'partially-ordering',
          question: 'For which value of n does the divisibility poset (D_n, |) form a Boolean Algebra?',
          options: ['n = 12', 'n = 18', 'n = 30', 'n = 24'],
          correctIndex: 2,
          explanation: 'D_n is a Boolean algebra iff n is square-free (product of distinct primes). 30 = 2 × 3 × 5 (square-free), giving 2³ = 8 elements.',
          difficulty: 'Exam Level',
          yearTag: 'UGC NET PYQ'
        },
        {
          id: 'po-q2',
          topicId: 'partially-ordering',
          question: 'Which pair of sublattices characterizes a NON-distributive lattice by Birkhoff’s theorem?',
          options: [
            'K₅ and K₃,₃',
            'M₃ (diamond) and N₅ (pentagon)',
            'C₄ and C₅',
            'B₂ and B₃'
          ],
          correctIndex: 1,
          explanation: 'A lattice is distributive if and only if it contains no sublattice isomorphic to the 5-element diamond M₃ or pentagon N₅.',
          difficulty: 'Moderate'
        },
        {
          id: 'po-q3',
          topicId: 'partially-ordering',
          question: 'In a Hasse diagram of a poset, which edges are omitted?',
          options: [
            'Only self-loops',
            'Only transitive edges',
            'Self-loops, transitive edges, and directional arrows',
            'All edges incident to the minimal elements'
          ],
          correctIndex: 2,
          explanation: 'A Hasse diagram removes reflexive self-loops, edges implied by transitivity, and replaces arrowheads with upward vertical orientation.',
          difficulty: 'Core'
        }
      ]
    }
  ]
};
