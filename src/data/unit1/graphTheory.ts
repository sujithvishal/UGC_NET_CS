import { Section } from '../../types/curriculum';

export const graphTheorySection: Section = {
  id: 'u1-s5-graphs',
  number: 5,
  title: 'Graph Theory',
  shortTitle: 'Graph Theory',
  description: 'A graph models relationships using vertices and edges. Covers representations, simple/multi/weighted graphs, paths, shortest paths, Eulerian & Hamiltonian circuits, planarity, coloring, bipartite graphs, trees, prefix codes, traversals, MST, and cut-sets.',
  topics: [
    {
      id: 'simple-graph',
      title: 'Simple Graph',
      summary: 'A graph G = (V, E) has order |V| and size |E|. A simple undirected graph has no self-loops or parallel edges, obeys the Handshaking Lemma Σ deg(v) = 2|E|, and has at most n(n − 1)/2 edges.',
      readMinutes: 6,
      diagramType: 'graph-types',
      diagramCaption: 'Simple Graph & Handshaking Visualizer — toggle K₄, K₅, C₅, and Wheel W₅ to inspect vertex degrees and edge counts.',
      concepts: [
        {
          heading: '5.1 & 5.2 Graph Basics, Representations & Types',
          body: 'A graph G = (V, E) models relationships using vertices and edges, with order = |V| and size = |E|. Represent graphs using an edge list, adjacency list, adjacency matrix, or incidence matrix. For an undirected simple graph, the adjacency matrix is symmetric with zero diagonal.',
          points: [
            'Simple graph: edges join two distinct vertices; no self-loops or parallel edges allowed.',
            'Complete graph Kₙ: every distinct vertex pair is adjacent (n(n − 1)/2 edges).',
            'r-regular graph: every vertex has degree r, giving nr = 2m.',
            'Null graph: has vertices but no edges.'
          ]
        },
        {
          heading: '5.3 Degree & Handshaking Lemma',
          body: 'Degree counts incident edge-ends. The Handshaking Lemma states Σᵥ deg(v) = 2|E|. Therefore the number of odd-degree vertices is always even.'
        }
      ],
      formulas: [
        { label: 'Order & Size', expression: 'G = (V, E) ; order = |V| ; size = |E|' },
        { label: 'Max Simple Edges', expression: 'n(n − 1) / 2 (achieved by Kₙ)' },
        { label: 'Handshaking Lemma', expression: 'Σᵥ deg(v) = 2|E| ; r-regular: n·r = 2m' }
      ],
      examTips: [
        'For any undirected simple graph, the adjacency matrix is symmetric with zeros along the main diagonal.',
        'The number of odd-degree vertices in any graph must be even.'
      ],
      examples: [
        {
          title: 'Worked Example — Handshaking Lemma',
          problem: 'If vertex degrees in a graph are 3, 3, 2, 2, and 2, how many edges does the graph have?',
          steps: [
            'Sum the vertex degrees: 3 + 3 + 2 + 2 + 2 = 12.',
            'By the Handshaking Lemma, Σ deg(v) = 2|E|.',
            'Therefore |E| = 12 / 2 = 6.',
            'Note there are two odd-degree vertices (an even count).'
          ],
          answer: '|E| = 6 edges'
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
      summary: 'A multigraph permits multiple (parallel) edges between the same vertex pair, while a pseudograph allows both parallel edges and self-loops (each loop adds 2 to degree).',
      readMinutes: 4,
      diagramType: 'graph-types',
      diagramCaption: 'Multigraph & Pseudograph Inspector — compare simple graphs, parallel edges, and self-loop degree contributions.',
      concepts: [
        {
          heading: '5.2 & 5.3 Multigraphs, Pseudographs & Degree Rules',
          body: 'A multigraph permits multiple (parallel) edges between the same pair of vertices (loop conventions vary by textbook). A pseudograph commonly allows both loops and parallel edges.',
          points: [
            'Degree counts incident edge-ends; a self-loop contributes 2 to degree in an undirected graph.',
            'Isolated vertex has degree 0; pendant vertex has degree 1.',
            'In a directed graph (digraph), arcs have direction and total indegree = total outdegree = number of arcs.'
          ]
        }
      ],
      formulas: [
        { label: 'Undirected Loop Rule', expression: 'Self-loop contributes +2 to deg(v)' },
        { label: 'Directed Graph Balance', expression: 'Σ indeg(v) = Σ outdeg(v) = |E|' }
      ],
      examTips: [
        'Note the textbook convention distinction: some texts define multigraphs without loops (calling loop-allowing graphs pseudographs), while others permit loops in multigraphs.',
        'Regardless of naming, each self-loop contributes 2 to deg(v) so Σ deg(v) = 2|E| still holds.'
      ],
      examples: [
        {
          title: 'Worked Example — Degree with Parallel Edges & Self-Loops',
          problem: 'Vertex A has 2 parallel edges to B, 1 edge to C, and 2 self-loops. Find deg(A).',
          steps: [
            'Incident edges to distinct neighbors: 2 + 1 = 3.',
            'Each self-loop contributes 2 to the degree: 2 × 2 = 4.',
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
      summary: 'A weighted graph assigns a numerical cost, distance, or time to each edge, forming the basis for shortest-path and minimum spanning tree algorithms.',
      readMinutes: 4,
      diagramType: 'shortest-path',
      diagramCaption: 'Weighted Network & Adjacency Cost Matrix — inspect edge weights and path total cost.',
      concepts: [
        {
          heading: '5.2 & 5.5 Weighted Graph Modeling',
          body: 'A weighted graph assigns a cost, distance, or time to each edge. It is fundamental to networks, routing, scheduling, dependency analysis, and optimization.',
          points: [
            'Path cost is the sum of its edge weights, not simply the number of edges (hops).',
            'Adjacency cost matrices typically store edge weights W[i][j] = w(i, j), 0 on the diagonal, and ∞ where no direct edge exists.'
          ]
        }
      ],
      formulas: [
        { label: 'Total Path Cost', expression: 'w(P) = Σ_{e ∈ P} w(e)' },
        { label: 'Relaxation Condition', expression: 'if dist[u] + w(u, v) < dist[v], update dist[v]' }
      ],
      examTips: [
        'A path with more edges can have a strictly smaller total weight than a single direct edge.',
        'Watch whether weights can be negative: Dijkstra requires non-negative weights, while Bellman–Ford handles negative weights.'
      ],
      examples: [
        {
          title: 'Worked Example — Minimum Cost vs Minimum Edges',
          problem: 'In a weighted graph, A–B = 4, A–C = 1, C–B = 2, B–D = 1, C–D = 5. Compare routes from A to D.',
          steps: [
            'Two-edge path A → C → D costs 1 + 5 = 6.',
            'Two-edge path A → B → D costs 4 + 1 = 5.',
            'Three-edge path A → C → B → D costs 1 + 2 + 1 = 4.',
            'The three-edge route has the minimum total weight (4).'
          ],
          answer: 'A → C → B → D with cost 4'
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
      summary: 'Distinguishes walks (may repeat vertices/edges), trails (no repeated edges), paths (no repeated vertices), circuits, and cycles, alongside connectivity, bridges, and cut-vertices.',
      readMinutes: 5,
      diagramType: 'euler-hamilton',
      diagramCaption: 'Walks, Paths, Circuits & Connectivity Explorer — inspect articulation points and bridges.',
      concepts: [
        {
          heading: '5.4 Walks, Trails, Paths, Circuits & Cycles',
          body: 'Graph traversals are ordered strictly by what may or may not repeat (noting slight variations across texts):',
          points: [
            'Walk: may repeat both vertices and edges.',
            'Trail: does not repeat edges (vertices may repeat).',
            'Path: does not repeat vertices (and hence no edges repeat).',
            'Circuit: a closed trail. Cycle: a closed path.'
          ]
        },
        {
          heading: 'Connectivity, Bridges & Cut-Vertices',
          body: 'A connected undirected graph has a path between every pair of vertices. A bridge is an edge whose removal disconnects its component; a cut-vertex is a vertex whose removal increases the number of components.'
        }
      ],
      formulas: [
        { label: "Whitney's Inequality", expression: 'κ(G) ≤ λ(G) ≤ δ(G)' },
        { label: 'Walks of Length k', expression: '(A^k)[i][j] = number of walks of length k from i to j' }
      ],
      examTips: [
        'Walk permits repeated edges/vertices; Trail forbids repeated edges; Path forbids repeated vertices.',
        'A bridge is a one-edge cut that disconnects its component when removed.'
      ],
      examples: [
        {
          title: 'Worked Example — Walks vs Trails vs Paths',
          problem: 'In triangle K₃ with vertices 1, 2, 3, classify 1→2→1→2 and 1→2→3→1.',
          steps: [
            '1 → 2 → 1 → 2 repeats both edges and vertices ⇒ a Walk (not a trail or path).',
            '1 → 2 → 3 → 1 visits 2 and 3 once without repeating any edge and returns to start 1 ⇒ a Cycle (and also a closed trail / circuit).'
          ],
          answer: '1→2→1→2 is a walk; 1→2→3→1 is a cycle/circuit.'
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
      summary: 'Dijkstra’s algorithm (non-negative edge weights), Bellman–Ford (negative weights and negative-cycle detection), and Floyd–Warshall (all-pairs shortest paths).',
      readMinutes: 6,
      diagramType: 'shortest-path',
      diagramCaption: 'Interactive Dijkstra Shortest-Path Stepper — step forward through vertex relaxations and observe distance table updates.',
      concepts: [
        {
          heading: '5.5 Dijkstra, Bellman–Ford & Floyd–Warshall',
          body: 'A shortest-path algorithm finds a minimum-cost route from a chosen source to a destination (or all pairs).',
          points: [
            'Dijkstra’s algorithm (non-negative weights): initialize source distance 0 and others ∞; repeatedly settle the unvisited vertex with smallest tentative distance; relax its outgoing edges; continue.',
            'Bellman–Ford: handles negative edge weights and detects a reachable negative cycle.',
            'Floyd–Warshall: computes all-pairs shortest paths.'
          ]
        }
      ],
      formulas: [
        { label: 'Dijkstra Time (Min-Heap)', expression: 'O((V + E) log V)' },
        { label: 'Bellman–Ford Time', expression: 'O(V · E) (detects reachable negative cycles)' },
        { label: 'Floyd–Warshall Recurrence', expression: 'D[i][j] = min(D[i][j], D[i][k] + D[k][j]), O(V³)' }
      ],
      examTips: [
        'Do not confuse shortest path with MST: Dijkstra/Bellman–Ford solve shortest path; Prim and Kruskal solve minimum spanning tree.',
        'Dijkstra requires all edge weights to be non-negative.'
      ],
      examples: [
        {
          title: 'Worked Example — Shortest Path A to D',
          problem: 'Given edges A–B = 4, A–C = 1, C–B = 2, B–D = 1, C–D = 5, find the shortest path from A to D.',
          steps: [
            'Start at A (0). Neighbors: C = 1, B = 4.',
            'Settle C (1) next; relax C–B: min(4, 1 + 2) = 3, and C–D: 1 + 5 = 6.',
            'Settle B (3) next; relax B–D: min(6, 3 + 1) = 4.'
          ],
          answer: 'A → C → B → D with total cost 1 + 2 + 1 = 4.'
        },
        {
          title: 'Worked Example — Dijkstra Trace from S to T',
          problem: 'Suppose S–A = 2, S–B = 5, A–B = 1, and B–T = 3. Trace Dijkstra from S to T.',
          steps: [
            'Starting at S, tentative distances are A = 2 and B = 5.',
            'Visit A first; relaxing A–B improves B to 2 + 1 = 3.',
            'Visit B (3) next and reach T at 3 + 3 = 6.'
          ],
          answer: 'S → A → B → T with total cost 6.'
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
      summary: 'An Euler trail uses every edge exactly once; an Euler circuit is closed. Exact vertex-degree parity characterizes existence in connected undirected graphs.',
      readMinutes: 5,
      diagramType: 'euler-hamilton',
      diagramCaption: 'Eulerian Circuit & Trail Tester — inspect vertex degree parities across K₄, K₅, Königsberg, and Octahedron.',
      concepts: [
        {
          heading: '5.6 Exact Degree Parity Characterization',
          body: 'An Euler trail uses every edge exactly once. An Euler circuit is an Euler trail that returns to its start. For a connected undirected graph (ignoring isolated vertices):',
          points: [
            '0 odd-degree vertices ⇔ Euler circuit exists (every vertex has even degree).',
            'Exactly 2 odd-degree vertices ⇔ open Euler trail exists (starting and ending at those two odd-degree vertices), with no Euler circuit.',
            'More than 2 odd-degree vertices ⇔ neither Euler trail nor Euler circuit exists.'
          ]
        }
      ],
      formulas: [
        { label: 'Euler Circuit', expression: 'Connected + 0 odd-degree vertices' },
        { label: 'Open Euler Trail', expression: 'Connected + exactly 2 odd-degree vertices' }
      ],
      examTips: [
        'Euler = every edge once. Hamilton = every vertex once.',
        'If a connected graph has exactly two odd-degree vertices, it has an Euler trail but no Euler circuit.'
      ],
      examples: [
        {
          title: 'Worked Example — Checking Odd-Degree Vertices',
          problem: 'Determine Euler properties for K₅, K₄, and a connected graph with degrees {2, 2, 3, 3, 4}.',
          steps: [
            'In K₅, all 5 vertices have degree 4 (0 odd vertices) ⇒ Euler circuit exists.',
            'In K₄, all 4 vertices have degree 3 (4 odd vertices > 2) ⇒ no Euler trail or circuit.',
            'With degrees {2, 2, 3, 3, 4}, there are 2 odd-degree vertices ⇒ open Euler trail exists, no closed circuit.'
          ],
          answer: 'K₅: Euler circuit; K₄: none; {2,2,3,3,4}: open Euler trail.'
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
      summary: 'A Hamiltonian path visits every vertex exactly once; a Hamiltonian circuit returns to the start. Covers Dirac’s and Ore’s sufficient conditions.',
      readMinutes: 5,
      diagramType: 'euler-hamilton',
      diagramCaption: 'Hamiltonian Circuit & Dirac/Ore Visualizer — trace vertex-visiting cycles vs non-Hamiltonian Petersen Graph.',
      concepts: [
        {
          heading: '5.7 Hamiltonian Conditions & Contrast with Euler',
          body: 'A Hamiltonian path visits every vertex exactly once; a Hamiltonian circuit (cycle) also returns to the start. Degree parity does NOT provide a complete Hamiltonian test—no simple necessary-and-sufficient degree test exists for general Hamiltonicity.',
          points: [
            'Dirac’s sufficient condition: for a simple graph with n ≥ 3, if every vertex has deg(v) ≥ n/2, the graph is Hamiltonian.',
            'Ore’s sufficient condition: for every pair of non-adjacent vertices u, v (n ≥ 3), if deg(u) + deg(v) ≥ n, the graph is Hamiltonian.'
          ]
        }
      ],
      formulas: [
        { label: "Dirac's Sufficient Condition", expression: 'n ≥ 3 and ∀v, deg(v) ≥ n/2 ⇒ Hamiltonian' },
        { label: "Ore's Sufficient Condition", expression: 'n ≥ 3 and ∀ non-adjacent u, v, deg(u) + deg(v) ≥ n ⇒ Hamiltonian' }
      ],
      examTips: [
        'Euler = every edge once. Hamilton = every vertex once.',
        'Dirac and Ore are sufficient conditions, not necessary (e.g., an n-cycle Cₙ has degree 2 yet is always Hamiltonian).'
      ],
      examples: [
        {
          title: 'Worked Example — Checking Dirac’s & Ore’s Conditions',
          problem: 'A simple graph on n = 8 vertices has every vertex of degree at least 4. Does it have a Hamiltonian circuit?',
          steps: [
            'Here n = 8 ≥ 3 and n / 2 = 4.',
            'Every vertex satisfies deg(v) ≥ 4 = n/2.',
            'By Dirac’s theorem (and similarly Ore’s, since 4 + 4 ≥ 8), the graph is guaranteed to be Hamiltonian.'
          ],
          answer: 'Yes, guaranteed Hamiltonian by Dirac’s condition.'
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
      summary: 'A planar graph can be drawn in the plane without edge crossings. Connected planar embeddings satisfy V − E + F = 2, E ≤ 3V − 6, and K₅, K₃,₃ are non-planar.',
      readMinutes: 5,
      diagramType: 'planar-coloring',
      diagramCaption: 'Planar Embedding & Euler Formula Explorer — verify v − e + f = 2 and compare planar K₄ vs non-planar K₅ & K_{3,3}.',
      concepts: [
        {
          heading: '5.8 Planarity, Euler’s Formula & Edge Bounds',
          body: 'A planar graph can be drawn in the plane without edge crossings. For a connected planar embedding, counting the outer face gives Euler’s formula:',
          points: [
            'Euler’s formula (connected planar graph): V − E + F = 2.',
            'Simple connected planar graph with V ≥ 3: E ≤ 3V − 6.',
            'Simple connected planar bipartite graph with V ≥ 3: E ≤ 2V − 4.',
            'Standard non-planar graphs: K₅ and K₃,₃.'
          ]
        }
      ],
      formulas: [
        { label: "Euler's Formula", expression: 'V − E + F = 2 (counting outer face)' },
        { label: 'General Planar Bound (V ≥ 3)', expression: 'E ≤ 3V − 6' },
        { label: 'Bipartite Planar Bound (V ≥ 3)', expression: 'E ≤ 2V − 4' }
      ],
      examTips: [
        'Use E ≤ 3V − 6 to quickly disprove planarity for general simple graphs (like K₅: 10 > 9).',
        'For bipartite (triangle-free) graphs like K₃,₃, use the tighter bound E ≤ 2V − 4 (9 > 8).'
      ],
      examples: [
        {
          title: 'Worked Example — Testing K₅ and K₃,₃ for Non-Planarity',
          problem: 'Show why K₅ and K₃,₃ cannot be planar, and find faces F for a connected planar graph with V = 8 and E = 12.',
          steps: [
            'For K₅: V = 5, E = 10. Bound 3V − 6 = 15 − 6 = 9 < 10 ⇒ non-planar.',
            'For K₃,₃: V = 6, E = 9, bipartite. Bound 2V − 4 = 12 − 4 = 8 < 9 ⇒ non-planar.',
            'For V = 8, E = 12: F = 2 − V + E = 2 − 8 + 12 = 6 faces.'
          ],
          answer: 'K₅ and K₃,₃ violate planar edge bounds; F = 6 faces.'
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
      summary: 'A proper vertex coloring assigns different colors to adjacent vertices. The chromatic number χ(G) is 2 for even cycles/trees/bipartite graphs, 3 for odd cycles, n for Kₙ, and ≤ 4 for planar graphs.',
      readMinutes: 5,
      diagramType: 'planar-coloring',
      diagramCaption: 'Interactive Graph Coloring Studio — click vertices to assign colors and verify chromatic number χ(G) constraints.',
      concepts: [
        {
          heading: '5.9 Chromatic Number χ(G)',
          body: 'A proper vertex coloring gives different colors to adjacent vertices; the minimum number needed is the chromatic number χ(G).',
          points: [
            'Complete graph: χ(Kₙ) = n.',
            'Cycles: an even cycle needs 2 colors; an odd cycle needs 3 colors.',
            'Bipartite & Trees: a nontrivial bipartite graph needs 2 colors; a tree with at least one edge needs 2 colors.',
            'Planar graphs: every planar graph can be colored with at most 4 colors.'
          ]
        }
      ],
      formulas: [
        { label: 'Complete & Cycle Bounds', expression: 'χ(Kₙ) = n ; χ(C_{2k}) = 2 ; χ(C_{2k+1}) = 3' },
        { label: 'Planar Chromatic Bound', expression: 'χ(G) ≤ 4 for every planar graph' }
      ],
      examTips: [
        'Bipartite graphs (and trees with ≥ 1 edge) are always 2-colorable.',
        'Adding a single hub vertex connected to all vertices of an odd cycle raises the chromatic number from 3 to 4.'
      ],
      examples: [
        {
          title: 'Worked Example — Coloring Even Cycle C₆ vs Odd Cycle C₅',
          problem: 'Compare the chromatic numbers of C₆ and C₅.',
          steps: [
            'A cycle C₆ has even length: alternating two colors around it leaves the last vertex adjacent to a different color ⇒ χ(C₆) = 2.',
            'C₅ has odd length: alternating two colors eventually forces adjacent vertices to share a color, so a 3rd color is needed ⇒ χ(C₅) = 3.'
          ],
          answer: 'χ(C₆) = 2; χ(C₅) = 3.'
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
      summary: 'A bipartite graph splits vertices into two parts so every edge crosses between parts. A graph is bipartite iff it contains no odd cycle, and Kₘ,ₙ has m + n vertices and mn edges.',
      readMinutes: 5,
      diagramType: 'bipartite-matching',
      diagramCaption: 'Bipartite 2-Coloring & Hall’s Marriage Explorer — inspect partition sets V₁, V₂ and valid matchings.',
      concepts: [
        {
          heading: '5.10 Bipartite Characterization & Complete Bipartite Kₘ,ₙ',
          body: 'In a bipartite graph, vertices can be partitioned into two disjoint sets so that every edge crosses between the two parts (never within the same part).',
          points: [
            'Characterization: A graph is bipartite if and only if it has NO odd cycle.',
            'Coloring: Every bipartite graph can be properly colored with at most 2 colors.',
            'Complete bipartite graph Kₘ,ₙ has m + n vertices and m·n edges.'
          ]
        }
      ],
      formulas: [
        { label: 'Complete Bipartite Kₘ,ₙ', expression: '|V| = m + n ; |E| = m·n' },
        { label: 'Bipartite Edge Maximum', expression: 'Max edges on n vertices = ⌊n² / 4⌋' }
      ],
      examTips: [
        'Quick check: Is C₇ bipartite? No, because it is an odd cycle.',
        'For any bipartite graph, every edge goes between parts, so triangle-free bound E ≤ 2V − 4 applies when planar (V ≥ 3).'
      ],
      examples: [
        {
          title: 'Worked Example — Testing C₆, C₇, and K₄,₅',
          problem: 'Check whether C₆ and C₇ are bipartite, and find the vertex and edge counts of K₄,₅.',
          steps: [
            'C₆ has no odd cycles ⇒ bipartite (2-colorable).',
            'C₇ is itself an odd cycle of length 7 ⇒ NOT bipartite.',
            'For K₄,₅: |V| = 4 + 5 = 9 vertices, |E| = 4 × 5 = 20 edges.'
          ],
          answer: 'C₆ is bipartite; C₇ is not; K₄,₅ has 9 vertices and 20 edges.'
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
      summary: 'A tree is connected and acyclic with n − 1 edges and a unique simple path between every pair. Covers rooted-tree terms and full, complete, and perfect binary trees.',
      readMinutes: 6,
      diagramType: 'tree-huffman',
      diagramCaption: 'Rooted & Full m-ary Tree Visualizer — inspect internal nodes i, leaves l, and height h bounds.',
      concepts: [
        {
          heading: '5.11 Tree Equivalences & Rooted Trees',
          body: 'A tree is connected and acyclic. Equivalent facts: a tree with n vertices has n − 1 edges; exactly one simple path joins each vertex pair; removing any edge disconnects it; adding an edge creates one cycle.',
          points: [
            'Rooted-tree terms: root, parent, child, sibling, leaf, internal node, depth, and height.',
            'Binary tree: at most two children per node.',
            'Full binary tree: each node has either 0 or 2 children (every internal node has exactly two children).',
            'Complete binary tree: all levels except possibly the last are full, and the last level is filled left to right.',
            'Perfect binary tree: all internal nodes have two children and all leaves share the same depth.'
          ]
        }
      ],
      formulas: [
        { label: 'Tree Edge Count', expression: '|E| = n − 1 (for n vertices)' },
        { label: 'Full Binary Tree Counts', expression: 'leaves = i + 1 ; total nodes = 2i + 1' },
        { label: 'Full m-ary Tree', expression: 'n = m·i + 1 ; leaves = (m − 1)i + 1' }
      ],
      examTips: [
        'In a full binary tree with i internal nodes, leaves = i + 1 and total nodes = 2i + 1.',
        'Every pair of vertices in a tree is joined by a unique simple path.'
      ],
      examples: [
        {
          title: 'Worked Example — Full Binary Tree Counts',
          problem: 'A full binary tree has 7 internal nodes. Find its number of leaves and total nodes.',
          steps: [
            'In a full binary tree, every internal node has exactly 2 children.',
            'Leaves = i + 1 = 7 + 1 = 8.',
            'Total nodes = 2i + 1 = 2(7) + 1 = 15 (check: 7 + 8 = 15).'
          ],
          answer: '8 leaves and 15 total nodes.'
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
      summary: 'A prefix code ensures no codeword is the prefix of another for unambiguous left-to-right decoding. Huffman coding constructs an optimal prefix code greedily.',
      readMinutes: 5,
      diagramType: 'tree-huffman',
      diagramCaption: 'Huffman Optimal Prefix Code Tree — inspect symbol frequencies, tree merge order, and weighted path length.',
      concepts: [
        {
          heading: '5.12 Prefix Codes & Huffman Coding',
          body: 'A prefix code is a variable-length code in which no codeword is the prefix of another. This makes decoding unambiguous from left to right without delimiters.',
          points: [
            'Symbols appear exclusively at the leaves of a binary coding tree (branches labeled 0 and 1).',
            'Huffman coding repeatedly combines the two least frequent symbols/nodes and labels branches 0 and 1 to construct an optimal prefix code for known symbol frequencies.',
            'More frequent symbols sit closer to the root and receive shorter codewords.'
          ]
        }
      ],
      formulas: [
        { label: "Kraft's Inequality", expression: 'Σ 2^{−lᵢ} ≤ 1' },
        { label: 'Total Encoded Bits', expression: 'Σ frequencyᵢ × lengthᵢ' }
      ],
      examTips: [
        'Because no codeword can be a prefix of another, symbols sit strictly at leaves—never at internal nodes.',
        'At every step of Huffman coding, merge the two smallest frequencies currently available.'
      ],
      examples: [
        {
          title: 'Worked Example — Huffman Merging Strategy',
          problem: 'Characters have frequencies {a: 10, b: 15, c: 30, d: 45}. Build the optimal Huffman code lengths.',
          steps: [
            'Merge the two least frequent nodes: 10(a) + 15(b) = 25(ab).',
            'Remaining weights: 25(ab), 30(c), 45(d). Merge 25(ab) + 30(c) = 55(abc).',
            'Merge 55(abc) + 45(d) = 100.',
            'Resulting depths (codeword lengths): d = 1, c = 2, a = 3, b = 3; total bits = 45(1) + 30(2) + 10(3) + 15(3) = 180.'
          ],
          answer: 'Optimal lengths: d(1), c(2), a(3), b(3); total = 180 bits.'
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
      summary: 'Covers Preorder (Root, Left, Right), Inorder (Left, Root, Right), Postorder (Left, Right, Root), and Level-order (BFS) traversals, plus BST sorting.',
      readMinutes: 5,
      diagramType: 'tree-traversal',
      diagramCaption: 'Interactive Tree Traversal Animator — switch between Preorder, Inorder, Postorder, and Level-order step-by-step.',
      concepts: [
        {
          heading: '5.13 Tree Traversals',
          body: 'In a rooted tree, depth-first orders (preorder, inorder, postorder) visit subtrees recursively, while level-order uses breadth-first traversal with a queue:',
          points: [
            'Preorder: visits root before subtrees (Root, Left, Right).',
            'Inorder: visits left subtree, then root, then right subtree (for binary trees). Inorder traversal of a binary search tree visits keys in sorted order.',
            'Postorder: visits subtrees before root (Left, Right, Root).',
            'Level order: visits nodes level by level using breadth-first search (queue).'
          ]
        }
      ],
      tables: [
        {
          title: 'Binary Tree Traversal Orders',
          headers: ['Traversal', 'Visit Order'],
          rows: [
            ['Preorder', 'Root, Left, Right'],
            ['Inorder', 'Left, Root, Right (sorted order for a BST)'],
            ['Postorder', 'Left, Right, Root'],
            ['Level order', 'Level by level, typically using a queue']
          ]
        }
      ],
      formulas: [
        { label: 'BST Property', expression: 'Inorder traversal yields sorted ascending keys' },
        { label: 'Unique Reconstruction', expression: 'Inorder + (Preorder OR Postorder)' }
      ],
      examTips: [
        'Inorder traversal of a Binary Search Tree always visits keys in sorted ascending order.',
        'Preorder gives the root first; Postorder gives the root last; Inorder splits Left and Right subtrees around the root.'
      ],
      examples: [
        {
          title: 'Worked Example — Postorder from Preorder & Inorder',
          problem: 'Given Preorder: A B D E C F and Inorder: D B E A F C, find Postorder.',
          steps: [
            'First element of Preorder is root A.',
            'Locate A in Inorder: Left subtree is {D, B, E}; Right subtree is {F, C}.',
            'Recursively: Left (Pre B D E, In D B E) gives Postorder D E B; Right (Pre C F, In F C) gives Postorder F C.',
            'Combine Left, Right, Root: D E B F C A.'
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
      summary: 'A spanning tree includes all V vertices using V − 1 edges. Covers Kruskal’s and Prim’s MST algorithms, MST uniqueness, cut-sets, bridges, min-cuts, and the cut property.',
      readMinutes: 6,
      diagramType: 'mst-cutset',
      diagramCaption: 'MST (Kruskal) & Fundamental Cut-Set Explorer — step through Kruskal’s edge selection and observe graph cuts.',
      concepts: [
        {
          heading: '5.14 Spanning Trees & Minimum Spanning Trees (MST)',
          body: 'A spanning tree of a connected graph includes every vertex and is a tree, so it has n − 1 edges (V − 1). A disconnected graph has a spanning forest. A minimum spanning tree (MST) minimizes total edge weight.',
          points: [
            'Kruskal: sort edges by increasing weight; add the next lightest edge that does not create a cycle; stop after n − 1 edges.',
            'Prim: start at a vertex; repeatedly add the cheapest edge from the current tree to an outside vertex.',
            'If all edge weights are distinct, the MST is unique; equal weights may permit multiple MSTs.'
          ]
        },
        {
          heading: '5.15 Cut-Sets & Cut Property',
          body: 'A cut partitions vertices into two non-empty subsets; its cut-set contains edges whose removal disconnects the two sides. A bridge is a one-edge cut. A minimum cut minimizes total capacity separating specified source and destination vertices. The cut property states a lightest edge crossing a cut is safe for some MST (and the unique lightest crossing edge is in every MST).'
        }
      ],
      formulas: [
        { label: 'Spanning Tree Edges', expression: '|E_T| = V − 1 (fundamental circuits: E − V + 1)' },
        { label: "Cayley's Formula", expression: 'Labeled spanning trees of Kₙ = n^{n − 2}' },
        { label: 'MST Uniqueness', expression: 'Distinct edge weights ⇒ unique MST' }
      ],
      examTips: [
        'Do not confuse: Dijkstra solves shortest path; Prim and Kruskal solve minimum spanning tree.',
        'Any cycle and any cut-set share an even number of edges.'
      ],
      examples: [
        {
          title: 'Worked Example — Kruskal’s MST Algorithm',
          problem: 'Consider edges AB = 1, BC = 2, AC = 3, CD = 4, and BD = 5 on 4 vertices {A, B, C, D}. Find the MST weight using Kruskal.',
          steps: [
            'Sort edges by weight: AB (1), BC (2), AC (3), CD (4), BD (5).',
            'Choose AB (weight 1) and BC (weight 2).',
            'Skip AC (weight 3) because it would form cycle A–B–C–A.',
            'Choose CD (weight 4). Now 3 edges (= V − 1) connect all 4 vertices.'
          ],
          answer: 'MST edges {AB, BC, CD} with total weight 1 + 2 + 4 = 7.'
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
