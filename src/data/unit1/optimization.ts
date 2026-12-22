import { Section } from '../../types/curriculum';

export const optimizationSection: Section = {
  id: 'u1-s7-optimization',
  number: 7,
  title: 'Optimization (Linear Programming & PERT-CPM)',
  shortTitle: 'Optimization',
  description: 'LP mathematical formulation, graphical method, Simplex & Dual Simplex, sensitivity analysis, integer programming, transportation & assignment, PERT-CPM networks, resource levelling, and time-cost crashing.',
  topics: [
    {
      id: 'lp-mathematical-model',
      title: 'Linear Programming - Mathematical Model',
      summary: 'Decision variables, linear objective function, inequality constraints, standard form (slack/surplus/artificial variables), convexity, and extreme point theorem.',
      readMinutes: 6,
      diagramType: 'lp-graphical',
      diagramCaption: 'LP Feasible Region & Convexity Explorer — inspect linear half-spaces intersecting into a convex polygon.',
      concepts: [
        {
          heading: 'Components & Standard Form',
          body: 'An LP problem optimizes a linear objective Z = cᵀx subject to linear constraints Ax ≤ b and non-negativity x ≥ 0.',
          points: [
            'Feasible Region: intersection of finitely many closed half-spaces—always a Convex Set (if non-empty).',
            'Fundamental Theorem of LP: If an LP has a finite optimal solution, at least one optimal solution occurs at an EXTREME POINT (corner/vertex) of the feasible region.',
            'Standard Form converts inequalities into equalities: add Slack (+s ≥ 0) to ≤ constraints; subtract Surplus (−s ≥ 0) from ≥ constraints.'
          ]
        },
        {
          heading: 'Basic Feasible Solutions (BFS)',
          body: 'Given m equations in n variables (n ≥ m), set n − m non-basic variables to 0 and solve for m basic variables. Total possible basic solutions ≤ C(n, m). A BFS is degenerate if at least one basic variable equals 0.'
        }
      ],
      formulas: [
        { label: 'Max Basic Solutions', expression: '≤ C(n, m) = n! / (m!(n − m)!)' },
        { label: 'Slack Variable (≤)', expression: 'a₁x₁ + a₂x₂ + s = b (s ≥ 0)' },
        { label: 'Surplus Variable (≥)', expression: 'a₁x₁ + a₂x₂ − s = b (s ≥ 0)' }
      ],
      examTips: [
        'For ≥ and = constraints, Simplex also requires Artificial Variables (+a) with Big-M penalty or Two-Phase method to get an initial identity basis.',
        'If two distinct corner points give the same optimal Z, then EVERY convex combination on the line segment joining them is also optimal (Infinite Alternative Optima).'
      ],
      examples: [
        {
          title: 'Converting LP to Standard Form',
          problem: 'Convert: Max Z = 3x₁ + 2x₂ subject to x₁ + 2x₂ ≤ 10, 2x₁ + x₂ ≥ 6, x₁, x₂ ≥ 0.',
          steps: [
            'Constraint 1 (≤): add slack s₁ ≥ 0 ⇒ x₁ + 2x₂ + s₁ = 10.',
            'Constraint 2 (≥): subtract surplus s₂ ≥ 0 ⇒ 2x₁ + x₂ − s₂ = 6 (plus artificial variable A₁ for initial BFS).',
            'Objective in standard form: Max Z = 3x₁ + 2x₂ + 0s₁ + 0s₂.'
          ],
          answer: 'Standard equations with 4 variables (x₁, x₂, s₁, s₂) and 2 constraints ⇒ at most C(4, 2) = 6 basic solutions.'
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
      summary: '2-variable LP graphical plotting, corner-point enumeration, iso-profit/iso-cost lines, unboundedness, infeasibility, and multiple optima.',
      readMinutes: 5,
      diagramType: 'lp-graphical',
      diagramCaption: 'Interactive 2D LP Graphical Solver — drag objective weights (c₁, c₂) to slide the iso-profit line across corner points!',
      concepts: [
        {
          heading: 'Iso-Profit Line & Corner-Point Evaluation',
          body: 'For 2 decision variables (x₁, x₂), plot each constraint boundary line and shade the feasible side. Evaluate Z = c₁x₁ + c₂x₂ at every vertex of the feasible polygon.',
          points: [
            'Unique Optimal Solution: iso-profit line touches exactly ONE corner point.',
            'Multiple (Alternative) Optimal Solutions: objective line is parallel to a binding constraint edge at the boundary.',
            'Unbounded Solution: feasible region extends infinitely in the direction of improving Z.',
            'Infeasible LP: constraints have empty intersection (no point satisfies all constraints simultaneously).'
          ]
        }
      ],
      formulas: [
        { label: 'Iso-Profit Slope', expression: 'x₂ = −(c₁/c₂)x₁ + Z/c₂' },
        { label: 'Parallel Edge Condition', expression: 'c₁/c₂ = a₁/a₂ (on binding edge)' }
      ],
      examTips: [
        'Watch the trap: An UNBOUNDED feasible region does NOT automatically mean an unbounded optimal objective! For instance, Min Z = x₁ + x₂ over x₁ ≥ 1, x₂ ≥ 1 has an unbounded feasible region, yet a finite minimum Z = 2 at (1, 1)!',
        'A constraint that never touches the feasible region is a Redundant Constraint.'
      ],
      examples: [
        {
          title: 'Corner-Point Method & Multiple Optima',
          problem: 'Maximize Z = 4x₁ + 2x₂ subject to 2x₁ + x₂ ≤ 8, x₁ ≤ 3, x₂ ≤ 4, x₁, x₂ ≥ 0.',
          steps: [
            'Vertices of feasible region: (0,0), (3,0), (3,2), (2,4), (0,4).',
            'Evaluate Z: Z(0,0)=0; Z(3,0)=12; Z(3,2)=16; Z(2,4)=16; Z(0,4)=8.',
            'Notice Z = 4x₁ + 2x₂ has slope −2, identical to constraint 2x₁ + x₂ = 8!'
          ],
          answer: 'Max Z = 16 along the entire segment from (2, 4) to (3, 2) (Infinite optimal solutions).'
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
      summary: 'Simplex tableau, entering/leaving variables (minimum ratio test), Big-M / Two-Phase, Primal-Dual conversion, Weak & Strong Duality, Complementary Slackness, and Dual Simplex.',
      readMinutes: 7,
      diagramType: 'simplex-tableau',
      diagramCaption: 'Interactive Simplex Tableau Stepper — inspect pivot column, min-ratio leaving row, and optimality (Z_j − C_j) checks.',
      concepts: [
        {
          heading: 'Primal Simplex Algorithm',
          body: 'Simplex starts at a basic feasible solution (e.g., origin with slacks) and walks along feasible edges improving Z until optimal.',
          points: [
            'Entering Variable (Maximization): most negative (Z_j − C_j) [or most positive C_j − Z_j].',
            'Leaving Variable (Minimum Ratio Test): min { RHS_i / a_{ij} | a_{ij} > 0 }. If NO a_{ij} > 0 exists in pivot column, LP is UNBOUNDED!',
            'Infeasibility in Big-M: optimality reached while an artificial variable remains > 0 in the basis.'
          ]
        },
        {
          heading: 'Duality & Dual Simplex Method',
          body: 'Every Primal LP has a mirror Dual LP. For Primal Max cᵀx (Ax ≤ b, x ≥ 0), Dual is Min bᵀy (Aᵀy ≥ c, y ≥ 0).',
          points: [
            'Weak Duality: Any feasible Primal Z ≤ any feasible Dual W.',
            'Strong Duality: Optimal Primal Z* = Optimal Dual W*.',
            'Complementary Slackness: xᵢ · (dual slack_i) = 0 and yⱼ · (primal slack_j) = 0.',
            'Dual Simplex Method: starts OPTIMAL (Z_j − C_j ≥ 0) but INFEASIBLE (some RHS < 0); picks most negative RHS as leaving row and uses min-ratio on negative pivot entries to restore feasibility.'
          ]
        }
      ],
      formulas: [
        { label: 'Strong Duality', expression: 'Max cᵀx = Min bᵀy' },
        { label: 'Dual of Dual', expression: 'Dual(Dual(P)) = Primal(P)' },
        { label: 'Primal Unbounded ⇒ Dual', expression: 'Dual is Infeasible' }
      ],
      examTips: [
        'Primal-Dual Table: If Primal is Unbounded ⇒ Dual MUST be Infeasible. Wait: if Primal is Infeasible, Dual can be EITHER Unbounded OR Infeasible!',
        'When converting Primal Max to Dual Min: an equality (=) constraint in Primal yields an UNRESTRICTED-in-sign variable in Dual!'
      ],
      examples: [
        {
          title: 'Constructing the Dual LP',
          problem: 'Write the Dual of: Max Z = 5x₁ + 3x₂ subject to 2x₁ + x₂ ≤ 6, x₁ + 3x₂ = 9, x₁ ≥ 0, x₂ unrestricted.',
          steps: [
            '2 primal constraints → 2 dual variables y₁, y₂.',
            'Constraint 1 is ≤ (standard for Max) ⇒ y₁ ≥ 0. Constraint 2 is = ⇒ y₂ is unrestricted.',
            'Variable x₁ ≥ 0 ⇒ 1st dual constraint is ≥. Variable x₂ unrestricted ⇒ 2nd dual constraint is =.',
            'Dual: Min W = 6y₁ + 9y₂ s.t. 2y₁ + y₂ ≥ 5, y₁ + 3y₂ = 3, y₁ ≥ 0, y₂ unrestricted.'
          ],
          answer: 'Min W = 6y₁ + 9y₂ s.t. 2y₁ + y₂ ≥ 5, y₁ + 3y₂ = 3, y₁ ≥ 0, y₂ unrestricted.'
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
      summary: 'Post-optimality analysis, shadow prices (dual variables), allowable range of objective coefficients c_j, and allowable range of RHS b_i.',
      readMinutes: 5,
      diagramType: 'simplex-tableau',
      diagramCaption: 'Sensitivity & Shadow Price Explorer — inspect how optimal basis and shadow prices respond to RHS and c_j perturbations.',
      concepts: [
        {
          heading: 'Shadow Prices & Ranges of Optimality/Feasibility',
          body: 'Sensitivity (Post-Optimality) Analysis determines how much LP parameters can vary WITHOUT invalidating the current optimal basis.',
          points: [
            'Shadow Price (Dual Value yᵢ*): rate of change in optimal Z per unit increase in RHS bᵢ (for ≤ constraints, appears in the optimal Z-row under slack variable sᵢ!).',
            'Slack > 0 (Non-binding constraint): its Shadow Price MUST be 0 (by Complementary Slackness—extra unused resource has zero marginal value!).',
            'Range of c_j (Objective coefficient): changing c_j within its allowable interval keeps the SAME optimal corner point (though Z* scales).',
            'Range of b_i (RHS): changing b_i within its allowable interval keeps the SAME basic variables optimal (though their numeric values shift).'
          ]
        }
      ],
      formulas: [
        { label: 'Shadow Price Effect', expression: 'ΔZ* = yᵢ* · Δbᵢ (within feasibility range)' },
        { label: 'Non-Binding Shadow Price', expression: 'sᵢ* > 0 ⇒ yᵢ* = 0' },
        { label: '100% Rule (Simultaneous Δ)', expression: '∑ (Δ / Allowable Δ) ≤ 1 ⇒ basis stays valid' }
      ],
      examTips: [
        'If a resource has unused slack (say 5 hours left over), how much would you pay for 1 more hour of that resource? $0 (Shadow Price = 0)!',
        'Adding a new constraint can never improve Z* (for max, Z* stays same or decreases); deleting a constraint can never worsen Z*.'
      ],
      examples: [
        {
          title: 'Using Shadow Prices for Resource Expansion',
          problem: 'In an optimal manufacturing LP, Machine A has shadow price $12/hr with allowable RHS increase of 15 hrs, and Machine B has 4 hrs of unused slack. What happens if we add 10 hrs to Machine A and 5 hrs to Machine B?',
          steps: [
            'Machine A increase (10 hrs) is within allowable range (15 hrs), so Z* increases by 10 × $12 = $120.',
            'Machine B already has 4 hrs of unused slack, so its shadow price is $0/hr; adding 5 more hrs adds $0 to Z*.'
          ],
          answer: 'Optimal profit Z* increases by $120.'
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
      summary: 'Pure vs Mixed vs 0-1 Integer LP, LP Relaxation bounds, Gomory’s Cutting Plane method, and Branch-and-Bound.',
      readMinutes: 5,
      diagramType: 'lp-graphical',
      diagramCaption: 'Integer Lattice & Branch-and-Bound Explorer — compare continuous LP relaxation optimum against integer grid points.',
      concepts: [
        {
          heading: 'Why Rounding LP Solutions Fails',
          body: 'Simply rounding the continuous LP relaxation optimum can produce an INFEASIBLE point or a SUB-OPTIMAL integer solution! Integer Linear Programming (ILP) is NP-hard.',
          points: [
            'Pure ILP: all variables must be integers. Mixed ILP (MILP): only a subset must be integers. Binary (0-1) IP: xᵢ ∈ {0, 1}.',
            'LP Relaxation Bound: For Maximization, Z*_LP ≥ Z*_ILP (upper bound); for Minimization, Z*_LP ≤ Z*_ILP (lower bound).'
          ]
        },
        {
          heading: 'Branch-and-Bound & Gomory Cuts',
          body: 'Branch-and-Bound partitions the feasible region by branching on a fractional variable (x_k ≤ ⌊x_k*⌋ and x_k ≥ ⌈x_k*⌉) and pruning subproblems that are infeasible, integer-feasible, or worse than the best incumbent bound. Gomory’s Cutting Plane adds fractional cuts derived from optimal Simplex rows without excluding any integer point.'
        }
      ],
      formulas: [
        { label: 'Relaxation Bound (Max)', expression: 'Z*_ILP ≤ Z*_LP_Relaxation' },
        { label: 'Branching Split', expression: 'x_k ≤ ⌊v⌋  OR  x_k ≥ ⌈v⌉' }
      ],
      examTips: [
        'Special Totally Unimodular (TU) case: Transportation, Assignment, and Shortest-Path LPs have TU constraint matrices—their LP relaxation AUTOMATICALLY yields integer optima without Branch-and-Bound!'
      ],
      examples: [
        {
          title: 'Branching Step in Branch-and-Bound',
          problem: 'Suppose LP relaxation of a Max ILP gives optimal solution (x₁ = 2.5, x₂ = 4) with Z = 18.5. How should we branch?',
          steps: [
            'x₂ = 4 is already an integer; x₁ = 2.5 is fractional.',
            'Create two child subproblems by excluding (2, 3) open interval for x₁:',
            'Subproblem 1: add constraint x₁ ≤ 2.',
            'Subproblem 2: add constraint x₁ ≥ 3.'
          ],
          answer: 'Branch on x₁ ≤ 2 and x₁ ≥ 3; 18.5 acts as global upper bound.'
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
      summary: 'Balanced vs unbalanced transportation, Initial BFS (NW Corner, Least Cost, Vogel’s VAM), Optimal MODI (u-v) test, degeneracy, and Hungarian Method.',
      readMinutes: 7,
      diagramType: 'transportation-grid',
      diagramCaption: 'Transportation Cost Matrix & VAM / MODI Explorer — inspect supply/demand allocations, m+n−1 basis size, and u_i + v_j potentials.',
      concepts: [
        {
          heading: 'Transportation Problem (m Sources, n Destinations)',
          body: 'Minimize total shipping cost ∑∑ cᵢⱼ xᵢⱼ subject to supplies aᵢ and demands bⱼ. If ∑ aᵢ ≠ ∑ bⱼ, add a dummy row or column with 0 cost.',
          points: [
            'Number of basic variables in a non-degenerate BFS: EXACTLY m + n − 1 (NOT m + n, because one equation is redundant due to ∑ aᵢ = ∑ bⱼ).',
            'Initial BFS Methods (best to worst): Vogel’s Approximation Method (VAM, uses row/col penalties) > Least Cost (Matrix Minima) > North-West Corner Rule.',
            'Optimality Test (MODI / u-v method): solve uᵢ + vⱼ = cᵢⱼ for occupied cells; compute opportunity cost Δᵢⱼ = cᵢⱼ − (uᵢ + vⱼ) for unoccupied cells. Optimal iff all Δᵢⱼ ≥ 0.'
          ]
        },
        {
          heading: 'Assignment Problem (Hungarian Method)',
          body: 'A special n × n balanced transportation problem where every supply aᵢ = 1 and demand bⱼ = 1. Solved in O(n³) by the Hungarian Method (row/column reduction + min lines covering all zeros). Note: an assignment BFS always has n assigned cells and n − 1 degenerate zero-cells (since 2n − 1 total basis cells exist!).'
        }
      ],
      formulas: [
        { label: 'Transportation Basis Size', expression: 'm + n − 1 occupied cells' },
        { label: 'MODI Opportunity Cost', expression: 'Δᵢⱼ = cᵢⱼ − (uᵢ + vⱼ) ≥ 0 for optimality' },
        { label: 'Assignment Degeneracy', expression: 'n − 1 degenerate zero basic cells' }
      ],
      examTips: [
        'UGC NET classic question: "A transportation problem has 4 factories and 5 warehouses. How many allocations are in a non-degenerate BFS?" Answer: 4 + 5 − 1 = 8!',
        'Hungarian Method requires a SQUARE matrix; if m ≠ n, pad with dummy 0-cost rows/columns. For Maximization assignment, subtract every entry from the global max entry first!'
      ],
      examples: [
        {
          title: 'Resolving Unbalanced Transportation & Degeneracy',
          problem: 'A transportation problem has 3 sources (supplies 30, 40, 20) and 4 destinations (demands 25, 35, 20, 20). How many basic variables exist after balancing?',
          steps: [
            'Total supply = 30 + 40 + 20 = 90. Total demand = 25 + 35 + 20 + 20 = 100.',
            'Unbalanced! Add 1 dummy source with supply 100 − 90 = 10 and zero costs.',
            'Now m = 4 sources, n = 4 destinations.',
            'Number of basic variables = m + n − 1 = 4 + 4 − 1 = 7.'
          ],
          answer: 'Add dummy source (supply 10); 7 basic variables.'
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
      summary: 'Activity-on-Arrow (AOA) vs Activity-on-Node (AON), events, dummy activities, Fulkerson’s numbering rule, and PERT three-time estimates.',
      readMinutes: 5,
      diagramType: 'pert-cpm',
      diagramCaption: 'PERT-CPM Network Diagram — inspect AOA nodes, activity durations, and dummy dependency dashed arrows.',
      concepts: [
        {
          heading: 'AOA Networks & Dummy Activities',
          body: 'In Activity-on-Arrow (AOA) networks, nodes represent Events (milestones) and directed arrows represent Activities. Networks must be Directed Acyclic Graphs (DAGs) with a single start event and single finish event.',
          points: [
            'Dummy Activity (0 duration, 0 resource, dashed arrow): used strictly for two reasons—(1) Grammatical/Identity uniqueness when two activities share the same start & end nodes; (2) Logical precedence without falsely merging unrelated dependencies.',
            'Fulkerson’s Rule: Number events i → j such that j > i for every arrow.',
            'Looping error (cycle) and Dangling activity (dead-end not reaching finish) are invalid network constructions.'
          ]
        },
        {
          heading: 'PERT Probabilistic Three-Time Estimates',
          body: 'CPM is deterministic (known durations), whereas PERT (Program Evaluation & Review Technique) models uncertain durations using Beta distribution estimates: Optimistic (t_o), Most Likely (t_m), and Pessimistic (t_p).'
        }
      ],
      formulas: [
        { label: 'PERT Expected Time', expression: 't_e = (t_o + 4·t_m + t_p) / 6' },
        { label: 'PERT Standard Deviation', expression: 'σ = (t_p − t_o) / 6' },
        { label: 'PERT Variance', expression: 'σ² = [(t_p − t_o) / 6]²' }
      ],
      examTips: [
        'Variance of the entire project equals the SUM of variances of activities ONLY along the CRITICAL PATH (assuming independence)! Never sum variances of non-critical paths.',
        'Dummy activities consume ZERO time and ZERO resources.'
      ],
      examples: [
        {
          title: 'Computing PERT Expected Time & Variance',
          problem: 'An activity has optimistic time 4 days, most likely 7 days, and pessimistic 16 days. Find expected time t_e and variance σ².',
          steps: [
            't_e = (4 + 4(7) + 16) / 6 = (4 + 28 + 16) / 6 = 48 / 6 = 8 days.',
            'σ = (16 − 4) / 6 = 12 / 6 = 2 days.',
            'Variance σ² = 2² = 4.'
          ],
          answer: 't_e = 8 days, variance = 4.'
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
      summary: 'Forward pass (ES, EF), Backward pass (LS, LF), Total Float, Free Float, Independent Float, and identifying the Critical Path.',
      readMinutes: 6,
      diagramType: 'pert-cpm',
      diagramCaption: 'Interactive Critical Path Method (CPM) Analyzer — click any activity node to inspect ES, EF, LS, LF, Total Float, and Critical Path highlighting.',
      concepts: [
        {
          heading: 'Forward Pass & Backward Pass',
          body: 'CPM calculates earliest and latest schedules for every activity (i → j) of duration d:',
          points: [
            'Forward Pass: ES = max_{pred} EF (or Earliest Event E_i); EF = ES + d. Project duration T = max EF.',
            'Backward Pass: LF = min_{succ} LS (or Latest Event L_j); LS = LF − d.',
            'Critical Activity: Total Float = LS − ES = LF − EF = 0. The Critical Path is the longest path (with zero float) from Start to Finish.'
          ]
        },
        {
          heading: 'Types of Float (Slack)',
          body: 'UGC NET distinguishes three exact float definitions:',
          points: [
            'Total Float (TF): L_j − E_i − d (= LF − EF = LS − ES). Max delay without delaying the project.',
            'Free Float (FF): E_j − E_i − d. Max delay without delaying the Earliest Start of any succeeding activity.',
            'Independent Float (IF): max(0, E_j − L_i − d). Delay possible even if predecessors finish latest and successors start earliest.',
            'Hierarchy: Independent Float ≤ Free Float ≤ Total Float.'
          ]
        }
      ],
      formulas: [
        { label: 'Total Float', expression: 'TF = L_j − E_i − d = LF − EF' },
        { label: 'Free Float', expression: 'FF = E_j − E_i − d' },
        { label: 'Independent Float', expression: 'IF = max(0, E_j − L_i − d)' },
        { label: 'Critical Condition', expression: 'TF = 0 ⇒ Critical Activity' }
      ],
      examTips: [
        'If an activity has Total Float = 4 and Free Float = 1, delaying it by 2 days will NOT delay the project, but WILL delay a downstream successor’s Earliest Start by 1 day!',
        'A network can have MULTIPLE parallel critical paths; every critical path has the exact same maximum duration.'
      ],
      examples: [
        {
          title: 'Calculating Total, Free, and Independent Float',
          problem: 'Activity A (event 2 → event 5) has duration d = 6. Suppose E₂ = 10, L₂ = 13, E₅ = 19, L₅ = 22. Find TF, FF, and IF.',
          steps: [
            'Total Float: TF = L₅ − E₂ − d = 22 − 10 − 6 = 6.',
            'Free Float: FF = E₅ − E₂ − d = 19 − 10 − 6 = 3.',
            'Independent Float: IF = max(0, E₅ − L₂ − d) = max(0, 19 − 13 − 6) = 0.'
          ],
          answer: 'TF = 6, FF = 3, IF = 0 (notice 0 ≤ 3 ≤ 6).'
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
      summary: 'Resource smoothing (fixed deadline, float-constrained) vs Resource allocation/levelling (fixed resource cap, deadline may extend).',
      readMinutes: 4,
      diagramType: 'pert-cpm',
      diagramCaption: 'Resource Histogram & Float Shifting Explorer — see how shifting non-critical activities flattens peak daily resource demand.',
      concepts: [
        {
          heading: 'Resource Levelling vs Resource Smoothing',
          body: 'Scheduling non-critical activities at Earliest Start often creates sharp spikes in workforce or equipment usage.',
          points: [
            'Resource Smoothing (Time-Constrained): Project completion deadline is FIXED. Only non-critical activities are shifted within their Total/Free Float to reduce peak demand fluctuations.',
            'Resource Allocation / Levelling (Resource-Constrained): Available resources per day are strictly CAPPED (e.g., max 6 engineers/day). If float is insufficient, even critical activities may be delayed, extending the project duration.'
          ]
        }
      ],
      formulas: [
        { label: 'Smoothing Constraint', expression: 'Delay ≤ Total Float (T_project fixed)' },
        { label: 'Resource Allocation Cap', expression: '∑_{active t} r_k(t) ≤ R_max (T_project may grow)' }
      ],
      examTips: [
        'In Resource Smoothing, critical-path activities are NEVER moved because their float is 0!',
        'When breaking ties among eligible activities during heuristic resource allocation, prioritize smallest Total Float (Minimum Slack First).'
      ],
      examples: [
        {
          title: 'Smoothing Peak Crew Size Using Float',
          problem: 'Critical Path takes 10 days (4 workers/day). Non-critical task B (duration 3 days, 3 workers/day, Total Float = 4) and task C (duration 2 days, 3 workers/day, Total Float = 5) both start on Day 1. Minimize peak daily workers without delaying the 10-day deadline.',
          steps: [
            'Initially on Days 1–2: Critical (4) + B (3) + C (3) = 10 workers/day!',
            'Shift C within its float (say to Days 4–5 after B finishes on Day 3).',
            'Now B and C never overlap: peak demand drops from 10 to 4 + 3 = 7 workers/day while project still finishes in 10 days.'
          ],
          answer: 'Peak workforce reduced from 10 to 7 workers/day.'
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
      summary: 'Normal vs Crash time/cost, Cost Slope calculation, Direct vs Indirect costs, optimal crashing steps, and Minimum Total Cost schedule.',
      readMinutes: 6,
      diagramType: 'pert-cpm',
      diagramCaption: 'Time-Cost Crashing Curve — compare Direct Cost, Indirect Cost, and optimal Total Cost crash duration.',
      concepts: [
        {
          heading: 'Crashing Activities & Cost Slope',
          body: 'Project duration can be compressed ("crashed") by allocating extra resources at higher direct cost.',
          points: [
            'Normal Time (T_n) & Normal Cost (C_n): baseline lowest direct-cost schedule.',
            'Crash Time (T_c) & Crash Cost (C_c): minimum physically possible duration at maximum direct cost.',
            'Cost Slope = (C_c − C_n) / (T_n − T_c) = extra direct cost per day saved.',
            'Total Project Cost = Direct Cost (rises as duration shrinks) + Indirect Cost (overhead per day × duration, falls as duration shrinks).'
          ]
        },
        {
          heading: 'Optimal Crashing Procedure',
          body: 'Always crash ONLY on the Critical Path, picking the critical activity with the LOWEST Cost Slope. If multiple parallel critical paths exist, you MUST crash one activity on EACH parallel critical path simultaneously so the project duration actually drops!'
        }
      ],
      formulas: [
        { label: 'Cost Slope', expression: 'Slope = (C_crash − C_normal) / (T_normal − T_crash)' },
        { label: 'Total Project Cost', expression: 'Total Cost = Direct Cost + (Indirect Rate × Duration)' },
        { label: 'Stop Crashing When', expression: 'Min Crash Slope ≥ Indirect Cost Rate (for min cost)' }
      ],
      examTips: [
        'Watch out for parallel critical paths! If Path 1 and Path 2 are both critical, crashing only Path 1 by 1 day costs money and saves ZERO project days!',
        'Check whether a non-critical path becomes critical while crashing—never crash past the point where a parallel path blocks further reduction.'
      ],
      examples: [
        {
          title: 'Computing Cost Slope & First Crash Step',
          problem: 'Critical Path has activities A (T_n=6, T_c=4, C_n=200, C_c=300) and B (T_n=5, T_c=3, C_n=150, C_c=310). Indirect cost is $70/day. Should we crash, and which activity first?',
          steps: [
            'Cost Slope(A) = (300 − 200) / (6 − 4) = 100 / 2 = $50/day.',
            'Cost Slope(B) = (310 − 150) / (5 − 3) = 160 / 2 = $80/day.',
            'Compare with Indirect Cost ($70/day): crashing A costs $50/day while saving $70/day indirect ⇒ NET SAVINGS of $20/day!',
            'Crashing B ($80/day) would cost more than $70/day saved.'
          ],
          answer: 'Crash A first (Slope = $50/day < $70/day indirect); do not crash B for cost minimization.'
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
