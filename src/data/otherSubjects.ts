import { Subject } from '../types/curriculum';

export const otherSubjects: Subject[] = [
  {
    id: 'unit-2-csa',
    code: 'Unit 2',
    title: 'Computer System Architecture',
    shortTitle: 'Computer Architecture',
    unitLabel: 'Unit - 2: Computer System Architecture',
    description: 'Digital logic circuits, pipelining, memory hierarchy, cache mapping, and I/O organization for UGC NET Paper II.',
    sections: [
      {
        id: 'u2-s1-pipeline',
        number: 1,
        title: 'Pipelining & CPU Organization',
        shortTitle: 'Pipelining & CPU',
        description: 'Instruction cycle, RISC vs CISC, k-stage pipeline speedup, throughput, and pipeline hazards.',
        topics: [
          {
            id: 'csa-pipelining',
            title: 'Instruction Pipelining & Speedup',
            summary: 'k-stage pipeline throughput, speedup S = k / (1 + stalls), structural, data (RAW/WAR/WAW), and control hazards.',
            readMinutes: 6,
            diagramType: 'cs-architecture',
            diagramCaption: '5-Stage Instruction Pipeline Explorer — inspect IF, ID, EX, MEM, WB stages and data hazard stalls.',
            concepts: [
              {
                heading: 'Pipeline Speedup & Stage Latch Overhead',
                body: 'Pipelining overlaps execution of multiple instructions across k stages. If non-pipelined execution takes t_n and pipelined clock cycle is t_p (including register latch delay), speedup for n instructions is S = (n · t_n) / ((k + n − 1) · t_p). As n → ∞, ideal speedup approaches t_n / t_p (or k for equal stage delays).'
              },
              {
                heading: 'Pipeline Hazards',
                body: 'Hazards prevent the next instruction from executing in its designated cycle.',
                points: [
                  'Structural Hazard: hardware resource conflict (e.g., unified memory for instruction fetch + data access).',
                  'Data Hazard: Read-After-Write (RAW — true dependency), Write-After-Read (WAR — anti-dependency), Write-After-Write (WAW — output dependency). Mitigated by operand forwarding.',
                  'Control Hazard: branch instructions; mitigated by branch prediction and delayed branching.'
                ]
              }
            ],
            formulas: [
              { label: 'Ideal Pipeline Speedup', expression: 'S = t_nonpipe / max(stage_delay + latch)' },
              { label: 'CPI with Stalls', expression: 'CPI = 1 + Stall_cycles_per_instruction' }
            ],
            examTips: [
              'In-order pipelines only suffer from RAW data hazards; out-of-order pipelines also experience WAR and WAW (solved via Register Renaming).'
            ],
            examples: [
              {
                title: 'Computing Pipeline Speedup with Stage Delays',
                problem: 'A 4-stage pipeline has stage delays 5ns, 7ns, 6ns, 8ns and latch delay 1ns. Find the speedup over non-pipelined execution for a large number of instructions.',
                steps: [
                  'Non-pipelined time = 5 + 7 + 6 + 8 = 26 ns.',
                  'Pipelined clock cycle = max(5, 7, 6, 8) + latch = 8 + 1 = 9 ns.',
                  'Asymptotic speedup = 26 / 9 ≈ 2.89×.'
                ],
                answer: '2.89× speedup'
              }
            ],
            quiz: [
              {
                id: 'csa-p1',
                topicId: 'csa-pipelining',
                question: 'A 5-stage pipeline has stage delays 10, 12, 15, 11, 12 ns with 0 ns latch delay. What is its asymptotic speedup?',
                options: ['3.5', '4.0', '5.0', '6.0'],
                correctIndex: 1,
                explanation: 'Non-pipelined time = 10+12+15+11+12 = 60 ns. Pipelined cycle = max = 15 ns. Speedup = 60 / 15 = 4.0.',
                difficulty: 'Core',
                yearTag: 'UGC NET PYQ'
              },
              {
                id: 'csa-p2',
                topicId: 'csa-pipelining',
                question: 'Which data hazard represents a TRUE data dependency that cannot be removed by register renaming?',
                options: ['WAR', 'WAW', 'RAW', 'RAR'],
                correctIndex: 2,
                explanation: 'Read-After-Write (RAW) is a true flow dependency where instruction 2 needs the value produced by instruction 1.',
                difficulty: 'Core'
              },
              {
                id: 'csa-p3',
                topicId: 'csa-pipelining',
                question: 'If 20% of instructions are branches and each branch incurs a 2-cycle stall, what is the effective CPI (assuming base CPI = 1)?',
                options: ['1.2', '1.4', '1.6', '2.0'],
                correctIndex: 1,
                explanation: 'Effective CPI = 1 + (0.20 × 2) = 1.4.',
                difficulty: 'Core'
              }
            ]
          },
          {
            id: 'csa-cache-mapping',
            title: 'Memory Hierarchy & Cache Mapping',
            summary: 'Effective Access Time (EMAT), Direct, Set-Associative, and Fully Associative cache tag/index/offset bit splitting.',
            readMinutes: 6,
            diagramType: 'cs-architecture',
            diagramCaption: 'Cache Address Bit-Split Visualizer — inspect Tag, Index, and Block Offset fields across Direct and k-Way Set Associative caches.',
            concepts: [
              {
                heading: 'Cache Mapping Bit Fields',
                body: 'A physical address of N bits splits into [ Tag | Set/Line Index | Block Offset ].',
                points: [
                  'Block Offset bits = log₂(Block Size in bytes).',
                  'Direct Mapped: Index bits = log₂(Number of Cache Lines).',
                  'k-Way Set Associative: Number of sets = (Cache Lines) / k; Index bits = log₂(Number of Sets).',
                  'Fully Associative: 0 Index bits (1 set containing all lines; Tag = N − Offset).'
                ]
              }
            ],
            formulas: [
              { label: 'EMAT (Simultaneous)', expression: 'T_eff = h·T_cache + (1 − h)·(T_cache + T_mem)' },
              { label: 'Tag Bits', expression: 'Tag = Address_bits − Index_bits − Offset_bits' }
            ],
            examTips: [
              'Always check whether cache access and main memory access happen sequentially or simultaneously when computing Average Memory Access Time!'
            ],
            examples: [
              {
                title: '4-Way Set Associative Tag Bit Calculation',
                problem: '32-bit physical address, 64 KB cache, 4-way set associative, 64-byte block size. Find Tag, Index, and Offset bits.',
                steps: [
                  'Offset = log₂(64) = 6 bits.',
                  'Total cache lines = 64 KB / 64 B = 1024 lines.',
                  'Number of sets = 1024 / 4 = 256 sets ⇒ Index = log₂(256) = 8 bits.',
                  'Tag = 32 − 8 − 6 = 18 bits.'
                ],
                answer: 'Tag = 18 bits, Index = 8 bits, Offset = 6 bits.'
              }
            ],
            quiz: [
              {
                id: 'csa-c1',
                topicId: 'csa-cache-mapping',
                question: 'A 32-bit system uses a 32 KB direct-mapped cache with 32-byte blocks. How many bits are in the Tag field?',
                options: ['15', '17', '19', '22'],
                correctIndex: 1,
                explanation: 'Offset = log₂(32) = 5. Lines = 32 KB / 32 B = 1024 ⇒ Index = 10. Tag = 32 − 10 − 5 = 17 bits.',
                difficulty: 'Core',
                yearTag: 'UGC NET PYQ'
              },
              {
                id: 'csa-c2',
                topicId: 'csa-cache-mapping',
                question: 'If cache hit rate is 90%, cache access time is 10 ns, and main memory penalty on miss is 100 ns, what is the Average Memory Access Time (AMAT)?',
                options: ['19 ns', '20 ns', '28 ns', '100 ns'],
                correctIndex: 1,
                explanation: 'AMAT = T_hit + Miss_rate × Miss_penalty = 10 + 0.10 × 100 = 20 ns.',
                difficulty: 'Core'
              },
              {
                id: 'csa-c3',
                topicId: 'csa-cache-mapping',
                question: 'Which cache mapping scheme has zero Index bits?',
                options: ['Direct Mapped', '2-Way Set Associative', '4-Way Set Associative', 'Fully Associative'],
                correctIndex: 3,
                explanation: 'In Fully Associative mapping, a block can go into any cache line (effectively 1 set), requiring 0 index bits.',
                difficulty: 'Core'
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'unit-4-dbms',
    code: 'Unit 4',
    title: 'Database Management Systems',
    shortTitle: 'Database Systems',
    unitLabel: 'Unit - 4: Database Management Systems',
    description: 'ER modeling, Relational Algebra, SQL, Functional Dependencies, Normal Forms (1NF to BCNF), and ACID Concurrency Control.',
    sections: [
      {
        id: 'u4-s1-normalization',
        number: 1,
        title: 'Normalization & Functional Dependencies',
        shortTitle: 'Normalization & FDs',
        description: 'Armstrong’s axioms, attribute closure X⁺, candidate keys, 2NF, 3NF, BCNF, and lossless/dependency-preserving decompositions.',
        topics: [
          {
            id: 'dbms-normal-forms',
            title: 'Candidate Keys & Normal Forms (1NF–BCNF)',
            summary: 'Computing attribute closure X⁺, finding all candidate keys, and testing 2NF, 3NF, and BCNF.',
            readMinutes: 6,
            diagramType: 'dbms-er',
            diagramCaption: 'Normal Form Hierarchy & FD Analyzer — inspect 1NF → 2NF → 3NF → BCNF strictness rules.',
            concepts: [
              {
                heading: 'Normal Form Criteria (X → Y non-trivial FD)',
                body: 'Normalization eliminates insertion, update, and deletion anomalies:',
                points: [
                  '2NF: No partial dependency (no non-prime attribute depends on a proper subset of a candidate key).',
                  '3NF: For every non-trivial X → Y, EITHER X is a Superkey OR Y is a Prime attribute.',
                  'BCNF: For every non-trivial X → Y, X MUST be a Superkey.',
                  'Every binary relation (2 attributes) is ALWAYS in BCNF!'
                ]
              }
            ],
            formulas: [
              { label: 'Lossless Join (R₁, R₂)', expression: '(R₁ ∩ R₂) → R₁  OR  (R₁ ∩ R₂) → R₂' },
              { label: '3NF Guarantee', expression: 'Always both Lossless AND Dependency-Preserving' }
            ],
            examTips: [
              'BCNF is always achievable with Lossless Join, but NOT always Dependency-Preserving! 3NF guarantees BOTH.',
              'Attributes appearing on NEITHER side or ONLY on the LHS of FDs MUST belong to every candidate key.'
            ],
            examples: [
              {
                title: 'Finding Candidate Keys & Normal Form',
                problem: 'R(A, B, C, D) with FDs: AB → C, C → D, D → A. Find all candidate keys and highest normal form.',
                steps: [
                  'B does not appear on any RHS, so B MUST be in every candidate key.',
                  'Check (AB)⁺ = {A, B, C, D} ⇒ AB is a candidate key.',
                  'Check (BC)⁺ = {B, C, D, A} ⇒ BC is a candidate key.',
                  'Check (BD)⁺ = {B, D, A, C} ⇒ BD is a candidate key.',
                  'Prime attributes = {A, B, C, D} (all attributes!). Thus R is in 3NF, NOT BCNF (since C → D has non-superkey C).'
                ],
                answer: 'Candidate keys: AB, BC, BD; Highest NF: 3NF.'
              }
            ],
            quiz: [
              {
                id: 'db-n1',
                topicId: 'dbms-normal-forms',
                question: 'Which normal form ALWAYS admits a decomposition that is BOTH lossless-join and dependency-preserving?',
                options: ['2NF only', '3NF', 'BCNF', '4NF'],
                correctIndex: 1,
                explanation: '3NF synthesis always guarantees both lossless-join and dependency preservation; BCNF may sacrifice dependency preservation.',
                difficulty: 'Core',
                yearTag: 'UGC NET PYQ'
              },
              {
                id: 'db-n2',
                topicId: 'dbms-normal-forms',
                question: 'For relation R(A, B, C) with FDs A → B and B → C, what is the highest normal form of R?',
                options: ['1NF', '2NF', '3NF', 'BCNF'],
                correctIndex: 1,
                explanation: 'Candidate key is A. Since B → C has non-superkey B and non-prime C (transitive dependency), R violates 3NF and is in 2NF.',
                difficulty: 'Core'
              },
              {
                id: 'db-n3',
                topicId: 'dbms-normal-forms',
                question: 'Every relation with only 2 attributes is ALWAYS in:',
                options: ['1NF only', '2NF only', '3NF only', 'BCNF'],
                correctIndex: 3,
                explanation: 'In R(A, B), the only non-trivial FDs can be A → B or B → A, in which case the determinant is automatically a superkey—satisfying BCNF.',
                difficulty: 'Moderate'
              }
            ]
          },
          {
            id: 'dbms-transactions',
            title: 'Transactions & Conflict Serializability',
            summary: 'ACID properties, Precedence (Serialization) Graph testing, View Serializability, and Two-Phase Locking (2PL).',
            readMinutes: 5,
            diagramType: 'dbms-er',
            diagramCaption: 'Precedence Graph & 2PL Explorer — detect read-write / write-write conflict cycles in concurrent schedules.',
            concepts: [
              {
                heading: 'Conflict Serializability & Precedence Graph',
                body: 'Two operations conflict if they belong to different transactions, access the same data item, and at least one is a Write. Draw a directed edge Tᵢ → Tⱼ for every conflicting pair where Tᵢ precedes Tⱼ. A schedule is Conflict Serializable IF AND ONLY IF its Precedence Graph is ACYCLIC!'
              }
            ],
            formulas: [
              { label: 'Strict 2PL Guarantee', expression: 'Conflict Serializable + Recoverable + Cascadeless' },
              { label: 'Serializability Hierarchy', expression: 'Conflict ⊂ View Serializable' }
            ],
            examTips: [
              'Every Conflict Serializable schedule is View Serializable; the converse holds ONLY when there are NO blind writes.'
            ],
            examples: [
              {
                title: 'Testing Schedule Conflict Serializability',
                problem: 'Schedule S: R1(X), R2(X), W2(X), W1(X). Is S conflict serializable?',
                steps: [
                  'R1(X) before W2(X) gives edge T1 → T2.',
                  'R2(X) before W1(X) gives edge T2 → T1.',
                  'Cycle T1 → T2 → T1 exists in precedence graph!'
                ],
                answer: 'NOT conflict serializable.'
              }
            ],
            quiz: [
              {
                id: 'db-t1',
                topicId: 'dbms-transactions',
                question: 'A concurrent schedule is Conflict Serializable if and only if its Precedence Graph is:',
                options: ['Complete', 'Bipartite', 'Acyclic (a DAG)', 'Connected'],
                correctIndex: 2,
                explanation: 'A topological sort of an acyclic precedence graph gives an equivalent serial schedule.',
                difficulty: 'Core'
              },
              {
                id: 'db-t2',
                topicId: 'dbms-transactions',
                question: 'Which locking protocol guarantees conflict serializability AND cascadeless, recoverable schedules?',
                options: ['Basic 2PL', 'Conservative 2PL', 'Strict 2PL', 'Timestamp Ordering'],
                correctIndex: 2,
                explanation: 'Strict 2PL holds all exclusive (write) locks until commit/abort, preventing dirty reads and cascading aborts.',
                difficulty: 'Moderate',
                yearTag: 'UGC NET PYQ'
              },
              {
                id: 'db-t3',
                topicId: 'dbms-transactions',
                question: 'If a View Serializable schedule is NOT Conflict Serializable, it MUST contain:',
                options: ['A deadlock', 'A blind write', 'A cascading abort', 'Only read operations'],
                correctIndex: 1,
                explanation: 'Any view serializable schedule without blind writes (writing without reading first) is automatically conflict serializable.',
                difficulty: 'Moderate'
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'unit-6-algo',
    code: 'Unit 6',
    title: 'Data Structures & Algorithms',
    shortTitle: 'Algorithms & DS',
    unitLabel: 'Unit - 6: Data Structures & Algorithms',
    description: 'Asymptotic complexity, Master Theorem, divide-and-conquer, dynamic programming, greedy algorithms, and P vs NP.',
    sections: [
      {
        id: 'u6-s1-complexity',
        number: 1,
        title: 'Asymptotics & Recurrence Relations',
        shortTitle: 'Complexity & Master Thm',
        description: 'Big-O, Ω, Θ bounds, Master Theorem cases, and sorting time/space trade-offs.',
        topics: [
          {
            id: 'algo-master-theorem',
            title: 'Master Theorem & Recurrences',
            summary: 'Solving T(n) = aT(n/b) + f(n) across all 3 cases, plus substitution and recursion-tree bounds.',
            readMinutes: 5,
            diagramType: 'algo-complexity',
            diagramCaption: 'Asymptotic Growth & Master Theorem Explorer — compare O(log n), O(n), O(n log n), O(n²), and O(2^n) curves.',
            concepts: [
              {
                heading: 'The Three Cases of Master Theorem',
                body: 'For T(n) = aT(n/b) + f(n) with a ≥ 1, b > 1, compare f(n) against n^{log_b a}:',
                points: [
                  'Case 1: f(n) = O(n^{log_b a − ε}) ⇒ T(n) = Θ(n^{log_b a}) (leaves dominate).',
                  'Case 2: f(n) = Θ(n^{log_b a} · log^k n) ⇒ T(n) = Θ(n^{log_b a} · log^{k+1} n).',
                  'Case 3: f(n) = Ω(n^{log_b a + ε}) and regularity holds ⇒ T(n) = Θ(f(n)) (root dominates).'
                ]
              }
            ],
            formulas: [
              { label: 'Binary Search', expression: 'T(n) = T(n/2) + O(1) ⇒ Θ(log n)' },
              { label: 'Merge Sort', expression: 'T(n) = 2T(n/2) + Θ(n) ⇒ Θ(n log n)' },
              { label: 'Strassen Matrix Mult', expression: 'T(n) = 7T(n/2) + Θ(n²) ⇒ Θ(n^{2.81})' }
            ],
            examTips: [
              'Master Theorem does NOT apply when a < 1, b ≤ 1, or there is a non-polynomial gap like T(n) = 2T(n/2) + n / log n.'
            ],
            examples: [
              {
                title: 'Applying Master Theorem Case 2 with Log Factor',
                problem: 'Solve T(n) = 2T(n/2) + n log n.',
                steps: [
                  'a = 2, b = 2 ⇒ n^{log₂ 2} = n¹ = n.',
                  'f(n) = n · log¹ n matches Case 2 with k = 1.',
                  'Solution: Θ(n · log^{1+1} n) = Θ(n log² n).'
                ],
                answer: 'Θ(n log² n)'
              }
            ],
            quiz: [
              {
                id: 'alg-m1',
                topicId: 'algo-master-theorem',
                question: 'What is the solution to the recurrence T(n) = 4T(n/2) + n²?',
                options: ['Θ(n²)', 'Θ(n² log n)', 'Θ(n³)', 'Θ(n log n)'],
                correctIndex: 1,
                explanation: 'n^{log₂ 4} = n², matching f(n) = n² under Case 2 (k = 0) ⇒ Θ(n² log n).',
                difficulty: 'Core',
                yearTag: 'UGC NET PYQ'
              },
              {
                id: 'alg-m2',
                topicId: 'algo-master-theorem',
                question: 'Which sorting algorithm has O(n²) worst-case time complexity but O(n log n) average-case and is in-place?',
                options: ['Merge Sort', 'Heap Sort', 'Quick Sort', 'Counting Sort'],
                correctIndex: 2,
                explanation: 'Quick Sort is in-place (O(log n) stack) with O(n log n) average time, degrading to O(n²) on bad pivots.',
                difficulty: 'Core'
              },
              {
                id: 'alg-m3',
                topicId: 'algo-master-theorem',
                question: 'Strassen’s matrix multiplication uses 7 recursive calls on n/2 submatrices. Its asymptotic time complexity is:',
                options: ['Θ(n²)', 'Θ(n^{log₂ 7})', 'Θ(n³)', 'Θ(n² log n)'],
                correctIndex: 1,
                explanation: 'T(n) = 7T(n/2) + Θ(n²). By Case 1, n^{log₂ 7} ≈ n^{2.807} dominates n².',
                difficulty: 'Core'
              }
            ]
          }
        ]
      }
    ]
  }
];
