import code8 from './codes/assignment8.py?raw';
import code9 from './codes/assignment9.py?raw';
import code10 from './codes/assignment10.py?raw';

export const pythonAssignmentsPart2 = [
  {
    id: 8,
    number: '08',
    title: 'Greedy Algorithm – Fractional Knapsack',
    shortTitle: 'Fractional Knapsack',
    language: 'Python',
    prismLang: 'python',
    fileExt: '.py',
    fileName: 'assignment8_fractional_knapsack.py',
    category: 'Greedy Algorithms',
    difficulty: 'Easy',
    shortDescription:
      'Maximize parcel delivery profit for a fixed truck capacity using greedy profit-to-weight ratio selection and partial parcel loading.',
    aim: 'To implement the Greedy Fractional Knapsack algorithm in Python to maximize total profit given parcel weights, profits, and a weight capacity constraint.',
    problemStatement:
      'Given a set of divisible parcels, each with a weight and profit, and a delivery truck with maximum capacity W, select whole or fractional parcels to maximize total profit.',
    algorithm: [
      'Compute the profit-to-weight ratio (profit / weight) for each parcel.',
      'Sort all parcels in descending order of their profit-to-weight ratio.',
      'Initialize total_profit = 0 and remaining_capacity = W.',
      'Iterate through sorted parcels: if parcel.weight <= remaining_capacity, take 100% of the parcel and subtract its weight.',
      'Otherwise, take the fraction remaining_capacity / parcel.weight, add the proportional profit, set remaining_capacity = 0, and stop.'
    ],
    stepByStepExplanation: [
      {
        title: 'Greedy Choice Property',
        detail: 'Picking the parcel with the highest profit per kilogram first always yields the globally optimal profit when items are divisible.'
      },
      {
        title: 'Partial Parcel Selection',
        detail: 'When the remaining truck capacity is smaller than the next best parcel, we load only the exact fraction that fits.'
      }
    ],
    codeBlocksExplanation: [
      {
        section: 'Parcel Class',
        lines: '1–6',
        explanation: 'Encapsulates parcel_id, weight, profit, and precomputes the profit/weight ratio.'
      },
      {
        section: 'fractional_knapsack()',
        lines: '9–42',
        explanation: 'Sorts parcels by descending ratio and greedily fills remaining capacity.'
      }
    ],
    code: code8,
    sampleInput: `Parcels: P1(10kg, 60), P2(20kg, 100), P3(30kg, 120), P4(15kg, 90)
Truck Capacity: 50 kg`,
    sampleOutput: `=== Greedy Selection (Capacity: 50 kg) ===
  P1: Taken 10.0 kg (100.0%) | Ratio: 6.00 | Profit: 60.00
  P4: Taken 15.0 kg (100.0%) | Ratio: 6.00 | Profit: 90.00
  P2: Taken 20.0 kg (100.0%) | Ratio: 5.00 | Profit: 100.00
  P3: Taken 5.0 kg (16.7%)   | Ratio: 4.00 | Profit: 20.00

Maximum Total Profit: 270.00`,
    complexity: {
      time: {
        best: 'O(n log n)',
        average: 'O(n log n)',
        worst: 'O(n log n)',
        notes: 'Dominated by sorting n parcels by ratio; the greedy selection loop runs in O(n).'
      },
      space: {
        auxiliary: 'O(n)',
        total: 'O(n)',
        notes: 'Stores the sorted parcel list and selected parcel breakdown.'
      }
    },
    vivaQuestions: [
      {
        question: 'Why does the Greedy approach work for Fractional Knapsack but fail for 0/1 Knapsack?',
        answer: 'In Fractional Knapsack, you can fill the remaining capacity with a fraction of an item, so maximizing value-per-unit-weight is always optimal. In 0/1 Knapsack, items cannot be split, leaving unused capacity that another combination might fill better.'
      },
      {
        question: 'What is the time complexity of Fractional Knapsack?',
        answer: 'O(n log n) due to sorting the items by profit-to-weight ratio.'
      },
      {
        question: 'Which sorting criterion guarantees the optimal greedy solution?',
        answer: 'Descending order of profit-to-weight ratio (profit / weight).'
      }
    ]
  },
  {
    id: 9,
    number: '09',
    title: 'String Processing – Naïve String Matching',
    shortTitle: 'Naïve String Matching',
    language: 'Python',
    prismLang: 'python',
    fileExt: '.py',
    fileName: 'assignment9_naive_string_matching.py',
    category: 'String Algorithms',
    difficulty: 'Easy',
    shortDescription:
      'Case-sensitive character-by-character pattern matching returning all 0-based starting indices with empty pattern edge-case handling.',
    aim: 'To implement the Naïve String Matching algorithm in Python to find all case-sensitive occurrences of a pattern within a text, including edge-case handling.',
    problemStatement:
      'Given a text string of length n and a pattern string of length m, slide the pattern over the text and perform character-by-character comparison to report all valid 0-based starting indices. Handle empty patterns and patterns longer than the text gracefully.',
    algorithm: [
      'Let n = len(text) and m = len(pattern).',
      'If m == 0, warn and return an empty list (empty pattern handling); if m > n, return [].',
      'Loop starting index i from 0 to n - m.',
      'For each i, compare text[i + j] with pattern[j] for j from 0 to m - 1 (case-sensitive).',
      'Break early on the first mismatch; if all m characters match, append i to matches.'
    ],
    stepByStepExplanation: [
      {
        title: 'Sliding Window Comparison',
        detail: 'There are n - m + 1 possible alignments of the pattern inside the text. Each alignment checks characters left-to-right.'
      },
      {
        title: 'Edge-Case Guards',
        detail: 'Checking m == 0 and m > n upfront prevents invalid ranges or meaningless matches.'
      }
    ],
    codeBlocksExplanation: [
      {
        section: 'naive_string_match()',
        lines: '1–29',
        explanation: 'Handles empty pattern and length checks, then performs nested character-by-character comparison.'
      },
      {
        section: 'highlight_matches()',
        lines: '32–40',
        explanation: 'Formats context snippets around each matched index for readable output.'
      }
    ],
    code: code9,
    sampleInput: `Text: "Data Structures and Algorithms: Data drives Algorithms and data science."
Pattern: "Data"`,
    sampleOutput: `Text    : "Data Structures and Algorithms: Data drives Algorithms and data science."
Pattern : "Data" (Case-sensitive)

Matching starting indices: [0, 32]
  Index  0: ...Data Str...
  Index 32: ...ms: Data dri...

--- Testing Empty Pattern ---
[Warning] Pattern is empty. Returning no match indices.
Result for empty pattern: []`,
    complexity: {
      time: {
        best: 'O(n)',
        average: 'O(n)',
        worst: 'O(m × (n - m + 1))',
        notes: 'Worst case occurs when text and pattern share repeated characters (e.g., text="AAAAAA", pattern="AAAB").'
      },
      space: {
        auxiliary: 'O(1) excluding output list',
        total: 'O(k) where k is number of matches',
        notes: 'No preprocessing table (like LPS in KMP) is required.'
      }
    },
    vivaQuestions: [
      {
        question: 'When does Naïve String Matching hit its worst-case O(m × n) complexity?',
        answer: 'When every alignment matches m - 1 characters before failing on the last character, such as searching "AAAB" in "AAAAAAAAAB".'
      },
      {
        question: 'How does KMP improve upon Naïve String Matching?',
        answer: 'KMP precomputes a Longest Prefix Suffix (LPS) array to skip redundant re-comparisons, achieving O(n + m) worst-case time.'
      },
      {
        question: 'Why did index 59 ("data") not match pattern "Data"?',
        answer: 'Because the comparison is case-sensitive ("D" != "d").'
      }
    ]
  },
  {
    id: 10,
    number: '10',
    title: 'AI Search Algorithm – Maze Navigation',
    shortTitle: 'Maze Navigation (BFS & A*)',
    language: 'Python',
    prismLang: 'python',
    fileExt: '.py',
    fileName: 'assignment10_maze_navigation.py',
    category: 'AI & Pathfinding',
    difficulty: 'Hard',
    shortDescription:
      'Grid maze navigation comparing BFS and A* (Manhattan heuristic) with path reconstruction, visualization, and dynamic obstacle replanning.',
    aim: 'To implement BFS and A* search algorithms for 2D grid maze navigation in Python, including path reconstruction, ASCII visualization, and dynamic replanning when new obstacles appear.',
    problemStatement:
      'Given a 2D grid maze with free cells (0), walls (1), a start coordinate S, and a goal coordinate G, find the shortest path using both Breadth-First Search (BFS) and A* Search (Manhattan distance heuristic). Visually render the path and demonstrate dynamic replanning after a new obstacle blocks the original route.',
    algorithm: [
      'Represent the maze as a 2D matrix of 0s (free) and 1s (obstacles), with 4-directional movement (Up, Down, Left, Right).',
      'BFS: use a FIFO queue and visited set to explore cells level-by-level, guaranteeing the shortest unweighted path.',
      'A* Search: maintain a min-heap ordered by f(n) = g(n) + h(n), where g(n) is steps from start and h(n) is Manhattan distance to goal.',
      'Path Reconstruction: backtrack from goal to start using the came_from parent dictionary and reverse the list.',
      'Dynamic Replanning: insert a new obstacle wall (1) onto the active path and re-run A* to compute a valid detour.'
    ],
    stepByStepExplanation: [
      {
        title: 'Uninformed (BFS) vs Informed (A*)',
        detail: 'BFS explores uniformly in all directions. A* uses the admissible Manhattan heuristic to steer directly toward the goal, exploring fewer nodes.'
      },
      {
        title: 'Dynamic Maze Replanning',
        detail: 'When a runtime obstacle blocks cell (2, 4), the planner detects the modified grid and immediately recomputes an alternate optimal path.'
      }
    ],
    codeBlocksExplanation: [
      {
        section: 'bfs_search()',
        lines: '25–47',
        explanation: 'Standard FIFO queue breadth-first search tracking nodes_explored and parent pointers.'
      },
      {
        section: 'astar_search()',
        lines: '50–80',
        explanation: 'Priority-queue A* using f = g + manhattan_distance(nxt, goal).'
      },
      {
        section: 'visualize_maze() & Dynamic Replanning',
        lines: '83–129',
        explanation: 'Renders S, G, *, #, and . on the grid, then places an obstacle at (2, 4) and replans.'
      }
    ],
    code: code10,
    sampleInput: `5x6 Maze Grid | Start: (0, 0) | Goal: (4, 5)
Dynamic Obstacle added at (2, 4)`,
    sampleOutput: `BFS Path Length: 9 steps | Nodes Explored: 18

=== Static Maze - BFS Path (*) ===
  S * * # . .
  # # * # . #
  . . * * * *
  . # # # # *
  . . . . . G

A*  Path Length: 9 steps | Nodes Explored: 12

[Dynamic Event] Obstacle placed at (2, 4) blocking original route!
Replanned A* Path Length: 11 steps | Nodes Explored: 17

=== Dynamic Maze - Replanned A* Path (*) ===
  S * * # . .
  # # * # . #
  . . * # # .
  * # # # # .
  * * * * * G`,
    complexity: {
      time: {
        best: 'O(V) / O(E)',
        average: 'O(R × C) for BFS, typically much fewer nodes for A*',
        worst: 'O(R × C log(R × C)) for A* with binary heap',
        notes: 'R and C are grid rows and columns. A* explores significantly fewer cells than BFS when a clear heuristic gradient exists.'
      },
      space: {
        auxiliary: 'O(R × C)',
        total: 'O(R × C)',
        notes: 'Stores visited/closed sets, g_score map, and came_from parent pointers.'
      }
    },
    vivaQuestions: [
      {
        question: 'What makes the Manhattan distance heuristic admissible for a 4-directional grid?',
        answer: 'Without diagonal movement, the minimum possible steps between two cells is |r1 - r2| + |c1 - c2|, so Manhattan distance never overestimates the true cost.'
      },
      {
        question: 'Why does A* usually explore fewer nodes than BFS?',
        answer: 'BFS expands blindly in all directions, whereas A* prioritizes nodes with lower f(n) = g(n) + h(n) that lie closer to the goal.'
      },
      {
        question: 'What happens if the heuristic h(n) = 0 in A*?',
        answer: 'A* reduces to Dijkstra’s algorithm (and on an unweighted grid, behaves like BFS).'
      },
      {
        question: 'How does dynamic replanning work when an obstacle appears?',
        answer: 'The environment grid is updated with the new wall, and the search algorithm is re-invoked from the current position to find a valid alternate path.'
      }
    ]
  }
];
