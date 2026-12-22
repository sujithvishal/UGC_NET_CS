import { Section } from '../../types/curriculum';

export const graphTheorySection: Section = {
  id: 'u1-s5-graphs',
  number: 5,
  title: 'Graph Theory',
  shortTitle: 'Graph Theory',
  description: 'Simple/multi/weighted graphs, paths, Dijkstra shortest paths, Eulerian & Hamiltonian circuits, planarity, coloring, bipartite matching, trees, prefix codes, traversals, MST, and cut-sets.',
  topics: [
    {
      id: 'simple-graph',
      title: 'Simple Graph',
      summary: 'Graph definitions, Handshaking Lemma, degree sequences (Havel-Hakimi), complete graphs K_n, regular graphs, and adjacency/incidence matrices.',
      readMinutes: 6,
      diagramType: 'graph-types',
      diagramCaption: 'Simple Graph & Handshaking Visualizer — toggle K₄, K₅, C₅, and Wheel W₅ to inspect vertex degrees and edge counts.',
      concepts: [
        {
          heading: 'Simple Graphs & Handshaking Lemma',
          body: 'A Simple Graph G = (V, E) has no self-loops and no parallel (multiple) edges; each edge connects two distinct vertices.',
          points: [
            'Handshaking Lemma: ∑_{v ∈ V} deg(v) = 2|E|.',
            'Corollary: Every graph has an EVEN number of vertices of odd degree.',
            'Maximum edges in a simple graph with n vertices: n(n − 1)/2 (achieved by Complete Graph K_n).'
          ]
        },
        {
          heading: 'Special Families & Complements',
          body: 'A graph G is k-regular if every vertex has degree k (edges = nk/2). Its complement Ḡ has edge (u, v) iff (u, v) ∉ E(G). If G ≅ Ḡ, G is self-complementary (requires n ≡ 0 or 1 mod 4).'
        }
      ],
      formulas: [
        { label: 'Handshaking Lemma', expression: '∑ deg(v) = 2|E|' },
        { label: 'Simple Graphs on n vertices', expression: '2^{n(n − 1)/2} labeled graphs' },
        { label: 'Disconnected Max Edges', expression: '(n − k)(n − k + 1)/2 (k components)' }
      ],
      examTips: [
        'For a disconnected simple graph with n vertices and k components, the maximum possible number of edges is (n − k)(n − k + 1)/2.',
        'If a simple graph has n vertices and degree sequence sums to an odd number, it is IMPOSSIBLE!'
      ],
      examples: [
        {
          title: 'Finding Number of Vertices from Degrees',
          problem: 'A simple graph has 24 edges, 4 vertices of degree 3, and all remaining vertices of degree 4. How many vertices does the graph have?',
          steps: [
            'By Handshaking Lemma, sum of degrees = 2|E| = 2(24) = 48.',
            '4 vertices contribute 4 × 3 = 12 to the degree sum.',
            'Remaining degree sum = 48 − 12 = 36.',
            'Number of degree-4 vertices = 36 / 4 = 9.',
            'Total vertices = 4 + 9 = 13.'
          ],
          answer: '13 vertices'
        }
      ],
      quiz: [
        {
          id: 'sg-q1',
          topicId: 'simple-graph',
          question: 'What is the maximum number of edges in a disconnected simple graph with 10 vertices and 2 connected components?',
          options: ['36', '37', '40', '45'],
          correctIndex: 0,
          explanation: 'Formula: (n − k)(n − k + 1)/2 = (10 − 2)(10 − 2 + 1)/2 = 8 × 9 / 2 = 36 (one K₉ and one isolated vertex).',
          difficulty: 'Exam Level',
          yearTag: 'UGC NET PYQ'
        },
        {
          id: 'sg-q2',
          topicId: 'simple-graph',
          question: 'Which of the following CANNOT be the degree sequence of any simple graph?',
          options: [
            '(4, 3, 3, 2, 2)',
            '(4, 4, 3, 2, 1)',
            '(5, 4, 3, 2, 1)',
            '(3, 3, 3, 3)'
          ],
          correctIndex: 2,
          explanation: '(5, 4, 3, 2, 1) has an odd sum (15) AND asks for degree 5 in a 5-vertex simple graph (max degree is n − 1 = 4).',
          difficulty: 'Core'
        },
        {
          id: 'sg-q3',
          topicId: 'simple-graph',
          question: 'For which value of n can a simple graph on n vertices be self-complementary (G ≅ Ḡ)?',
          options: ['n = 3', 'n = 5', 'n = 6', 'n = 7'],
          correctIndex: 1,
          explanation: 'A self-complementary graph needs half of K_n’s edges: n(n−1)/4 must be an integer, so n ≡ 0 or 1 (mod 4). Only n = 5 works (C₅).',
          difficulty: 'Moderate'
        }
      ]
    },
    {
      id: 'multigraph',
      title: 'Multigraph',
      summary: 'Parallel edges, pseudographs (self-loops), degree conventions for loops, directed multigraphs, and incidence representations.',
      readMinutes: 4,
      diagramType: 'graph-types',
      diagramCaption: 'Multigraph & Pseudograph Inspector — compare simple graphs, parallel edges, and self-loop degree contributions.',
      concepts: [
        {
          heading: 'Multigraphs vs Pseudographs',
          body: 'Unlike simple graphs, a Multigraph permits multiple (parallel) edges between the same pair of vertices (crucial for modeling redundant network links or Königsberg bridges). A Pseudograph allows BOTH parallel edges and self-loops (edges from a vertex to itself).',
          points: [
            'Self-loop contribution: Each self-loop at vertex v contributes +2 to deg(v) so that the Handshaking Lemma ∑ deg(v) = 2|E| remains valid!',
            'In a directed multigraph: ∑ indeg(v) = ∑ outdeg(v) = |E|.'
          ]
        }
      ],
      formulas: [
        { label: 'Loop Degree Rule', expression: 'Self-loop adds +2 to deg(v)' },
        { label: 'Digraph Balance', expression: '∑ indeg(v) = ∑ outdeg(v) = |E|' }
      ],
      examTips: [
        'In adjacency matrix A of a pseudograph, A[i][j] counts the number of parallel edges between i and j (and A[i][i] counts self-loops, often stored as 1 or 2 depending on convention, though degree sums always count a loop as +2).'
      ],
      examples: [
        {
          title: 'Degree Calculation in a Pseudograph',
          problem: 'Vertex A has 2 edges to B, 1 edge to C, and 2 self-loops. What is deg(A)?',
          steps: [
            'Edges to other vertices: 2 + 1 = 3.',
            'Each self-loop adds 2 to the degree: 2 × 2 = 4.',
            'Total deg(A) = 3 + 4 = 7.'
          ],
          answer: 'deg(A) = 7'
        }
      ],
      quiz: [
        {
          id: 'mg-q1',
          topicId: 'multigraph',
          question: 'How much does a single self-loop at vertex v contribute to the degree deg(v) in an undirected pseudograph?',
          options: ['0', '1', '2', 'Depends on parallel edges'],
          correctIndex: 2,
          explanation: 'Each endpoint of an edge contributes 1 to the vertex degree; since both endpoints of a loop lie at v, it contributes 2.',
          difficulty: 'Core'
        },
        {
          id: 'mg-q2',
          topicId: 'multigraph',
          question: 'Which graph model allows BOTH parallel edges and self-loops?',
          options: ['Simple graph', 'Strict multigraph', 'Pseudograph', 'Complete bipartite graph'],
          correctIndex: 2,
          explanation: 'By standard discrete math taxonomy (Rosen), a pseudograph permits both multiple edges and self-loops.',
          difficulty: 'Core'
        },
        {
          id: 'mg-q3',
          topicId: 'multigraph',
          question: 'In a directed multigraph with 15 edges and 6 vertices, what is ∑ indeg(v) + ∑ outdeg(v)?',
          options: ['15', '30', '45', '60'],
          correctIndex: 1,
          explanation: 'Each directed edge contributes 1 to in-degree and 1 to out-degree, so 15 + 15 = 30.',
          difficulty: 'Core'
        }
      ]
    },
    {
      id: 'weighted-graph',
      title: 'Weighted Graph',
      summary: 'Edge-weighted networks, adjacency cost matrices, Traveling Salesperson Problem (TSP), and network flow models.',
      readMinutes: 4,
      diagramType: 'shortest-path',
      diagramCaption: 'Weighted Network & Adjacency Cost Matrix — inspect edge weights and path total cost.',
      concepts: [
        {
          heading: 'Modeling Networks with Weights',
          body: 'A Weighted Graph G = (V, E, w) assigns a numerical weight w(e) ∈ ℝ (distance, latency, cost, or capacity) to each edge.',
          points: [
            'Adjacency Matrix: W[i][j] = w(i, j) if edge exists, 0 on diagonal, and ∞ if no direct edge exists.',
            'Length of a path = sum of weights of its edges (not edge count!).'
          ]
        }
      ],
      formulas: [
        { label: 'Path Weight', expression: 'w(P) = ∑_{e ∈ P} w(e)' },
        { label: 'Triangle Inequality', expression: 'd(u, v) ≤ d(u, x) + d(x, v)' }
      ],
      examTips: [
        'In weighted graphs, a path with fewer edges is NOT necessarily shorter (e.g., 1 edge of weight 10 vs 3 edges of weight 2 each).'
      ],
      examples: [
        {
          title: 'Comparing Hop Count vs Weighted Distance',
          problem: 'Direct edge (A, C) has weight 12. Edges (A, B) = 4 and (B, C) = 5. Which is the shortest path from A to C?',
          steps: [
            'Direct path A → C has 1 edge, weight = 12.',
            'Indirect path A → B → C has 2 edges, weight = 4 + 5 = 9.',
            'Since 9 < 12, A → B → C is shorter.'
          ],
          answer: 'A → B → C (total weight 9)'
        }
      ],
      quiz: [
        {
          id: 'wg-q1',
          topicId: 'weighted-graph',
          question: 'In the weighted adjacency matrix representation of a disconnected pair of vertices (u, v), what sentinel value is stored in W[u][v] for shortest-path algorithms?',
          options: ['0', '−1', '+∞', '1'],
          correctIndex: 2,
          explanation: 'Using +∞ ensures non-existent direct edges are never mistakenly picked by min() relaxation comparisons.',
          difficulty: 'Core'
        },
        {
          id: 'wg-q2',
          topicId: 'weighted-graph',
          question: 'Which statement about shortest paths in a weighted graph with positive edge weights is FALSE?',
          options: [
            'A shortest path never contains a cycle.',
            'Every subpath of a shortest path is itself a shortest path.',
            'The shortest path always uses the minimum number of edges.',
            'Dijkstra’s algorithm finds optimal distances.'
          ],
          correctIndex: 2,
          explanation: 'Minimum weight does not imply minimum edge count (hop count).',
          difficulty: 'Core'
        },
        {
          id: 'wg-q3',
          topicId: 'weighted-graph',
          question: 'The Travelling Salesperson Problem (TSP) asks for a minimum-weight:',
          options: [
            'Eulerian circuit',
            'Hamiltonian circuit',
            'Minimum spanning tree',
            'Vertex cover'
          ],
          correctIndex: 1,
          explanation: 'TSP seeks a minimum-cost tour visiting every vertex exactly once and returning to start—a minimum-weight Hamiltonian circuit.',
          difficulty: 'Core'
        }
      ]
    },
    {
      id: 'paths-circuits',
      title: 'Paths and Circuits',
      summary: 'Walks, trails, paths, circuits/cycles, vertex/edge connectivity κ(G) and λ(G), cut vertices (articulation points), and bridges.',
      readMinutes: 5,
      diagramType: 'euler-hamilton',
      diagramCaption: 'Walks, Paths, Circuits & Connectivity Explorer — inspect articulation points and bridges.',
      concepts: [
        {
          heading: 'Walk vs Trail vs Path vs Cycle',
          body: 'Distinguishing traversal definitions avoids subtle UGC NET traps:',
          points: [
            'Walk: alternating sequence of vertices and edges (vertices & edges may repeat).',
            'Trail: a walk with NO repeated edges (vertices may repeat).',
            'Path (Simple Path): a trail with NO repeated vertices.',
            'Circuit (Closed Trail) vs Cycle (Simple Circuit — only start = end repeats).'
          ]
        },
        {
          heading: 'Connectivity & Whitney’s Inequality',
          body: 'Vertex connectivity κ(G) is min vertices whose removal disconnects G (or makes it trivial). Edge connectivity λ(G) is min edges to disconnect G. Whitney’s Theorem states: κ(G) ≤ λ(G) ≤ δ(G) (minimum vertex degree).'
        }
      ],
      formulas: [
        { label: "Whitney's Inequality", expression: 'κ(G) ≤ λ(G) ≤ δ(G)' },
        { label: 'Adjacency Matrix Powers', expression: '(A^k)[i][j] = # of walks of length k from i to j' }
      ],
      examTips: [
        'Number of walks of length k between u and v equals entry (u, v) in A^k (k-th power of adjacency matrix)!',
        'A graph is bipartite if and only if it contains NO cycle of odd length.'
      ],
      examples: [
        {
          title: 'Counting Walks of Length 2 via Adjacency Matrix',
          problem: 'In triangle K₃, how many walks of length 2 go from vertex 1 back to vertex 1?',
          steps: [
            'Each entry of A²[1][1] counts walks of length 2 from 1 to 1.',
            'In K₃, deg(1) = 2: 1 → 2 → 1 and 1 → 3 → 1.',
            'A²[1][1] = deg(1) = 2.'
          ],
          answer: '2 walks'
        }
      ],
      quiz: [
        {
          id: 'pc-g-q1',
          topicId: 'paths-circuits',
          question: 'According to Whitney’s Theorem, how are vertex connectivity κ(G), edge connectivity λ(G), and minimum degree δ(G) related?',
          options: [
            'δ(G) ≤ λ(G) ≤ κ(G)',
            'κ(G) ≤ λ(G) ≤ δ(G)',
            'λ(G) ≤ κ(G) ≤ δ(G)',
            'κ(G) ≤ δ(G) ≤ λ(G)'
          ],
          correctIndex: 1,
          explanation: 'For every graph G, κ(G) ≤ λ(G) ≤ δ(G).',
          difficulty: 'Core',
          yearTag: 'UGC NET PYQ'
        },
        {
          id: 'pc-g-q2',
          topicId: 'paths-circuits',
          question: 'In a graph G with adjacency matrix A, the (i, j)-th entry of A³ gives:',
          options: [
            'The shortest path length from i to j',
            'The number of simple paths of length 3 from i to j',
            'The number of walks of length 3 from i to j',
            'Whether i and j are in the same 3-clique'
          ],
          correctIndex: 2,
          explanation: 'Matrix multiplication sums over intermediate vertices allowing repeats, so (A^k)[i][j] counts all walks (not just simple paths) of length k.',
          difficulty: 'Moderate'
        },
        {
          id: 'pc-g-q3',
          topicId: 'paths-circuits',
          question: 'An edge e of a connected graph G is a bridge (cut-edge) if and only if:',
          options: [
            'e connects two vertices of degree 1',
            'e does not lie on any cycle of G',
            'e has the maximum weight',
            'G is bipartite'
          ],
          correctIndex: 1,
          explanation: 'If e belonged to a cycle, removing e would leave the alternate path along the cycle intact. Thus e is a bridge iff it lies on NO cycle.',
          difficulty: 'Moderate'
        }
      ]
    },
    {
      id: 'shortest-paths',
      title: 'Shortest Paths in Weighted Graphs',
      summary: 'Dijkstra’s greedy algorithm, Bellman-Ford (negative weights & cycle detection), and Floyd-Warshall all-pairs shortest paths.',
      readMinutes: 6,
      diagramType: 'shortest-path',
      diagramCaption: 'Interactive Dijkstra Shortest-Path Stepper — step forward through vertex relaxations and observe distance table updates.',
      concepts: [
        {
          heading: 'Single-Source vs All-Pairs Algorithms',
          body: 'Choosing the right shortest-path algorithm depends on edge weights and graph density.',
          points: [
            'Dijkstra’s Algorithm: Greedy, single-source, requires NON-NEGATIVE weights (w ≥ 0). Complexity: O((V + E) log V) with binary heap, or O(V²) with array.',
            'Bellman-Ford: Dynamic programming, single-source, handles NEGATIVE weights and detects negative-weight cycles in O(VE) time.',
            'Floyd-Warshall: Dynamic programming, ALL-PAIRS shortest paths in O(V³) time; detects negative cycles via negative diagonal entries dist[i][i] < 0.'
          ]
        }
      ],
      formulas: [
        { label: 'Dijkstra (Min-Heap)', expression: 'O((V + E) log V)' },
        { label: 'Bellman-Ford', expression: 'O(V · E) — V−1 relaxation passes' },
        { label: 'Floyd-Warshall', expression: 'D[i][j] = min(D[i][j], D[i][k] + D[k][j]), O(V³)' }
      ],
      examTips: [
        'Why does Dijkstra fail on negative edge weights? Because once a vertex is popped as finalized, Dijkstra assumes its distance cannot later be reduced by a negative edge!',
        'On an unweighted graph, BFS finds single-source shortest paths in O(V + E) time.'
      ],
      examples: [
        {
          title: 'Dijkstra Failing on Negative Edges',
          problem: 'Source S has edges (S→A, weight 5), (S→B, weight 2), and (A→B, weight −4). Trace Dijkstra.',
          steps: [
            'Start at S (dist 0). Relax neighbors: dist[A] = 5, dist[B] = 2.',
            'Greedy step picks minimum unvisited B (dist 2) and marks B finalized.',
            'Next picks A (dist 5) and inspects A→B: 5 + (−4) = 1 < 2, but B was already finalized!',
            'True shortest distance to B is 1, proving Dijkstra fails with negative weights.'
          ],
          answer: 'Dijkstra returns 2 instead of optimal 1.'
        }
      ],
      quiz: [
        {
          id: 'sp-q1',
          topicId: 'shortest-paths',
          question: 'Which shortest-path algorithm uses Dynamic Programming to find all-pairs shortest paths in O(V³) time?',
          options: ['Dijkstra’s algorithm', 'Prim’s algorithm', 'Floyd-Warshall algorithm', 'Kruskal’s algorithm'],
          correctIndex: 2,
          explanation: 'Floyd-Warshall computes all-pairs shortest paths using DP over intermediate vertices k ∈ {1..V} in O(V³) time.',
          difficulty: 'Core'
        },
        {
          id: 'sp-q2',
          topicId: 'shortest-paths',
          question: 'Bellman-Ford algorithm detects a negative-weight cycle reachable from the source by checking if:',
          options: [
            'Any edge weight is less than zero',
            'Any distance decreases during the V-th relaxation pass',
            'The adjacency matrix has negative determinant',
            'More than V/2 edges are negative'
          ],
          correctIndex: 1,
          explanation: 'Simple shortest paths have at most V − 1 edges. If a V-th pass still reduces a distance, a negative cycle exists.',
          difficulty: 'Moderate'
        },
        {
          id: 'sp-q3',
          topicId: 'shortest-paths',
          question: 'What is the time complexity of Dijkstra’s algorithm on a dense graph with |E| = Θ(V²) using a standard binary min-heap?',
          options: ['O(V log V)', 'O(V²)', 'O(V² log V)', 'O(V³)'],
          correctIndex: 2,
          explanation: 'O((V + E) log V) becomes O(V² log V) when E = Θ(V²). (Array implementation achieves O(V²), Fibonacci heap achieves O(E + V log V).)',
          difficulty: 'Exam Level'
        }
      ]
    },
    {
      id: 'eulerian-paths',
      title: 'Eulerian Paths and Circuits',
      summary: 'Euler’s theorem for Eulerian circuits and trails, Fleury’s algorithm, and Chinese Postman problem.',
      readMinutes: 5,
      diagramType: 'euler-hamilton',
      diagramCaption: 'Eulerian Circuit & Trail Tester — inspect vertex degree parities across K₄, K₅, Königsberg, and Octahedron.',
      concepts: [
        {
          heading: 'Exact Degree Characterization',
          body: 'An Eulerian circuit traverses EVERY EDGE of a graph exactly once and returns to the starting vertex. An Eulerian trail traverses every edge once without necessarily returning.',
          points: [
            'Connected Undirected Graph has an Eulerian Circuit iff EVERY vertex has EVEN degree.',
            'Connected Undirected Graph has an Eulerian Path (non-closed trail) iff EXACTLY TWO vertices have ODD degree (start and end at the odd-degree vertices).',
            'Directed Graph has an Eulerian Circuit iff it is weakly connected (on non-isolated vertices) and indeg(v) = outdeg(v) for all v.'
          ]
        }
      ],
      formulas: [
        { label: 'Euler Circuit Condition', expression: 'All vertices have even degree' },
        { label: 'Euler Path Condition', expression: '0 or 2 odd-degree vertices' },
        { label: 'Complete Graph K_n', expression: 'Euler circuit iff n is odd (n ≥ 3)' }
      ],
      examTips: [
        'For Complete Bipartite Graph K_{m,n}: Eulerian circuit exists iff BOTH m and n are even!',
        'Hypercube Q_n is n-regular, so Q_n has an Eulerian circuit iff n is even.'
      ],
      examples: [
        {
          title: 'Eulerian Properties of K_{4,6} and K₅',
          problem: 'Determine whether K_{4,6}, K_{3,4}, and K₅ contain Eulerian circuits.',
          steps: [
            'In K_{4,6}, degrees are 6 and 4 (all even) → Eulerian circuit EXISTS.',
            'In K_{3,4}, 3 vertices have degree 4 (even) and 4 vertices have degree 3 (odd) → 4 odd vertices ⇒ NEITHER Eulerian circuit NOR Eulerian path.',
            'In K₅, every vertex has degree 4 (even) → Eulerian circuit EXISTS.'
          ],
          answer: 'K_{4,6} and K₅ have Eulerian circuits; K_{3,4} has none.'
        }
      ],
      quiz: [
        {
          id: 'eul-q1',
          topicId: 'eulerian-paths',
          question: 'For which values of m and n does the complete bipartite graph K_{m,n} possess an Eulerian circuit?',
          options: [
            'm and n are both odd',
            'm and n are both even',
            'm + n is even',
            'm = n'
          ],
          correctIndex: 1,
          explanation: 'In K_{m,n}, m vertices have degree n and n vertices have degree m. All degrees are even iff both m and n are even.',
          difficulty: 'Core',
          yearTag: 'UGC NET PYQ'
        },
        {
          id: 'eul-q2',
          topicId: 'eulerian-paths',
          question: 'A connected graph G has 6 vertices with degrees 2, 2, 3, 3, 4, 4. Which statement is TRUE?',
          options: [
            'G has an Eulerian circuit',
            'G has an Eulerian path but not an Eulerian circuit',
            'G has neither an Eulerian path nor a circuit',
            'G must be planar'
          ],
          correctIndex: 1,
          explanation: 'There are exactly two vertices of odd degree (degree 3), so G admits an open Eulerian trail between them, not a closed circuit.',
          difficulty: 'Core'
        },
        {
          id: 'eul-q3',
          topicId: 'eulerian-paths',
          question: 'How many edges must be added to K₄ to make it Eulerian?',
          options: ['1', '2', '3', '4'],
          correctIndex: 1,
          explanation: 'K₄ has 4 vertices each of degree 3 (all 4 are odd). Pairing them with 2 disjoint edges makes all 4 vertices degree 4 (even).',
          difficulty: 'Moderate'
        }
      ]
    },
    {
      id: 'hamiltonian-paths',
      title: 'Hamiltonian Paths and Circuits',
      summary: 'Hamiltonian cycles, Dirac’s and Ore’s sufficient conditions, Gray codes on Q_n, and NP-completeness contrast with Eulerian circuits.',
      readMinutes: 5,
      diagramType: 'euler-hamilton',
      diagramCaption: 'Hamiltonian Circuit & Dirac/Ore Visualizer — trace vertex-visiting cycles vs non-Hamiltonian Petersen Graph.',
      concepts: [
        {
          heading: 'Necessary vs Sufficient Conditions',
          body: 'A Hamiltonian Circuit visits EVERY VERTEX exactly once and returns to start. Unlike Eulerian circuits, NO simple necessary-and-sufficient characterization is known (Hamiltonian Cycle is NP-complete!).',
          points: [
            'Dirac’s Theorem (Sufficient): Simple graph with n ≥ 3 vertices where deg(v) ≥ n/2 for every vertex v is Hamiltonian.',
            'Ore’s Theorem (Sufficient): Simple graph with n ≥ 3 where deg(u) + deg(v) ≥ n for every pair of NON-adjacent vertices u, v is Hamiltonian.',
            'Bipartite Necessary Condition: A bipartite graph with parts V₁, V₂ can have a Hamiltonian cycle ONLY IF |V₁| = |V₂|.'
          ]
        }
      ],
      formulas: [
        { label: "Dirac's Condition", expression: 'deg(v) ≥ n/2 ∀v (n ≥ 3) ⇒ Hamiltonian' },
        { label: "Ore's Condition", expression: 'deg(u) + deg(v) ≥ n ∀ non-adjacent u,v' },
        { label: 'Bipartite K_{m,n}', expression: 'Hamiltonian circuit iff m = n ≥ 2' }
      ],
      examTips: [
        'Dirac and Ore are SUFFICIENT but NOT necessary (e.g., C₁₀ has deg = 2 < 5 yet is trivially Hamiltonian!).',
        'The famous Petersen graph (10 vertices, 3-regular) has a Hamiltonian PATH, but NO Hamiltonian CIRCUIT!'
      ],
      examples: [
        {
          title: 'Testing Hamiltonian Circuits on K_{m,n}',
          problem: 'Does K_{3,4} have a Hamiltonian path? Does it have a Hamiltonian circuit?',
          steps: [
            'Since vertices alternate between V₁ (size 3) and V₂ (size 4) along any path, a path of 7 vertices starts and ends in V₂: V₂-V₁-V₂-V₁-V₂-V₁-V₂. So Hamiltonian PATH exists!',
            'To close a circuit back to V₂ requires equal numbers from V₁ and V₂, impossible since 3 ≠ 4. No Hamiltonian CIRCUIT.'
          ],
          answer: 'Has a Hamiltonian path; no Hamiltonian circuit.'
        }
      ],
      quiz: [
        {
          id: 'ham-q1',
          topicId: 'hamiltonian-paths',
          question: 'Which statement about Eulerian vs Hamiltonian circuit decision problems is TRUE?',
          options: [
            'Both are in P',
            'Both are NP-complete',
            'Eulerian circuit is in P, whereas Hamiltonian circuit is NP-complete',
            'Hamiltonian circuit is in P, whereas Eulerian circuit is NP-complete'
          ],
          correctIndex: 2,
          explanation: 'Eulerian circuit is checked in O(V + E) time (even degrees + connectivity), while Hamiltonian circuit is a classic NP-complete problem.',
          difficulty: 'Core',
          yearTag: 'UGC NET PYQ'
        },
        {
          id: 'ham-q2',
          topicId: 'hamiltonian-paths',
          question: 'According to Dirac’s Theorem, a simple graph with 8 vertices is guaranteed to be Hamiltonian if every vertex has degree at least:',
          options: ['3', '4', '5', '7'],
          correctIndex: 1,
          explanation: 'Dirac’s theorem guarantees a Hamiltonian circuit when deg(v) ≥ n/2 = 8/2 = 4 for every vertex.',
          difficulty: 'Core'
        },
        {
          id: 'ham-q3',
          topicId: 'hamiltonian-paths',
          question: 'Under what condition does the complete bipartite graph K_{m,n} have a Hamiltonian circuit?',
          options: [
            'm and n both even',
            'm = n ≥ 2',
            '|m − n| ≤ 1',
            'm + n is prime'
          ],
          correctIndex: 1,
          explanation: 'Alternating between parts forces equal sizes m = n (and at least 2 per part to form a simple cycle).',
          difficulty: 'Moderate'
        }
      ]
    },
    {
      id: 'planar-graph',
      title: 'Planar Graph',
      summary: 'Planar embeddings, Euler’s Formula (v − e + f = 2), edge bounds (e ≤ 3v − 6 and e ≤ 2v − 4), and Kuratowski’s K₅ & K_{3,3} theorem.',
      readMinutes: 6,
      diagramType: 'planar-coloring',
      diagramCaption: 'Planar Embedding & Euler Formula Explorer — verify v − e + f = 2 and compare planar K₄ vs non-planar K₅ & K_{3,3}.',
      concepts: [
        {
          heading: 'Euler’s Formula & Edge Bounds',
          body: 'A graph is Planar if it can be drawn in the plane without any edges crossing.',
          points: [
            'Euler’s Formula (connected planar graph): v − e + f = 2 (where f includes the unbounded outer region). For k components: v − e + f = k + 1.',
            'General planar bound (v ≥ 3): e ≤ 3v − 6.',
            'Triangle-free planar bound (e.g., bipartite planar, v ≥ 3): e ≤ 2v − 4.',
            'Every simple planar graph has at least one vertex of degree ≤ 5.'
          ]
        },
        {
          heading: 'Kuratowski’s Theorem',
          body: 'A graph is non-planar IF AND ONLY IF it contains a subgraph that is a subdivision (homeomorphic) of K₅ (5-clique) or K_{3,3} (3-utility bipartite graph).'
        }
      ],
      formulas: [
        { label: "Euler's Formula", expression: 'v − e + f = 2 (connected)' },
        { label: 'Planar Edge Bound', expression: 'e ≤ 3v − 6 (simple, v ≥ 3)' },
        { label: 'Triangle-Free Bound', expression: 'e ≤ 2v − 4 (no C₃, v ≥ 3)' }
      ],
      examTips: [
        'Proving K₅ is non-planar: v = 5, e = 10 > 3(5) − 6 = 9!',
        'Proving K_{3,3} is non-planar: v = 6, e = 9, bipartite (triangle-free) ⇒ 9 > 2(6) − 4 = 8!',
        'If a connected planar graph has 6 vertices all of degree 4: e = (6×4)/2 = 12, then f = 2 − 6 + 12 = 8 faces!'
      ],
      examples: [
        {
          title: 'Finding Planar Regions from Degree Sequence',
          problem: 'A connected planar graph has 8 vertices and each vertex has degree 3. How many regions (faces) does its planar drawing have?',
          steps: [
            'By Handshaking Lemma: 2e = 8 × 3 = 24 ⇒ e = 12.',
            'Apply Euler’s Formula: v − e + f = 2 ⇒ 8 − 12 + f = 2.',
            'f = 6 regions (this is the 3D cube graph Q₃!).'
          ],
          answer: '6 regions'
        }
      ],
      quiz: [
        {
          id: 'pl-q1',
          topicId: 'planar-graph',
          question: 'A connected planar simple graph has 10 vertices and 18 edges. How many faces (regions) are created in any planar embedding?',
          options: ['8', '10', '12', '26'],
          correctIndex: 1,
          explanation: 'By Euler’s formula v − e + f = 2 ⇒ 10 − 18 + f = 2 ⇒ f = 10.',
          difficulty: 'Core',
          yearTag: 'UGC NET PYQ'
        },
        {
          id: 'pl-q2',
          topicId: 'planar-graph',
          question: 'According to Kuratowski’s Theorem, which pair of graphs characterizes all non-planar graphs?',
          options: ['K₄ and K₂,₃', 'K₅ and K₃,₃', 'K₆ and Q₃', 'W₅ and Petersen'],
          correctIndex: 1,
          explanation: 'A graph is non-planar iff it contains a subgraph homeomorphic to K₅ or K_{3,3}.',
          difficulty: 'Core'
        },
        {
          id: 'pl-q3',
          topicId: 'planar-graph',
          question: 'What is the maximum number of edges possible in a simple bipartite planar graph with 8 vertices?',
          options: ['12', '16', '18', '24'],
          correctIndex: 0,
          explanation: 'Bipartite graphs have no triangles, so e ≤ 2v − 4 = 2(8) − 4 = 12.',
          difficulty: 'Moderate'
        }
      ]
    },
    {
      id: 'graph-coloring',
      title: 'Graph Coloring',
      summary: 'Proper vertex coloring, chromatic number χ(G), Brooks’ Theorem, Four-Color Theorem, edge coloring, and chromatic polynomials.',
      readMinutes: 6,
      diagramType: 'planar-coloring',
      diagramCaption: 'Interactive Graph Coloring Studio — click vertices to assign colors and verify chromatic number χ(G) constraints.',
      concepts: [
        {
          heading: 'Chromatic Number χ(G)',
          body: 'The chromatic number χ(G) is the minimum number of colors needed to color all vertices so that no two adjacent vertices share the same color.',
          points: [
            'χ(K_n) = n (complete graph).',
            'χ(G) = 2 iff G is bipartite (with ≥ 1 edge).',
            'Cycle C_n: χ(C_n) = 2 if n is even; χ(C_n) = 3 if n is odd.',
            'Wheel W_n (n-cycle + 1 hub): χ(W_n) = 3 if n is even; χ(W_n) = 4 if n is odd.',
            'Four-Color Theorem: Every loopless planar graph has χ(G) ≤ 4.'
          ]
        },
        {
          heading: 'Bounds & Register Allocation',
          body: 'General upper bound: χ(G) ≤ Δ(G) + 1 (max degree + 1). Brooks’ Theorem tightens this to χ(G) ≤ Δ(G) unless G is a complete graph or an odd cycle. Graph coloring models compiler register allocation and exam timetabling.'
        }
      ],
      formulas: [
        { label: 'Odd vs Even Cycle', expression: 'χ(C_{2k}) = 2, χ(C_{2k+1}) = 3' },
        { label: 'Chromatic Polynomial of Tree', expression: 'P(T_n, k) = k(k − 1)^{n−1}' },
        { label: 'Planar Upper Bound', expression: 'χ(G) ≤ 4 (Appel–Haken Theorem)' }
      ],
      examTips: [
        'Watch out for Wheel Graph W_n notation! Some books call W_n a hub + C_n (n + 1 vertices), others call W_n an n-vertex wheel. Check the context carefully: odd cycle rim needs 3 colors + 1 hub = 4!',
        'Independent Set α(G) and χ(G) satisfy χ(G) ≥ n / α(G).'
      ],
      examples: [
        {
          title: 'Chromatic Polynomial of a 4-Vertex Tree',
          problem: 'In how many ways can a tree on 4 vertices be properly colored using k = 3 colors?',
          steps: [
            'For any tree on n vertices, chromatic polynomial is k(k − 1)^{n−1}.',
            'Substitute n = 4, k = 3: 3 · (3 − 1)^{4−1} = 3 · 2³ = 3 × 8 = 24 ways.'
          ],
          answer: '24 proper colorings'
        }
      ],
      quiz: [
        {
          id: 'col-q1',
          topicId: 'graph-coloring',
          question: 'What is the chromatic number of a connected graph consisting of a 5-cycle plus one central hub vertex connected to all 5 vertices?',
          options: ['2', '3', '4', '5'],
          correctIndex: 2,
          explanation: 'The outer 5-cycle is odd so it needs 3 colors. The central hub is adjacent to all 3 colors, requiring a 4th color: χ = 4.',
          difficulty: 'Core',
          yearTag: 'UGC NET PYQ'
        },
        {
          id: 'col-q2',
          topicId: 'graph-coloring',
          question: 'By Brooks’ Theorem, χ(G) ≤ Δ(G) holds for every connected graph EXCEPT:',
          options: [
            'Bipartite graphs and trees',
            'Planar graphs and outerplanar graphs',
            'Complete graphs and odd cycles',
            'Regular graphs of even degree'
          ],
          correctIndex: 2,
          explanation: 'Brooks’ theorem states χ(G) ≤ Δ(G) unless G is K_n or an odd cycle (where χ = Δ + 1).',
          difficulty: 'Exam Level'
        },
        {
          id: 'col-q3',
          topicId: 'graph-coloring',
          question: 'What is the chromatic number of every tree with at least 2 vertices?',
          options: ['1', '2', '3', 'Depends on max degree'],
          correctIndex: 1,
          explanation: 'Every tree is acyclic (no odd cycles), hence bipartite, so χ(T) = 2.',
          difficulty: 'Core'
        }
      ]
    },
    {
      id: 'bipartite-graphs',
      title: 'Bipartite Graphs',
      summary: 'Bipartition (V₁, V₂), odd-cycle characterization, complete bipartite K_{m,n}, Hall’s Marriage Theorem, and maximum matching.',
      readMinutes: 5,
      diagramType: 'bipartite-matching',
      diagramCaption: 'Bipartite 2-Coloring & Hall’s Marriage Explorer — inspect partition sets V₁, V₂ and valid matchings.',
      concepts: [
        {
          heading: 'Characterization & Properties',
          body: 'A graph G = (V, E) is Bipartite if V can be partitioned into two disjoint sets V₁ and V₂ such that every edge connects a vertex in V₁ to a vertex in V₂.',
          points: [
            'Theorem: A graph is Bipartite IF AND ONLY IF it contains NO odd-length cycles (testable via BFS 2-coloring in O(V + E)).',
            'Complete Bipartite K_{m,n} has m + n vertices and m · n edges.',
            'Maximum edges in ANY bipartite graph on n vertices is ⌊n² / 4⌋ (achieved by K_{⌊n/2⌋, ⌈n/2⌉}).'
          ]
        },
        {
          heading: 'Hall’s Marriage Theorem',
          body: 'A bipartite graph G = (V₁, V₂, E) has a matching that covers all of V₁ IF AND ONLY IF for every subset S ⊆ V₁, |N(S)| ≥ |S| (where N(S) is the neighbor set of S).'
        }
      ],
      formulas: [
        { label: 'Max Edges in Bipartite', expression: '⌊n² / 4⌋ (Turán / Mantel Theorem)' },
        { label: 'K_{m,n} Edges', expression: 'm · n edges' },
        { label: "Hall's Condition", expression: '∀S ⊆ V₁, |N(S)| ≥ |S|' }
      ],
      examTips: [
        'Hypercube graphs Q_n are ALWAYS bipartite (partition vertices by even vs odd number of 1s in their n-bit binary label)!',
        'K_{3,3} is bipartite AND non-planar; K_{2,n} is always planar.'
      ],
      examples: [
        {
          title: 'Maximum Edges in Triangle-Free / Bipartite Graph',
          problem: 'What is the maximum number of edges in a simple bipartite graph with 11 vertices?',
          steps: [
            'Split 11 vertices as evenly as possible: 5 and 6.',
            'Number of edges in K_{5,6} = 5 × 6 = 30.',
            'Formula check: ⌊11² / 4⌋ = ⌊121 / 4⌋ = 30.'
          ],
          answer: '30 edges'
        }
      ],
      quiz: [
        {
          id: 'bip-q1',
          topicId: 'bipartite-graphs',
          question: 'A simple graph is bipartite if and only if:',
          options: [
            'It is planar',
            'It contains no cycles at all',
            'It contains no cycle of odd length',
            'All vertices have even degree'
          ],
          correctIndex: 2,
          explanation: 'König’s theorem: a graph is 2-colorable (bipartite) iff it has no odd-length cycles.',
          difficulty: 'Core'
        },
        {
          id: 'bip-q2',
          topicId: 'bipartite-graphs',
          question: 'What is the maximum number of edges in a bipartite graph on 12 vertices?',
          options: ['24', '36', '48', '66'],
          correctIndex: 1,
          explanation: 'Maximum occurs for K_{6,6}: 6 × 6 = 36 edges (⌊12²/4⌋ = 36).',
          difficulty: 'Core',
          yearTag: 'UGC NET PYQ'
        },
        {
          id: 'bip-q3',
          topicId: 'bipartite-graphs',
          question: 'Which famous family of graphs is ALWAYS bipartite?',
          options: ['Complete graphs K_n (n ≥ 3)', 'Wheel graphs W_n', 'Hypercube graphs Q_n', 'Triangulated planar graphs'],
          correctIndex: 2,
          explanation: 'Every edge in Q_n flips one bit, changing Hamming weight parity from even to odd or vice versa—so Q_n is always bipartite.',
          difficulty: 'Moderate'
        }
      ]
    },
    {
      id: 'trees-rooted-trees',
      title: 'Trees and Rooted Trees',
      summary: 'Equivalent characterizations of trees, m-ary trees, full/complete binary trees, leaf-internal node identities, and Catalan numbers.',
      readMinutes: 6,
      diagramType: 'tree-huffman',
      diagramCaption: 'Rooted & Full m-ary Tree Visualizer — inspect internal nodes i, leaves l, and height h bounds.',
      concepts: [
        {
          heading: 'Unrooted Tree Equivalences',
          body: 'An undirected graph T on n vertices is a Tree iff it satisfies ANY two of: Connected, Acyclic, or |E| = n − 1.',
          points: [
            'Every pair of vertices in a tree is connected by a UNIQUE simple path.',
            'Adding any single edge creates a unique cycle; removing any edge disconnects T.',
            'A Forest with n vertices and k connected components has exactly n − k edges.'
          ]
        },
        {
          heading: 'Full m-ary Tree Identities (High-Yield NET)',
          body: 'In a FULL m-ary tree (every internal node has exactly m children) with i internal nodes, l leaves, and n total vertices:',
          points: [
            'n = m·i + 1.',
            'l = (m − 1)·i + 1.',
            'For Binary Trees (m = 2): l = i + 1 (leaves = internal nodes + 1!).',
            'Height bounds for m-ary tree of height h: at most m^h leaves (so h ≥ ⌈log_m(l)⌉).'
          ]
        }
      ],
      formulas: [
        { label: 'Full m-ary Total Nodes', expression: 'n = m·i + 1' },
        { label: 'Full m-ary Leaves', expression: 'l = (m − 1)·i + 1' },
        { label: 'Unlabeled Binary Trees (Catalan)', expression: 'C_n = (1/(n + 1)) · C(2n, n)' }
      ],
      examTips: [
        'For m = 3 (ternary) or m = 4 (4-ary) full trees, UGC NET directly asks for number of leaves given internal nodes: use l = (m − 1)i + 1!',
        'Number of structurally distinct binary trees on n nodes is the n-th Catalan number: C₁=1, C₂=2, C₃=5, C₄=14, C₅=42.'
      ],
      examples: [
        {
          title: 'Leaves in a Full 4-ary Tree',
          problem: 'A full 4-ary tree has 20 internal nodes. Find its total vertices and number of leaves.',
          steps: [
            'Total vertices n = m·i + 1 = 4(20) + 1 = 81.',
            'Leaves l = (m − 1)i + 1 = (4 − 1)(20) + 1 = 61 (check: 20 + 61 = 81).'
          ],
          answer: '81 total vertices; 61 leaves.'
        }
      ],
      quiz: [
        {
          id: 'tr-q1',
          topicId: 'trees-rooted-trees',
          question: 'A full ternary (3-ary) tree has 15 internal nodes. How many leaf nodes does it have?',
          options: ['30', '31', '45', '46'],
          correctIndex: 1,
          explanation: 'Using l = (m − 1)i + 1 with m = 3 and i = 15: l = 2(15) + 1 = 31 leaves.',
          difficulty: 'Core',
          yearTag: 'UGC NET PYQ'
        },
        {
          id: 'tr-q2',
          topicId: 'trees-rooted-trees',
          question: 'A forest has 25 vertices and 18 edges. How many connected components (trees) does it contain?',
          options: ['5', '6', '7', '8'],
          correctIndex: 2,
          explanation: 'For a forest with n vertices, e edges, and k components: e = n − k ⇒ 18 = 25 − k ⇒ k = 7.',
          difficulty: 'Core'
        },
        {
          id: 'tr-q3',
          topicId: 'trees-rooted-trees',
          question: 'How many structurally different binary trees can be formed with 4 unlabeled nodes?',
          options: ['5', '12', '14', '24'],
          correctIndex: 2,
          explanation: 'Catalan number C₄ = C(8, 4) / 5 = 70 / 5 = 14.',
          difficulty: 'Moderate'
        }
      ]
    },
    {
      id: 'prefix-codes',
      title: 'Prefix Codes',
      summary: 'Prefix-free (instantaneous) codes, Kraft-McMillan inequality, binary coding trees, and optimal Huffman coding.',
      readMinutes: 5,
      diagramType: 'tree-huffman',
      diagramCaption: 'Huffman Optimal Prefix Code Tree — inspect symbol frequencies, tree merge order, and weighted path length.',
      concepts: [
        {
          heading: 'Prefix-Free Codes & Kraft Inequality',
          body: 'A code is a Prefix Code if NO codeword is a prefix of any other codeword. Prefix codes allow unambiguous, instantaneous left-to-right decoding without separator markers.',
          points: [
            'Tree correspondence: Symbols sit ONLY at the LEAVES of a binary tree (left branch = 0, right branch = 1).',
            'Kraft Inequality: A binary prefix code with codeword lengths l₁, l₂, ..., l_n exists iff ∑_{i=1}^n 2^{−lᵢ} ≤ 1.'
          ]
        },
        {
          heading: 'Huffman Coding Algorithm',
          body: 'Huffman’s greedy algorithm constructs an optimal prefix code minimizing expected bits ∑ fᵢ · lᵢ: repeatedly merge the two lowest-frequency nodes until one root remains. Time complexity: O(n log n) with a min-heap.'
        }
      ],
      formulas: [
        { label: "Kraft's Inequality", expression: '∑ 2^{−lᵢ} ≤ 1 (prefix code existence)' },
        { label: 'Average Code Length', expression: 'L_avg = ∑ pᵢ · lᵢ (bits/symbol)' },
        { label: 'Huffman Complexity', expression: 'O(n log n) with min-priority queue' }
      ],
      examTips: [
        'For any prefix code tree, verify ∑ 2^{−lᵢ} ≤ 1! If the sum exceeds 1 (e.g., lengths {1, 2, 2, 3} give 1/2+1/4+1/4+1/8 = 9/8 > 1), NO prefix code is possible.',
        'In Huffman coding, the two least-frequent symbols ALWAYS share the maximum depth as siblings!'
      ],
      examples: [
        {
          title: 'Building a Huffman Code & Weighted Path Length',
          problem: 'Characters A, B, C, D, E have frequencies 5, 9, 12, 13, 16. Find minimum total bits needed.',
          steps: [
            'Sort: 5(A), 9(B), 12(C), 13(D), 16(E).',
            'Merge 5+9 = 14 → list: 12(C), 13(D), 14(AB), 16(E).',
            'Merge 12+13 = 25 → list: 14(AB), 16(E), 25(CD).',
            'Merge 14+16 = 30 → list: 25(CD), 30(ABE). Merge 25+30 = 55.',
            'Depths: C(2), D(2), E(2), A(3), B(3). Total bits = (12+13+16)×2 + (5+9)×3 = 82 + 42 = 124 bits.'
          ],
          answer: '124 total bits (average 124/55 ≈ 2.25 bits/char).'
        }
      ],
      quiz: [
        {
          id: 'pref-q1',
          topicId: 'prefix-codes',
          question: 'Which set of codeword lengths CANNOT form a valid binary prefix code?',
          options: [
            '{1, 2, 3, 3}',
            '{2, 2, 2, 2}',
            '{1, 2, 2, 3}',
            '{1, 3, 3, 3, 3}'
          ],
          correctIndex: 2,
          explanation: 'Check Kraft inequality ∑ 2^{−lᵢ} ≤ 1: for {1, 2, 2, 3}, 1/2 + 1/4 + 1/4 + 1/8 = 9/8 > 1, violating Kraft’s inequality.',
          difficulty: 'Moderate'
        },
        {
          id: 'pref-q2',
          topicId: 'prefix-codes',
          question: 'Given symbol frequencies {a: 10, b: 15, c: 30, d: 45}, what is the total number of bits in an optimal Huffman encoding of 100 symbols?',
          options: ['170', '180', '195', '200'],
          correctIndex: 1,
          explanation: 'Merge 10+15=25; merge 25+30=55; merge 55+45=100. Lengths: d=1, c=2, a=3, b=3. Bits = 45(1) + 30(2) + 10(3) + 15(3) = 45 + 60 + 30 + 45 = 180.',
          difficulty: 'Core',
          yearTag: 'UGC NET PYQ'
        },
        {
          id: 'pref-q3',
          topicId: 'prefix-codes',
          question: 'In a prefix-free binary code tree, encoded symbols correspond exclusively to:',
          options: ['Root and leaves', 'Internal nodes only', 'Leaf nodes only', 'Every node in the tree'],
          correctIndex: 2,
          explanation: 'If an internal node represented a symbol, any descendant leaf’s codeword would start with that internal node’s code, violating the prefix-free property.',
          difficulty: 'Core'
        }
      ]
    },
    {
      id: 'tree-traversals',
      title: 'Tree Traversals',
      summary: 'Preorder (NLR), Inorder (LNR), Postorder (LRN), Level-order (BFS), Expression Trees (Polish/Reverse Polish), and tree reconstruction.',
      readMinutes: 5,
      diagramType: 'tree-traversal',
      diagramCaption: 'Interactive Tree Traversal Animator — switch between Preorder, Inorder, Postorder, and Level-order step-by-step.',
      concepts: [
        {
          heading: 'Depth-First & Breadth-First Traversals',
          body: 'Visiting every node in a rooted binary tree systematically:',
          points: [
            'Preorder (Root → Left → Right): produces Prefix (Polish) notation on expression trees.',
            'Inorder (Left → Root → Right): visits a Binary Search Tree (BST) in sorted ascending order!',
            'Postorder (Left → Right → Root): produces Postfix (Reverse Polish) notation; used for evaluating expression trees and freeing memory.',
            'Level-order: uses a Queue (BFS) top-to-bottom, left-to-right.'
          ]
        },
        {
          heading: 'Unique Tree Reconstruction Rule',
          body: 'Preorder + Postorder CANNOT uniquely reconstruct a general binary tree (ambiguous when nodes have 1 child), UNLESS the tree is strictly full (every internal node has 2 children). However, Inorder + Preorder (or Inorder + Postorder) ALWAYS uniquely reconstructs ANY binary tree!'
        }
      ],
      formulas: [
        { label: 'Unique Reconstruction', expression: 'Inorder + (Preorder OR Postorder)' },
        { label: 'Pre + Post Ambiguity', expression: 'Unique iff tree is Full Binary (0 or 2 children)' }
      ],
      examTips: [
        'Quick trick to find Postorder from Preorder + Inorder: First element of Preorder is Root; find Root in Inorder to split Left and Right subtrees; recurse!',
        'If Preorder = Postorder reverse? Specifically, Preorder and Postorder are exact reverses of each other only when the tree is a single linear chain (every node has ≤ 1 child).'
      ],
      examples: [
        {
          title: 'Reconstructing Binary Tree from Preorder & Inorder',
          problem: 'Preorder: A B D E C F. Inorder: D B E A F C. Find the Postorder traversal.',
          steps: [
            'Root from Preorder = A.',
            'In Inorder D B E | A | F C: Left subtree = {D, B, E}, Right subtree = {F, C}.',
            'Left subtree Preorder B D E, Inorder D B E ⇒ Root B, Left D, Right E ⇒ Postorder: D E B.',
            'Right subtree Preorder C F, Inorder F C ⇒ Root C, Left F ⇒ Postorder: F C.',
            'Combine (Left, Right, Root): D E B F C A.'
          ],
          answer: 'D E B F C A'
        }
      ],
      quiz: [
        {
          id: 'tt-q1',
          topicId: 'tree-traversals',
          question: 'Which pair of traversals ALWAYS uniquely determines a binary tree with distinct node keys?',
          options: [
            'Preorder and Postorder',
            'Preorder and Level-order',
            'Inorder and Postorder',
            'Postorder and Reverse Level-order'
          ],
          correctIndex: 2,
          explanation: 'Inorder separates left and right subtrees once the root is identified from Preorder, Postorder, or Level-order.',
          difficulty: 'Core',
          yearTag: 'UGC NET PYQ'
        },
        {
          id: 'tt-q2',
          topicId: 'tree-traversals',
          question: 'The Inorder traversal of a binary search tree produces keys in:',
          options: ['Reverse sorted order', 'Sorted ascending order', 'Heap order', 'Level-by-level order'],
          correctIndex: 1,
          explanation: 'Since Left < Root < Right at every BST node, Left-Root-Right visits all keys in sorted ascending order.',
          difficulty: 'Core'
        },
        {
          id: 'tt-q3',
          topicId: 'tree-traversals',
          question: 'If Preorder is 1, 2, 4, 5, 3 and Inorder is 4, 2, 5, 1, 3, what is the Postorder traversal?',
          options: ['4, 5, 2, 3, 1', '4, 2, 5, 3, 1', '5, 4, 2, 3, 1', '4, 5, 3, 2, 1'],
          correctIndex: 0,
          explanation: 'Root=1; Left={4,2,5} with root 2 ⇒ Postorder(Left)=4,5,2; Right={3}; Combine: 4, 5, 2, 3, 1.',
          difficulty: 'Moderate'
        }
      ]
    },
    {
      id: 'spanning-trees-cutsets',
      title: 'Spanning Trees and Cut-Sets',
      summary: 'Spanning tree counts (Cayley’s n^{n−2} & Matrix-Tree theorem), Kruskal & Prim MSTs, Cycle Property, Cut Property, and Fundamental Cut-Sets.',
      readMinutes: 6,
      diagramType: 'mst-cutset',
      diagramCaption: 'MST (Kruskal) & Fundamental Cut-Set Explorer — step through Kruskal’s edge selection and observe graph cuts.',
      concepts: [
        {
          heading: 'Spanning Trees & Counting',
          body: 'A Spanning Tree of connected graph G is a subgraph that is a tree containing ALL vertices of G (using n − 1 edges).',
          points: [
            'Cayley’s Formula: Complete graph K_n has exactly n^{n−2} labeled spanning trees.',
            'Every spanning tree leaves e − (n − 1) = e − n + 1 chords (fundamental circuit rank / nullity).',
            'Minimum Spanning Tree (MST) Algorithms: Kruskal’s sorts edges O(E log E) and uses Union-Find; Prim’s grows a single tree O((V + E) log V).'
          ]
        },
        {
          heading: 'Cut-Sets & Fundamental Cut-Sets',
          body: 'A Cut-Set is a minimal set of edges whose removal disconnects G. Every spanning tree T defines n − 1 Fundamental Cut-Sets (each removing 1 branch of T plus the chords crossing the induced vertex partition) and e − n + 1 Fundamental Circuits.'
        }
      ],
      formulas: [
        { label: "Cayley's Formula (K_n)", expression: 'τ(K_n) = n^{n − 2}' },
        { label: 'Fundamental Circuits (Nullity)', expression: 'μ = e − n + 1' },
        { label: 'Fundamental Cut-Sets (Rank)', expression: 'r = n − 1' },
        { label: 'MST Uniqueness', expression: 'Distinct edge weights ⇒ Unique MST' }
      ],
      examTips: [
        'Cut-Set & Circuit Intersection Property: Any cut-set and any cycle MUST have an EVEN number of edges in common (0, 2, 4...).',
        'For K_n: τ(K₃) = 3, τ(K₄) = 4² = 16, τ(K₅) = 5³ = 125.'
      ],
      examples: [
        {
          title: 'Fundamental Circuits and Cut-Sets of a Graph',
          problem: 'A connected graph G has 8 vertices and 15 edges. Find the rank (number of branches / fundamental cut-sets) and nullity (number of chords / fundamental circuits) of any spanning tree.',
          steps: [
            'Rank (edges in spanning tree = fundamental cut-sets): r = n − 1 = 8 − 1 = 7.',
            'Nullity (chords = fundamental circuits): μ = e − n + 1 = 15 − 8 + 1 = 8.'
          ],
          answer: '7 fundamental cut-sets; 8 fundamental circuits.'
        }
      ],
      quiz: [
        {
          id: 'mst-q1',
          topicId: 'spanning-trees-cutsets',
          question: 'How many distinct labeled spanning trees exist for the complete graph K₅?',
          options: ['25', '64', '125', '625'],
          correctIndex: 2,
          explanation: 'By Cayley’s formula, τ(K_n) = n^{n−2} = 5^{5−2} = 5³ = 125.',
          difficulty: 'Core',
          yearTag: 'UGC NET PYQ'
        },
        {
          id: 'mst-q2',
          topicId: 'spanning-trees-cutsets',
          question: 'Which statement guarantees that a connected weighted graph G has a UNIQUE Minimum Spanning Tree?',
          options: [
            'All edge weights are positive',
            'All edge weights are distinct',
            'The graph is planar',
            'The graph is bipartite'
          ],
          correctIndex: 1,
          explanation: 'By the Cycle and Cut properties, if all edge weights are pairwise distinct, the MST is guaranteed to be unique.',
          difficulty: 'Core'
        },
        {
          id: 'mst-q3',
          topicId: 'spanning-trees-cutsets',
          question: 'Every cycle and every cut-set in a connected graph G must share:',
          options: [
            'At least 1 edge',
            'An odd number of edges',
            'An even number of edges',
            'Exactly 2 edges'
          ],
          correctIndex: 2,
          explanation: 'A cycle crossing a vertex cut (V₁, V₂) must leave V₁ and return to V₁ an equal number of times, so the intersection is always even (0, 2, 4...).',
          difficulty: 'Exam Level'
        }
      ]
    }
  ]
};
