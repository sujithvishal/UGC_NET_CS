import { Section } from '../../types/curriculum';

export const groupTheorySection: Section = {
  id: 'u1-s4-groups',
  number: 4,
  title: 'Group Theory & Algebraic Structures',
  shortTitle: 'Group Theory',
  description: 'Groups, subgroups, semigroups, quotient structures, homomorphisms, isomorphisms, automorphisms, rings, integral domains, fields, and coding/cryptography applications.',
  topics: [
    {
      id: 'groups',
      title: 'Groups',
      summary: 'Group axioms (closure, associativity, identity, inverse), abelian groups, order of elements & groups, and cyclic groups.',
      readMinutes: 6,
      diagramType: 'group-cayley',
      diagramCaption: 'Interactive Cayley Table Explorer — switch between ℤ₄, Klein-4 (V₄), and S₃ to verify closure, identity, inverses, and commutativity.',
      concepts: [
        {
          heading: 'Four Group Axioms',
          body: 'An algebraic system (G, ∗) is a Group if ∗ is a binary operation satisfying:',
          points: [
            'Closure: ∀a, b ∈ G, a ∗ b ∈ G.',
            'Associativity: (a ∗ b) ∗ c = a ∗ (b ∗ c).',
            'Identity: ∃e ∈ G such that a ∗ e = e ∗ a = a (unique).',
            'Inverse: ∀a ∈ G, ∃a⁻¹ ∈ G such that a ∗ a⁻¹ = a⁻¹ ∗ a = e (unique).'
          ]
        },
        {
          heading: 'Abelian & Cyclic Groups',
          body: 'A group is Abelian (commutative) if a ∗ b = b ∗ a for all a, b ∈ G (Cayley table is symmetric across main diagonal). A group G is Cyclic if G = ⟨a⟩ = {aⁿ | n ∈ ℤ} for some generator a.',
          points: [
            'Every cyclic group is Abelian (converse is false: Klein-4 group V₄ is Abelian but NOT cyclic).',
            'Number of generators of cyclic group ℤ_n is Euler’s totient φ(n).',
            'Every group of prime order p is cyclic (and hence Abelian).'
          ]
        }
      ],
      formulas: [
        { label: 'Inverse of Product', expression: '(a ∗ b)⁻¹ = b⁻¹ ∗ a⁻¹' },
        { label: 'Generators of ℤ_n', expression: 'φ(n) generators (coprime to n)' },
        { label: 'Order of a^k in ℤ_n', expression: 'ord(a^k) = n / gcd(n, k)' }
      ],
      examTips: [
        'Smallest non-Abelian group is S₃ (symmetric group on 3 symbols) of order 3! = 6.',
        'Smallest non-cyclic Abelian group is Klein-4 group V₄ ≅ ℤ₂ × ℤ₂ of order 4.'
      ],
      examples: [
        {
          title: 'Finding Generators & Element Orders in (ℤ₁₂, +)',
          problem: 'Find the number of generators of ℤ₁₂ and the order of element 8 in ℤ₁₂.',
          steps: [
            'Generators are elements k ∈ {0..11} with gcd(k, 12) = 1: {1, 5, 7, 11}.',
            'Count = φ(12) = 12(1 − 1/2)(1 − 1/3) = 4 generators.',
            'Order of 8 in ℤ₁₂: 12 / gcd(12, 8) = 12 / 4 = 3 (check: 8 + 8 + 8 = 24 ≡ 0 mod 12).'
          ],
          answer: '4 generators; ord(8) = 3'
        }
      ],
      quiz: [
        {
          id: 'grp-q1',
          topicId: 'groups',
          question: 'What is the order of the smallest non-Abelian group?',
          options: ['4', '5', '6', '8'],
          correctIndex: 2,
          explanation: 'Groups of order 1, 2, 3, 5 are cyclic (prime/trivial order), and order 4 groups (ℤ₄ and V₄) are Abelian. S₃ of order 6 is the smallest non-Abelian group.',
          difficulty: 'Core',
          yearTag: 'UGC NET PYQ'
        },
        {
          id: 'grp-q2',
          topicId: 'groups',
          question: 'How many generators does the cyclic group (ℤ₁₀, +₁₀) have?',
          options: ['2', '4', '5', '10'],
          correctIndex: 1,
          explanation: 'Generators of ℤ₁₀ are elements coprime to 10: {1, 3, 7, 9}, so φ(10) = 4.',
          difficulty: 'Core'
        },
        {
          id: 'grp-q3',
          topicId: 'groups',
          question: 'In a group G, if (a · b)² = a² · b² for all a, b ∈ G, then G MUST be:',
          options: ['Cyclic', 'Finite', 'Abelian', 'Simple'],
          correctIndex: 2,
          explanation: 'a·b·a·b = a·a·b·b ⇒ cancel a on left and b on right ⇒ b·a = a·b for all a, b ∈ G, so G is Abelian.',
          difficulty: 'Moderate'
        }
      ]
    },
    {
      id: 'subgroups',
      title: 'Subgroups',
      summary: 'Subgroup tests, cyclic subgroups, cosets, Lagrange’s Theorem, normal subgroups, and center of a group.',
      readMinutes: 6,
      diagramType: 'subgroup-cosets',
      diagramCaption: 'Subgroup Lattice & Coset Partitioner — inspect subgroup divisors of |G| and left/right cosets.',
      concepts: [
        {
          heading: 'Subgroup Criteria & Lagrange’s Theorem',
          body: 'A non-empty subset H ⊆ G is a subgroup (H ≤ G) iff ∀a, b ∈ H, a ∗ b⁻¹ ∈ H (One-Step Subgroup Test). For finite subsets, closure alone suffices!',
          points: [
            'Lagrange’s Theorem: If H is a subgroup of finite group G, then |H| divides |G|, and |G| = [G : H] · |H| where [G : H] is the number of distinct left (or right) cosets.',
            'Corollary: Order of every element a ∈ G divides |G|, and a^{|G|} = e.',
            'Converse of Lagrange’s Theorem is FALSE in general (e.g., A₄ has order 12, but NO subgroup of order 6).'
          ]
        },
        {
          heading: 'Normal Subgroups & Center Z(G)',
          body: 'H is a Normal Subgroup (H ◁ G) if gH = Hg for every g ∈ G (equivalently gHg⁻¹ = H). Every subgroup of an Abelian group is normal. The Center Z(G) = {z ∈ G | zg = gz ∀g ∈ G} is always a normal subgroup.'
        }
      ],
      formulas: [
        { label: "Lagrange's Theorem", expression: '|H| divides |G|' },
        { label: 'Subgroup Index', expression: '[G : H] = |G| / |H|' },
        { label: 'Subgroups of ℤ_n', expression: 'Exactly 1 subgroup for each divisor d | n' }
      ],
      examTips: [
        'If [G : H] = 2 (a subgroup has exactly half the elements of G), then H is ALWAYS a normal subgroup!',
        'Intersection of any collection of subgroups is ALWAYS a subgroup; union H₁ ∪ H₂ is a subgroup iff H₁ ⊆ H₂ or H₂ ⊆ H₁.'
      ],
      examples: [
        {
          title: 'Subgroups of Cyclic Group ℤ₁₈',
          problem: 'List all subgroups of (ℤ₁₈, +₁₈) and their orders.',
          steps: [
            'Divisors of 18 are 1, 2, 3, 6, 9, 18.',
            'For a cyclic group, there is a unique subgroup of each divisor order d, generated by ⟨18/d⟩.',
            'Order 1: {0}; Order 2: ⟨9⟩={0,9}; Order 3: ⟨6⟩={0,6,12}; Order 6: ⟨3⟩; Order 9: ⟨2⟩; Order 18: ⟨1⟩=ℤ₁₈.'
          ],
          answer: '6 subgroups corresponding to divisors {1, 2, 3, 6, 9, 18}.'
        }
      ],
      quiz: [
        {
          id: 'sub-q1',
          topicId: 'subgroups',
          question: 'Which group of order 12 is the classic counterexample showing the converse of Lagrange’s theorem is FALSE?',
          options: ['ℤ₁₂', 'D₆', 'A₄ (Alternating group on 4 elements)', 'ℤ₂ × ℤ₆'],
          correctIndex: 2,
          explanation: 'A₄ has order 4!/2 = 12, and 6 divides 12, yet A₄ has NO subgroup of order 6.',
          difficulty: 'Exam Level',
          yearTag: 'UGC NET PYQ'
        },
        {
          id: 'sub-q2',
          topicId: 'subgroups',
          question: 'The union H₁ ∪ H₂ of two subgroups H₁ and H₂ of group G is a subgroup of G if and only if:',
          options: [
            'H₁ ∩ H₂ = {e}',
            'H₁ ⊆ H₂ or H₂ ⊆ H₁',
            'Both H₁ and H₂ are normal',
            'G is Abelian'
          ],
          correctIndex: 1,
          explanation: 'If neither contains the other, pick x ∈ H₁\\H₂ and y ∈ H₂\\H₁; then x·y cannot lie in H₁ ∪ H₂, violating closure.',
          difficulty: 'Moderate'
        },
        {
          id: 'sub-q3',
          topicId: 'subgroups',
          question: 'Any subgroup H of a group G with index [G : H] = 2 is always:',
          options: ['Cyclic', 'Trivial', 'Normal', 'Abelian'],
          correctIndex: 2,
          explanation: 'With index 2, the two left cosets are H and G\\H, and the two right cosets are also H and G\\H, forcing gH = Hg for all g.',
          difficulty: 'Core'
        }
      ]
    },
    {
      id: 'semi-groups',
      title: 'Semi Groups',
      summary: 'Groupoids, Semigroups, Monoids, Subsemigroups, free monoids in formal languages (Σ*), and idempotent elements.',
      readMinutes: 5,
      diagramType: 'group-cayley',
      diagramCaption: 'Algebraic Hierarchy Explorer — compare Closure, Associativity, Identity, and Inverse across Groupoid → Semigroup → Monoid → Group.',
      concepts: [
        {
          heading: 'Hierarchy of Algebraic Structures',
          body: 'Algebraic structures are classified strictly by which axioms their binary operation satisfies:',
          points: [
            'Groupoid (Magma): Closure only.',
            'Semigroup: Closure + Associativity.',
            'Monoid: Closure + Associativity + Identity element.',
            'Group: Monoid + Inverse for every element.'
          ]
        },
        {
          heading: 'CS Connection: Strings & Free Monoids',
          body: 'The set Σ* of all finite strings over alphabet Σ under string concatenation forms a Monoid with empty string ε as the identity. Removing ε yields Σ⁺, which is a Semigroup (no identity).'
        }
      ],
      formulas: [
        { label: 'String Monoid', expression: '(Σ*, ·, ε) is a Monoid' },
        { label: 'String Semigroup', expression: '(Σ⁺, ·) is a Semigroup without identity' },
        { label: 'Natural Numbers', expression: '(ℕ₊, +) Semigroup; (ℕ₀, +, 0) Monoid' }
      ],
      examTips: [
        'In a semigroup/monoid, an element a is idempotent if a ∗ a = a. A group has ONLY ONE idempotent (the identity e), whereas a monoid can have many!',
        'Watch out for subtraction (−) on ℤ: it is closed, NOT associative, so (ℤ, −) is a groupoid, NOT a semigroup.'
      ],
      examples: [
        {
          title: 'Classifying (ℤ, ∗) with a ∗ b = a + b − ab',
          problem: 'Determine whether (ℤ, ∗) where a ∗ b = a + b − ab is a groupoid, semigroup, monoid, or group.',
          steps: [
            'Closure: a + b − ab ∈ ℤ for all a, b ∈ ℤ.',
            'Associativity: (a∗b)∗c = (a+b−ab)+c−(a+b−ab)c = a+b+c−ab−ac−bc+abc = a∗(b∗c). Holds!',
            'Identity: a ∗ e = a ⇒ a + e − ae = a ⇒ e(1 − a) = 0 ⇒ e = 0. Holds!',
            'Inverse: a ∗ b = 0 ⇒ a + b − ab = 0 ⇒ b = a/(a − 1), which is NOT an integer for a = 2.'
          ],
          answer: 'Monoid (not a Group).'
        }
      ],
      quiz: [
        {
          id: 'semi-q1',
          topicId: 'semi-groups',
          question: 'Which algebraic structure is formed by (Σ⁺, ·), the set of all non-empty strings over alphabet Σ under concatenation?',
          options: ['Groupoid only', 'Semigroup (not a monoid)', 'Monoid', 'Abelian Group'],
          correctIndex: 1,
          explanation: 'Concatenation is closed and associative on Σ⁺, but since empty string ε ∉ Σ⁺, there is no identity element—making it a Semigroup.',
          difficulty: 'Core'
        },
        {
          id: 'semi-q2',
          topicId: 'semi-groups',
          question: 'How many idempotent elements (x ∗ x = x) can exist in a Group vs a Monoid?',
          options: [
            'At most 1 in both',
            'Exactly 1 in a Group; possibly multiple in a Monoid',
            'None in a Group; exactly 1 in a Monoid',
            'Multiple in both'
          ],
          correctIndex: 1,
          explanation: 'In a group, x·x = x ⇒ x = e by multiplying by x⁻¹. In a monoid like (𝒫(S), ∪), every element is idempotent!',
          difficulty: 'Moderate'
        },
        {
          id: 'semi-q3',
          topicId: 'semi-groups',
          question: 'Let ∗ be defined on ℤ by x ∗ y = x + y + 1. What is the identity element of this monoid?',
          options: ['0', '1', '−1', 'No identity exists'],
          correctIndex: 2,
          explanation: 'We need x ∗ e = x ⇒ x + e + 1 = x ⇒ e = −1.',
          difficulty: 'Core'
        }
      ]
    },
    {
      id: 'product-quotients',
      title: 'Product and Quotients of Algebraic Structures',
      summary: 'Direct product G × H, order of elements in direct products, Quotient group G/N, and congruence relations.',
      readMinutes: 6,
      diagramType: 'subgroup-cosets',
      diagramCaption: 'Direct Product & Quotient Group Visualizer — explore G/N coset collapse and ℤ_m × ℤ_n element orders.',
      concepts: [
        {
          heading: 'Direct Product of Groups',
          body: 'Given groups (G, ∗) and (H, ∘), the direct product G × H has operation (g₁, h₁) · (g₂, h₂) = (g₁ ∗ g₂, h₁ ∘ h₂) and order |G| · |H|.',
          points: [
            'Order of element (g, h) in G × H is lcm(ord(g), ord(h)).',
            'Crucial Theorem: ℤ_m × ℤ_n is cyclic (isomorphic to ℤ_{mn}) IF AND ONLY IF gcd(m, n) = 1.'
          ]
        },
        {
          heading: 'Quotient (Factor) Groups G / N',
          body: 'When N is a Normal Subgroup of G (N ◁ G), the set of cosets G/N = {gN | g ∈ G} forms a group under coset multiplication (aN)(bN) = (ab)N, with order |G/N| = |G| / |N| and identity N.'
        }
      ],
      formulas: [
        { label: 'Product Element Order', expression: 'ord(g, h) = lcm(ord(g), ord(h))' },
        { label: 'Chinese Remainder Iso', expression: 'ℤ_m × ℤ_n ≅ ℤ_{mn} ⇔ gcd(m, n) = 1' },
        { label: 'Quotient Group Order', expression: '|G / N| = |G| / |N|' }
      ],
      examTips: [
        'Is ℤ₂ × ℤ₃ cyclic? Yes, gcd(2,3) = 1, so ℤ₂ × ℤ₃ ≅ ℤ₆.',
        'Is ℤ₂ × ℤ₂ cyclic? No, gcd(2,2) = 2 ≠ 1; every non-identity element has order lcm(2,2) = 2.'
      ],
      examples: [
        {
          title: 'Element Order in ℤ₄ × ℤ₆',
          problem: 'Find the order of (2, 2) in ℤ₄ × ℤ₆ and determine whether ℤ₄ × ℤ₆ is cyclic.',
          steps: [
            'In ℤ₄, ord(2) = 4 / gcd(4, 2) = 2.',
            'In ℤ₆, ord(2) = 6 / gcd(6, 2) = 3.',
            'Order of (2, 2) = lcm(2, 3) = 6.',
            'Since gcd(4, 6) = 2 ≠ 1, ℤ₄ × ℤ₆ is NOT cyclic (max element order is lcm(4,6) = 12 < 24).'
          ],
          answer: 'ord(2, 2) = 6; ℤ₄ × ℤ₆ is not cyclic.'
        }
      ],
      quiz: [
        {
          id: 'pq-grp-q1',
          topicId: 'product-quotients',
          question: 'Which of the following direct products is isomorphic to ℤ₁₂?',
          options: ['ℤ₂ × ℤ₆', 'ℤ₃ × ℤ₄', 'ℤ₂ × ℤ₂ × ℤ₃', 'None of these'],
          correctIndex: 1,
          explanation: 'ℤ_m × ℤ_n ≅ ℤ_{mn} iff gcd(m, n) = 1. Here gcd(3, 4) = 1, so ℤ₃ × ℤ₄ ≅ ℤ₁₂.',
          difficulty: 'Core',
          yearTag: 'UGC NET PYQ'
        },
        {
          id: 'pq-grp-q2',
          topicId: 'product-quotients',
          question: 'What is the maximum possible order of any element in ℤ₄ × ℤ₆?',
          options: ['6', '10', '12', '24'],
          correctIndex: 2,
          explanation: 'Maximum order is lcm(4, 6) = 12 (for instance, element (1, 1) has order lcm(4, 6) = 12).',
          difficulty: 'Moderate'
        },
        {
          id: 'pq-grp-q3',
          topicId: 'product-quotients',
          question: 'The quotient structure G / H is guaranteed to be a well-defined group if and only if H is:',
          options: ['Abelian', 'Cyclic', 'A Normal Subgroup of G', 'Finite'],
          correctIndex: 2,
          explanation: 'Coset multiplication (aH)(bH) = (ab)H is independent of coset representatives iff H is a normal subgroup of G.',
          difficulty: 'Core'
        }
      ]
    },
    {
      id: 'isomorphism',
      title: 'Isomorphism',
      summary: 'Bijective homomorphisms, structural invariants (order, commutativity, cyclicity, subgroup lattice), and Cayley’s Theorem.',
      readMinutes: 5,
      diagramType: 'homomorphism-map',
      diagramCaption: 'Isomorphism & Homomorphism Mapping Visualizer — observe structure preservation f(a ∗ b) = f(a) ∘ f(b).',
      concepts: [
        {
          heading: 'Group Isomorphism (G ≅ H)',
          body: 'A mapping f: G → H is an Isomorphism if it is BOTH a homomorphism (f(a ∗ b) = f(a) ∘ f(b)) AND a bijection (1-to-1 and onto). Isomorphic groups are algebraically identical.',
          points: [
            'Isomorphism preserves: Group order |G|, Abelian property, Cyclicity, element orders (ord(f(a)) = ord(a)), and number of subgroups of each order.',
            'Cayley’s Theorem: Every group G is isomorphic to a subgroup of a permutation (symmetric) group.'
          ]
        },
        {
          heading: 'Classifying Groups of Small Order',
          body: 'Up to isomorphism: order 1, 2, 3, 5, 7 have 1 group (cyclic); order 4 has 2 Abelian groups (ℤ₄, ℤ₂×ℤ₂); order 6 has 2 groups (ℤ₆ and S₃).'
        }
      ],
      formulas: [
        { label: 'Classic Real Iso', expression: '(ℝ, +) ≅ (ℝ⁺, ×) via f(x) = e^x' },
        { label: 'Cayley Theorem', expression: 'G ≅ Subgroup of Sym(G)' },
        { label: 'Cyclic Classification', expression: 'Every infinite cyclic group ≅ (ℤ, +)' }
      ],
      examTips: [
        'To quickly prove two finite groups are NOT isomorphic, compare: (1) order, (2) Abelian vs non-Abelian, or (3) count elements of order 2.',
        '(ℚ, +) and (ℚ*, ×) are NOT isomorphic because (ℚ*, ×) has element −1 of order 2, whereas (ℚ, +) has no non-zero element of finite order!'
      ],
      examples: [
        {
          title: 'Testing Isomorphism between (ℝ, +) and (ℝ⁺, ×)',
          problem: 'Show f: (ℝ, +) → (ℝ⁺, ×) defined by f(x) = 2^x is an isomorphism.',
          steps: [
            'Homomorphism: f(x + y) = 2^{x+y} = 2^x · 2^y = f(x) · f(y).',
            'Injective: 2^x = 2^y ⇒ x = y.',
            'Surjective: For any y ∈ ℝ⁺, x = log₂(y) ∈ ℝ maps to 2^{log₂ y} = y.'
          ],
          answer: 'Bijective homomorphism ⇒ (ℝ, +) ≅ (ℝ⁺, ×).'
        }
      ],
      quiz: [
        {
          id: 'iso-q1',
          topicId: 'isomorphism',
          question: 'By Cayley’s Theorem, every finite group of order n is isomorphic to a subgroup of:',
          options: ['ℤ_n', 'The symmetric group S_n', 'The alternating group A_n', 'GL(n, ℝ)'],
          correctIndex: 1,
          explanation: 'Cayley’s theorem embeds any group G of order n into the group of permutations of G itself, which is isomorphic to S_n.',
          difficulty: 'Core'
        },
        {
          id: 'iso-q2',
          topicId: 'isomorphism',
          question: 'How many non-isomorphic groups of order 6 exist?',
          options: ['1', '2', '3', '6'],
          correctIndex: 1,
          explanation: 'Up to isomorphism, there are exactly 2 groups of order 6: cyclic Abelian ℤ₆ and non-Abelian S₃ (≅ D₃).',
          difficulty: 'Moderate'
        },
        {
          id: 'iso-q3',
          topicId: 'isomorphism',
          question: 'Why is (ℤ, +) NOT isomorphic to (ℚ, +)?',
          options: [
            'They have different cardinalities',
            'ℤ is cyclic while ℚ is not cyclic',
            'ℚ is non-Abelian',
            'ℤ has no identity element'
          ],
          correctIndex: 1,
          explanation: 'Both are countably infinite Abelian groups, but ℤ = ⟨1⟩ is cyclic whereas in ℚ no single fraction generates all rational numbers.',
          difficulty: 'Exam Level'
        }
      ]
    },
    {
      id: 'homomorphism',
      title: 'Homomorphism',
      summary: 'Homomorphism properties, Kernel ker(f), Image im(f), First Isomorphism Theorem (G / ker(f) ≅ im(f)), and counting homomorphisms.',
      readMinutes: 6,
      diagramType: 'homomorphism-map',
      diagramCaption: 'Kernel Collapse & First Isomorphism Theorem — see how ker(f) collapses to identity e_H while G/ker(f) mirrors im(f).',
      concepts: [
        {
          heading: 'Kernel & Image',
          body: 'A function f: G → H satisfying f(a ∗ b) = f(a) ∘ f(b) is a Group Homomorphism.',
          points: [
            'f(e_G) = e_H and f(a⁻¹) = f(a)⁻¹.',
            'Kernel: ker(f) = {g ∈ G | f(g) = e_H} is ALWAYS a Normal Subgroup of G.',
            'f is injective (1-to-1) IF AND ONLY IF ker(f) = {e_G}.'
          ]
        },
        {
          heading: 'Fundamental (First) Isomorphism Theorem',
          body: 'If f: G → H is a group homomorphism, then G / ker(f) ≅ im(f). In particular, if f is onto H, then G / ker(f) ≅ H.'
        }
      ],
      formulas: [
        { label: 'First Isomorphism Thm', expression: 'G / ker(f) ≅ im(f)' },
        { label: 'Homomorphisms ℤ_m → ℤ_n', expression: 'Exactly gcd(m, n) homomorphisms' },
        { label: 'Image Element Order', expression: 'ord(f(a)) divides ord(a)' }
      ],
      examTips: [
        'UGC NET Formula Shortcut: The number of group homomorphisms from ℤ_m to ℤ_n is ALWAYS gcd(m, n)!',
        'For any homomorphism f: G → H between finite groups, |im(f)| must divide BOTH |G| and |H|.'
      ],
      examples: [
        {
          title: 'Counting Homomorphisms from ℤ₁₂ to ℤ₁₈',
          problem: 'How many group homomorphisms exist from ℤ₁₂ to ℤ₁₈?',
          steps: [
            'A homomorphism f: ℤ₁₂ → ℤ₁₈ is completely determined by f(1) = k ∈ ℤ₁₈.',
            'Since 12 · 1 = 0 in ℤ₁₂, we need 12k ≡ 0 (mod 18), i.e., ord(k) divides 12 and divides 18.',
            'Thus ord(k) divides gcd(12, 18) = 6.',
            'Formula: exactly gcd(12, 18) = 6 homomorphisms.'
          ],
          answer: '6 homomorphisms'
        }
      ],
      quiz: [
        {
          id: 'hom-q1',
          topicId: 'homomorphism',
          question: 'How many group homomorphisms exist from (ℤ₁₀, +₁₀) to (ℤ₁₅, +₁₅)?',
          options: ['1', '3', '5', '10'],
          correctIndex: 2,
          explanation: 'The number of group homomorphisms from ℤ_m to ℤ_n is gcd(m, n) = gcd(10, 15) = 5.',
          difficulty: 'Core',
          yearTag: 'UGC NET PYQ'
        },
        {
          id: 'hom-q2',
          topicId: 'homomorphism',
          question: 'A group homomorphism f: G → H is injective (one-to-one) if and only if:',
          options: [
            'im(f) = H',
            'ker(f) = G',
            'ker(f) = {e_G}',
            'G is Abelian'
          ],
          correctIndex: 2,
          explanation: 'f(a) = f(b) ⇔ f(a·b⁻¹) = e_H ⇔ a·b⁻¹ ∈ ker(f). Thus a = b holds iff ker(f) contains only the identity e_G.',
          difficulty: 'Core'
        },
        {
          id: 'hom-q3',
          topicId: 'homomorphism',
          question: 'Consider det: GL(n, ℝ) → ℝ*. What is the kernel of the determinant homomorphism?',
          options: [
            'Diagonal matrices',
            'Symmetric matrices',
            'SL(n, ℝ) (matrices with determinant 1)',
            'Zero matrix'
          ],
          correctIndex: 2,
          explanation: 'Identity of (ℝ*, ×) is 1. Thus ker(det) = {A ∈ GL(n, ℝ) | det(A) = 1} = SL(n, ℝ).',
          difficulty: 'Moderate'
        }
      ]
    },
    {
      id: 'automorphism',
      title: 'Automorphism',
      summary: 'Automorphism group Aut(G), Inner Automorphisms Inn(G), Outer Automorphisms, and Aut(ℤ_n) ≅ U(n).',
      readMinutes: 5,
      diagramType: 'homomorphism-map',
      diagramCaption: 'Automorphism Symmetry Mapping — inspect self-isomorphisms f: G → G and generator permutations.',
      concepts: [
        {
          heading: 'Automorphisms & Aut(G)',
          body: 'An Automorphism of a group G is an isomorphism from G onto itself (f: G → G). Under function composition, all automorphisms of G form a group Aut(G).',
          points: [
            'For cyclic group ℤ_n, any automorphism maps generator 1 to another generator k (with gcd(k, n) = 1). Thus Aut(ℤ_n) ≅ U(n) and |Aut(ℤ_n)| = φ(n).',
            'For infinite cyclic group ℤ, only ±1 are generators, so Aut(ℤ) ≅ ℤ₂.'
          ]
        },
        {
          heading: 'Inner Automorphisms Inn(G)',
          body: 'For fixed g ∈ G, conjugation φ_g(x) = g · x · g⁻¹ is an Inner Automorphism. Inn(G) is a normal subgroup of Aut(G), and Inn(G) ≅ G / Z(G) where Z(G) is the center of G.'
        }
      ],
      formulas: [
        { label: 'Automorphisms of ℤ_n', expression: '|Aut(ℤ_n)| = φ(n)' },
        { label: 'Inner Auto Group', expression: 'Inn(G) ≅ G / Z(G)' },
        { label: 'Abelian Inn(G)', expression: 'G Abelian ⇒ Inn(G) = {id}' }
      ],
      examTips: [
        'For any Abelian group, conjugation gxg⁻¹ = x, so the ONLY inner automorphism is the identity map!',
        '|Aut(ℤ₇)| = φ(7) = 6; |Aut(ℤ₈)| = φ(8) = 4 (specifically ℤ₂ × ℤ₂).'
      ],
      examples: [
        {
          title: 'Finding |Aut(ℤ₁₂)| and |Inn(S₃)|',
          problem: 'Compute the order of Aut(ℤ₁₂) and Inn(S₃).',
          steps: [
            '|Aut(ℤ₁₂)| = φ(12) = 12(1 − 1/2)(1 − 1/3) = 4.',
            'For S₃, the center Z(S₃) = {e} (trivial).',
            'Since Inn(S₃) ≅ S₃ / Z(S₃), |Inn(S₃)| = 6 / 1 = 6.'
          ],
          answer: '|Aut(ℤ₁₂)| = 4; |Inn(S₃)| = 6.'
        }
      ],
      quiz: [
        {
          id: 'aut-q1',
          topicId: 'automorphism',
          question: 'What is the order of the automorphism group Aut(ℤ₁₅)?',
          options: ['4', '8', '14', '15'],
          correctIndex: 1,
          explanation: '|Aut(ℤ₁₅)| = φ(15) = φ(3)·φ(5) = 2 × 4 = 8.',
          difficulty: 'Core'
        },
        {
          id: 'aut-q2',
          topicId: 'automorphism',
          question: 'If G is a non-trivial Abelian group, then the inner automorphism group Inn(G) is isomorphic to:',
          options: ['G', 'Aut(G)', 'The trivial group {e}', 'ℤ₂'],
          correctIndex: 2,
          explanation: 'In an Abelian group, Z(G) = G, so Inn(G) ≅ G / Z(G) = G / G ≅ {e}.',
          difficulty: 'Moderate'
        },
        {
          id: 'aut-q3',
          topicId: 'automorphism',
          question: 'Which statement is ALWAYS true about Inn(G) inside Aut(G)?',
          options: [
            'Inn(G) = Aut(G)',
            'Inn(G) is a normal subgroup of Aut(G)',
            'Inn(G) is always cyclic',
            '|Inn(G)| = |G|'
          ],
          correctIndex: 1,
          explanation: 'For any f ∈ Aut(G) and conjugation φ_g ∈ Inn(G), f ∘ φ_g ∘ f⁻¹ = φ_{f(g)} ∈ Inn(G), proving Inn(G) ◁ Aut(G).',
          difficulty: 'Exam Level'
        }
      ]
    },
    {
      id: 'rings',
      title: 'Rings',
      summary: 'Ring axioms (R, +, ·), commutative rings, rings with unity, zero divisors, units, subrings, and ideals.',
      readMinutes: 6,
      diagramType: 'rings-fields',
      diagramCaption: 'Ring & Field Axiom Tower — inspect how (R, +, ·) gains Unity, No Zero Divisors, and Multiplicative Inverses.',
      concepts: [
        {
          heading: 'Ring Axioms',
          body: 'A Ring (R, +, ·) has two binary operations:',
          points: [
            '(R, +) is an Abelian Group (identity 0).',
            '(R, ·) is a Semigroup (closed and associative).',
            'Multiplication distributes over addition (both left and right): a(b + c) = ab + ac and (a + b)c = ac + bc.'
          ]
        },
        {
          heading: 'Zero Divisors, Units & Ideals',
          body: 'Non-zero elements a, b ∈ R are Zero Divisors if a · b = 0 (e.g., 2 · 3 ≡ 0 mod 6 in ℤ₆). An element u ∈ R (with unity 1) is a Unit if it has a multiplicative inverse u⁻¹ ∈ R. An Ideal I is an additive subgroup closed under multiplication from ALL of R (rI ⊆ I, Ir ⊆ I).'
        }
      ],
      formulas: [
        { label: 'Zero Divisors in ℤ_n', expression: 'a ≠ 0 is zero divisor iff gcd(a, n) > 1' },
        { label: 'Units in ℤ_n', expression: 'a is a unit iff gcd(a, n) = 1 (count = φ(n))' },
        { label: '2×2 Matrices M₂(ℝ)', expression: 'Non-commutative ring with unity & zero divisors' }
      ],
      examTips: [
        'In ℤ_n, every non-zero element is EITHER a unit (gcd(a,n) = 1) OR a zero divisor (gcd(a,n) > 1)!',
        'An ideal is to a Ring what a Normal Subgroup is to a Group—it lets us form the quotient ring R/I.'
      ],
      examples: [
        {
          title: 'Units and Zero Divisors in ℤ₁₀',
          problem: 'Classify all non-zero elements of the ring (ℤ₁₀, +₁₀, ×₁₀) into units and zero divisors.',
          steps: [
            'Units (coprime to 10): {1, 3, 7, 9} — check: 3×7 = 21 ≡ 1, 9×9 = 81 ≡ 1.',
            'Zero divisors (gcd(a, 10) > 1): {2, 4, 5, 6, 8} — check: 2×5 = 10 ≡ 0, 4×5 = 20 ≡ 0.'
          ],
          answer: 'Units: {1, 3, 7, 9}; Zero Divisors: {2, 4, 5, 6, 8}.'
        }
      ],
      quiz: [
        {
          id: 'rng-q1',
          topicId: 'rings',
          question: 'How many zero divisors exist in the ring (ℤ₁₂, +₁₂, ×₁₂)?',
          options: ['4', '5', '7', '8'],
          correctIndex: 2,
          explanation: 'Non-zero elements = 11. Units = φ(12) = 4 ({1, 5, 7, 11}). Remaining 11 − 4 = 7 elements ({2,3,4,6,8,9,10}) are zero divisors.',
          difficulty: 'Moderate'
        },
        {
          id: 'rng-q2',
          topicId: 'rings',
          question: 'Which of the following is a commutative ring WITHOUT unity?',
          options: ['(ℤ, +, ·)', '(2ℤ, +, ·) (even integers)', '(ℤ₆, +₆, ×₆)', '(M₂(ℝ), +, ·)'],
          correctIndex: 1,
          explanation: 'Even integers 2ℤ are closed under + and ·, commutative, and associative, but 1 ∉ 2ℤ so there is no multiplicative identity.',
          difficulty: 'Core'
        },
        {
          id: 'rng-q3',
          topicId: 'rings',
          question: 'In a ring R with unity 1, if an element u is a unit, can u also be a zero divisor?',
          options: [
            'Yes, in non-commutative rings',
            'Yes, when characteristic is prime',
            'Never',
            'Only in ℤ_n when n is composite'
          ],
          correctIndex: 2,
          explanation: 'If u is a unit and u·b = 0, multiplying by u⁻¹ gives b = u⁻¹(0) = 0. Thus no unit can ever be a zero divisor.',
          difficulty: 'Moderate'
        }
      ]
    },
    {
      id: 'integral-domains',
      title: 'Integral Domains',
      summary: 'Commutative rings with unity and no zero divisors, cancellation law equivalence, characteristic of a domain, and finite domain theorem.',
      readMinutes: 5,
      diagramType: 'rings-fields',
      diagramCaption: 'Integral Domain & Cancellation Law Explorer — compare ℤ_p vs ℤ_n (composite).',
      concepts: [
        {
          heading: 'Definition & Cancellation Property',
          body: 'An Integral Domain (D, +, ·) is a Commutative Ring with Unity (1 ≠ 0) that has NO zero divisors (i.e., a·b = 0 ⇒ a = 0 or b = 0).',
          points: [
            'A commutative ring with unity is an Integral Domain iff the Cancellation Law holds: a·b = a·c (with a ≠ 0) ⇒ b = c.',
            'Classic examples: (ℤ, +, ·), Gaussian integers ℤ[i], polynomial ring F[x] over a field, and (ℤ_p, +_p, ×_p) when p is prime.'
          ]
        },
        {
          heading: 'Characteristic & Wedderburn/Finite Theorem',
          body: 'The characteristic of an integral domain is either 0 (like ℤ, ℝ) or a prime number p (like ℤ_p). Every finite integral domain is a Field!'
        }
      ],
      formulas: [
        { label: 'ℤ_n Integral Domain Condition', expression: 'ℤ_n is an Integral Domain ⇔ n is Prime' },
        { label: 'Finite Domain Theorem', expression: 'Every Finite Integral Domain is a Field' },
        { label: 'Characteristic of Domain', expression: 'char(D) = 0 or prime p' }
      ],
      examTips: [
        'Every Field is an Integral Domain, and every FINITE Integral Domain is a Field. (Infinite counterexample: ℤ is an Integral Domain that is NOT a Field because 2⁻¹ = 1/2 ∉ ℤ.)',
        'ℤ_n is an integral domain iff n is prime iff ℤ_n is a field.'
      ],
      examples: [
        {
          title: 'Checking Integral Domain Axioms on ℤ₁₁ vs ℤ₁₂',
          problem: 'Which of ℤ₁₁ and ℤ₁₂ is an integral domain?',
          steps: [
            'In ℤ₁₂, 3 × 4 = 12 ≡ 0 (mod 12) with 3 ≠ 0 and 4 ≠ 0, so zero divisors exist → NOT an integral domain.',
            'Since 11 is prime, gcd(a, 11) = 1 for all 1 ≤ a ≤ 10, so no zero divisors exist → ℤ₁₁ IS an integral domain (and a field).'
          ],
          answer: 'ℤ₁₁ is an integral domain; ℤ₁₂ is not.'
        }
      ],
      quiz: [
        {
          id: 'id-q1',
          topicId: 'integral-domains',
          question: 'Which of the following is an Integral Domain that is NOT a Field?',
          options: ['(ℚ, +, ·)', '(ℤ₅, +₅, ×₅)', '(ℤ, +, ·)', '(ℤ₆, +₆, ×₆)'],
          correctIndex: 2,
          explanation: 'ℤ is a commutative ring with unity 1 and no zero divisors (Integral Domain), but integers ≠ ±1 lack multiplicative inverses in ℤ (not a Field).',
          difficulty: 'Core',
          yearTag: 'UGC NET PYQ'
        },
        {
          id: 'id-q2',
          topicId: 'integral-domains',
          question: 'What are the only possible values for the characteristic of an Integral Domain?',
          options: ['0 or 1', '0 or any prime p', 'Any positive integer', 'Only prime numbers'],
          correctIndex: 1,
          explanation: 'If char(D) = n > 0 were composite n = a·b, then (a·1)(b·1) = n·1 = 0 would create zero divisors, contradiction. So char(D) is 0 or prime.',
          difficulty: 'Moderate'
        },
        {
          id: 'id-q3',
          topicId: 'integral-domains',
          question: 'For which value of n is (ℤ_n, +_n, ×_n) an Integral Domain?',
          options: ['n = 9', 'n = 15', 'n = 17', 'n = 21'],
          correctIndex: 2,
          explanation: 'ℤ_n is an integral domain iff n is prime. Among the choices, only 17 is prime.',
          difficulty: 'Core'
        }
      ]
    },
    {
      id: 'fields',
      title: 'Fields',
      summary: 'Field axioms, Finite Galois Fields GF(p^n), prime subfields, maximal vs prime ideals, and polynomial extension fields.',
      readMinutes: 6,
      diagramType: 'rings-fields',
      diagramCaption: 'Galois Field GF(p^n) & Ideal Quotient Visualizer — explore field extensions and multiplicative groups.',
      concepts: [
        {
          heading: 'Field Definition & Axioms',
          body: 'A Field (F, +, ·) is a Commutative Ring with Unity (1 ≠ 0) in which EVERY non-zero element has a multiplicative inverse (i.e., (F\\{0}, ·) is an Abelian group).',
          points: [
            'Classic infinite fields: ℚ, ℝ, ℂ.',
            'Finite Fields (Galois Fields): A finite field of order q exists IF AND ONLY IF q = pⁿ for some prime p and integer n ≥ 1, written GF(pⁿ).',
            'Quotient ring R/I is an Integral Domain iff I is a Prime Ideal; R/I is a Field iff I is a Maximal Ideal.'
          ]
        },
        {
          heading: 'Constructing GF(pⁿ)',
          body: 'When n = 1, GF(p) ≅ ℤ_p. When n > 1 (such as GF(2⁸) used in AES encryption!), GF(pⁿ) is NOT ℤ_{pⁿ}; instead it is constructed as ℤ_p[x] / ⟨f(x)⟩ where f(x) is an irreducible polynomial of degree n over ℤ_p.'
        }
      ],
      formulas: [
        { label: 'Finite Field Order', expression: '|F| = p^n (p prime, n ≥ 1)' },
        { label: 'Multiplicative Group', expression: '(GF(q)*, ·) is cyclic of order q − 1' },
        { label: 'Maximal Ideal Criterion', expression: 'R/M is a Field ⇔ M is Maximal Ideal' }
      ],
      examTips: [
        'Can a finite field have 6, 10, 12, or 15 elements? NO! Only prime powers pⁿ (2, 3, 4, 5, 7, 8, 9, 11, 13, 16, 25, 27...).',
        'GF(4) is NOT ℤ₄ (since ℤ₄ has zero divisor 2×2=0); GF(4) is constructed via ℤ₂[x]/⟨x² + x + 1⟩.'
      ],
      examples: [
        {
          title: 'Testing Valid Finite Field Orders',
          problem: 'Which of the numbers 12, 16, 24, 27, 30 can be the order of a finite field?',
          steps: [
            '12 = 2² × 3 (two distinct primes → NO)',
            '16 = 2⁴ (prime power → YES, GF(2⁴))',
            '24 = 2³ × 3 (NO)',
            '27 = 3³ (prime power → YES, GF(3³))',
            '30 = 2 × 3 × 5 (NO)'
          ],
          answer: '16 and 27 can be orders of finite fields.'
        }
      ],
      quiz: [
        {
          id: 'fld-q1',
          topicId: 'fields',
          question: 'Which of the following CANNOT be the number of elements in a finite field?',
          options: ['8', '9', '12', '16'],
          correctIndex: 2,
          explanation: 'A finite field must have pⁿ elements (prime power). 8=2³, 9=3², 16=2⁴ are prime powers, while 12 = 2²×3 is not.',
          difficulty: 'Core',
          yearTag: 'UGC NET PYQ'
        },
        {
          id: 'fld-q2',
          topicId: 'fields',
          question: 'In a commutative ring R with unity, the quotient ring R / I is a Field if and only if I is a:',
          options: ['Prime ideal', 'Maximal ideal', 'Principal ideal', 'Zero ideal'],
          correctIndex: 1,
          explanation: 'R/I is a Field iff I is a Maximal Ideal (whereas R/I is an Integral Domain iff I is a Prime Ideal).',
          difficulty: 'Moderate'
        },
        {
          id: 'fld-q3',
          topicId: 'fields',
          question: 'What is the multiplicative group structure of non-zero elements in GF(2⁸) (used in AES)?',
          options: [
            'Non-Abelian of order 256',
            'Cyclic group of order 255',
            'ℤ₂⁸',
            'Klein-4 product of order 255'
          ],
          correctIndex: 1,
          explanation: 'The multiplicative group of any finite field GF(q) is ALWAYS cyclic of order q − 1. Here 2⁸ − 1 = 255.',
          difficulty: 'Exam Level'
        }
      ]
    },
    {
      id: 'applications-group-theory',
      title: 'Applications of Group Theory',
      summary: 'Burnside’s Lemma (orbit counting), Error-Correcting Group Codes (Hamming distance, parity-check), and Public-Key Cryptography (RSA, Diffie-Hellman).',
      readMinutes: 6,
      diagramType: 'group-cayley',
      diagramCaption: 'Group Code & Modular Cryptography Explorer — inspect Hamming weight/distance and modular exponentiation in ℤ_p*.',
      concepts: [
        {
          heading: 'Coding Theory (Group Codes & Hamming Distance)',
          body: 'An (n, k) linear/group code maps k-bit messages into n-bit codewords inside (ℤ₂ⁿ, ⊕). Because it is a subgroup, the minimum Hamming distance d_min between any two codewords equals the minimum Hamming weight (number of 1s) of any non-zero codeword!',
          points: [
            'Error Detection: Can detect up to d_min − 1 bit errors.',
            'Error Correction: Can correct up to ⌊(d_min − 1) / 2⌋ bit errors.'
          ]
        },
        {
          heading: 'Cryptography & Burnside’s Counting Lemma',
          body: 'Modern cryptography relies directly on finite cyclic groups and Euler’s theorem.',
          points: [
            'Euler’s Theorem: If gcd(a, n) = 1, then a^{φ(n)} ≡ 1 (mod n) — foundation of RSA.',
            'Fermat’s Little Theorem: For prime p and p ∤ a, a^{p−1} ≡ 1 (mod p).',
            'Burnside’s Lemma: Number of distinct orbits (e.g., necklace colorings under symmetry group G) = (1/|G|) ∑_{g ∈ G} |Fix(g)|.'
          ]
        }
      ],
      formulas: [
        { label: 'Error Detection / Correction', expression: 'Detect ≤ d−1; Correct ≤ ⌊(d−1)/2⌋' },
        { label: "Burnside's Lemma", expression: '#Orbits = (1/|G|) ∑_{g ∈ G} |Fix(g)|' },
        { label: "Euler's Theorem", expression: 'a^{φ(n)} ≡ 1 (mod n) when gcd(a, n) = 1' }
      ],
      examTips: [
        'UGC NET frequently asks: "To correct t errors, minimum Hamming distance required is 2t + 1; to detect t errors, minimum distance is t + 1."',
        'In a group code, always remember 000...0 MUST be a codeword and XOR of any two codewords must also be a codeword.'
      ],
      examples: [
        {
          title: 'Applying Euler’s Theorem to Modular Exponentiation',
          problem: 'Find the remainder when 3¹⁰⁰ is divided by 7.',
          steps: [
            'Since 7 is prime and gcd(3, 7) = 1, by Fermat/Euler: 3⁶ ≡ 1 (mod 7).',
            'Divide exponent 100 by 6: 100 = 6 × 16 + 4.',
            '3¹⁰⁰ = (3⁶)¹⁶ · 3⁴ ≡ 1¹⁶ · 81 ≡ 81 (mod 7).',
            '81 = 7 × 11 + 4 ⇒ remainder is 4.'
          ],
          answer: '4'
        }
      ],
      quiz: [
        {
          id: 'app-q1',
          topicId: 'applications-group-theory',
          question: 'If a binary group code has minimum Hamming distance d_min = 5, how many bit errors can it detect and correct respectively?',
          options: [
            'Detect 5, Correct 2',
            'Detect 4, Correct 2',
            'Detect 4, Correct 3',
            'Detect 2, Correct 1'
          ],
          correctIndex: 1,
          explanation: 'Error detection = d_min − 1 = 4. Error correction = ⌊(d_min − 1)/2⌋ = ⌊4/2⌋ = 2.',
          difficulty: 'Core',
          yearTag: 'UGC NET PYQ'
        },
        {
          id: 'app-q2',
          topicId: 'applications-group-theory',
          question: 'According to Burnside’s Lemma, how many distinct 2-colorings exist for the beads of a 4-bead necklace (under cyclic rotations C₄)?',
          options: ['4', '6', '8', '16'],
          correctIndex: 1,
          explanation: 'Rotations in C₄: 0° fixes all 2⁴=16; 90° and 270° fix 2 (all same); 180° fixes 2²=4. Average = (16 + 2 + 4 + 2)/4 = 24/4 = 6.',
          difficulty: 'Exam Level'
        },
        {
          id: 'app-q3',
          topicId: 'applications-group-theory',
          question: 'What is 7^{42} mod 11?',
          options: ['1', '4', '5', '9'],
          correctIndex: 2,
          explanation: 'By Fermat’s Little Theorem, 7¹⁰ ≡ 1 (mod 11). Thus 7⁴² = (7¹⁰)⁴ · 7² ≡ 49 = 44 + 5 ≡ 5 (mod 11).',
          difficulty: 'Moderate'
        }
      ]
    }
  ]
};
