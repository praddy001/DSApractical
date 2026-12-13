#include <iostream>
#include <string>
#include <algorithm>
#include <cctype>

using namespace std;

// Template Stack ADT implemented using a Singly Linked List
template <typename T>
class LinkedStack {
private:
    struct Node {
        T data;
        Node* next;
        Node(const T& val) : data(val), next(nullptr) {}
    };

    Node* topNode;

public:
    LinkedStack() : topNode(nullptr) {}

    ~LinkedStack() {
        while (!isEmpty()) {
            pop();
        }
    }

    bool isEmpty() const {
        return topNode == nullptr;
    }

    void push(const T& value) {
        Node* newNode = new Node(value);
        newNode->next = topNode;
        topNode = newNode;
    }

    T pop() {
        if (isEmpty()) {
            throw runtime_error("Stack Underflow: Cannot pop from an empty stack.");
        }
        Node* temp = topNode;
        T poppedValue = temp->data;
        topNode = topNode->next;
        delete temp;
        return poppedValue;
    }

    T peek() const {
        if (isEmpty()) {
            throw runtime_error("Stack is empty: Nothing to peek.");
        }
        return topNode->data;
    }

    void display() const {
        if (isEmpty()) {
            cout << "Stack is empty.\n";
            return;
        }
        cout << "Stack (Top -> Bottom): ";
        Node* curr = topNode;
        while (curr != nullptr) {
            cout << curr->data;
            if (curr->next != nullptr) cout << " -> ";
            curr = curr->next;
        }
        cout << " -> NULL\n";
    }
};

// Return precedence of operators
int precedence(char op) {
    if (op == '^') return 3;
    if (op == '*' || op == '/' || op == '%') return 2;
    if (op == '+' || op == '-') return 1;
    return 0;
}

bool isOperator(char c) {
    return (c == '+' || c == '-' || c == '*' || c == '/' || c == '%' || c == '^');
}

// Convert Infix expression to Postfix expression
string infixToPostfix(const string& infix) {
    LinkedStack<char> st;
    string postfix = "";

    for (char ch : infix) {
        if (isspace(ch)) continue;

        if (isalnum(ch)) {
            postfix += ch;
        } else if (ch == '(') {
            st.push(ch);
        } else if (ch == ')') {
            while (!st.isEmpty() && st.peek() != '(') {
                postfix += st.pop();
            }
            if (!st.isEmpty() && st.peek() == '(') {
                st.pop();
            }
        } else if (isOperator(ch)) {
            while (!st.isEmpty() && st.peek() != '(' &&
                   (precedence(st.peek()) > precedence(ch) ||
                   (precedence(st.peek()) == precedence(ch) && ch != '^'))) {
                postfix += st.pop();
            }
            st.push(ch);
        }
    }

    while (!st.isEmpty()) {
        if (st.peek() != '(') postfix += st.pop();
        else st.pop();
    }

    return postfix;
}

// Convert Infix expression to Prefix expression
string infixToPrefix(string infix) {
    // Step 1: Reverse the infix expression
    reverse(infix.begin(), infix.end());

    // Step 2: Swap '(' with ')' and vice versa
    for (char& ch : infix) {
        if (ch == '(') ch = ')';
        else if (ch == ')') ch = '(';
    }

    // Step 3: Convert modified infix to postfix (handling right-associative '^')
    LinkedStack<char> st;
    string result = "";

    for (char ch : infix) {
        if (isspace(ch)) continue;

        if (isalnum(ch)) {
            result += ch;
        } else if (ch == '(') {
            st.push(ch);
        } else if (ch == ')') {
            while (!st.isEmpty() && st.peek() != '(') {
                result += st.pop();
            }
            if (!st.isEmpty()) st.pop();
        } else if (isOperator(ch)) {
            while (!st.isEmpty() && st.peek() != '(' &&
                   (precedence(st.peek()) > precedence(ch) ||
                   (precedence(st.peek()) == precedence(ch) && ch == '^'))) {
                result += st.pop();
            }
            st.push(ch);
        }
    }

    while (!st.isEmpty()) {
        if (st.peek() != '(') result += st.pop();
        else st.pop();
    }

    // Step 4: Reverse the result to get Prefix
    reverse(result.begin(), result.end());
    return result;
}

int main() {
    LinkedStack<int> intStack;
    int choice, value;
    string expr;

    do {
        cout << "\n===== STACK ADT (SINGLY LINKED LIST) =====\n";
        cout << "1. Push\n";
        cout << "2. Pop\n";
        cout << "3. Peek\n";
        cout << "4. Display Stack\n";
        cout << "5. Infix to Postfix Conversion\n";
        cout << "6. Infix to Prefix Conversion\n";
        cout << "0. Exit\n";
        cout << "Enter choice: ";
        cin >> choice;

        try {
            switch (choice) {
                case 1:
                    cout << "Enter integer to push: ";
                    cin >> value;
                    intStack.push(value);
                    cout << value << " pushed onto stack.\n";
                    break;
                case 2:
                    cout << "Popped value: " << intStack.pop() << "\n";
                    break;
                case 3:
                    cout << "Top element: " << intStack.peek() << "\n";
                    break;
                case 4:
                    intStack.display();
                    break;
                case 5:
                    cout << "Enter Infix expression (e.g., A+B*(C^D-E)): ";
                    cin >> expr;
                    cout << "Postfix: " << infixToPostfix(expr) << "\n";
                    break;
                case 6:
                    cout << "Enter Infix expression (e.g., (A-B/C)*(A/K-L)): ";
                    cin >> expr;
                    cout << "Prefix : " << infixToPrefix(expr) << "\n";
                    break;
                case 0:
                    cout << "Exiting...\n";
                    break;
                default:
                    cout << "Invalid choice!\n";
            }
        } catch (const exception& e) {
            cout << "[Exception] " << e.what() << "\n";
        }
    } while (choice != 0);

    return 0;
}
