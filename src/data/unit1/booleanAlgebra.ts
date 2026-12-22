import { Section } from '../../types/curriculum';

export const booleanAlgebraSection: Section = {
  id: 'u1-s6-boolean',
  number: 6,
  title: 'Boolean Algebra',
  shortTitle: 'Boolean Algebra',
  description: 'Boolean algebra operates on binary values 0 and 1 using AND, OR, and NOT. Covers Boolean operations, algebraic laws, minterms/maxterms, canonical SOP/POS, K-maps, don’t-care conditions, and universal logic gates.',
  topics: [
    {
      id: 'boolean-functions',
      title: 'Boolean Functions and its Representation',
      summary: 'A Boolean variable takes values in {0, 1}. Covers AND/OR/NOT/XOR/XNOR operations, Boolean laws, 2ⁿ rows and 2^(2ⁿ) functions, minterms/maxterms, SOP/POS, and universal gates.',
      readMinutes: 7,
      diagramType: 'kmap-boolean',
      diagramCaption: 'Boolean Function & Minterm Matrix — toggle minterms m₀..m₇ to observe live SOP, POS, and dual expressions.',
      concepts: [
        {
          heading: '6.1–6.3 Boolean Variables, Laws & Function Counts',
          body: 'A Boolean variable takes a value in {0, 1}. Boolean algebra uses OR (+), AND (·), and NOT (′), which are NOT ordinary arithmetic (for example, 1 + 1 = 1 in Boolean inclusive OR, while 1 · 1 = 1 in Boolean AND).',
          points: [
            'A Boolean function of n variables maps {0, 1}ⁿ to {0, 1}. Its truth table has 2ⁿ rows, yielding 2^(2ⁿ) distinct Boolean functions.',
            'Representations: truth table, algebraic expression, logic circuit, minterm/maxterm notation, or Karnaugh map.',
            'Useful derived identities: A + A′B = A + B; A(A′ + B) = AB; AB + A′B = B; (A + B)(A′ + B) = B.'
          ]
        },
        {
          heading: '6.4, 6.5 & 6.9 Minterms, Maxterms, SOP/POS & Universal Gates',
          body: 'A minterm is an AND product containing every variable once (true for 1 row); a maxterm is an OR sum containing every variable once (false for 1 row). Sum of Products (SOP) is OR of product terms (canonical SOP = Σm); Product of Sums (POS) is AND of sum terms (canonical POS = ΠM). NAND and NOR are universal gates because any Boolean function can be built using only NAND or only NOR gates.'
        }
      ],
      tables: [
        {
          title: 'Basic Boolean Operations & Truth Table',
          headers: ['A', 'B', 'AB (AND)', 'A+B (OR)', 'A′ (NOT)', 'A⊕B (XOR)', '(A⊕B)′ (XNOR)'],
          rows: [
            ['0', '0', '0', '0', '1', '0', '1'],
            ['0', '1', '0', '1', '1', '1', '0'],
            ['1', '0', '0', '1', '0', '1', '0'],
            ['1', '1', '1', '1', '0', '0', '1']
          ]
        },
        {
          title: 'Boolean Algebra Laws',
          headers: ['Law', 'OR Form', 'AND Form'],
          rows: [
            ['Identity', 'A + 0 = A', 'A · 1 = A'],
            ['Null / Domination', 'A + 1 = 1', 'A · 0 = 0'],
            ['Idempotent', 'A + A = A', 'A · A = A'],
            ['Complement', 'A + A′ = 1', 'A · A′ = 0'],
            ['Commutative', 'A + B = B + A', 'AB = BA'],
            ['Associative', '(A + B) + C = A + (B + C)', '(AB)C = A(BC)'],
            ['Distributive', 'A + BC = (A + B)(A + C)', 'A(B + C) = AB + AC'],
            ['Absorption', 'A + AB = A', 'A(A + B) = A'],
            ['Involution', '(A′)′ = A', '(A′)′ = A'],
            ['De Morgan', '(A + B)′ = A′B′', '(AB)′ = A′ + B′']
          ]
        },
        {
          title: 'Minterm vs Maxterm Bit Rules & Logic Gates',
          headers: ['Input Bit / Gate', 'Minterm / Gate Form', 'Maxterm / Function'],
          rows: [
            ['Bit 0', 'Complemented literal (A′)', 'Uncomplemented literal (A)'],
            ['Bit 1', 'Uncomplemented literal (A)', 'Complemented literal (A′)'],
            ['NAND / NOR', 'NAND: Y = (AB)′', 'NOR: Y = (A + B)′'],
            ['Universal NAND', 'NOT A = A NAND A ; AND = (A NAND B) NAND (A NAND B)', 'OR = (A NAND A) NAND (B NAND B)']
          ]
        }
      ],
      formulas: [
        { label: 'Truth Table & Function Count', expression: '2ⁿ rows ; 2^(2ⁿ) distinct n-variable Boolean functions' },
        { label: 'De Morgan’s Laws', expression: '(A + B)′ = A′B′ ; (AB)′ = A′ + B′' },
        { label: 'Canonical SOP / POS', expression: 'SOP = Σm(...) (F = 1) ; POS = ΠM(...) (F = 0)' }
      ],
      examTips: [
        'Do not confuse minterm and maxterm bit rules: for minterms, bit 1 gives an uncomplemented variable (m₅ = A B′ C for 101); for maxterms, bit 1 gives a complemented variable (M₅ = A′ + B + C′).',
        'NAND and NOR are the two universal single gates.'
      ],
      examples: [
        {
          title: 'Worked Example — Identifying Minterms & Canonical SOP',
          problem: 'Express F(A, B, C) = Σm(2, 5) and simplify G(A, B, C) = Σm(0, 1, 3, 7).',
          steps: [
            'For Σm(2, 5): row 2 (010) = A′·B·C′ (m₂); row 5 (101) = A·B′·C (m₅) ⇒ F = A′BC′ + AB′C.',
            'For G = Σm(0, 1, 3, 7): binary rows 000, 001, 011, 111 give A′B′C′ + A′B′C + A′BC + ABC.',
            'Grouping adjacent pairs (0,1), (1,3), and (3,7) simplifies G to A′B′ + A′C + BC.'
          ],
          answer: 'F = A′BC′ + AB′C; simplified G = A′B′ + A′C + BC.'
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
      summary: 'Covers algebraic simplification, Karnaugh maps (Gray-code ordering, power-of-2 groups, essential prime implicants), and don’t-care conditions (X).',
      readMinutes: 6,
      diagramType: 'kmap-boolean',
      diagramCaption: 'Interactive 3-Var & 4-Var Karnaugh Map Simplifier — click cells to toggle 1/0, detect Prime Implicants, and read minimal SOP.',
      concepts: [
        {
          heading: '6.6 Algebraic Simplification',
          body: 'Typical algebraic workflow: eliminate redundant terms using absorption (A + AB = A); factor common literals (AB + AB′ = A(B + B′) = A); apply complement and De Morgan laws; use distributivity; then verify against the truth table.'
        },
        {
          heading: '6.7 & 6.8 Karnaugh Maps (K-Maps) & Don’t-Cares',
          body: 'A K-map arranges truth-table cells (2ⁿ cells for n variables) in Gray-code order so adjacent cells differ in exactly one variable. Group 1-cells for SOP or 0-cells for POS.',
          points: [
            'Groups must contain powers of two cells (1, 2, 4, 8, ...). Make groups as large as possible; groups may wrap around edges and may overlap when helpful.',
            'Diagonal cells are NOT adjacent.',
            'Essential prime implicant: covers at least one required 1 not covered by any other prime implicant.',
            'Don’t-care conditions (X): input combinations whose output is unspecified; treat X as 0 or 1 only when it creates a larger valid group or simpler expression (it need not be covered).'
          ]
        }
      ],
      formulas: [
        { label: 'Gray Code Ordering (2 bits)', expression: '00, 01, 11, 10 (first and last positions are adjacent)' },
        { label: 'Pairing Identities', expression: 'AB + AB′ = A ; A + AB = A' },
        { label: 'Group Elimination Rule', expression: 'A group of 2^k cells eliminates k variables' }
      ],
      examTips: [
        'Gray code order uses 00, 01, 11, 10 — NEVER ordinary binary 00, 01, 10, 11!',
        'Common trap: A don’t-care (X) is NOT automatically a 1. Include it only if it creates a larger power-of-2 group; otherwise leave it unused as 0.'
      ],
      examples: [
        {
          title: 'Worked Example — Pairing Adjacent Minterms',
          problem: 'Simplify F(A, B) = Σm(1, 3) and describe grouping m₀..m₃ in a 3-variable map (A, B, C).',
          steps: [
            'For F(A, B) = Σm(1, 3): binary rows are 01 and 11, differing only in A while B remains 1 ⇒ pairing eliminates A, leaving F = B.',
            'In a 3-variable map, m₀ (000) and m₁ (001) differ only in C, forming A′B′.',
            'If m₂ (010) and m₃ (011) are also 1, all four rows with A = 0 combine into the single implicant A′.'
          ],
          answer: 'Σm(1, 3) = B; Σm(0, 1) = A′B′; Σm(0, 1, 2, 3) = A′.'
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
