import code1 from './codes/assignment1.cpp?raw';
import code2 from './codes/assignment2.cpp?raw';
import code3 from './codes/assignment3.cpp?raw';

export const cppAssignments = [
  {
    id: 1,
    number: '01',
    title: 'Student Database (Searching and Sorting)',
    shortTitle: 'Student Database',
    language: 'C++',
    prismLang: 'cpp',
    fileExt: '.cpp',
    fileName: 'assignment1_student_database.cpp',
    category: 'Searching & Sorting',
    difficulty: 'Medium',
    shortDescription:
      'Dynamic student record management using malloc/realloc, linear & binary search, bubble & selection sort, and performance benchmarking.',
    aim: 'To design and implement a dynamic Student Database in C++ supporting dynamic memory expansion via realloc(), searching by Student ID (Linear & Binary Search), sorting by Name (Bubble Sort) and CGPA (Selection Sort), and comparing search performance before and after sorting.',
    problemStatement:
      'Maintain a student database where each record stores Student ID, Name, and CGPA. The database must dynamically grow as new records are added using realloc(). Implement Linear Search and Binary Search by ID, Bubble Sort alphabetically by Name, Selection Sort by CGPA (both ascending and descending), and benchmark search comparisons and execution time before and after sorting.',
    algorithm: [
      'Allocate initial memory for Student records using malloc() with an initial capacity.',
      'When adding a new student and count == capacity, double the capacity using realloc() and preserve existing records.',
      'For Linear Search: iterate sequentially from index 0 to count - 1, counting comparisons until target ID is found.',
      'For Binary Search: first sort the array by Student ID, then repeatedly halve the search interval [low, high] using mid = low + (high - low) / 2.',
      'For Bubble Sort by Name: compare adjacent names with strcmp() and swap out-of-order pairs, using an early-exit swapped flag.',
      'For Selection Sort by CGPA: find the minimum (ascending) or maximum (descending) CGPA in the unsorted suffix and swap it into position i.',
      'Measure and compare the number of comparisons and nanoseconds elapsed for Linear Search vs Binary Search.'
    ],
    stepByStepExplanation: [
      {
        title: 'Dynamic Memory & realloc()',
        detail: 'Instead of a fixed-size array, malloc() allocates heap memory. When full, realloc() requests a larger contiguous block (2x capacity), copies existing structs, and frees the old block automatically.'
      },
      {
        title: 'Linear vs Binary Search',
        detail: 'Linear Search works on unsorted data in O(n) time. Binary Search requires the array to be sorted by ID first, but locates any record in O(log n) time with drastically fewer comparisons.'
      },
      {
        title: 'Bubble Sort & Selection Sort',
        detail: 'Bubble Sort compares adjacent strings using strcmp() to sort names alphabetically. Selection Sort minimizes swaps (at most n - 1 swaps) while ordering records by CGPA ascending or descending.'
      }
    ],
    codeBlocksExplanation: [
      {
        section: 'addStudentRecord() — Dynamic Reallocation',
        lines: '32–56',
        explanation: 'Checks if count >= capacity. If full, doubles capacity and calls realloc() into a temporary pointer first so the original pointer is not lost if allocation fails.'
      },
      {
        section: 'linearSearchByID() & binarySearchByID()',
        lines: '59–96',
        explanation: 'Both functions track a comparisons counter by reference. Binary search uses low + (high - low) / 2 to prevent integer overflow.'
      },
      {
        section: 'compareSearchPerformance()',
        lines: '134–166',
        explanation: 'Uses <chrono> high_resolution_clock to time Linear Search on unsorted data, Insertion Sort by ID, and Binary Search on sorted data.'
      }
    ],
    code: code1,
    sampleInput: `Choice: 2 (Add Student)
ID: 102, Name: Priya Nair, CGPA: 9.10
Choice: 5 (Bubble Sort by Name)
Choice: 6 (Selection Sort by CGPA Ascending)
Choice: 8 (Benchmark Search for ID: 104)`,
    sampleOutput: `[Info] Capacity dynamically expanded via realloc() to 6 records.
[Success] Student record added.

[Sorted by Name using Bubble Sort]
--------------------------------------------------------
ID        Name                                  CGPA
--------------------------------------------------------
101       Ananya Verma                          9.30
103       Kabir Mehta                           7.95
102       Priya Nair                            9.10
104       Rohan Sharma                          8.65
--------------------------------------------------------

=== Performance Comparison (Target ID: 104) ===
Linear Search (Unsorted) : Found | Comparisons: 4 | Time: 410 ns
Sorting by ID            : 620 ns
Binary Search (Sorted)   : Found | Comparisons: 2 | Time: 190 ns`,
    complexity: {
      time: {
        best: 'O(1) Linear / Binary Search, O(n) Bubble Sort',
        average: 'O(n) Linear, O(log n) Binary, O(n²) Bubble & Selection Sort',
        worst: 'O(n) Linear, O(log n) Binary, O(n²) Bubble & Selection Sort',
        notes: 'Binary Search reduces search time from O(n) to O(log n), though sorting upfront costs O(n²) with simple sorts.'
      },
      space: {
        auxiliary: 'O(1)',
        total: 'O(n) dynamic heap array',
        notes: 'All searching and sorting algorithms operate in-place on the dynamically allocated Student buffer.'
      }
    },
    vivaQuestions: [
      {
        question: 'Why do we assign the result of realloc() to a temporary pointer first?',
        answer: 'If realloc() fails and returns nullptr, assigning directly to the original pointer would overwrite it and cause a memory leak of the existing data.'
      },
      {
        question: 'What is the precondition for Binary Search?',
        answer: 'The dataset must be sorted on the search key (here, Student ID) before Binary Search can be applied.'
      },
      {
        question: 'Why does Selection Sort perform fewer swaps than Bubble Sort?',
        answer: 'Selection Sort finds the min/max index for each pass and performs at most one swap per outer iteration (O(n) swaps total), whereas Bubble Sort may swap on every adjacent comparison.'
      },
      {
        question: 'What is the difference between malloc() and calloc()?',
        answer: 'malloc() allocates uninitialized memory bytes, while calloc() takes element count and size and initializes all allocated bytes to zero.'
      }
    ]
  },
  {
    id: 2,
    number: '02',
    title: 'Stack using Singly Linked List',
    shortTitle: 'Stack (Linked List)',
    language: 'C++',
    prismLang: 'cpp',
    fileExt: '.cpp',
    fileName: 'assignment2_stack_linked_list.cpp',
    category: 'Linear Data Structures',
    difficulty: 'Medium',
    shortDescription:
      'Template-based Stack ADT using a singly linked list with Push, Pop, Peek, Display, and Infix-to-Postfix / Prefix conversion.',
    aim: 'To implement a generic Stack Abstract Data Type (ADT) using a Singly Linked List in C++ and apply it to convert Infix expressions into Postfix and Prefix notations.',
    problemStatement:
      'Implement a Stack ADT backed by a singly linked list supporting Push, Pop, Peek, Display, and underflow exception handling. Use this stack implementation to convert standard algebraic Infix expressions (with parentheses and operator precedence) into Postfix and Prefix expressions.',
    algorithm: [
      'Represent each stack element as a Node containing data and a next pointer; maintain a topNode pointer initialized to nullptr.',
      'Push(val): allocate a new Node, set newNode->next = topNode, and update topNode = newNode.',
      'Pop(): if topNode is nullptr, throw underflow error; otherwise store topNode->data, advance topNode = topNode->next, delete old node, and return data.',
      'Infix to Postfix: scan left-to-right; append operands to output, push "(" onto stack, pop until "(" on ")", and pop operators with higher or equal precedence (left-associative) before pushing the current operator.',
      'Infix to Prefix: reverse the infix string, swap "(" and ")", run modified postfix conversion (popping strictly higher precedence for right-associative "^"), then reverse the final output.'
    ],
    stepByStepExplanation: [
      {
        title: 'Singly Linked List Stack',
        detail: 'Inserting and deleting at the head (topNode) of a singly linked list gives O(1) Push and Pop without any fixed capacity limit.'
      },
      {
        title: 'Operator Precedence & Associativity',
        detail: 'Exponentiation (^) has precedence 3 (right-associative), *, /, % have precedence 2, and +, - have precedence 1 (left-associative).'
      },
      {
        title: 'Prefix via Reverse-Postfix',
        detail: 'Reversing the infix expression, flipping brackets, applying adjusted precedence rules, and reversing the result cleanly produces the Prefix expression.'
      }
    ],
    codeBlocksExplanation: [
      {
        section: 'LinkedStack<T> Class',
        lines: '8–69',
        explanation: 'A generic C++ template class with a destructor that frees all remaining nodes to prevent memory leaks.'
      },
      {
        section: 'infixToPostfix()',
        lines: '82–114',
        explanation: 'Handles operands, parentheses, and operator precedence using LinkedStack<char>.'
      },
      {
        section: 'infixToPrefix()',
        lines: '117–156',
        explanation: 'Reverses the infix string, swaps parentheses, converts using stack rules, and reverses the resulting string.'
      }
    ],
    code: code2,
    sampleInput: `1 -> Push 10, 20, 30
4 -> Display Stack
5 -> Infix: A+B*(C^D-E)
6 -> Infix: (A-B/C)*(A/K-L)`,
    sampleOutput: `Stack (Top -> Bottom): 30 -> 20 -> 10 -> NULL
Postfix: ABCD^E-*+
Prefix : *-A/BC-/AKL`,
    complexity: {
      time: {
        best: 'O(1) Push / Pop / Peek',
        average: 'O(n) for Infix-to-Postfix/Prefix',
        worst: 'O(n) for Infix-to-Postfix/Prefix',
        notes: 'Every character in an infix expression of length n is pushed and popped at most once.'
      },
      space: {
        auxiliary: 'O(n)',
        total: 'O(n)',
        notes: 'Linked list nodes are allocated dynamically per pushed item; operator stack holds at most n operators.'
      }
    },
    vivaQuestions: [
      {
        question: 'Why is a singly linked list preferred over an array when stack size is unpredictable?',
        answer: 'A linked list grows and shrinks dynamically at runtime, avoiding fixed-size overflow and wasted pre-allocated memory.'
      },
      {
        question: 'Why do we insert and delete at the head of the linked list instead of the tail?',
        answer: 'Head insertion and deletion take O(1) time without needing to traverse the list or maintain a previous-to-tail pointer.'
      },
      {
        question: 'How does associativity affect Infix to Postfix conversion?',
        answer: 'For left-associative operators (+, -, *, /), an operator on top of the stack with equal precedence is popped first. For right-associative (^), it is not popped.'
      },
      {
        question: 'Why do computers evaluate Postfix/Prefix expressions more easily than Infix?',
        answer: 'Postfix and Prefix expressions are completely unambiguous and require no parentheses or operator precedence rules during evaluation.'
      }
    ]
  },
  {
    id: 3,
    number: '03',
    title: 'Circular Queue using Array',
    shortTitle: 'Circular Queue',
    language: 'C++',
    prismLang: 'cpp',
    fileExt: '.cpp',
    fileName: 'assignment3_circular_queue.cpp',
    category: 'Linear Data Structures',
    difficulty: 'Easy',
    shortDescription:
      'Fixed-size array Circular Queue implementing modulo wrap-around, Enqueue, Dequeue, Display, Overflow, and Underflow handling.',
    aim: 'To implement a Circular Queue using a fixed-size array in C++ with proper Overflow and Underflow handling using modulo arithmetic.',
    problemStatement:
      'A linear array queue suffers from false overflow when rear reaches the end even if front slots are free. Implement a Circular Queue of fixed size MAX_SIZE supporting Enqueue, Dequeue, Display, and explicit Overflow/Underflow checks.',
    algorithm: [
      'Initialize front = -1 and rear = -1 to represent an empty queue.',
      'isFull(): return true if (rear + 1) % MAX_SIZE == front.',
      'isEmpty(): return true if front == -1.',
      'Enqueue(val): if isFull(), report Overflow; if isEmpty(), set front = rear = 0, else rear = (rear + 1) % MAX_SIZE; store arr[rear] = val.',
      'Dequeue(): if isEmpty(), report Underflow; save arr[front]; if front == rear, reset front = rear = -1, else front = (front + 1) % MAX_SIZE.',
      'Display(): iterate from front to rear using i = (i + 1) % MAX_SIZE until i == rear.'
    ],
    stepByStepExplanation: [
      {
        title: 'Modulo Wrap-Around',
        detail: 'Using (index + 1) % MAX_SIZE wraps the rear or front pointer from MAX_SIZE - 1 back to index 0, reusing freed slots.'
      },
      {
        title: 'Single-Element Reset',
        detail: 'When the last remaining element is dequeued (front == rear), both front and rear are reset to -1 so the queue cleanly returns to the empty state.'
      },
      {
        title: 'Overflow vs Underflow',
        detail: 'Overflow triggers when the next position of rear equals front. Underflow triggers when front == -1.'
      }
    ],
    codeBlocksExplanation: [
      {
        section: 'isFull() & isEmpty()',
        lines: '17–23',
        explanation: 'Uses modulo arithmetic to detect when rear is immediately behind front.'
      },
      {
        section: 'enqueue() & dequeue()',
        lines: '26–55',
        explanation: 'Handles empty-to-non-empty transitions, wrap-around increments, and single-element reset.'
      },
      {
        section: 'display()',
        lines: '58–71',
        explanation: 'Loops from front to rear using modulo arithmetic so wrapped-around elements print in true FIFO order.'
      }
    ],
    code: code3,
    sampleInput: `Enqueue: 10, 20, 30, 40, 50
Enqueue: 60 (Overflow test)
Dequeue x2
Enqueue: 60
Display`,
    sampleOutput: `[Enqueued] 10 inserted at index 0.
...
[Overflow] Queue is full! Cannot enqueue 60.
[Dequeued] Removed element: 10
[Dequeued] Removed element: 20
[Enqueued] 60 inserted at index 0.
Circular Queue (front=2, rear=0): [ 30 -> 40 -> 50 -> 60 ]`,
    complexity: {
      time: {
        best: 'O(1) Enqueue / Dequeue',
        average: 'O(1) Enqueue / Dequeue, O(n) Display',
        worst: 'O(1) Enqueue / Dequeue, O(n) Display',
        notes: 'All insertions and deletions happen in constant time without shifting elements.'
      },
      space: {
        auxiliary: 'O(1)',
        total: 'O(MAX_SIZE)',
        notes: 'Uses a fixed-size static array of MAX_SIZE integers.'
      }
    },
    vivaQuestions: [
      {
        question: 'What problem does a Circular Queue solve compared to a Linear Queue?',
        answer: 'It eliminates wasted space at the front of the array after dequeues by wrapping rear around to index 0 using modulo arithmetic.'
      },
      {
        question: 'What is the full condition in a Circular Queue of size N?',
        answer: '(rear + 1) % N == front.'
      },
      {
        question: 'Why do we reset front = -1 and rear = -1 when front == rear during dequeue?',
        answer: 'Because the queue had only one element; removing it leaves the queue completely empty.'
      },
      {
        question: 'Name a real-world application of Circular Queues.',
        answer: 'CPU round-robin scheduling, audio/video ring buffers, and keyboard input buffering.'
      }
    ]
  }
];
