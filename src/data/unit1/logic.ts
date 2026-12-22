import { Section } from '../../types/curriculum';

export const logicSection: Section = {
  id: 'u1-s1-logic',
  number: 1,
  title: 'Mathematical Logic',
  shortTitle: 'Mathematical Logic',
  description: 'Logic studies statements, their truth values, valid transformations and valid reasoning. It is foundational for proofs, digital systems and computer science.',
  topics: [
    {
      id: 'propositional-logic',
      title: 'Propositional Logic',
      summary: 'A proposition is a declarative statement that is either true or false, but not both. Compound propositions combine simpler propositions using logical connectives.',
      readMinutes: 6,
      diagramType: 'propositional-truth',
      diagramCaption: 'Interactive Truth Table & Connective Explorer — toggle inputs P and Q to inspect connective outcomes.',
      concepts: [
        {
          heading: '1.1 What a Proposition Really Is',
          body: 'A proposition is a declarative statement that has exactly one truth value: true or false. "Chennai is in Tamil Nadu" is a proposition. "Close the door" is not, because it is a command. "x + 2 = 5" is an open sentence until a value or a quantifier is supplied.',
          points: [
            'Compound propositions are built from simpler propositions using connectives: Negation (¬P) reverses a truth value; Conjunction (P ∧ Q) requires both parts to be true; Disjunction (P ∨ Q) is inclusive OR.',
            'Implication (P → Q) says that whenever the antecedent is true, the consequent must be true (false ONLY when P = T and Q = F).',
            'Biconditional (P ↔ Q) is true when P and Q have the same truth value; Exclusive OR (P ⊕ Q) is true when exactly one of P, Q is true.'
          ]
        },
        {
          heading: '1.2 Converse, Inverse, Contrapositive & Classification',
          body: 'Given P → Q: Converse is Q → P; Inverse is ¬P → ¬Q; Contrapositive is ¬Q → ¬P. The original implication is equivalent ONLY to its contrapositive; converse and inverse are equivalent to each other, but not generally to the original.',
          points: [
            'Tautology: true under every assignment (e.g., P ∨ ¬P).',
            'Contradiction: false under every assignment (e.g., P ∧ ¬P).',
            'Contingency: true for some assignments and false for others.',
            'Two formulas are logically equivalent if their truth columns match for every assignment.'
          ]
        }
      ],
      tables: [
        {
          title: 'Logical Connectives & Truth Conditions',
          headers: ['Symbol', 'Name', 'Meaning / Truth Condition', 'When It Is False'],
          rows: [
            ['¬P', 'Negation', 'True exactly when P is false.', 'When P is true'],
            ['P ∧ Q', 'Conjunction', 'True only when both are true.', 'At least one is false'],
            ['P ∨ Q', 'Inclusive disjunction', 'True when at least one is true.', 'Both are false'],
            ['P → Q', 'Implication', 'False only when P is true and Q is false.', 'Only P = true, Q = false'],
            ['P ↔ Q', 'Biconditional', 'True when P and Q have the same truth value.', 'When truth values differ'],
            ['P ⊕ Q', 'Exclusive OR', 'True when exactly one of P, Q is true.', 'When P and Q have same truth value']
          ]
        },
        {
          title: 'Complete Truth Table of Compound Connectives',
          headers: ['P', 'Q', '¬P', 'P ∧ Q', 'P ∨ Q', 'P → Q', 'P ↔ Q', 'P ⊕ Q'],
          rows: [
            ['F', 'F', 'T', 'F', 'F', 'T', 'T', 'F'],
            ['F', 'T', 'T', 'F', 'T', 'T', 'F', 'T'],
            ['T', 'F', 'F', 'F', 'T', 'F', 'F', 'T'],
            ['T', 'T', 'F', 'T', 'T', 'T', 'T', 'F']
          ]
        }
      ],
      formulas: [
        { label: 'Implication Equivalence', expression: 'P → Q ≡ ¬P ∨ Q' },
        { label: 'Negation of Implication', expression: '¬(P → Q) ≡ P ∧ ¬Q' },
        { label: 'Truth Table Size & Functions', expression: 'Rows = 2ⁿ · Distinct Boolean functions = 2^(2ⁿ)' }
      ],
      examTips: [
        '"P only if Q" means P → Q; "P if Q" means Q → P.',
        'Do not confuse P → Q with Q → P: "divisible by 4 implies even" does not claim every even number is divisible by 4.'
      ],
      examples: [
        {
          title: 'Worked Example — Implication Direction',
          problem: 'Let P = "a number is divisible by 4" and Q = "the number is even". Analyze P → Q vs Q → P.',
          steps: [
            'Whenever P holds (a number is divisible by 4), Q follows (it is even), so the row P = true, Q = false cannot occur.',
            'Thus P → Q is true for every integer.',
            'Notice that P → Q does NOT claim that every even number is divisible by 4 (for 6, Q is true and P is false); that converse claim would be Q → P.'
          ],
          answer: 'P → Q holds for all integers; Q → P is false (e.g., n = 6).'
        }
      ],
      quiz: [
        {
          id: 'prop-q1',
          topicId: 'propositional-logic',
          question: 'Which statement is logically equivalent to "If a number is divisible by 6, then it is divisible by 2"?',
          options: [
            'If a number is divisible by 2, then it is divisible by 6.',
            'If a number is not divisible by 2, then it is not divisible by 6.',
            'If a number is not divisible by 6, then it is not divisible by 2.',
            'A number is divisible by 6 if and only if it is divisible by 2.'
          ],
          correctIndex: 1,
          explanation: 'An implication P → Q is logically equivalent only to its contrapositive ¬Q → ¬P: "If not divisible by 2, then not divisible by 6."',
          difficulty: 'Core'
        },
        {
          id: 'prop-q2',
          topicId: 'propositional-logic',
          question: 'How many rows in the truth table of (P → Q) ↔ (¬Q → ¬P) evaluate to True?',
          options: ['1', '2', '3', '4'],
          correctIndex: 3,
          explanation: 'Because an implication and its contrapositive are logically equivalent, their biconditional is a tautology—true for all 2² = 4 rows.',
          difficulty: 'Core'
        },
        {
          id: 'prop-q3',
          topicId: 'propositional-logic',
          question: 'The compound proposition (P ∧ (P → Q)) → Q is classified as a:',
          options: ['Contradiction', 'Contingency', 'Tautology', 'Satisfiable non-tautology'],
          correctIndex: 2,
          explanation: 'This is the formal statement of Modus Ponens. It cannot be falsified under any truth assignment, making it a tautology.',
          difficulty: 'Moderate',
          yearTag: 'UGC NET Pattern'
        }
      ]
    },
    {
      id: 'predicate-logic',
      title: 'Predicate Logic',
      summary: 'A predicate P(x) is a statement whose truth depends on x over a known domain. Quantifiers turn predicates into propositions.',
      readMinutes: 5,
      diagramType: 'predicate-quantifiers',
      diagramCaption: 'Predicate & Domain Explorer — inspect how predicates map domain elements to truth values.',
      concepts: [
        {
          heading: '1.5 Predicates, Domains & Logical Translations',
          body: 'A predicate P(x) is a statement whose truth depends on variable x, and its domain must be specified. Unlike an open sentence like "x + 2 = 5" (not a complete proposition until x is assigned or quantified), binding variables with quantifiers produces a statement with a definite truth value.',
          points: [
            'Universal quantification (∀x P(x)) holds when P(x) is true for every element in the domain.',
            'Existential quantification (∃x P(x)) holds when at least one element in the domain satisfies P(x).',
            'The domain matters: a quantified predicate can be true over integers yet false over a finite set or real numbers.'
          ]
        }
      ],
      tables: [
        {
          title: 'Translating English Statements into Predicate Logic',
          headers: ['English Statement', 'Logical Form'],
          rows: [
            ['All A are B', '∀x (A(x) → B(x))'],
            ['No A are B', '∀x (A(x) → ¬B(x))'],
            ['Some A are B', '∃x (A(x) ∧ B(x))'],
            ['Some A are not B', '∃x (A(x) ∧ ¬B(x))'],
            ['Not all A are B', '∃x (A(x) ∧ ¬B(x))']
          ]
        }
      ],
      formulas: [
        { label: 'Universal Translation', expression: 'All A are B ⇒ ∀x (A(x) → B(x))' },
        { label: 'Existential Translation', expression: 'Some A are B ⇒ ∃x (A(x) ∧ B(x))' }
      ],
      examTips: [
        'Always verify the domain of discourse before evaluating a predicate statement.',
        'Pair "All A are B" with implication (→) and "Some A are B" with conjunction (∧).'
      ],
      examples: [
        {
          title: 'Translating Categorical Statements',
          problem: 'Express "No primes are composite" and "Not all primes are odd" using predicates Prime(x), Composite(x), Odd(x).',
          steps: [
            '"No A are B" translates to ∀x (A(x) → ¬B(x)) ⇒ ∀x (Prime(x) → ¬Composite(x)).',
            '"Not all A are B" means at least one A fails B: ∃x (A(x) ∧ ¬B(x)) ⇒ ∃x (Prime(x) ∧ ¬Odd(x)), witnessed by x = 2.'
          ],
          answer: '∀x (Prime(x) → ¬Composite(x)) and ∃x (Prime(x) ∧ ¬Odd(x)).'
        }
      ],
      quiz: [
        {
          id: 'pred-q1',
          topicId: 'predicate-logic',
          question: 'In the first-order formula ∀x (P(x) → ∃y Q(x, y)) ∧ R(y), which variable(s) occur free?',
          options: ['Only x', 'Only y (in R(y))', 'Both x and y', 'None (it is a closed sentence)'],
          correctIndex: 1,
          explanation: 'Inside the first conjunct, x is bound by ∀x and y by ∃y. In R(y), y is outside the scope of ∃y, so y occurs free.',
          difficulty: 'Moderate'
        },
        {
          id: 'pred-q2',
          topicId: 'predicate-logic',
          question: 'For which domain D is the predicate statement ∀x (x² > x) true?',
          options: ['All real numbers ℝ', 'All positive integers ℤ⁺', 'All negative integers ℤ⁻', 'All integers ℤ'],
          correctIndex: 2,
          explanation: 'For negative integers (x ≤ −1), x² ≥ 1 > 0 > x, so x² > x always holds. For x = 1 in ℤ⁺ or ℤ, 1² > 1 is false.',
          difficulty: 'Core'
        },
        {
          id: 'pred-q3',
          topicId: 'predicate-logic',
          question: 'Which statement is a valid First-Order Logic translation of "Some integers are even and prime"?',
          options: [
            '∀x (Integer(x) → (Even(x) ∧ Prime(x)))',
            '∃x (Integer(x) → (Even(x) ∧ Prime(x)))',
            '∃x (Integer(x) ∧ Even(x) ∧ Prime(x))',
            '∀x (Integer(x) ∧ Even(x) ∧ Prime(x))'
          ],
          correctIndex: 2,
          explanation: 'Existential statements ("Some A are B") always pair ∃ with conjunction (∧), NEVER implication (→).',
          difficulty: 'Exam Level'
        }
      ]
    },
    {
      id: 'propositional-equivalences',
      title: 'Propositional Equivalences',
      summary: 'Logical equivalence means two expressions have the same truth value under every assignment. Equivalence laws remove implications, push negations inward, and simplify formulas.',
      readMinutes: 5,
      diagramType: 'equivalence-laws',
      diagramCaption: 'Logical Equivalence Transformation Stepper — verify algebraic identities and De Morgan rules.',
      concepts: [
        {
          heading: '1.3 Equivalence Laws: Why They Help',
          body: 'Two formulas are logically equivalent (≡) if their truth columns match for every assignment. Algebraic equivalence laws act as rewriting tools that let you eliminate implications, push negations inward via De Morgan’s laws, and arrange expressions into standard forms without building full truth tables.'
        }
      ],
      tables: [
        {
          title: 'Propositional Equivalence Laws',
          headers: ['Law', 'Equivalence'],
          rows: [
            ['Identity', 'P ∧ T ≡ P ;  P ∨ F ≡ P'],
            ['Domination', 'P ∨ T ≡ T ;  P ∧ F ≡ F'],
            ['Idempotent', 'P ∨ P ≡ P ;  P ∧ P ≡ P'],
            ['Double negation', '¬¬P ≡ P'],
            ['Complement', 'P ∨ ¬P ≡ T ;  P ∧ ¬P ≡ F'],
            ['Commutative', 'P ∨ Q ≡ Q ∨ P ;  P ∧ Q ≡ Q ∧ P'],
            ['Associative', '(P ∨ Q) ∨ R ≡ P ∨ (Q ∨ R), similarly ∧'],
            ['Distributive (∧ over ∨)', 'P ∧ (Q ∨ R) ≡ (P ∧ Q) ∨ (P ∧ R)'],
            ['Distributive (∨ over ∧)', 'P ∨ (Q ∧ R) ≡ (P ∨ Q) ∧ (P ∨ R)'],
            ['Absorption', 'P ∨ (P ∧ Q) ≡ P ;  P ∧ (P ∨ Q) ≡ P'],
            ['De Morgan', '¬(P ∧ Q) ≡ ¬P ∨ ¬Q ;  ¬(P ∨ Q) ≡ ¬P ∧ ¬Q'],
            ['Implication', 'P → Q ≡ ¬P ∨ Q'],
            ['Biconditional', 'P ↔ Q ≡ (P → Q) ∧ (Q → P)']
          ]
        }
      ],
      formulas: [
        { label: 'Implication Elimination', expression: 'P → Q ≡ ¬P ∨ Q' },
        { label: 'De Morgan Laws', expression: '¬(P ∧ Q) ≡ ¬P ∨ ¬Q  |  ¬(P ∨ Q) ≡ ¬P ∧ ¬Q' },
        { label: 'Negated Implication', expression: '¬(P → Q) ≡ P ∧ ¬Q' }
      ],
      examTips: [
        'Use implication elimination (P → Q ≡ ¬P ∨ Q) as the first step before applying De Morgan’s laws.',
        'Check ¬(P → Q): it simplifies to P ∧ ¬Q, showing an implication is false exactly when its premise is true and its conclusion is false.'
      ],
      examples: [
        {
          title: 'Worked Example — Simplify an Expression',
          problem: 'Simplify ¬(P → Q) using propositional equivalence laws.',
          steps: [
            'Apply implication elimination: ¬(P → Q) ≡ ¬(¬P ∨ Q).',
            'Apply De Morgan’s law: ¬(¬P) ∧ ¬Q.',
            'Apply double negation: P ∧ ¬Q.'
          ],
          answer: 'P ∧ ¬Q (an implication is false iff its premise is true and its conclusion is false).'
        }
      ],
      quiz: [
        {
          id: 'eq-q1',
          topicId: 'propositional-equivalences',
          question: 'Which of the following is logically equivalent to ¬(P → Q)?',
          options: ['¬P → ¬Q', 'P ∧ ¬Q', '¬P ∨ Q', 'Q → P'],
          correctIndex: 1,
          explanation: 'Since P → Q ≡ ¬P ∨ Q, negating it gives ¬(¬P ∨ Q) ≡ P ∧ ¬Q by De Morgan’s law.',
          difficulty: 'Core'
        },
        {
          id: 'eq-q2',
          topicId: 'propositional-equivalences',
          question: 'Simplify the proposition (P ∧ Q) ∨ (P ∧ ¬Q) ∨ (¬P ∧ Q).',
          options: ['P ∧ Q', 'P ∨ Q', '¬P ∨ ¬Q', 'P ↔ Q'],
          correctIndex: 1,
          explanation: '(P ∧ Q) ∨ (P ∧ ¬Q) simplifies to P ∧ (Q ∨ ¬Q) ≡ P. Then P ∨ (¬P ∧ Q) ≡ (P ∨ ¬P) ∧ (P ∨ Q) ≡ P ∨ Q.',
          difficulty: 'Moderate'
        },
        {
          id: 'eq-q3',
          topicId: 'propositional-equivalences',
          question: 'Which equivalence is FALSE in propositional logic?',
          options: [
            '(P → R) ∧ (Q → R) ≡ (P ∨ Q) → R',
            '(P → Q) ∧ (P → R) ≡ P → (Q ∧ R)',
            '(P → Q) → R ≡ P → (Q → R)',
            'P → (Q ∨ R) ≡ (P ∧ ¬Q) → R'
          ],
          correctIndex: 2,
          explanation: 'Implication is NOT associative. When P = F, Q = F, R = F: (F → F) → F = F, whereas F → (F → F) = T.',
          difficulty: 'Exam Level'
        }
      ]
    },
    {
      id: 'normal-forms',
      title: 'Normal Forms',
      summary: 'Conjunctive Normal Form (CNF), Disjunctive Normal Form (DNF), Principal DNF (PDNF), and Principal CNF (PCNF) built from minterms and maxterms.',
      readMinutes: 6,
      diagramType: 'normal-forms',
      diagramCaption: 'CNF / DNF Structure & Minterm-Maxterm Dual Visualizer — toggle rows to derive canonical PDNF and PCNF.',
      concepts: [
        {
          heading: '1.4 CNF, DNF, PDNF and PCNF',
          body: 'In Conjunctive Normal Form (CNF), clauses are ORs of literals and the clauses are ANDed. In Disjunctive Normal Form (DNF), terms are ANDs of literals and the terms are ORed. The distinction is about the outermost connective.',
          points: [
            'Literal: a variable or its negation.',
            'DNF: OR of AND terms, e.g. (P ∧ Q) ∨ (¬P ∧ R).',
            'CNF: AND of OR clauses, e.g. (P ∨ Q) ∧ (¬P ∨ R).',
            'Minterm: an AND term containing every variable exactly once, complemented or uncomplemented.',
            'Maxterm: an OR clause containing every variable exactly once.',
            'PDNF: OR of minterms corresponding to truth-table rows where output is 1.',
            'PCNF: AND of maxterms corresponding to rows where output is 0.'
          ]
        }
      ],
      tables: [
        {
          title: 'Bit-to-Literal Rules for Minterms and Maxterms',
          headers: ['Bit in Truth-Table Row', 'Minterm Literal', 'Maxterm Literal'],
          rows: [
            ['0', 'Complemented (¬X)', 'Uncomplemented (X)'],
            ['1', 'Uncomplemented (X)', 'Complemented (¬X)']
          ]
        }
      ],
      formulas: [
        { label: 'Minterm / Maxterm Complement', expression: '¬mᵢ ≡ Mᵢ' },
        { label: 'Total Canonical Terms', expression: '|PDNF| + |PCNF| = 2ⁿ' }
      ],
      examTips: [
        'For a minterm, bit 1 gives an uncomplemented literal and bit 0 gives a complemented literal. For a maxterm, the rule is reversed!',
        'To convert a DNF formula like (P ∧ Q) ∨ R into CNF, distribute OR over AND: (P ∨ R) ∧ (Q ∨ R).'
      ],
      examples: [
        {
          title: 'Worked Example — Minterm, Maxterm & PDNF',
          problem: 'For variables A, B, C and row 101 (decimal index 5), write the minterm and maxterm. Also write PDNF if F = 1 at rows 001, 011, and 111.',
          steps: [
            'For row 101 (A=1, B=0, C=1): minterm m₅ = A ∧ ¬B ∧ C.',
            'For maxterm M₅, complement 1s and leave 0s uncomplemented: (¬A ∨ B ∨ ¬C).',
            'Rows 001 (1), 011 (3), and 111 (7) correspond to minterms m₁, m₃, m₇.',
            'Therefore PDNF is m₁ ∨ m₃ ∨ m₇.'
          ],
          answer: 'm₅ = A¬BC; M₅ = (¬A ∨ B ∨ ¬C); PDNF = m₁ ∨ m₃ ∨ m₇.'
        },
        {
          title: 'Worked Example — Recognising & Converting CNF/DNF',
          problem: 'Identify (P ∨ ¬Q) ∧ (R ∨ S) vs (P ∧ Q) ∨ (¬R ∧ S), and convert (P ∧ Q) ∨ R into CNF.',
          steps: [
            '(P ∨ ¬Q) ∧ (R ∨ S) is CNF: it is an AND of OR-clauses.',
            '(P ∧ Q) ∨ (¬R ∧ S) is DNF: it is an OR of AND-terms.',
            'Distribute ∨ over ∧ on (P ∧ Q) ∨ R to get (P ∨ R) ∧ (Q ∨ R).'
          ],
          answer: '(P ∨ R) ∧ (Q ∨ R)'
        }
      ],
      quiz: [
        {
          id: 'nf-q1',
          topicId: 'normal-forms',
          question: 'If a Boolean function of 3 variables has 5 minterms in its PDNF, how many maxterms appear in its PCNF?',
          options: ['2', '3', '5', '8'],
          correctIndex: 1,
          explanation: 'Total truth table rows for 3 variables = 2³ = 8. PCNF maxterms correspond to the False rows: 8 − 5 = 3.',
          difficulty: 'Core'
        },
        {
          id: 'nf-q2',
          topicId: 'normal-forms',
          question: 'Which statement regarding checking validity vs satisfiability in normal forms is TRUE?',
          options: [
            'Satisfiability of CNF is decidable in linear time.',
            'Validity of DNF is decidable in linear time.',
            'Validity of CNF is decidable in polynomial time.',
            'Both CNF validity and DNF satisfiability are NP-complete.'
          ],
          correctIndex: 2,
          explanation: 'A CNF is valid (tautology) iff every clause contains a complementary literal pair (P ∨ ¬P), checkable in polynomial/linear time.',
          difficulty: 'Exam Level',
          yearTag: 'UGC NET Classic'
        },
        {
          id: 'nf-q3',
          topicId: 'normal-forms',
          question: 'What is the CNF of (P → Q) ∧ (Q → P)?',
          options: [
            '(¬P ∨ Q) ∧ (¬Q ∨ P)',
            '(P ∧ Q) ∨ (¬P ∧ ¬Q)',
            '(P ∨ Q) ∧ (¬P ∨ ¬Q)',
            '(¬P ∧ Q) ∨ (P ∧ ¬Q)'
          ],
          correctIndex: 0,
          explanation: 'Replace each implication using A → B ≡ ¬A ∨ B: (¬P ∨ Q) ∧ (¬Q ∨ P).',
          difficulty: 'Core'
        }
      ]
    },
    {
      id: 'predicates-quantifiers',
      title: 'Predicates and Quantifiers',
      summary: 'Universal (∀x), Existential (∃x), and Uniqueness (∃!x) quantifiers, scope, domain dependence, and De Morgan quantifier negations.',
      readMinutes: 5,
      diagramType: 'predicate-quantifiers',
      diagramCaption: 'Quantifier & Domain Explorer — test ∀ and ∃ over finite integer domains.',
      concepts: [
        {
          heading: '1.5 Quantifiers and Scope',
          body: 'Universal quantification means a predicate holds for every element in the domain. Existential quantification means at least one element satisfies it. The uniqueness quantifier (∃!x P(x)) asserts that exactly one element in the domain satisfies P.',
          points: [
            'Negating a universal statement flips ∀ to ∃ and negates the predicate: ¬∀x P(x) ≡ ∃x ¬P(x).',
            'Negating an existential statement flips ∃ to ∀ and negates the predicate: ¬∃x P(x) ≡ ∀x ¬P(x).',
            'Remember the domain matters: statements like "every x has a larger y" can be true over integers but false over a finite set with a largest element.'
          ]
        }
      ],
      tables: [
        {
          title: 'Standard Quantifier Forms',
          headers: ['Form', 'Meaning', 'Example'],
          rows: [
            ['∀x P(x)', 'For every x, P(x).', 'Every natural number is ≥ 0.'],
            ['∃x P(x)', 'At least one x satisfies P.', 'There is an even prime.'],
            ['∃!x P(x)', 'Exactly one x satisfies P.', 'There is a unique identity element in a group.']
          ]
        }
      ],
      formulas: [
        { label: 'Negating Universal', expression: '¬∀x P(x) ≡ ∃x ¬P(x)' },
        { label: 'Negating Existential', expression: '¬∃x P(x) ≡ ∀x ¬P(x)' }
      ],
      examTips: [
        'To disprove ∀x P(x), you only need a single counterexample x where P(x) is false.',
        'To prove ∃x P(x), you only need to exhibit one witness x where P(x) is true.'
      ],
      examples: [
        {
          title: 'Negating Quantified Statements',
          problem: 'Find the logical negation of ∀x (P(x) → Q(x)).',
          steps: [
            'Apply quantifier negation: ¬∀x (P(x) → Q(x)) ≡ ∃x ¬(P(x) → Q(x)).',
            'Use ¬(A → B) ≡ A ∧ ¬B.',
            'Result: ∃x (P(x) ∧ ¬Q(x)).'
          ],
          answer: '∃x (P(x) ∧ ¬Q(x))'
        }
      ],
      quiz: [
        {
          id: 'pq-q1',
          topicId: 'predicates-quantifiers',
          question: 'Which of the following logical implications is ALWAYS valid (a tautology in FOL)?',
          options: [
            '(∀x P(x) ∨ ∀x Q(x)) → ∀x (P(x) ∨ Q(x))',
            '∀x (P(x) ∨ Q(x)) → (∀x P(x) ∨ ∀x Q(x))',
            '(∃x P(x) ∧ ∃x Q(x)) → ∃x (P(x) ∧ Q(x))',
            '∃x (P(x) → Q(x)) → (∃x P(x) → ∃x Q(x))'
          ],
          correctIndex: 0,
          explanation: 'If P holds for all x, or Q holds for all x, then P ∨ Q certainly holds for all x.',
          difficulty: 'Exam Level'
        },
        {
          id: 'pq-q2',
          topicId: 'predicates-quantifiers',
          question: 'What is the negation of ∀x (P(x) → Q(x))?',
          options: [
            '∀x (P(x) ∧ ¬Q(x))',
            '∃x (P(x) ∧ ¬Q(x))',
            '∃x (¬P(x) → ¬Q(x))',
            '∃x (P(x) → ¬Q(x))'
          ],
          correctIndex: 1,
          explanation: '¬∀x (P(x) → Q(x)) ≡ ∃x ¬(P(x) → Q(x)) ≡ ∃x (P(x) ∧ ¬Q(x)).',
          difficulty: 'Core'
        },
        {
          id: 'pq-q3',
          topicId: 'predicates-quantifiers',
          question: 'Which formula expresses "There is at most one x such that P(x)"?',
          options: [
            '∃x ∀y (P(y) → y = x)',
            '∀x ∀y ((P(x) ∧ P(y)) → x = y)',
            '∃x P(x) ∧ ∀y (P(y) → x = y)',
            '∀x (P(x) → ∃y (P(y) ∧ x ≠ y))'
          ],
          correctIndex: 1,
          explanation: '∀x∀y ((P(x) ∧ P(y)) → x = y) holds if 0 or 1 element satisfies P.',
          difficulty: 'Moderate'
        }
      ]
    },
    {
      id: 'nested-quantifiers',
      title: 'Nested Quantifiers',
      summary: 'Quantifier order matters when different quantifiers (∀x∃y vs ∃y∀x) are nested. Learn how dependency changes truth values.',
      readMinutes: 5,
      diagramType: 'predicate-quantifiers',
      diagramCaption: 'Nested Quantifier Scope Explorer — compare ∀x∃y (dependent witness) vs ∃y∀x (single fixed witness).',
      concepts: [
        {
          heading: '1.6 Why Quantifier Order Matters',
          body: 'When two quantifiers of the same kind appear consecutively (∀x∀y or ∃x∃y), their order does not change the meaning. However, when ∀ and ∃ are mixed, swapping their order fundamentally changes whether y can depend on x or must work simultaneously for all x.'
        }
      ],
      tables: [
        {
          title: 'Nested Quantifier Meanings',
          headers: ['Expression', 'Meaning'],
          rows: [
            ['∀x ∀y P(x, y)', 'Every x is related to every y as P specifies.'],
            ['∃x ∃y P(x, y)', 'There is at least one pair (x, y) satisfying P.'],
            ['∀x ∃y P(x, y)', 'For each x, a possibly different y can be chosen.'],
            ['∃y ∀x P(x, y)', 'One fixed y works for every x simultaneously.']
          ]
        }
      ],
      formulas: [
        { label: 'Quantifier Hierarchy', expression: '∃y ∀x P(x, y) ⇒ ∀x ∃y P(x, y)' },
        { label: 'Nested Negation', expression: '¬∀x ∃y P(x, y) ≡ ∃x ∀y ¬P(x, y)' }
      ],
      examTips: [
        '∀x∃y allows y to depend on x; ∃y∀x requires a single fixed y independent of x.',
        'When negating nested quantifiers, flip every quantifier crossed from left to right and negate the inner predicate.'
      ],
      examples: [
        {
          title: 'Worked Example — Order Matters Over Integers',
          problem: 'Evaluate ∀x ∃y (y > x) and ∃y ∀x (y > x) over the integers ℤ.',
          steps: [
            'For ∀x ∃y (y > x): for each integer x, choose y = x + 1, which satisfies y > x. So this is TRUE.',
            'For ∃y ∀x (y > x): it asks for one single fixed integer y larger than every integer x. No largest integer exists, so this is FALSE.'
          ],
          answer: '∀x ∃y (y > x) is true; ∃y ∀x (y > x) is false.'
        }
      ],
      quiz: [
        {
          id: 'nq-q1',
          topicId: 'nested-quantifiers',
          question: 'What is the negation of ∀x ∃y (x < y ∧ Prime(y))?',
          options: [
            '∃x ∀y (x ≥ y ∧ ¬Prime(y))',
            '∃x ∀y (x ≥ y ∨ ¬Prime(y))',
            '∀x ∃y (x ≥ y ∨ ¬Prime(y))',
            '∃x ∃y (x ≥ y ∨ ¬Prime(y))'
          ],
          correctIndex: 1,
          explanation: 'Flip ∀x → ∃x and ∃y → ∀y, then negate (x < y ∧ Prime(y)) via De Morgan to get (x ≥ y ∨ ¬Prime(y)).',
          difficulty: 'Core'
        },
        {
          id: 'nq-q2',
          topicId: 'nested-quantifiers',
          question: 'Which statement is TRUE over the domain of all real numbers ℝ?',
          options: [
            '∃x ∀y (x · y = 1)',
            '∀x ∃y (x · y = 1)',
            '∀x ∃y (x · y = x)',
            '∃x ∀y (x + y = y + 1)'
          ],
          correctIndex: 2,
          explanation: 'Choosing y = 1 satisfies x · 1 = x for all x ∈ ℝ.',
          difficulty: 'Moderate'
        },
        {
          id: 'nq-q3',
          topicId: 'nested-quantifiers',
          question: 'Let P(x, y) be "x likes y". Which formula expresses "Every person likes someone, except possibly themselves"?',
          options: [
            '∀x ∃y (x ≠ y ∧ P(x, y))',
            '∃y ∀x (x ≠ y → P(x, y))',
            '∀x ∃y (x = y → P(x, y))',
            '∀x (∃y (x ≠ y ∧ P(x, y)) ∧ ¬P(x, x))'
          ],
          correctIndex: 0,
          explanation: '∀x ∃y (x ≠ y ∧ P(x, y)) says every person x likes at least one other person y ≠ x.',
          difficulty: 'Exam Level'
        }
      ]
    },
    {
      id: 'rules-of-inference',
      title: 'Rules of Inference',
      summary: 'Inference rules preserve truth: if their premises are true, their conclusion must be true. Covers Modus Ponens, Modus Tollens, Syllogisms, Resolution, and Predicate rules.',
      readMinutes: 6,
      diagramType: 'inference-rules',
      diagramCaption: 'Inference Derivation Explorer — trace premise-to-conclusion validity in Modus Ponens and Modus Tollens.',
      concepts: [
        {
          heading: '1.7 Propositional & Predicate Rules of Inference',
          body: 'Inference rules preserve truth: if their premises are true, their conclusion must be true. Modus ponens uses P and P → Q to conclude Q. Modus tollens uses ¬Q and P → Q to conclude ¬P. Hypothetical syllogism chains implications. Disjunctive syllogism eliminates one alternative when it is known to be false.',
          points: [
            'Universal Instantiation (UI): ∀x P(x) ⇒ P(c).',
            'Universal Generalization (UG): P(c) ⇒ ∀x P(x), only if c is arbitrary.',
            'Existential Instantiation (EI): ∃x P(x) ⇒ P(c), with a fresh constant name c.',
            'Existential Generalization (EG): P(c) ⇒ ∃x P(x).'
          ]
        },
        {
          heading: 'Invalid Fallacies to Avoid',
          body: 'Affirming the consequent (P → Q, Q ⊢ P) and Denying the antecedent (P → Q, ¬P ⊢ ¬Q) are BOTH invalid fallacies!'
        }
      ],
      tables: [
        {
          title: 'Standard Propositional Rules of Inference',
          headers: ['Rule', 'Premises', 'Conclusion'],
          rows: [
            ['Modus Ponens', 'P → Q ; P', 'Q'],
            ['Modus Tollens', 'P → Q ; ¬Q', '¬P'],
            ['Hypothetical syllogism', 'P → Q ; Q → R', 'P → R'],
            ['Disjunctive syllogism', 'P ∨ Q ; ¬P', 'Q'],
            ['Addition', 'P', 'P ∨ Q'],
            ['Simplification', 'P ∧ Q', 'P (or Q)'],
            ['Conjunction', 'P ; Q', 'P ∧ Q'],
            ['Resolution', 'P ∨ Q ; ¬P ∨ R', 'Q ∨ R']
          ]
        }
      ],
      formulas: [
        { label: 'Modus Ponens & Tollens', expression: '(P ∧ (P → Q)) ⇒ Q  |  (¬Q ∧ (P → Q)) ⇒ ¬P' },
        { label: 'Resolution', expression: '(P ∨ Q) ∧ (¬P ∨ R) ⇒ (Q ∨ R)' }
      ],
      examTips: [
        'Fast exam cues: P → Q and P ⇒ MP gives Q. P → Q and ¬Q ⇒ MT gives ¬P. OR plus negation of one option ⇒ Disjunctive Syllogism.',
        'Do not confuse Modus Tollens with affirming the consequent: from D → F and F, concluding D is invalid.'
      ],
      examples: [
        {
          title: 'Worked Example — Server Health Check (Modus Tollens)',
          problem: 'Premises: If the server is down, the health check fails (D → F). The health check does not fail (¬F). What can be concluded?',
          steps: [
            'Identify the conditional premise: D → F.',
            'Identify the negated consequent: ¬F.',
            'By Modus Tollens, infer ¬D (the server is not down, assuming the implication is reliable).'
          ],
          answer: '¬D (The server is not down).'
        }
      ],
      quiz: [
        {
          id: 'inf-q1',
          topicId: 'rules-of-inference',
          question: 'Which rule of inference is used in: "If it rains, the ground is wet. The ground is not wet. Therefore, it did not rain"?',
          options: ['Modus Ponens', 'Modus Tollens', 'Hypothetical Syllogism', 'Fallacy of Denying the Antecedent'],
          correctIndex: 1,
          explanation: 'Premises P → Q and ¬Q yield ¬P, which is Modus Tollens.',
          difficulty: 'Core'
        },
        {
          id: 'inf-q2',
          topicId: 'rules-of-inference',
          question: 'Which of the following arguments is INVALID (a logical fallacy)?',
          options: [
            'P → Q, Q → R ⊢ P → R',
            'P → Q, ¬Q ⊢ ¬P',
            'P → Q, Q ⊢ P',
            'P ∨ Q, ¬P ⊢ Q'
          ],
          correctIndex: 2,
          explanation: 'P → Q and Q does not imply P; this is the Fallacy of Affirming the Consequent.',
          difficulty: 'Core'
        },
        {
          id: 'inf-q3',
          topicId: 'rules-of-inference',
          question: 'By applying the Resolution rule to clauses (P ∨ Q ∨ ¬R) and (¬P ∨ Q ∨ S), what resolvent is produced?',
          options: [
            'Q ∨ ¬R ∨ S',
            'P ∨ ¬P ∨ Q',
            '¬R ∧ S',
            'Q ∧ ¬R ∧ S'
          ],
          correctIndex: 0,
          explanation: 'Resolving on P and ¬P merges the remaining literals into Q ∨ ¬R ∨ S.',
          difficulty: 'Moderate'
        }
      ]
    }
  ]
};
