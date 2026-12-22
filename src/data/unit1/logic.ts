import { Section } from '../../types/curriculum';

export const logicSection: Section = {
  id: 'u1-s1-logic',
  number: 1,
  title: 'Mathematical Logic',
  shortTitle: 'Mathematical Logic',
  description: 'Propositional and predicate calculus, logical equivalences, canonical normal forms, quantifiers, and formal rules of inference.',
  topics: [
    {
      id: 'propositional-logic',
      title: 'Propositional Logic',
      summary: 'Atomic propositions, truth values, logical connectives (negation, conjunction, disjunction, implication, biconditional), and compound statement classification.',
      readMinutes: 6,
      diagramType: 'propositional-truth',
      diagramCaption: 'Interactive Truth Table & Connective Explorer — toggle inputs P and Q to inspect connective outcomes.',
      concepts: [
        {
          heading: 'Propositions & Truth Connectives',
          body: 'A proposition is a declarative sentence that is strictly either True (T) or False (F), never both. Compound propositions combine atomic variables using logical operators governed by precedence: ¬ (highest), ∧, ∨, →, ↔ (lowest).',
          points: [
            'Implication (P → Q) is false ONLY when hypothesis P is True and conclusion Q is False.',
            'Biconditional (P ↔ Q) is true when P and Q share identical truth values; equivalent to (P → Q) ∧ (Q → P).',
            'Exclusive OR (P ⊕ Q) is true when P and Q have opposite truth values.'
          ]
        },
        {
          heading: 'Derived Conditional Forms & Classification',
          body: 'Given a conditional statement P → Q, UGC NET frequently tests structural variants and semantic classifications.',
          points: [
            'Converse: Q → P (not logically equivalent to P → Q).',
            'Inverse: ¬P → ¬Q (logically equivalent to the converse Q → P).',
            'Contrapositive: ¬Q → ¬P (always logically equivalent to P → Q).',
            'Tautology (always T), Contradiction (always F), Contingency (mixed T/F).'
          ]
        }
      ],
      formulas: [
        { label: 'Implication Elimination', expression: 'P → Q ≡ ¬P ∨ Q', note: 'Fundamental rewrite' },
        { label: 'Contrapositive Identity', expression: 'P → Q ≡ ¬Q → ¬P' },
        { label: 'Truth Assignments', expression: '2^n rows for n variables', note: '2^(2^n) distinct Boolean functions' }
      ],
      examTips: [
        'In English translations, "P only if Q" translates to P → Q, whereas "P if Q" translates to Q → P.',
        '"P is sufficient for Q" means P → Q; "P is necessary for Q" means Q → P.',
        'Vacuous truth: Whenever P is False, P → Q is automatically True regardless of Q.'
      ],
      examples: [
        {
          title: 'Translating Sufficient vs Necessary Conditions',
          problem: 'Express "A student passes the exam only if they attend lectures or complete all assignments" using P (passes), A (attends lectures), C (completes assignments).',
          steps: [
            'Identify the phrasing "X only if Y", which maps directly to X → Y.',
            'Here X = P (passes) and Y = A ∨ C (attends or completes assignments).',
            'Combine into the formal implication: P → (A ∨ C).'
          ],
          answer: 'P → (A ∨ C)'
        },
        {
          title: 'Checking Tautology via Semantic Tableaux',
          problem: 'Determine whether ((P → Q) ∧ ¬Q) → ¬P is a tautology.',
          steps: [
            'Assume the entire implication is False: antecedent ((P → Q) ∧ ¬Q) = T and consequent ¬P = F.',
            'From ¬P = F, we get P = T.',
            'From ¬Q = T, we get Q = F.',
            'Substitute P = T, Q = F into (P → Q): T → F = F, contradicting (P → Q) = T.'
          ],
          answer: 'No falsifying assignment exists; therefore the formula is a Tautology.'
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
      summary: 'First-order syntax, terms, predicates, free vs bound variables, scope of quantifiers, and domain of discourse interpretation.',
      readMinutes: 6,
      diagramType: 'predicate-quantifiers',
      diagramCaption: 'Predicate & Variable Scope Visualizer — inspect how predicates map domain elements to truth values.',
      concepts: [
        {
          heading: 'Beyond Propositional Expressiveness',
          body: 'Propositional logic cannot inspect internal structure of statements like "Every prime > 2 is odd." Predicate logic (First-Order Logic) introduces individuals (constants/variables), functions, and predicates P(x) that return truth values over a Domain of Discourse (D).',
          points: [
            'Unary predicate P(x) represents a property; n-ary predicate R(x₁, ..., xₙ) represents an n-ary relation.',
            'A predicate P(x) is a propositional function—it becomes a proposition only when x is bound by a quantifier or substituted with a constant.'
          ]
        },
        {
          heading: 'Free vs Bound Variables & Scope',
          body: 'In ∀x (P(x) → Q(x, y)), x lies inside the scope of ∀x and is a bound variable, while y is not governed by any quantifier and remains a free variable.',
          points: [
            'A formula with no free variables is called a Closed Formula (or Sentence) and has a definite truth value under an interpretation.',
            'Variable capture occurs erroneously when substituting a term containing a variable that becomes bound by an enclosing quantifier.'
          ]
        }
      ],
      formulas: [
        { label: 'Atomic Formula', expression: 'P(t₁, t₂, ..., tₙ)', note: 'P is n-ary predicate, tᵢ are terms' },
        { label: 'Sentence Condition', expression: 'FreeVars(φ) = ∅', note: 'Evaluates to T or F under model M' }
      ],
      examTips: [
        'Changing the Domain of Discourse can flip a statement from True to False (e.g., ∀x (x² ≥ x) is True on ℤ, False on ℝ at x = 0.5).',
        'A variable can appear both free and bound in the same formula if one occurrence lies outside the quantifier scope: P(x) ∧ ∀x Q(x).'
      ],
      examples: [
        {
          title: 'Identifying Free and Bound Occurrences',
          problem: 'In φ = ∀x (P(x, y) → ∃z Q(x, z)) ∨ R(x, z), identify which occurrences are free and which are bound.',
          steps: [
            'In the left disjunct ∀x (P(x, y) → ∃z Q(x, z)), x is bound by ∀x, z is bound by ∃z, and y is free.',
            'Notice the right disjunct R(x, z) is OUTSIDE the scope of both ∀x and ∃z.',
            'Therefore in R(x, z), both x and z are free occurrences.'
          ],
          answer: 'Bound variables: x, z (in left disjunct). Free variables: y (everywhere), x and z (in right disjunct R(x, z)).'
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
          explanation: 'Existential statements ("Some A are B") always pair ∃ with conjunction (∧), NEVER implication (→), because ∃x (A(x) → B(x)) is vacuously true if any non-A exists.',
          difficulty: 'Exam Level'
        }
      ]
    },
    {
      id: 'propositional-equivalences',
      title: 'Propositional Equivalences',
      summary: 'Algebraic laws of logic (De Morgan, Distributive, Absorption, Idempotent) and proving equivalence without truth tables.',
      readMinutes: 5,
      diagramType: 'equivalence-laws',
      diagramCaption: 'Logical Equivalence Transformation Stepper — examine algebraic identities and dual pairs.',
      concepts: [
        {
          heading: 'Core Algebraic Laws',
          body: 'Two propositions A and B are logically equivalent (A ≡ B) if A ↔ B is a tautology. Algebraic reduction is essential for simplifying expressions in UGC NET questions.',
          points: [
            'De Morgan’s Laws: ¬(P ∧ Q) ≡ ¬P ∨ ¬Q and ¬(P ∨ Q) ≡ ¬P ∧ ¬Q.',
            'Distributive Laws: P ∨ (Q ∧ R) ≡ (P ∨ Q) ∧ (P ∨ R) and P ∧ (Q ∨ R) ≡ (P ∧ Q) ∨ (P ∧ R).',
            'Absorption Laws: P ∨ (P ∧ Q) ≡ P and P ∧ (P ∨ Q) ≡ P.',
            'Exportation Law: ((P ∧ Q) → R) ≡ (P → (Q → R)).'
          ]
        },
        {
          heading: 'Duality Principle',
          body: 'The dual of a compound proposition (containing only ¬, ∧, ∨) is obtained by replacing ∧ with ∨, ∨ with ∧, T with F, and F with T. If A ≡ B, then A* ≡ B*.'
        }
      ],
      formulas: [
        { label: 'De Morgan', expression: '¬(P ∧ Q) ≡ ¬P ∨ ¬Q' },
        { label: 'Absorption', expression: 'P ∨ (P ∧ Q) ≡ P' },
        { label: 'Exportation', expression: '(P ∧ Q) → R ≡ P → (Q → R)' },
        { label: 'Implication Distribution', expression: 'P → (Q → R) ≡ (P → Q) → (P → R)' }
      ],
      examTips: [
        'Watch out for Implication Non-Associativity: (P → Q) → R is NOT equivalent to P → (Q → R).',
        'Check ¬(P → Q) carefully: it simplifies to P ∧ ¬Q (NOT ¬P → ¬Q).'
      ],
      examples: [
        {
          title: 'Simplifying Nested Implications',
          problem: 'Simplify ¬(P → (¬Q ∧ R)) to a form using only ¬, ∧, ∨.',
          steps: [
            'Apply ¬(A → B) ≡ A ∧ ¬B with A = P and B = (¬Q ∧ R).',
            'Result: P ∧ ¬(¬Q ∧ R).',
            'Apply De Morgan’s Law to ¬(¬Q ∧ R): ¬(¬Q) ∨ ¬R ≡ Q ∨ ¬R.',
            'Final expression: P ∧ (Q ∨ ¬R).'
          ],
          answer: 'P ∧ (Q ∨ ¬R)'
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
          explanation: 'Implication is NOT associative. When P = F, Q = F, R = F: (F → F) → F = T → F = F, whereas F → (F → F) = F → T = T.',
          difficulty: 'Exam Level'
        }
      ]
    },
    {
      id: 'normal-forms',
      title: 'Normal Forms',
      summary: 'Disjunctive Normal Form (DNF), Conjunctive Normal Form (CNF), Principal/Canonical PDNF & PCNF, and Prenex Normal Form.',
      readMinutes: 6,
      diagramType: 'normal-forms',
      diagramCaption: 'CNF / DNF Structure & Minterm-Maxterm Dual Visualizer — toggle rows to derive canonical PDNF and PCNF.',
      concepts: [
        {
          heading: 'DNF and CNF',
          body: 'Normal forms standardize arbitrary formulas for automated theorem proving (SAT solvers, Resolution).',
          points: [
            'Literal: an atomic variable P or its negation ¬P.',
            'DNF (Sum of Products): Disjunction (∨) of conjunctions (∧) of literals, e.g., (P ∧ ¬Q) ∨ (Q ∧ R).',
            'CNF (Product of Sums): Conjunction (∧) of disjunctions (∨) of literals, e.g., (P ∨ ¬Q) ∧ (¬P ∨ R).'
          ]
        },
        {
          heading: 'Principal (Canonical) PDNF & PCNF',
          body: 'In Principal DNF (PDNF), every minterm contains all n variables (either positive or negated). In Principal CNF (PCNF), every maxterm contains all n variables.',
          points: [
            'PDNF is constructed from truth table rows where the formula evaluates to True (minterms mᵢ).',
            'PCNF is constructed from truth table rows where the formula evaluates to False (maxterms Mᵢ).',
            'PDNF and PCNF are unique up to ordering for any propositional function!'
          ]
        }
      ],
      formulas: [
        { label: 'Minterm / Maxterm Complement', expression: '¬mᵢ ≡ Mᵢ', note: 'De Morgan duality' },
        { label: 'PDNF + PCNF Count', expression: '|PDNF| + |PCNF| = 2^n', note: 'Sum of minterms & maxterms' },
        { label: 'CNF Tautology Check', expression: 'A clause is valid iff it has P and ¬P', note: 'Complementary literals' }
      ],
      examTips: [
        'Validity of a CNF formula is trivial to check in O(n): a CNF is a tautology iff EVERY clause contains a complementary pair (P ∨ ¬P).',
        'Satisfiability of a DNF formula is trivial: a DNF is satisfiable iff AT LEAST ONE product term has no complementary pair (P ∧ ¬P).'
      ],
      examples: [
        {
          title: 'Finding PCNF from PDNF',
          problem: 'A formula f(P, Q) has PDNF = (P ∧ Q) ∨ (¬P ∧ ¬Q). Find its PCNF.',
          steps: [
            'Identify true rows: (T, T) [m₃] and (F, F) [m₀].',
            'Remaining false rows are (T, F) [m₂] and (F, T) [m₁].',
            'Write maxterm for (T, F): (¬P ∨ Q). Write maxterm for (F, T): (P ∨ ¬Q).',
            'Combine with ∧: (¬P ∨ Q) ∧ (P ∨ ¬Q).'
          ],
          answer: 'PCNF = (¬P ∨ Q) ∧ (P ∨ ¬Q)'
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
          explanation: 'A CNF is valid (tautology) iff every clause contains a complementary literal pair (P ∨ ¬P), checkable in polynomial/linear time. (CNF-SAT is NP-complete.)',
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
          explanation: 'Replace each implication using A → B ≡ ¬A ∨ B: (¬P ∨ Q) ∧ (¬Q ∨ P), which is already a conjunction of disjunctions of literals.',
          difficulty: 'Core'
        }
      ]
    },
    {
      id: 'predicates-quantifiers',
      title: 'Predicates and Quantifiers',
      summary: 'Universal (∀) and Existential (∃) quantifiers, uniqueness quantifier (∃!), De Morgan’s laws for quantifiers, and distributivity.',
      readMinutes: 6,
      diagramType: 'predicate-quantifiers',
      diagramCaption: 'Quantifier Equivalence & Domain Explorer — test ∀ and ∃ over finite integer domains.',
      concepts: [
        {
          heading: 'Universal & Existential Semantics',
          body: 'Over a finite domain D = {x₁, x₂, ..., xₙ}, quantifiers behave like generalized conjunctions and disjunctions.',
          points: [
            '∀x P(x) ≡ P(x₁) ∧ P(x₂) ∧ ... ∧ P(xₙ) — needs only ONE counterexample to be False.',
            '∃x P(x) ≡ P(x₁) ∨ P(x₂) ∨ ... ∨ P(xₙ) — needs only ONE witness to be True.',
            'Uniqueness quantifier ∃!x P(x) means: ∃x (P(x) ∧ ∀y (P(y) → y = x)).'
          ]
        },
        {
          heading: 'Distributivity Pitfalls (High-Yield NET Topic)',
          body: 'Quantifiers distribute cleanly across only one operator each—mixing them breaks equivalence!',
          points: [
            '∀ distributes over ∧: ∀x (P(x) ∧ Q(x)) ≡ ∀x P(x) ∧ ∀x Q(x).',
            '∃ distributes over ∨: ∃x (P(x) ∨ Q(x)) ≡ ∃x P(x) ∨ ∃x Q(x).',
            'WARNING: ∀x (P(x) ∨ Q(x)) is NOT equivalent to ∀x P(x) ∨ ∀x Q(x).',
            'WARNING: ∃x (P(x) ∧ Q(x)) is NOT equivalent to ∃x P(x) ∧ ∃x Q(x).'
          ]
        }
      ],
      formulas: [
        { label: 'Negating Universal', expression: '¬∀x P(x) ≡ ∃x ¬P(x)' },
        { label: 'Negating Existential', expression: '¬∃x P(x) ≡ ∀x ¬P(x)' },
        { label: 'Null Quantification', expression: '∀x (P(x) ∨ C) ≡ (∀x P(x)) ∨ C', note: 'when x not free in C' }
      ],
      examTips: [
        'For "All A are B": ALWAYS use ∀x (A(x) → B(x)), never ∀x (A(x) ∧ B(x)).',
        'On an empty domain, ∀x P(x) is vacuously True while ∃x P(x) is False; standard FOL assumes a non-empty domain.'
      ],
      examples: [
        {
          title: 'Disproving Distributivity of ∃ over ∧',
          problem: 'Show that ∃x (Even(x) ∧ Odd(x)) is not equivalent to ∃x Even(x) ∧ ∃x Odd(x) over ℤ.',
          steps: [
            'Evaluate LHS: No integer is simultaneously even and odd, so LHS = False.',
            'Evaluate RHS: 2 is even (True) and 3 is odd (True), so RHS = True ∧ True = True.',
            'Since False ≠ True, ∃ does NOT distribute over ∧.'
          ],
          answer: 'RHS → LHS fails; only LHS → RHS holds universally.'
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
          explanation: 'If P holds for all x, or Q holds for all x, then P ∨ Q certainly holds for all x. The reverse implication fails (e.g., Even(x) ∨ Odd(x)).',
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
          explanation: '"At most one" allows zero elements to satisfy P, or one. ∀x∀y ((P(x) ∧ P(y)) → x = y) holds if 0 or 1 element satisfies P.',
          difficulty: 'Moderate'
        }
      ]
    },
    {
      id: 'nested-quantifiers',
      title: 'Nested Quantifiers',
      summary: 'Order of quantifiers (∀x∃y vs ∃y∀x), negation of multi-quantifier statements, and translating mathematical definitions.',
      readMinutes: 6,
      diagramType: 'predicate-quantifiers',
      diagramCaption: 'Nested Quantifier Matrix — inspect ∀x∃y vs ∃y∀x across a 2D relation grid.',
      concepts: [
        {
          heading: 'Order of Quantifiers Matters',
          body: 'Same-type quantifiers commute (∀x∀y ≡ ∀y∀x and ∃x∃y ≡ ∃y∃x), but alternating quantifiers NEVER commute cleanly.',
          points: [
            '∀x ∃y L(x, y): "For every x, there exists a (possibly different) y such that L(x, y)." (y depends on x).',
            '∃y ∀x L(x, y): "There is ONE single y that works for ALL x simultaneously." (y is independent of x).',
            'Important Hierarchy: ∃y ∀x P(x, y) → ∀x ∃y P(x, y) is always VALID, while the converse is false!'
          ]
        },
        {
          heading: 'Negating Nested Quantifiers',
          body: 'Push the negation symbol inward step by step, flipping ∀ ↔ ∃ at each quantifier crossed, until ¬ reaches the inner predicate.'
        }
      ],
      formulas: [
        { label: 'Quantifier Hierarchy', expression: '∃y ∀x P(x, y) ⊨ ∀x ∃y P(x, y)' },
        { label: 'Nested Negation', expression: '¬∀x ∃y ∀z P(x, y, z) ≡ ∃x ∀y ∃z ¬P(x, y, z)' }
      ],
      examTips: [
        'Think of ∀x∃y as a game: Opponent picks x first, then you get to choose y depending on x. In ∃y∀x, you must commit to y BEFORE seeing x!',
        'Limit definition (ε-δ) is a classic 3-quantifier formula: ∀ε>0 ∃δ>0 ∀x (0 < |x−a| < δ → |f(x)−L| < ε).'
      ],
      examples: [
        {
          title: 'Comparing ∀x∃y vs ∃y∀x over ℤ',
          problem: 'Evaluate ∀x ∃y (x + y = 0) and ∃y ∀x (x + y = 0) where domain is integers ℤ.',
          steps: [
            'For ∀x ∃y (x + y = 0): given any integer x, choose y = −x. Then x + (−x) = 0. So this is TRUE.',
            'For ∃y ∀x (x + y = 0): there would need to be a single fixed integer y such that x + y = 0 for every integer x (say x = 1 and x = 2), which forces y = −1 and y = −2 simultaneously. Impossible, so FALSE.'
          ],
          answer: '∀x∃y (x + y = 0) is TRUE; ∃y∀x (x + y = 0) is FALSE.'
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
          explanation: 'Choosing y = 1 satisfies x · 1 = x for all x ∈ ℝ (even x = 0). Option B fails at x = 0 because 0 has no multiplicative inverse.',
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
          explanation: '∀x ∃y (x ≠ y ∧ P(x, y)) says for every person x, there exists a person y distinct from x whom x likes (leaving P(x, x) unconstrained: "except possibly themselves").',
          difficulty: 'Exam Level'
        }
      ]
    },
    {
      id: 'rules-of-inference',
      title: 'Rules of Inference',
      summary: 'Valid deductive arguments, Modus Ponens, Modus Tollens, Hypothetical & Disjunctive Syllogism, Resolution, Universal/Existential Instantiation, and Fallacies.',
      readMinutes: 6,
      diagramType: 'inference-rules',
      diagramCaption: 'Inference Derivation & Resolution Stepper — trace premise-to-conclusion validity rules.',
      concepts: [
        {
          heading: 'Propositional Rules of Inference',
          body: 'An argument (P₁ ∧ P₂ ∧ ... ∧ Pₙ) → Q is valid if whenever all premises Pᵢ are true, conclusion Q must be true.',
          points: [
            'Modus Ponens: P, P → Q ⊢ Q',
            'Modus Tollens: ¬Q, P → Q ⊢ ¬P',
            'Hypothetical Syllogism: P → Q, Q → R ⊢ P → R',
            'Disjunctive Syllogism: P ∨ Q, ¬P ⊢ Q',
            'Resolution: P ∨ Q, ¬P ∨ R ⊢ Q ∨ R (foundation of automated theorem proving)'
          ]
        },
        {
          heading: 'Quantified Inference & Common Fallacies',
          body: 'Moving between quantified and ground statements requires strict ordering rules.',
          points: [
            'Universal Instantiation (UI): ∀x P(x) ⊢ P(c) for any arbitrary c.',
            'Existential Instantiation (EI): ∃x P(x) ⊢ P(c) for a NEW constant c not previously used.',
            'Fallacy of Affirming the Consequent: (P → Q) ∧ Q ⊬ P (Invalid!).',
            'Fallacy of Denying the Antecedent: (P → Q) ∧ ¬P ⊬ ¬Q (Invalid!).'
          ]
        }
      ],
      formulas: [
        { label: 'Resolution Rule', expression: '(A ∨ B) ∧ (¬A ∨ C) ⇒ (B ∨ C)' },
        { label: 'Constructive Dilemma', expression: '(P → Q) ∧ (R → S) ∧ (P ∨ R) ⇒ (Q ∨ S)' }
      ],
      examTips: [
        'In Resolution refutation, negate the desired conclusion, convert all statements to CNF clauses, and derive the empty clause (□).',
        'Never apply Universal Generalization (UG) to a constant introduced by Existential Instantiation (EI)!'
      ],
      examples: [
        {
          title: 'Deriving a Conclusion via Resolution',
          problem: 'Given premises: (1) ¬P ∨ Q, (2) ¬Q ∨ R, (3) P. Prove R.',
          steps: [
            'Resolve (1) ¬P ∨ Q and (3) P on literal P to derive Q.',
            'Resolve Q with (2) ¬Q ∨ R on literal Q to derive R.',
            'Alternatively, add ¬R and derive the empty clause □.'
          ],
          answer: 'R follows validly in 2 resolution steps.'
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
          explanation: 'P → Q and Q does not imply P; this is the Fallacy of Affirming the Consequent (when P = F and Q = T, both premises are true but P is false).',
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
          explanation: 'Resolving on the complementary literals P and ¬P merges the remaining literals into (Q ∨ Q ∨ ¬R ∨ S) ≡ Q ∨ ¬R ∨ S.',
          difficulty: 'Moderate'
        }
      ]
    }
  ]
};
