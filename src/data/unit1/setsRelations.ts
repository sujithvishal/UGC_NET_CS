import { Section } from '../../types/curriculum';

export const setsRelationsSection: Section = {
  id: 'u1-s2-sets',
  number: 2,
  title: 'Sets and Relations',
  shortTitle: 'Sets & Relations',
  description: 'Sets collect objects; relations describe connections between objects; equivalence relations form partitions; partial orders organise elements where some pairs may be incomparable.',
  topics: [
    {
      id: 'set-operations',
      title: 'Set Operations',
      summary: 'A set is a well-defined collection of distinct objects. Covers membership tests, set operations, cardinality, inclusion-exclusion, power sets, and Cartesian products.',
      readMinutes: 6,
      diagramType: 'set-venn',
      diagramCaption: 'Interactive Venn Diagram Explorer — toggle set operations (A∪B, A∩B, A−B, A⊕B, (A∪B)ᶜ) to inspect shaded regions.',
      concepts: [
        {
          heading: '2.1 Set Basics & Membership Tests',
          body: 'A set is a well-defined collection of distinct objects. If x belongs to A, write x ∈ A. If every element of A belongs to B, write A ⊆ B. A proper subset A ⊂ B also requires A ≠ B. To understand any set operation, test whether an arbitrary element x belongs to the result.',
          points: [
            'Each of n elements has two independent choices when forming a subset (include or exclude), giving |P(A)| = 2ⁿ subsets and 2ⁿ − 1 proper subsets.',
            'Core laws: commutative, associative, distributive, idempotent, identity, domination, complement, and absorption.',
            'De Morgan’s laws: (A ∪ B)′ = A′ ∩ B′ and (A ∩ B)′ = A′ ∪ B′.'
          ]
        },
        {
          heading: '2.3 Cardinality, Inclusion-Exclusion & Cartesian Products',
          body: '"At least one" means union; "Neither" means total minus union; "Only A" means |A| − |A ∩ B|; "Exactly one of A, B" means |A| + |B| − 2|A ∩ B|. For Cartesian products, A × B = {(a, b) : a ∈ A, b ∈ B}; ordered-pair order matters, so generally A × B ≠ B × A.'
        }
      ],
      tables: [
        {
          title: 'Key Set Terminology',
          headers: ['Term', 'Meaning'],
          rows: [
            ['Empty set ∅', 'No elements; subset of every set.'],
            ['Singleton', 'Exactly one element.'],
            ['Finite / infinite', 'Has finitely / infinitely many elements.'],
            ['Universal set U', 'All objects in the current discussion.'],
            ['Disjoint sets', 'A ∩ B = ∅.'],
            ['Power set P(A)', 'Set of all subsets of A (size 2ⁿ).']
          ]
        },
        {
          title: 'Set Operations',
          headers: ['Operation', 'Definition', 'Interpretation'],
          rows: [
            ['Union A ∪ B', '{x : x ∈ A or x ∈ B}', 'In either or both.'],
            ['Intersection A ∩ B', '{x : x ∈ A and x ∈ B}', 'Common elements.'],
            ['Difference A − B', '{x : x ∈ A and x ∉ B}', 'In A but not B.'],
            ['Complement A′', 'U − A', 'Outside A within U.'],
            ['Symmetric difference A △ B', '(A − B) ∪ (B − A)', 'In exactly one set (intersection removed from both sides).']
          ]
        }
      ],
      formulas: [
        { label: 'Power Set & Proper Subsets', expression: '|P(A)| = 2ⁿ ; proper subsets = 2ⁿ − 1' },
        { label: '2-Set Inclusion-Exclusion', expression: '|A ∪ B| = |A| + |B| − |A ∩ B|' },
        { label: '3-Set Inclusion-Exclusion', expression: '|A ∪ B ∪ C| = |A|+|B|+|C| − |A∩B| − |A∩C| − |B∩C| + |A∩B∩C|' },
        { label: 'Cartesian Product Size', expression: '|A × B| = |A||B| ; if |A| = n, |A × A| = n²' }
      ],
      examTips: [
        'For "Neither A nor B", compute Total − |A ∪ B|.',
        'In symmetric difference A △ B, elements in the intersection A ∩ B are excluded from both sides.'
      ],
      examples: [
        {
          title: 'Worked Example — Set Operations',
          problem: 'Let U = {1, 2, 3, 4, 5, 6}, A = {1, 2, 3, 4}, B = {3, 4, 5}. Find A ∪ B, A ∩ B, A − B, B − A, A′, and A △ B.',
          steps: [
            'A ∪ B = {1, 2, 3, 4, 5} (elements in either or both).',
            'A ∩ B = {3, 4} (common elements).',
            'A − B = {1, 2} and B − A = {5}.',
            'A′ = U − A = {5, 6}.',
            'A △ B = (A − B) ∪ (B − A) = {1, 2, 5}.'
          ],
          answer: 'A∪B={1,2,3,4,5}, A∩B={3,4}, A−B={1,2}, A′={5,6}, A△B={1,2,5}'
        },
        {
          title: 'Worked Example — Cardinality in a Group',
          problem: 'In a group of 60 students, 35 study Maths, 30 study CS, and 12 study both. How many study at least one, and how many study neither?',
          steps: [
            'At least one = |M ∪ C| = 35 + 30 − 12 = 53.',
            'Neither = Total − |M ∪ C| = 60 − 53 = 7.'
          ],
          answer: 'At least one = 53; Neither = 7.'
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
          explanation: 'Symmetric difference forms an abelian group where every set is its own inverse, so cancelling A yields B = C.',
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
      summary: 'A relation is a subset of A × B (or A × A). Covers ordered pairs, 0–1 matrix & digraph representations, and systematic checks for relation properties.',
      readMinutes: 6,
      diagramType: 'relation-matrix',
      diagramCaption: 'Interactive Relation Matrix & Digraph Analyzer — click matrix cells to toggle edges and test Reflexive, Symmetric, Antisymmetric, and Transitive properties live.',
      concepts: [
        {
          heading: '2.5 Relations and Representations',
          body: 'A relation from A to B is any subset R ⊆ A × B. A relation on A is a subset of A × A. If |A| = m and |B| = n, there are 2^(mn) relations from A to B. On an n-element set, A × A has n² pairs, each either selected or excluded, giving 2^(n²) total relations.',
          points: [
            'Represent a relation using ordered pairs, a 0–1 matrix M (where Mᵢⱼ = 1 iff (aᵢ, aⱼ) ∈ R), or a directed graph.',
            'For Boolean matrix multiplication, a relation is transitive when every 1 in the Boolean square M² is also a 1 in M (M² ≤ M).'
          ]
        },
        {
          heading: '2.6 Testing Relation Properties Systematically',
          body: 'For a relation R on A: reflexivity checks every diagonal pair (a, a); symmetry checks whether each arrow a → b has a reverse b → a; antisymmetry says two-way arrows are allowed only when a = b; transitivity checks whether a → b and b → c force a → c.'
        }
      ],
      tables: [
        {
          title: 'Properties of Relations & Quick Checks',
          headers: ['Property', 'Definition', 'Quick Matrix / Digraph Check'],
          rows: [
            ['Reflexive', 'aRa for every a ∈ A.', 'Every diagonal matrix entry is 1; all self-loops present.'],
            ['Irreflexive', 'No aRa holds.', 'Diagonal entries are all zero; no self-loops.'],
            ['Symmetric', 'aRb ⇒ bRa.', 'M = Mᵀ; every arrow has a reverse arrow.'],
            ['Antisymmetric', 'aRb and bRa ⇒ a = b.', 'No two-way arrows between distinct vertices.'],
            ['Transitive', 'aRb and bRc ⇒ aRc.', 'Every two-step path has a shortcut edge (M² ≤ M).']
          ]
        }
      ],
      formulas: [
        { label: 'Relations from A to B', expression: '2^(mn) where |A| = m, |B| = n' },
        { label: 'Relations on n-Element Set', expression: '2^(n²)' },
        { label: 'Boolean Transitivity Check', expression: 'M² ≤ M (Boolean matrix product)' }
      ],
      examTips: [
        'Common trap: Symmetric and antisymmetric are NOT opposites! A relation can be both (e.g., the identity/equality relation), neither, or one without the other.'
      ],
      examples: [
        {
          title: 'Worked Example — Counting Relations on A = {a, b, c}',
          problem: 'How many total binary relations exist on A = {a, b, c}?',
          steps: [
            '|A| = 3, so A × A has 3² = 9 ordered pairs.',
            'Every relation on A is any subset of those 9 pairs.',
            'Total number of relations = 2⁹ = 512 (counting all possible relations, not just equivalence or order relations).'
          ],
          answer: '512 relations'
        },
        {
          title: 'Worked Example — Testing aRb iff a ≤ b on Integers',
          problem: 'Check reflexivity, antisymmetry, and transitivity for a ≤ b on ℤ.',
          steps: [
            'Reflexive: a ≤ a holds for every integer.',
            'Antisymmetric: a ≤ b and b ≤ a imply a = b.',
            'Transitive: a ≤ b and b ≤ c imply a ≤ c.',
            'Every two integers are also comparable, so it is a total order.'
          ],
          answer: 'Reflexive, Antisymmetric, and Transitive (a Total Order).'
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
          explanation: 'Every pair is (a,a), so it is symmetric, antisymmetric, and transitive (not reflexive because (3,3) is missing).',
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
      summary: 'An equivalence relation is reflexive, symmetric, and transitive (RST). Its equivalence classes form a partition of the set.',
      readMinutes: 5,
      diagramType: 'relation-matrix',
      diagramCaption: 'Equivalence Partition Visualizer — inspect reflexive, symmetric, and transitive equivalence cliques.',
      concepts: [
        {
          heading: '2.7 Equivalence Relations, Classes & Partitions',
          body: 'An equivalence relation is Reflexive, Symmetric, and Transitive (RST). It groups elements into equivalence classes [a] = {b : bRa}. Equivalence classes are non-empty, pairwise disjoint (either identical or disjoint), and cover the original set; hence they form a partition.',
          points: [
            'Quotient set A/R: the set of all equivalence classes of A under R.',
            'Bell number Bₙ: counts the number of partitions of an n-element set, which equals the number of equivalence relations on that labelled set.'
          ]
        }
      ],
      formulas: [
        { label: 'Congruence Modulo n', expression: 'a ≡ b (mod n) ⇔ n divides (a − b)' },
        { label: 'Partition Correspondence', expression: '# Equivalence relations on n elements = Bell number Bₙ' }
      ],
      examTips: [
        'Memory key: Equivalence = RST (Reflexive, Symmetric, Transitive). Partial order = RAT (Reflexive, Antisymmetric, Transitive).'
      ],
      examples: [
        {
          title: 'Worked Example — Congruence Modulo 3 on Integers',
          problem: 'Define aRb when 3 divides (a − b) on ℤ. Describe the resulting equivalence classes.',
          steps: [
            'Reflexive: 3 divides a − a = 0. Symmetric: 3 | (a−b) ⇒ 3 | (b−a). Transitive: 3 | (a−b) and 3 | (b−c) ⇒ 3 | (a−c).',
            'Every integer belongs to exactly one class, determined by its remainder modulo 3:',
            '[0] = {..., −6, −3, 0, 3, 6, ...}',
            '[1] = {..., −5, −2, 1, 4, 7, ...}',
            '[2] = {..., −4, −1, 2, 5, 8, ...}'
          ],
          answer: 'Three disjoint classes [0], [1], and [2] partitioning ℤ.'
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
          explanation: 'Reflexivity, symmetry, and transitivity are preserved under set intersection (R ∩ S).',
          difficulty: 'Moderate'
        },
        {
          id: 'eqr-q3',
          topicId: 'equivalence-relations',
          question: 'What is the size of the quotient set ℤ / ≡ (mod 5)?',
          options: ['1', '4', '5', 'Infinite'],
          correctIndex: 2,
          explanation: 'Congruence modulo 5 partitions ℤ into 5 residue classes: [0], [1], [2], [3], [4].',
          difficulty: 'Core'
        }
      ]
    },
    {
      id: 'partially-ordering',
      title: 'Partially Ordering',
      summary: 'A partial order is reflexive, antisymmetric, and transitive (RAT). Covers posets, Hasse diagrams, bounds, LUB/GLB, lattices, chains, and antichains.',
      readMinutes: 6,
      diagramType: 'hasse-poset',
      diagramCaption: 'Interactive Hasse Diagram Explorer — click elements in Divisibility Poset D₁₂ to inspect bounds and comparability.',
      concepts: [
        {
          heading: '2.8 Partial Orders, Posets & Hasse Diagrams',
          body: 'A partial order is Reflexive, Antisymmetric, and Transitive (RAT). A set with a partial order is a poset. Not every pair must be comparable (unlike a total order, where every pair is comparable).',
          points: [
            'Hasse diagram: omit self-loops and transitive edges; draw only cover relations, placing smaller elements lower and larger elements higher.',
            'Lattice: a poset in which every pair has both a unique LUB (join) and a unique GLB (meet).',
            'In a subset lattice, join = union and meet = intersection. In a divisibility poset, join = LCM and meet = GCD when those values exist in the poset.',
            'A chain has every pair comparable; an antichain has no distinct comparable pair.'
          ]
        }
      ],
      tables: [
        {
          title: 'Poset Elements & Bounds Terminology',
          headers: ['Term', 'Meaning'],
          rows: [
            ['Minimal', 'No distinct element strictly below it; multiple possible.'],
            ['Maximal', 'No distinct element strictly above it; multiple possible.'],
            ['Least', 'Below every element; at most one.'],
            ['Greatest', 'Above every element; at most one.'],
            ['Upper bound', 'An element above every element in a chosen subset.'],
            ['Lower bound', 'An element below every element in a chosen subset.'],
            ['LUB / join', 'Smallest upper bound.'],
            ['GLB / meet', 'Largest lower bound.']
          ]
        }
      ],
      formulas: [
        { label: 'Subset Lattice Operations', expression: 'Join = A ∪ B ; Meet = A ∩ B' },
        { label: 'Divisibility Poset Operations', expression: 'Join = LCM(a, b) ; Meet = GCD(a, b)' }
      ],
      examTips: [
        'Memory: Minimal is not necessarily least; maximal is not necessarily greatest.',
        'If two elements like 3 and 4 in D₁₂ do not divide each other, they are incomparable—so the poset is not a chain.'
      ],
      examples: [
        {
          title: 'Worked Example — Divisors of 12 Under Divisibility',
          problem: 'Consider the positive divisors of 12 ordered by divisibility: {1, 2, 3, 4, 6, 12}. Identify least/greatest elements and comparability.',
          steps: [
            '1 divides every element, so 1 is the least element.',
            'Every element divides 12, so 12 is the greatest element.',
            'Check 3 and 4: neither divides the other, so 3 and 4 are incomparable.',
            'Because incomparable elements exist, {1, 2, 3, 4, 6, 12} is a poset, not a total order (chain).'
          ],
          answer: 'Least = 1, Greatest = 12; 3 and 4 are incomparable (not a chain).'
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
          explanation: 'A lattice is distributive iff it contains no sublattice isomorphic to M₃ or N₅.',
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
          explanation: 'A Hasse diagram omits self-loops and transitive edges and places larger elements higher without arrowheads.',
          difficulty: 'Core'
        }
      ]
    }
  ]
};
