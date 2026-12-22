import { Section } from '../../types/curriculum';

export const optimizationSection: Section = {
  id: 'u1-s7-optimization',
  number: 7,
  title: 'Optimization (Linear Programming & PERT-CPM)',
  shortTitle: 'Optimization',
  description: 'Optimization selects the best feasible decision under constraints. Combines linear programming, graphical & simplex methods, duality/sensitivity, integer programming, transportation & assignment models, and PERT–CPM project scheduling.',
  topics: [
    {
      id: 'lp-mathematical-model',
      title: 'Linear Programming - Mathematical Model',
      summary: 'A linear programming problem (LPP) optimizes a linear objective Z = c₁x₁ + … + cₙxₙ subject to linear constraints and non-negativity restrictions.',
      readMinutes: 5,
      diagramType: 'lp-graphical',
      diagramCaption: 'LP Feasible Region & Convexity Explorer — inspect linear half-spaces intersecting into a convex polygon.',
      concepts: [
        {
          heading: '7.1 Mathematical Formulation of an LPP',
          body: 'Linear programming optimizes a linear objective Z = c₁x₁ + c₂x₂ + … + cₙxₙ subject to linear constraints aᵢ₁x₁ + … + aᵢₙxₙ (≤, =, or ≥) bᵢ, plus non-negativity restrictions xⱼ ≥ 0 (unless specified otherwise).',
          points: [
            'Decision variables: represent quantitative choices to be made.',
            'Objective function: measures the quantity to maximize (profit) or minimize (cost).',
            'Constraints: represent limited resources, capacities, or requirements.',
            'Feasible region: contains all points satisfying every constraint.'
          ]
        }
      ],
      tables: [
        {
          title: 'Core Linear Programming Terminology',
          headers: ['Term', 'Meaning'],
          rows: [
            ['Feasible solution', 'Satisfies all constraints and non-negativity restrictions.'],
            ['Optimal solution', 'Feasible solution achieving the best objective value.'],
            ['Infeasible', 'No point satisfies all constraints simultaneously.'],
            ['Unbounded', 'Objective can improve without finite limit in the feasible region.'],
            ['Redundant constraint', 'Removing it does not change the feasible region.'],
            ['Binding constraint', 'Holds with equality at the optimal solution.']
          ]
        }
      ],
      formulas: [
        { label: 'Linear Objective', expression: 'Maximize / Minimize Z = c₁x₁ + c₂x₂ + … + cₙxₙ' },
        { label: 'Max Basic Solutions', expression: '≤ C(n, m) for m equations in n variables' }
      ],
      examTips: [
        'A feasible solution is NOT automatically optimal—check all constraints first, then optimize Z.',
        'Always verify non-negativity constraints (x, y ≥ 0) when setting up the model.'
      ],
      examples: [
        {
          title: 'Worked Example — Production LP Formulation',
          problem: 'A factory makes products X and Y earning ₹40 and ₹30 per unit. X uses 2 machine-hours and Y uses 1 (max 100 machine-hours). X uses 1 labour-hour and Y uses 2 (max 80 labour-hours). Formulate the LP model.',
          steps: [
            'Let x and y be the quantities produced of X and Y.',
            'Objective: Maximize Z = 40x + 30y.',
            'Machine-hour constraint: 2x + y ≤ 100.',
            'Labour-hour constraint: x + 2y ≤ 80.',
            'Non-negativity: x ≥ 0, y ≥ 0.'
          ],
          answer: 'Max Z = 40x + 30y s.t. 2x + y ≤ 100, x + 2y ≤ 80, x, y ≥ 0.'
        }
      ],
      quiz: [
        {
          id: 'lp-q1',
          topicId: 'lp-mathematical-model',
          question: 'Given m linear equality constraints in n variables (n > m), what is the maximum possible number of basic solutions?',
          options: ['m · n', '2^n', 'C(n, m)', 'P(n, m)'],
          correctIndex: 2,
          explanation: 'Choosing m basic variables out of n variables can be done in at most C(n, m) ways.',
          difficulty: 'Core',
          yearTag: 'UGC NET PYQ'
        },
        {
          id: 'lp-q2',
          topicId: 'lp-mathematical-model',
          question: 'A Basic Feasible Solution (BFS) of an LP problem is called DEGENERATE when:',
          options: [
            'No feasible region exists',
            'The objective value is unbounded',
            'At least one basic variable takes the value zero',
            'A non-basic variable has zero reduced cost'
          ],
          correctIndex: 2,
          explanation: 'Degeneracy occurs when one or more basic variables equal zero, which can cause Simplex cycling if not broken (e.g., Bland’s rule).',
          difficulty: 'Core'
        },
        {
          id: 'lp-q3',
          topicId: 'lp-mathematical-model',
          question: 'The set of all feasible solutions to a Linear Programming problem is always:',
          options: ['A concave set', 'A convex set', 'A finite set', 'Bounded'],
          correctIndex: 1,
          explanation: 'Every linear inequality defines a closed half-space (convex), and the intersection of convex sets is always convex.',
          difficulty: 'Core'
        }
      ]
    },
    {
      id: 'graphical-solution',
      title: 'Graphical Solution',
      summary: 'Solves 2-variable LPs by plotting constraint half-planes, identifying feasible corner points, and evaluating Z at every vertex.',
      readMinutes: 5,
      diagramType: 'lp-graphical',
      diagramCaption: 'Interactive 2D LP Graphical Solver — drag objective weights (c₁, c₂) to slide the iso-profit line across corner points!',
      concepts: [
        {
          heading: '7.2 Five-Step Graphical Corner-Point Method',
          body: 'Applicable to two decision variables. For a bounded LP with a non-empty feasible region, at least one optimum occurs at a corner point:',
          points: [
            '1. Convert inequalities to boundary lines.',
            '2. Plot each line and identify the correct half-plane using a test point (e.g., (0, 0)).',
            '3. Intersect all half-planes with non-negativity constraints (x ≥ 0, y ≥ 0).',
            '4. Find feasible vertices by solving pairs of boundary equations.',
            '5. Evaluate Z at every feasible vertex rather than guessing visually.'
          ]
        },
        {
          heading: 'Iso-Profit / Iso-Cost Lines & Multiple Optima',
          body: 'Iso-profit or iso-cost lines are lines of constant objective value. If an objective line is parallel to a binding edge at optimum, there may be multiple (infinitely many) optimal solutions along that edge.'
        }
      ],
      formulas: [
        { label: 'Iso-Profit Line', expression: 'c₁x + c₂y = Z' },
        { label: 'Parallel Edge Condition', expression: 'Objective slope matches binding constraint slope ⇒ multiple optima' }
      ],
      examTips: [
        'Never guess the optimal corner visually—always solve the intersecting boundary equations and evaluate Z at every feasible vertex.',
        'An unbounded feasible region does not automatically mean an unbounded objective; it depends on the optimization direction.'
      ],
      examples: [
        {
          title: 'Worked Example — Corner-Point Evaluation',
          problem: 'Solve the factory model: Maximize Z = 40x + 30y subject to 2x + y ≤ 100, x + 2y ≤ 80, x, y ≥ 0.',
          steps: [
            'Axis intercepts and constraint intersection give feasible corners: (0, 0), (50, 0), (0, 40), and the intersection of 2x + y = 100 and x + 2y = 80.',
            'Solving the system gives x = 40, y = 20.',
            'Evaluate Z at each vertex: Z(0,0) = 0; Z(50,0) = 2000; Z(0,40) = 1200; Z(40,20) = 40(40) + 30(20) = 2200.'
          ],
          answer: 'Optimal solution: x = 40, y = 20 with maximum Z = ₹2200.'
        }
      ],
      quiz: [
        {
          id: 'gph-q1',
          topicId: 'graphical-solution',
          question: 'When the objective function line in a 2-variable LP is parallel to a binding constraint forming the optimal boundary, the LP has:',
          options: [
            'An infeasible solution',
            'An unbounded solution',
            'Infinitely many optimal solutions',
            'A degenerate unique solution'
          ],
          correctIndex: 2,
          explanation: 'Every point along the line segment connecting the two optimal adjacent vertices yields the exact same maximum/minimum Z.',
          difficulty: 'Core'
        },
        {
          id: 'gph-q2',
          topicId: 'graphical-solution',
          question: 'If an LP problem has an unbounded feasible region, then its optimal objective value is:',
          options: [
            'Always unbounded',
            'Always finite',
            'Either finite or unbounded depending on the objective direction',
            'Always infeasible'
          ],
          correctIndex: 2,
          explanation: 'An unbounded feasible region can still have a finite optimum (e.g., minimizing x₁ + x₂ subject to x₁ ≥ 2, x₂ ≥ 3 gives finite min 5).',
          difficulty: 'Moderate',
          yearTag: 'UGC NET PYQ'
        },
        {
          id: 'gph-q3',
          topicId: 'graphical-solution',
          question: 'Maximize Z = 5x₁ + 3x₂ subject to x₁ + x₂ ≤ 6, x₁ ≤ 4, x₂ ≤ 3, x₁, x₂ ≥ 0.',
          options: ['24', '26', '28', '30'],
          correctIndex: 1,
          explanation: 'Vertices: (0,0)→0, (4,0)→20, (4,2)→26, (3,3)→24, (0,3)→9. Maximum is 26 at (4, 2).',
          difficulty: 'Core'
        }
      ]
    },
    {
      id: 'simplex-dual-simplex',
      title: 'Simplex and Dual Simplex Method',
      summary: 'Simplex moves between adjacent basic feasible solutions using slack/surplus/artificial variables, minimum-ratio test, Big-M/Two-Phase, and Dual Simplex.',
      readMinutes: 7,
      diagramType: 'simplex-tableau',
      diagramCaption: 'Interactive Simplex Tableau Stepper — inspect pivot column, min-ratio leaving row, and optimality (Z_j − C_j) checks.',
      concepts: [
        {
          heading: '7.3 & 7.4 Primal Simplex, Standard Form, Big-M & Two-Phase',
          body: 'Simplex moves from one basic feasible solution (corner point) to an adjacent one while improving Z until an optimality condition is met.',
          points: [
            'Standard-form conversion: add a non-negative slack variable (+s) to ≤ constraints; subtract a surplus variable (−s) from ≥ constraints and generally add an artificial variable to get an initial basis.',
            'Entering & Leaving: choose an entering variable that improves Z; use the minimum non-negative ratio bᵢ / aᵢⱼ among positive pivot-column entries to choose the leaving variable, then pivot.',
            'Big-M assigns artificial variables a large penalty (−M for max, +M for min); Two-Phase first minimizes the sum of artificial variables (Phase I), and if optimum is 0, optimizes the original objective (Phase II).'
          ]
        },
        {
          heading: '7.5 Dual Simplex Method',
          body: 'Dual simplex maintains dual feasibility (optimality condition satisfied) while restoring primal feasibility when some RHS value is negative. It chooses a leaving row with a negative RHS and selects an entering column using the dual ratio test (it is NOT simply the ordinary simplex method run backwards).'
        }
      ],
      formulas: [
        { label: 'Slack & Surplus Rules', expression: '≤ constraint: add +s ≥ 0 ; ≥ constraint: subtract −s ≥ 0 (+ artificial)' },
        { label: 'Minimum Ratio Test', expression: 'min { bᵢ / aᵢⱼ | aᵢⱼ > 0 }' }
      ],
      examTips: [
        'Sign-convention trap: Simplex tableau sign rules vary by whether the objective row is written as Cⱼ − Zⱼ or Zⱼ − Cⱼ. Always state your convention and apply it consistently.',
        'Dual simplex applies when the tableau satisfies dual optimality yet has an infeasible (negative) RHS.'
      ],
      examples: [
        {
          title: 'Worked Example — Setting Up Initial Simplex Basis',
          problem: 'Convert 2x + y ≤ 100 and x + 2y ≤ 80 (x, y ≥ 0) into standard form for Simplex.',
          steps: [
            'Introduce non-negative slack variables s₁, s₂ ≥ 0.',
            'Constraints become 2x + y + s₁ = 100 and x + 2y + s₂ = 80.',
            'Setting nonbasic variables x = y = 0 gives the initial basic feasible solution s₁ = 100, s₂ = 80.'
          ],
          answer: 'Basic variables {s₁ = 100, s₂ = 80}; nonbasic {x = 0, y = 0}.'
        }
      ],
      quiz: [
        {
          id: 'sim-q1',
          topicId: 'simplex-dual-simplex',
          question: 'During a Simplex iteration for maximization, if all entries in the entering variable’s pivot column are ≤ 0, the LP problem has:',
          options: [
            'An infeasible solution',
            'An unbounded solution',
            'A degenerate solution',
            'Alternative optimal solutions'
          ],
          correctIndex: 1,
          explanation: 'With no positive pivot ratios, the entering variable can increase arbitrarily without violating any constraint, yielding an unbounded objective.',
          difficulty: 'Core',
          yearTag: 'UGC NET PYQ'
        },
        {
          id: 'sim-q2',
          topicId: 'simplex-dual-simplex',
          question: 'If the Primal LP problem has an unbounded optimal solution, then its Dual problem MUST be:',
          options: ['Unbounded', 'Feasible with unique optimum', 'Infeasible', 'Degenerate'],
          correctIndex: 2,
          explanation: 'By Weak Duality, any dual feasible value would bound all primal values from above; thus an unbounded primal forces the dual to be infeasible.',
          difficulty: 'Core'
        },
        {
          id: 'sim-q3',
          topicId: 'simplex-dual-simplex',
          question: 'Which statement accurately describes the Dual Simplex Method?',
          options: [
            'Maintains primal feasibility and seeks optimality',
            'Maintains optimality (dual feasibility) and works toward primal feasibility',
            'Only applies to Integer Programming',
            'Requires artificial variables for ≤ constraints'
          ],
          correctIndex: 1,
          explanation: 'Dual Simplex starts with an optimal tableau (Z_j − C_j ≥ 0 for max) that has negative RHS values and pivots to remove infeasibility.',
          difficulty: 'Moderate'
        }
      ]
    },
    {
      id: 'sensitivity-analysis',
      title: 'Sensitivity Analysis',
      summary: 'Covers primal–dual correspondence, shadow prices (marginal value of resources), reduced costs, and allowable increase/decrease ranges keeping the current basis optimal.',
      readMinutes: 5,
      diagramType: 'simplex-tableau',
      diagramCaption: 'Sensitivity & Shadow Price Explorer — inspect how optimal basis and shadow prices respond to RHS and c_j perturbations.',
      concepts: [
        {
          heading: '7.6 Duality & Post-Optimality Sensitivity Analysis',
          body: 'Every LP has an associated dual problem. In a standard maximization problem with ≤ resource constraints and non-negative variables, the dual is a minimization problem with ≥ constraints whose dual variables represent shadow prices.',
          points: [
            'Shadow price: marginal change in optimal objective value from one additional unit of a resource, valid ONLY within the allowable RHS sensitivity range.',
            'Reduced cost: how much an objective coefficient of a nonbasic variable must improve before entering the basis becomes attractive.',
            'Allowable increase/decrease ranges identify where the current optimal basis stays valid.',
            'A nonbinding constraint generally has zero shadow price in a regular LP optimum (though in degenerate cases, being binding does not automatically force a positive shadow price).'
          ]
        }
      ],
      formulas: [
        { label: 'Shadow Price Effect', expression: 'ΔZ* = (Shadow Price) × Δbᵢ (within allowable RHS range)' },
        { label: 'Non-Binding Resource', expression: 'Positive slack > 0 ⇒ regular shadow price = 0' }
      ],
      examTips: [
        'A shadow price of ₹8 holds only within the allowable RHS range where the current basis stays optimal—it does not apply for arbitrarily large changes.',
        'Nonbinding constraints have unused capacity, so adding more of that resource gives zero marginal improvement.'
      ],
      examples: [
        {
          title: 'Worked Example — Interpreting a Shadow Price',
          problem: 'A machine-hour constraint has a shadow price of ₹8 in an optimal production LP. What does this tell management?',
          steps: [
            'One additional machine-hour increases the optimal profit Z* by ₹8, provided the increase stays within the allowable RHS range.',
            'Beyond the allowable range, the optimal basis changes and ₹8 no longer applies.'
          ],
          answer: 'One extra machine-hour adds ₹8 to Z* within the allowable sensitivity range.'
        }
      ],
      quiz: [
        {
          id: 'sen-q1',
          topicId: 'sensitivity-analysis',
          question: 'If a ≤ resource constraint in an optimal LP solution has positive slack (sᵢ* > 0), what is its shadow price?',
          options: ['Negative', 'Zero', 'Equal to cᵢ', 'Infinite'],
          correctIndex: 1,
          explanation: 'By Complementary Slackness (sᵢ* · yᵢ* = 0), positive slack forces the corresponding dual variable (shadow price) yᵢ* to be 0.',
          difficulty: 'Core'
        },
        {
          id: 'sen-q2',
          topicId: 'sensitivity-analysis',
          question: 'Where can the optimal shadow prices for ≤ constraints be read directly in the final optimal Simplex tableau?',
          options: [
            'In the RHS column',
            'In the Z_j − C_j row under the slack variables',
            'In the pivot column',
            'On the main diagonal'
          ],
          correctIndex: 1,
          explanation: 'Because slacks start as an identity matrix, their final Z_j − C_j entries equal B⁻¹ c_B = y*, the optimal dual variables (shadow prices).',
          difficulty: 'Moderate',
          yearTag: 'UGC NET PYQ'
        },
        {
          id: 'sen-q3',
          topicId: 'sensitivity-analysis',
          question: 'What happens to the optimal objective value of a Maximization LP if a new linear constraint is added?',
          options: [
            'It strictly increases',
            'It either decreases or stays the same',
            'It always becomes unbounded',
            'It always stays identical'
          ],
          correctIndex: 1,
          explanation: 'Adding a constraint shrinks (or preserves) the feasible region, so the maximum cannot increase—it stays the same or decreases.',
          difficulty: 'Core'
        }
      ]
    },
    {
      id: 'integer-programming',
      title: 'Integer Programming',
      summary: 'Requires some or all variables to be integers (or binary 0–1 decisions). Covers LP relaxation bounds, branch-and-bound, cutting planes, and the integrality gap.',
      readMinutes: 5,
      diagramType: 'lp-graphical',
      diagramCaption: 'Integer Lattice & Branch-and-Bound Explorer — compare continuous LP relaxation optimum against integer grid points.',
      concepts: [
        {
          heading: '7.7 Integer & Binary Models, Branch-and-Bound & Cutting Planes',
          body: 'An integer programming problem requires some or all decision variables to be integers. Binary (0–1) variables represent yes/no, selected/not-selected, or activation decisions. Integer problems are generally harder than continuous LPs.',
          points: [
            'LP relaxation removes integrality restrictions and provides a bound, though its solution may be fractional and unusable.',
            'Branch-and-bound: solve LP relaxation; if fractional, branch with constraints such as x ≤ ⌊x*⌋ and x ≥ ⌈x*⌉; prune branches that cannot beat the incumbent.',
            'Cutting planes: add valid inequalities that remove fractional LP solutions without removing any feasible integer point.',
            'Integrality gap: difference (or ratio) between the integer optimum and the LP-relaxation bound.'
          ]
        }
      ],
      formulas: [
        { label: 'Branching Inequalities', expression: 'x ≤ ⌊x*⌋  or  x ≥ ⌈x*⌉' },
        { label: 'Relaxation Bound (Max)', expression: 'Z*_ILP ≤ Z*_LP_Relaxation' }
      ],
      examTips: [
        'Ordinary rounding of an LP relaxation optimum is unreliable: rounding up may become infeasible, and rounding down may be suboptimal.',
        'For maximization, LP relaxation always gives an upper bound on the integer optimum.'
      ],
      examples: [
        {
          title: 'Worked Example — Why Rounding Can Fail',
          problem: 'Suppose an LP relaxation gives x = 2.6 where x must be an integer. Why can simple rounding fail?',
          steps: [
            'Rounding x = 2.6 up to 3 may violate a tight resource constraint (infeasible).',
            'Rounding down to 2 may satisfy all constraints yet miss a strictly better feasible integer combination.',
            'Instead, branch-and-bound splits into subproblems x ≤ 2 and x ≥ 3.'
          ],
          answer: 'Branch on x ≤ 2 and x ≥ 3 rather than blindly rounding 2.6.'
        }
      ],
      quiz: [
        {
          id: 'ip-q1',
          topicId: 'integer-programming',
          question: 'For a Maximization Integer Linear Program (ILP), how does the optimal value Z*_ILP compare to its continuous LP relaxation value Z*_LP?',
          options: [
            'Z*_ILP ≥ Z*_LP always',
            'Z*_ILP ≤ Z*_LP always',
            'Z*_ILP = Z*_LP always',
            'No general inequality exists'
          ],
          correctIndex: 1,
          explanation: 'Because every integer feasible solution is also feasible in the continuous LP relaxation, the relaxed maximum is always an upper bound: Z*_ILP ≤ Z*_LP.',
          difficulty: 'Core'
        },
        {
          id: 'ip-q2',
          topicId: 'integer-programming',
          question: 'Which algorithm solves Pure Integer Programming by iteratively adding linear inequalities derived from the fractional parts of optimal Simplex rows?',
          options: [
            'Hungarian Algorithm',
            'Gomory’s Cutting Plane Method',
            'Vogel’s Approximation Method',
            'MODI Method'
          ],
          correctIndex: 1,
          explanation: 'Ralph Gomory’s Cutting Plane algorithm generates valid fractional cuts that slice off the fractional LP optimum while keeping all integer points.',
          difficulty: 'Core',
          yearTag: 'UGC NET PYQ'
        },
        {
          id: 'ip-q3',
          topicId: 'integer-programming',
          question: 'In a Branch-and-Bound tree for a Maximization ILP with current best integer incumbent Z_best = 42, when can an active node with LP relaxation value Z_node = 40.8 be pruned (fathomed)?',
          options: [
            'Never, because 40.8 is fractional',
            'Immediately, because its upper bound 40.8 < 42',
            'Only after branching on all variables',
            'Only if all variables are 0-1 binary'
          ],
          correctIndex: 1,
          explanation: 'Any integer descendant of that node can achieve at most 40.8, which cannot beat the incumbent 42—prune by bound.',
          difficulty: 'Moderate'
        }
      ]
    },
    {
      id: 'transportation-assignment',
      title: 'Transportation and Assignment Models',
      summary: 'Transportation minimizes shipping cost ΣΣ cᵢⱼxᵢⱼ via NW Corner, Least Cost, VAM, and MODI (u–v); Assignment solves one-to-one n × n matching via the 5-step Hungarian algorithm.',
      readMinutes: 7,
      diagramType: 'transportation-grid',
      diagramCaption: 'Transportation Cost Matrix & VAM / MODI Explorer — inspect supply/demand allocations, m+n−1 basis size, and u_i + v_j potentials.',
      concepts: [
        {
          heading: '7.8 Transportation Model, Initial BFS & MODI',
          body: 'Transportation problems minimize total cost Z = ΣᵢΣⱼ cᵢⱼxᵢⱼ meeting m supplies and n demands. Balanced when total supply equals total demand; otherwise add a dummy source or destination (zero cost unless penalized).',
          points: [
            'Initial BFS methods: North-West Corner (top-left allocation), Least Cost (lowest-cost available cell), Vogel’s Approximation Method / VAM (row/col penalty between two smallest costs).',
            'Non-degenerate BFS size: m + n − 1 occupied basic cells (if fewer, degeneracy occurs and a tiny ε allocation preserves the basis).',
            'MODI (u–v) optimality test: solve uᵢ + vⱼ = cᵢⱼ for occupied cells; evaluate Δᵢⱼ = cᵢⱼ − uᵢ − vⱼ for empty cells. Optimal for min iff all Δᵢⱼ ≥ 0; otherwise enter the most improving cell along an alternating +/− loop.'
          ]
        },
        {
          heading: '7.9 Assignment Model & Hungarian Algorithm',
          body: 'Each agent is assigned to one task in a square n × n matrix (pad dummy rows/columns if rectangular). Steps: (1) row minimum subtraction; (2) column minimum subtraction; (3) cover all zeros with minimum horizontal/vertical lines; (4) if lines = n, assign independent zeros; (5) otherwise subtract smallest uncovered entry θ from uncovered cells and add θ at intersections, repeating. For maximization, subtract every entry from the largest entry first; forbid assignments using large penalty M.'
        }
      ],
      formulas: [
        { label: 'Transportation Basis Size', expression: 'm + n − 1 occupied cells' },
        { label: 'MODI Optimality Test', expression: 'uᵢ + vⱼ = cᵢⱼ (occupied) ; Δᵢⱼ = cᵢⱼ − uᵢ − vⱼ ≥ 0' }
      ],
      examTips: [
        'Always check whether total supply equals total demand before counting m + n − 1 basic cells.',
        'For maximization assignment, subtract all entries from the maximum entry first to convert to minimization.'
      ],
      examples: [
        {
          title: 'Worked Example — Balanced Transportation Structure',
          problem: 'Two factories supply 20 and 30 units; two stores demand 25 and 25 units. Check balance and basis size.',
          steps: [
            'Total supply = 20 + 30 = 50; total demand = 25 + 25 = 50 ⇒ balanced.',
            'Every feasible plan ships 50 units total while respecting each supply and demand.',
            'Here m = 2, n = 2 ⇒ non-degenerate BFS has m + n − 1 = 2 + 2 − 1 = 3 basic cells.'
          ],
          answer: 'Balanced (50 units); 3 basic cells in a non-degenerate BFS.'
        }
      ],
      quiz: [
        {
          id: 'trp-q1',
          topicId: 'transportation-assignment',
          question: 'A balanced transportation problem with 5 origins and 6 destinations has how many basic variables in any non-degenerate Basic Feasible Solution?',
          options: ['10', '11', '12', '30'],
          correctIndex: 0,
          explanation: 'Formula: m + n − 1 = 5 + 6 − 1 = 10 basic allocations.',
          difficulty: 'Core',
          yearTag: 'UGC NET PYQ'
        },
        {
          id: 'trp-q2',
          topicId: 'transportation-assignment',
          question: 'Which method generally yields the closest-to-optimal initial Basic Feasible Solution in a transportation problem?',
          options: [
            'North-West Corner Rule',
            'Least Cost Method',
            'Vogel’s Approximation Method (VAM)',
            'Stepping Stone Method'
          ],
          correctIndex: 2,
          explanation: 'VAM uses opportunity-cost penalties (difference between smallest and second-smallest cell cost in each row/column) and usually produces an initial BFS at or very near optimal.',
          difficulty: 'Core'
        },
        {
          id: 'trp-q3',
          topicId: 'transportation-assignment',
          question: 'In an n × n Assignment Problem solved via Hungarian Method, if the minimum number of lines covering all zeros is k < n, what should be done next?',
          options: [
            'Stop; the optimal assignment is found.',
            'Subtract the smallest uncovered element θ from all uncovered elements, and add θ to elements at line intersections.',
            'Add a dummy row and column.',
            'Delete the covered rows.'
          ],
          correctIndex: 1,
          explanation: 'Subtracting θ from uncovered entries and adding θ at intersections creates at least one new zero without disturbing covered non-intersection entries.',
          difficulty: 'Moderate'
        }
      ]
    },
    {
      id: 'pert-cpm-diagram',
      title: 'PERT-CPM: Diagram Representation',
      summary: 'Represents activities and precedence via AON (nodes) or AOA (arrows + zero-duration dummy arrows). CPM uses known durations; PERT uses (a, m, b) estimates.',
      readMinutes: 5,
      diagramType: 'pert-cpm',
      diagramCaption: 'PERT-CPM Network Diagram — inspect AOA nodes, activity durations, and dummy dependency dashed arrows.',
      concepts: [
        {
          heading: '7.10 AON vs AOA & PERT Three-Time Estimates',
          body: 'A project network models activities and precedence constraints:',
          points: [
            'Activity-on-Node (AON): nodes represent activities; edges represent precedence.',
            'Activity-on-Arrow (AOA): arrows represent activities; dummy arrows represent precedence only and have zero duration.',
            'CPM commonly uses fixed/known activity durations, while PERT models uncertainty using optimistic (a), most likely (m), and pessimistic (b) estimates.'
          ]
        }
      ],
      formulas: [
        { label: 'PERT Expected Time', expression: 'tₑ = (a + 4m + b) / 6' },
        { label: 'PERT Variance & Std Dev', expression: 'σ² = ((b − a) / 6)² ; σ = (b − a) / 6' }
      ],
      examTips: [
        'PERT expected time tₑ is weighted 4× toward the most likely estimate m.',
        'Dummy arrows in AOA networks consume zero time and zero resources.'
      ],
      examples: [
        {
          title: 'Worked Example — PERT Duration, Variance & Std Deviation',
          problem: 'An activity has optimistic a = 2 days, most likely m = 5 days, and pessimistic b = 8 days. Find expected time tₑ, variance σ², and standard deviation σ.',
          steps: [
            'tₑ = (a + 4m + b) / 6 = (2 + 4×5 + 8) / 6 = 30 / 6 = 5 days.',
            'σ = (b − a) / 6 = (8 − 2) / 6 = 1 day.',
            'Variance σ² = ((8 − 2) / 6)² = 1 day².'
          ],
          answer: 'tₑ = 5 days, σ² = 1 day², σ = 1 day.'
        }
      ],
      quiz: [
        {
          id: 'pert-q1',
          topicId: 'pert-cpm-diagram',
          question: 'In a PERT project, an activity has t_o = 3, t_m = 6, and t_p = 15 days. What is its expected duration and variance?',
          options: [
            'Expected = 7, Variance = 4',
            'Expected = 8, Variance = 2',
            'Expected = 7, Variance = 2',
            'Expected = 6, Variance = 4'
          ],
          correctIndex: 0,
          explanation: 't_e = (3 + 4×6 + 15)/6 = 42/6 = 7. σ = (15 − 3)/6 = 2, so variance σ² = 2² = 4.',
          difficulty: 'Core',
          yearTag: 'UGC NET PYQ'
        },
        {
          id: 'pert-q2',
          topicId: 'pert-cpm-diagram',
          question: 'What is the primary purpose of a Dummy Activity in an Activity-on-Arrow (AOA) network?',
          options: [
            'To reduce total project cost',
            'To preserve precedence logic and ensure unique (i, j) event numbering without consuming time or resources',
            'To replace critical path activities',
            'To allow cycles in the project graph'
          ],
          correctIndex: 1,
          explanation: 'Dummy activities have 0 duration and 0 resource usage; they maintain exact precedence dependencies and unique start-end event pairs.',
          difficulty: 'Core'
        },
        {
          id: 'pert-q3',
          topicId: 'pert-cpm-diagram',
          question: 'How is the variance of the overall project completion time computed in PERT?',
          options: [
            'Sum of variances of ALL activities in the network',
            'Maximum variance among all activities',
            'Sum of variances of activities on the Critical Path',
            'Average variance of all paths'
          ],
          correctIndex: 2,
          explanation: 'By independence along the longest (critical) path, project duration variance equals the sum of variances of the critical-path activities.',
          difficulty: 'Moderate'
        }
      ]
    },
    {
      id: 'critical-path-calculations',
      title: 'Critical Path Calculations',
      summary: 'The critical path is the longest-duration path through the network. Forward pass computes ES/EF; backward pass computes LS/LF; zero total float identifies critical activities.',
      readMinutes: 6,
      diagramType: 'pert-cpm',
      diagramCaption: 'Interactive Critical Path Method (CPM) Analyzer — click any activity node to inspect ES, EF, LS, LF, Total Float, and Critical Path highlighting.',
      concepts: [
        {
          heading: '7.11 Forward Pass, Backward Pass & Total Float',
          body: 'The critical path is the longest-duration path through the project network; its length is the minimum project completion time when network and durations are fixed.',
          points: [
            'Forward pass: ES of start activities = 0; EF = ES + duration. With multiple predecessors, ES = max predecessor EF.',
            'Backward pass: set LF of final activities = project duration; LS = LF − duration. With multiple successors, LF = min successor LS.',
            'Activities with zero total float (TF = LS − ES = LF − EF = 0) are critical under standard CPM assumptions. Multiple critical paths may exist.'
          ]
        }
      ],
      tables: [
        {
          title: 'CPM Schedule Quantities',
          headers: ['Quantity', 'Meaning / Calculation'],
          rows: [
            ['ES', 'Earliest Start (0 for start activities; max predecessor EF).'],
            ['EF', 'Earliest Finish = ES + duration.'],
            ['LS', 'Latest Start without delaying project = LF − duration.'],
            ['LF', 'Latest Finish without delaying project (min successor LS).'],
            ['Total float (TF)', 'TF = LS − ES = LF − EF (0 on critical activities).']
          ]
        }
      ],
      formulas: [
        { label: 'Forward Pass', expression: 'EF = ES + d ; ES = max(predecessor EF)' },
        { label: 'Backward Pass', expression: 'LS = LF − d ; LF = min(successor LS)' },
        { label: 'Total Float', expression: 'TF = LS − ES = LF − EF' }
      ],
      examTips: [
        'Forward pass takes the MAXIMUM of predecessor EFs; backward pass takes the MINIMUM of successor LSs.',
        'Zero total float marks critical activities under standard CPM assumptions.'
      ],
      examples: [
        {
          title: 'Worked Example — Critical Path & Float in a Small Network',
          problem: 'A (3 days) starts the project. After A, B (4 days) and C (2 days) run in parallel. D (2 days) follows both B and C. Find the critical path, project duration, and C’s float.',
          steps: [
            'Path A–B–D takes 3 + 4 + 2 = 9 days.',
            'Path A–C–D takes 3 + 2 + 2 = 7 days.',
            'Longest path is A–B–D, so project duration = 9 days and A–B–D is critical (TF = 0).',
            'Activity C has Total Float = 9 − 7 = 2 days (it can finish up to 2 days later without delaying D’s earliest start of 7).'
          ],
          answer: 'Critical path = A–B–D (9 days); C has 2 days of float.'
        }
      ],
      quiz: [
        {
          id: 'cpm-q1',
          topicId: 'critical-path-calculations',
          question: 'Which inequality ALWAYS holds among Total Float (TF), Free Float (FF), and Independent Float (IF)?',
          options: [
            'TF ≤ FF ≤ IF',
            'IF ≤ FF ≤ TF',
            'FF ≤ IF ≤ TF',
            'IF ≤ TF ≤ FF'
          ],
          correctIndex: 1,
          explanation: 'Since E_j ≤ L_j and E_i ≤ L_i, we always have E_j − L_i − d ≤ E_j − E_i − d ≤ L_j − E_i − d, hence IF ≤ FF ≤ TF.',
          difficulty: 'Core',
          yearTag: 'UGC NET PYQ'
        },
        {
          id: 'cpm-q2',
          topicId: 'critical-path-calculations',
          question: 'For an activity (i → j) of duration 5, E_i = 8, L_i = 10, E_j = 15, L_j = 18. What is its Free Float?',
          options: ['0', '2', '5', '10'],
          correctIndex: 1,
          explanation: 'Free Float FF = E_j − E_i − d = 15 − 8 − 5 = 2.',
          difficulty: 'Core'
        },
        {
          id: 'cpm-q3',
          topicId: 'critical-path-calculations',
          question: 'The Critical Path in a PERT-CPM network represents:',
          options: [
            'The path with the fewest activities',
            'The shortest path from start to finish',
            'The longest path from start to finish (zero total float)',
            'The path with maximum total float'
          ],
          correctIndex: 2,
          explanation: 'The project cannot finish earlier than its longest dependency chain—hence the longest path dictates minimum project completion time and has zero float.',
          difficulty: 'Core'
        }
      ]
    },
    {
      id: 'resource-levelling',
      title: 'Resource Levelling',
      summary: 'Resource levelling resolves resource over-allocation/availability limits (and may extend duration); resource smoothing shifts noncritical tasks within float to preserve the finish date.',
      readMinutes: 4,
      diagramType: 'pert-cpm',
      diagramCaption: 'Resource Histogram & Float Shifting Explorer — see how shifting non-critical activities flattens peak daily resource demand.',
      concepts: [
        {
          heading: '7.12 Resource Levelling vs Resource Smoothing',
          body: 'Scheduling every noncritical activity at Earliest Start can create peaks in resource demand. Two techniques handle resource usage:',
          points: [
            'Resource levelling: adjusts the schedule to address resource over-allocation or fixed availability limits; it may extend the project completion date.',
            'Resource smoothing: shifts noncritical activities within available float to reduce peaks while preserving the required completion date, where possible.',
            'Terminology note: exact naming can vary slightly across project-management textbooks, so always follow the definition stated in the question.'
          ]
        }
      ],
      formulas: [
        { label: 'Resource Smoothing', expression: 'Shift noncritical tasks ≤ Total Float (finish date preserved)' },
        { label: 'Resource Levelling', expression: 'Enforce resource cap (project duration may extend)' }
      ],
      examTips: [
        'Memory distinction: Resource levelling respects resource limits and can change the finish date; resource smoothing uses float to flatten peaks while preserving the finish date.',
        'Critical activities have zero float, so smoothing shifts only noncritical activities.'
      ],
      examples: [
        {
          title: 'Worked Example — Smoothing Peak Daily Demand Using Float',
          problem: 'Critical tasks need 4 workers/day for 10 days. Two parallel noncritical tasks B (3 days, 3 workers/day, float 4) and C (2 days, 3 workers/day, float 5) start on Day 1. Reduce peak workforce without delaying Day 10.',
          steps: [
            'At Earliest Start, Days 1–2 need 4 + 3 + 3 = 10 workers/day.',
            'Because C has 5 days of float, delay C to Days 4–5 (right after B finishes on Day 3).',
            'Peak demand drops from 10 to 4 + 3 = 7 workers/day while keeping the 10-day finish date.'
          ],
          answer: 'Peak reduced from 10 to 7 workers/day with zero schedule delay.'
        }
      ],
      quiz: [
        {
          id: 'res-q1',
          topicId: 'resource-levelling',
          question: 'In Resource Smoothing (time-constrained scheduling), which activities can be rescheduled to flatten peak demand?',
          options: [
            'Only critical activities',
            'Only non-critical activities within their available float',
            'All activities arbitrarily',
            'Only dummy activities'
          ],
          correctIndex: 1,
          explanation: 'Resource smoothing keeps the project deadline fixed, so only non-critical activities with positive float can be shifted.',
          difficulty: 'Core'
        },
        {
          id: 'res-q2',
          topicId: 'resource-levelling',
          question: 'What distinguishes Resource-Constrained Allocation from Resource Smoothing?',
          options: [
            'Resource allocation may extend the project completion time when resource limits cannot otherwise be met.',
            'Resource allocation never changes start times.',
            'Resource smoothing increases total project duration.',
            'Resource allocation ignores precedence constraints.'
          ],
          correctIndex: 0,
          explanation: 'When maximum daily resource capacity is a hard limit, activities must wait for resources even if the critical path extends.',
          difficulty: 'Moderate'
        },
        {
          id: 'res-q3',
          topicId: 'resource-levelling',
          question: 'Which heuristic priority rule schedules activities with the least flexibility first during resource levelling?',
          options: ['Longest Duration First', 'Minimum Total Float (Slack) First', 'Alphabetical Order', 'Maximum Float First'],
          correctIndex: 1,
          explanation: 'Minimum Slack (Total Float) First prioritizes near-critical tasks before delaying flexible ones.',
          difficulty: 'Core'
        }
      ]
    },
    {
      id: 'cost-consideration-scheduling',
      title: 'Cost Consideration in Project Scheduling',
      summary: 'Balances direct activity costs and time-related indirect overheads via project crashing, using cost slopes on the current critical path.',
      readMinutes: 6,
      diagramType: 'pert-cpm',
      diagramCaption: 'Time-Cost Crashing Curve — compare Direct Cost, Indirect Cost, and optimal Total Cost crash duration.',
      concepts: [
        {
          heading: '7.13 Direct vs Indirect Costs & Project Crashing',
          body: 'Direct costs are costs of performing activities (labour, equipment, materials). Indirect costs are time-related overheads (administration, site rent, supervision).',
          points: [
            'Crashing shortens an activity by spending additional direct cost, which can reduce indirect overhead.',
            'To crash efficiently: identify activities on the current critical path, compare their cost slopes, and crash the cheapest option first.',
            'Recompute the critical path after each reduction because another parallel path may become critical!',
            'Total project cost = Direct cost + Indirect cost; the least-cost duration balances both.'
          ]
        }
      ],
      formulas: [
        { label: 'Crash Cost Slope', expression: 'Cost slope = (Crash cost − Normal cost) / (Normal time − Crash time)' },
        { label: 'Total Project Cost', expression: 'Total cost = Direct cost + Indirect cost' }
      ],
      examTips: [
        'Before crashing any activity, check whether it lies on the CURRENT critical path—shortening a noncritical activity will not shorten the project.',
        'If multiple critical paths run in parallel, you must shorten every critical path together to reduce overall duration.'
      ],
      examples: [
        {
          title: 'Worked Example — Computing Crash Cost Slope',
          problem: 'An activity normally takes 8 days and costs ₹4,000. It can be crashed to 5 days for ₹5,500. Find its cost slope.',
          steps: [
            'Normal time = 8 days, Normal cost = ₹4,000; Crash time = 5 days, Crash cost = ₹5,500.',
            'Cost slope = (5,500 − 4,000) / (8 − 5) = 1,500 / 3 = ₹500 per day saved.',
            'Only crash this activity if it lies on the current critical path (and for cost minimization, while cost slope < daily indirect cost).'
          ],
          answer: '₹500 per day saved'
        }
      ],
      quiz: [
        {
          id: 'cost-q1',
          topicId: 'cost-consideration-scheduling',
          question: 'Activity X has Normal Time = 8 days (Normal Cost $400) and Crash Time = 5 days (Crash Cost $700). What is its Cost Slope?',
          options: ['$60/day', '$100/day', '$140/day', '$300/day'],
          correctIndex: 1,
          explanation: 'Cost Slope = (C_c − C_n) / (T_n − T_c) = (700 − 400) / (8 − 5) = 300 / 3 = $100/day.',
          difficulty: 'Core',
          yearTag: 'UGC NET PYQ'
        },
        {
          id: 'cost-q2',
          topicId: 'cost-consideration-scheduling',
          question: 'To obtain the minimum-cost project schedule by crashing, you should continue crashing critical activities as long as:',
          options: [
            'Any activity has not reached its crash time',
            'The marginal crash cost per day is LESS than the daily indirect overhead cost',
            'Direct cost equals zero',
            'All floats become zero'
          ],
          correctIndex: 1,
          explanation: 'Every day saved adds Crash Cost Slope to direct cost and subtracts Indirect Cost/day; net total cost drops only while Crash Slope < Indirect Cost/day.',
          difficulty: 'Moderate'
        },
        {
          id: 'cost-q3',
          topicId: 'cost-consideration-scheduling',
          question: 'When two parallel paths in a network are simultaneously critical, how must crashing proceed to shorten project duration by 1 day?',
          options: [
            'Crash the cheaper of the two paths only',
            'Crash one activity from BOTH parallel critical paths (or a shared bottleneck activity) by 1 day',
            'Crash the non-critical path first',
            'Project duration cannot be reduced further'
          ],
          correctIndex: 1,
          explanation: 'Project duration is the max of all path durations; reducing only one parallel critical path leaves the other at the original length.',
          difficulty: 'Moderate'
        }
      ]
    }
  ]
};
