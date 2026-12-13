import code4 from './codes/assignment4.py?raw';
import code5 from './codes/assignment5.py?raw';
import code6 from './codes/assignment6.py?raw';
import code7 from './codes/assignment7.py?raw';

export const pythonAssignmentsPart1 = [
  {
    id: 4,
    number: '04',
    title: 'Binary Search Tree',
    shortTitle: 'Binary Search Tree',
    language: 'Python',
    prismLang: 'python',
    fileExt: '.py',
    fileName: 'assignment4_binary_search_tree.py',
    category: 'Trees & Hierarchical Data',
    difficulty: 'Hard',
    shortDescription:
      'Complete BST with insert (duplicate handling), delete, search, all 4 traversals, depth, mirror image, deep copy, parent-child & leaf display.',
    aim: 'To implement a Binary Search Tree (BST) in Python supporting insertion with duplicate handling, deletion, searching, Inorder/Preorder/Postorder/Level-order traversals, tree depth, mirror image, deep copy, parent-child mapping, and leaf node display.',
    problemStatement:
      'Design a Binary Search Tree ADT that prevents duplicate keys, supports deletion of leaf, single-child, and two-child nodes, computes tree height/depth, generates both an exact deep copy and a mirror image, and displays parent-child relationships as well as all leaf nodes.',
    algorithm: [
      'Insert: compare key with current node; ignore if equal (duplicate), recurse left if smaller, recurse right if larger.',
      'Delete: locate node; if 0 or 1 child, return the non-null child (or None); if 2 children, replace key with the inorder successor (minimum in right subtree) and delete successor.',
      'Traversals: implement recursive DFS (Inorder L-N-R, Preorder N-L-R, Postorder L-R-N) and BFS Level-order using collections.deque.',
      'Depth: return 0 for None, else 1 + max(depth(left), depth(right)).',
      'Mirror & Copy: recursively construct new Node objects; for mirror, swap left and right subtrees during construction.',
      'Parent-Child & Leaves: use BFS to print each node with its left/right children; collect nodes where both left and right are None as leaves.'
    ],
    stepByStepExplanation: [
      {
        title: 'Duplicate Handling & BST Invariant',
        detail: 'Every left descendant is strictly smaller and every right descendant is strictly larger. Duplicate keys are detected and skipped cleanly.'
      },
      {
        title: 'Three-Case Deletion',
        detail: 'Deleting a node with two children replaces its key with the smallest key in its right subtree (inorder successor) to preserve the BST property.'
      },
      {
        title: 'Non-Mutating Mirror & Copy',
        detail: 'Both mirror_image() and create_copy() allocate fresh Node instances so the original BST remains intact.'
      }
    ],
    codeBlocksExplanation: [
      {
        section: '_insert_recursive() & _delete_recursive()',
        lines: '20–78',
        explanation: 'Handles duplicate detection during insertion and all three deletion cases (leaf, one child, two children).'
      },
      {
        section: 'DFS & Level-Order Traversals',
        lines: '86–134',
        explanation: 'Inorder yields sorted ascending keys; Level-order uses a deque for breadth-first traversal.'
      },
      {
        section: 'mirror_image(), create_copy() & display_parent_child()',
        lines: '144–188',
        explanation: 'Creates independent mirrored or cloned trees and inspects structural parent-child and leaf relationships.'
      }
    ],
    code: code4,
    sampleInput: `Insert sequence: [50, 30, 70, 20, 40, 60, 80, 30]
Search: 40
Delete: 20, 30, 50`,
    sampleOutput: `[Inserted] Root node 50 created.
...
[Duplicate] Key 30 already exists. Duplicate ignored.

=== Traversals ===
Inorder (Sorted): [20, 30, 40, 50, 60, 70, 80]
Preorder        : [50, 30, 20, 40, 70, 60, 80]
Postorder       : [20, 40, 30, 60, 80, 70, 50]
Level-order     : [50, 30, 70, 20, 40, 60, 80]

Tree Depth      : 3
Leaf Nodes      : [20, 40, 60, 80]
Mirrored Inorder: [80, 70, 60, 50, 40, 30, 20]
Inorder after deletions: [40, 60, 70, 80]`,
    complexity: {
      time: {
        best: 'O(log n) Insert / Search / Delete (balanced)',
        average: 'O(log n) for balanced BST, O(n) for traversals/copy/mirror',
        worst: 'O(n) for skewed BST',
        notes: 'Traversals, depth, copy, and mirror visit every node once in O(n) time.'
      },
      space: {
        auxiliary: 'O(h) recursion stack / O(w) queue',
        total: 'O(n)',
        notes: 'h is tree height (log n balanced, n skewed); w is maximum tree width for level-order.'
      }
    },
    vivaQuestions: [
      {
        question: 'Which traversal of a BST produces elements in sorted ascending order?',
        answer: 'Inorder traversal (Left -> Root -> Right).'
      },
      {
        question: 'How do you delete a node that has two children in a BST?',
        answer: 'Replace its value with either its inorder successor (smallest value in right subtree) or inorder predecessor (largest value in left subtree), then delete that successor/predecessor.'
      },
      {
        question: 'When does a BST degrade to O(n) search time?',
        answer: 'When keys are inserted in strictly sorted (ascending or descending) order, forming a skewed tree resembling a linked list.'
      },
      {
        question: 'What is the difference between tree depth/height and level?',
        answer: 'Height/depth of the tree is the number of nodes (or edges) along the longest path from root to a leaf, while level refers to the generation of a specific node from the root.'
      }
    ]
  },
  {
    id: 5,
    number: '05',
    title: 'Graph – Minimum Spanning Tree',
    shortTitle: 'Minimum Spanning Tree',
    language: 'Python',
    prismLang: 'python',
    fileExt: '.py',
    fileName: 'assignment5_minimum_spanning_tree.py',
    category: 'Graphs & Networks',
    difficulty: 'Medium',
    shortDescription:
      "Campus department network modeled as an adjacency list with Prim's algorithm to compute the Minimum Spanning Tree and total cable distance.",
    aim: "To represent a college campus department network using an adjacency list and find the Minimum Spanning Tree (MST) and minimum total distance using Prim's algorithm.",
    problemStatement:
      'Represent college campus departments as vertices and physical distances between them as weighted undirected edges using an adjacency list. Apply Prim’s greedy algorithm to connect all departments with minimum total cable/walkway distance without cycles.',
    algorithm: [
      'Represent the undirected weighted graph as a dictionary mapping each department to a list of (neighbor, distance) tuples.',
      'Initialize a visited set and a min-heap (priority queue) starting with (0, start_dept, None).',
      'Pop the edge with the smallest weight from the min-heap.',
      'If the destination department is already visited, skip it to avoid cycles.',
      'Mark the department visited, record the edge (parent, current, weight) in the MST, and add weight to total_distance.',
      'Push all unvisited neighbors of the current department into the min-heap.',
      'Repeat until all departments are visited and display the MST edges and total distance.'
    ],
    stepByStepExplanation: [
      {
        title: 'Adjacency List Representation',
        detail: 'Sparse campus graphs are memory-efficient with an adjacency list: each department only stores its direct connections.'
      },
      {
        title: 'Greedy Cut Property (Prim’s)',
        detail: 'At every step, Prim’s algorithm selects the lightest edge crossing from the visited tree to an unvisited department using Python’s heapq.'
      }
    ],
    codeBlocksExplanation: [
      {
        section: 'CampusGraph.add_path()',
        lines: '11–15',
        explanation: 'Adds bidirectional weighted edges between two campus departments.'
      },
      {
        section: 'CampusGraph.prim_mst()',
        lines: '24–46',
        explanation: 'Uses a min-heap (heapq) to always expand the minimum-weight frontier edge in O(E log V) time.'
      }
    ],
    code: code5,
    sampleInput: `Departments: Main Gate, Admin Block, Library, Computer Science, IT Dept, Electronics, Mechanical, Civil Dept
Start Vertex: Main Gate`,
    sampleOutput: `=== Minimum Spanning Tree (Prim's Algorithm) ===
  Main Gate          <--> Admin Block        | Distance: 120 m
  Admin Block        <--> Library            | Distance: 90 m
  Library            <--> IT Dept            | Distance: 130 m
  IT Dept            <--> Computer Science   | Distance: 70 m
  IT Dept            <--> Electronics        | Distance: 110 m
  Electronics        <--> Civil Dept         | Distance: 160 m
  Civil Dept         <--> Mechanical         | Distance: 140 m

Total Minimum Cable/Path Distance: 820 meters`,
    complexity: {
      time: {
        best: 'O(E log V)',
        average: 'O(E log V)',
        worst: 'O(E log V)',
        notes: 'With a binary min-heap and adjacency list, each edge is pushed/popped at most once in O(log V).'
      },
      space: {
        auxiliary: 'O(V + E)',
        total: 'O(V + E)',
        notes: 'Stores the adjacency list, visited set, and priority queue.'
      }
    },
    vivaQuestions: [
      {
        question: 'What is a Minimum Spanning Tree (MST)?',
        answer: 'A subset of edges in a connected, undirected, weighted graph that connects all V vertices together with V - 1 edges, no cycles, and minimum possible total edge weight.'
      },
      {
        question: "How does Prim's algorithm differ from Kruskal's algorithm?",
        answer: "Prim's grows a single connected tree from a starting vertex using a priority queue (better for dense graphs), while Kruskal's sorts all edges globally and merges forests using Union-Find (better for sparse graphs)."
      },
      {
        question: 'Can an MST exist for a disconnected graph?',
        answer: 'No, a single spanning tree requires a connected graph. A disconnected graph produces a Minimum Spanning Forest.'
      },
      {
        question: 'Why does Prim’s algorithm avoid cycles?',
        answer: 'It only adds an edge if the target vertex is not yet in the visited set.'
      }
    ]
  },
  {
    id: 6,
    number: '06',
    title: 'Heap Sort',
    shortTitle: 'Heap Sort',
    language: 'Python',
    prismLang: 'python',
    fileExt: '.py',
    fileName: 'assignment6_heap_sort.py',
    category: 'Sorting Algorithms',
    difficulty: 'Medium',
    shortDescription:
      'In-place O(n log n) sorting using Max-Heap construction, sift-down heapify, and root extraction for ascending order output.',
    aim: 'To implement Heap Sort in Python by building a Max-Heap, applying the heapify operation, and sorting an array in ascending order with complexity analysis.',
    problemStatement:
      'Given an unsorted list of integers, construct a Max-Heap in-place, repeatedly extract the maximum element from the root to the end of the array, and restore the heap property using heapify() to produce a sorted array in ascending order.',
    algorithm: [
      'Build Max-Heap: iterate from the last non-leaf node (n // 2 - 1) down to 0 and call heapify(arr, n, i).',
      'Heapify(arr, n, i): compare root i with left (2i + 1) and right (2i + 2) children.',
      'If a child is larger than root, swap root with the largest child and recursively heapify the affected subtree.',
      'Extract & Sort: for i from n - 1 down to 1, swap arr[0] (current max) with arr[i].',
      'Call heapify(arr, i, 0) on the reduced heap size i to place the next largest element at the root.'
    ],
    stepByStepExplanation: [
      {
        title: 'Bottom-Up Max-Heap Construction',
        detail: 'Leaf nodes (indices n//2 to n-1) are already valid 1-element heaps, so starting heapify at n//2 - 1 builds the entire Max-Heap in O(n) time.'
      },
      {
        title: 'In-Place Extraction',
        detail: 'Swapping arr[0] with arr[i] moves the largest unsorted element to its final sorted position at the back without allocating a second array.'
      }
    ],
    codeBlocksExplanation: [
      {
        section: 'heapify()',
        lines: '1–21',
        explanation: 'Restores the Max-Heap invariant by sifting a smaller root down to its proper position.'
      },
      {
        section: 'build_max_heap() & heap_sort()',
        lines: '24–46',
        explanation: 'Constructs the initial Max-Heap in O(n) and performs n - 1 extractions in O(n log n).'
      }
    ],
    code: code6,
    sampleInput: `Original Array: [42, 19, 73, 8, 55, 29, 91, 14, 63]`,
    sampleOutput: `Original Array      : [42, 19, 73, 8, 55, 29, 91, 14, 63]
Max-Heap constructed: [91, 63, 73, 19, 55, 29, 42, 14, 8]
Sorted (Ascending)  : [8, 14, 19, 29, 42, 55, 63, 73, 91]

--- Complexity Summary ---
Build Max-Heap : O(n)
Heapify        : O(log n)
Heap Sort Time : O(n log n) [Best, Average, Worst]
Auxiliary Space: O(1) iterative / O(log n) recursive stack`,
    complexity: {
      time: {
        best: 'O(n log n)',
        average: 'O(n log n)',
        worst: 'O(n log n)',
        notes: 'Unlike Quick Sort, Heap Sort guarantees O(n log n) even in the worst case.'
      },
      space: {
        auxiliary: 'O(log n) recursive / O(1) iterative',
        total: 'O(n)',
        notes: 'Sorting is performed in-place within the input array.'
      }
    },
    vivaQuestions: [
      {
        question: 'Why does build_max_heap() take O(n) time instead of O(n log n)?',
        answer: 'Most nodes are near the bottom of the heap and require very few swaps; summing height * nodes_at_height converges to O(n).'
      },
      {
        question: 'Is Heap Sort a stable sorting algorithm?',
        answer: 'No, swapping the root with the last element can change the relative order of equal keys.'
      },
      {
        question: 'For an element at index i (0-based), what are its parent and children indices?',
        answer: 'Left child: 2i + 1, Right child: 2i + 2, Parent: (i - 1) // 2.'
      },
      {
        question: 'Why do we use a Max-Heap for ascending sort instead of a Min-Heap?',
        answer: 'A Max-Heap lets us place the largest element at the end of the array in-place; a Min-Heap would require extra space or descending order.'
      }
    ]
  },
  {
    id: 7,
    number: '07',
    title: 'Divide and Conquer – Merge Sort',
    shortTitle: 'Merge Sort',
    language: 'Python',
    prismLang: 'python',
    fileExt: '.py',
    fileName: 'assignment7_merge_sort.py',
    category: 'Divide & Conquer',
    difficulty: 'Medium',
    shortDescription:
      'Online delivery order prioritization using Divide and Conquer Merge Sort to sort orders by estimated delivery time.',
    aim: 'To implement Divide and Conquer Merge Sort in Python to sort online delivery orders by estimated delivery time, with detailed complexity analysis.',
    problemStatement:
      'An online delivery platform receives orders with varying estimated delivery times. Use Divide and Conquer Merge Sort to stably sort the orders in ascending order of delivery time so dispatchers can prioritize urgent deliveries.',
    algorithm: [
      'Base Case: if left >= right, the subarray has 0 or 1 order and is already sorted.',
      'Divide: compute mid = (left + right) // 2 and recursively call merge_sort on [left, mid] and [mid + 1, right].',
      'Conquer (Merge): copy both sorted halves into temporary lists left_half and right_half.',
      'Compare delivery_time of elements at pointers i and j; place the smaller (using <= to preserve stability) into orders[k].',
      'Copy any remaining elements from left_half or right_half back into orders.'
    ],
    stepByStepExplanation: [
      {
        title: 'Divide & Conquer',
        detail: 'The order list is recursively halved log₂(n) times until single-element sublists are reached.'
      },
      {
        title: 'Stable Merging',
        detail: 'Using <= during comparison ensures that two orders with identical delivery times retain their original relative order.'
      }
    ],
    codeBlocksExplanation: [
      {
        section: 'merge()',
        lines: '1–32',
        explanation: 'Merges two sorted sublists of order dictionaries in O(n) linear time.'
      },
      {
        section: 'merge_sort()',
        lines: '35–44',
        explanation: 'Recursively divides the range [left, right] and merges the sorted halves.'
      }
    ],
    code: code7,
    sampleInput: `Orders: ORD-105 (42m), ORD-101 (18m), ORD-108 (55m), ORD-103 (25m), ORD-102 (12m), ORD-107 (34m)`,
    sampleOutput: `=== Sorted Orders by Estimated Delivery Time ===
Order ID     Customer           Delivery Time (mins)
----------------------------------------------------
ORD-102      Riya Kulkarni                        12
ORD-101      Sneha Nair                           18
ORD-103      Meera Joshi                          25
ORD-107      Karan Desai                          34
ORD-105      Aarav Patel                          42
ORD-108      Vikram Singh                         55

--- Complexity Summary ---
Time Complexity : O(n log n) in Best, Average, and Worst cases
Space Complexity: O(n) auxiliary space for temporary subarrays`,
    complexity: {
      time: {
        best: 'O(n log n)',
        average: 'O(n log n)',
        worst: 'O(n log n)',
        notes: 'Recurrence T(n) = 2T(n/2) + O(n) resolves to Θ(n log n) via Master Theorem.'
      },
      space: {
        auxiliary: 'O(n)',
        total: 'O(n)',
        notes: 'Temporary subarrays left_half and right_half require O(n) extra memory.'
      }
    },
    vivaQuestions: [
      {
        question: 'Why is Merge Sort considered a stable sorting algorithm?',
        answer: 'During the merge step, when two elements have equal keys, the element from the left subarray is picked first (<=), preserving original order.'
      },
      {
        question: 'What is the recurrence relation for Merge Sort?',
        answer: 'T(n) = 2T(n/2) + Θ(n), which solves to Θ(n log n) by Case 2 of the Master Theorem.'
      },
      {
        question: 'When is Merge Sort preferred over Quick Sort?',
        answer: 'When guaranteed O(n log n) worst-case time, stability, or sorting linked lists / external disk files is required.'
      },
      {
        question: 'What is the main drawback of array-based Merge Sort?',
        answer: 'It is not in-place and requires O(n) auxiliary memory for temporary arrays.'
      }
    ]
  }
];
