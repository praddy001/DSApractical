#include <iostream>
using namespace std;

#define MAX_SIZE 5

class CircularQueue {
private:
    int arr[MAX_SIZE];
    int front;
    int rear;

public:
    CircularQueue() {
        front = -1;
        rear = -1;
    }

    bool isFull() const {
        return ((rear + 1) % MAX_SIZE == front);
    }

    bool isEmpty() const {
        return (front == -1);
    }

    // Insert element into the circular queue
    void enqueue(int value) {
        if (isFull()) {
            cout << "[Overflow] Queue is full! Cannot enqueue " << value << ".\n";
            return;
        }
        if (isEmpty()) {
            front = 0;
            rear = 0;
        } else {
            rear = (rear + 1) % MAX_SIZE;
        }
        arr[rear] = value;
        cout << "[Enqueued] " << value << " inserted at index " << rear << ".\n";
    }

    // Remove and return front element from the circular queue
    int dequeue() {
        if (isEmpty()) {
            cout << "[Underflow] Queue is empty! Cannot dequeue.\n";
            return -1;
        }
        int removed = arr[front];
        if (front == rear) {
            // Queue had only one element; reset to empty state
            front = -1;
            rear = -1;
        } else {
            front = (front + 1) % MAX_SIZE;
        }
        cout << "[Dequeued] Removed element: " << removed << "\n";
        return removed;
    }

    // Display elements from front to rear wrapping around
    void display() const {
        if (isEmpty()) {
            cout << "[Info] Queue is empty.\n";
            return;
        }
        cout << "Circular Queue (front=" << front << ", rear=" << rear << "): [ ";
        int i = front;
        while (true) {
            cout << arr[i];
            if (i == rear) break;
            cout << " -> ";
            i = (i + 1) % MAX_SIZE;
        }
        cout << " ]\n";
    }
};

int main() {
    CircularQueue cq;
    int choice, value;

    do {
        cout << "\n===== CIRCULAR QUEUE (ARRAY SIZE " << MAX_SIZE << ") =====\n";
        cout << "1. Enqueue\n";
        cout << "2. Dequeue\n";
        cout << "3. Display Queue\n";
        cout << "4. Check Empty / Full Status\n";
        cout << "0. Exit\n";
        cout << "Enter choice: ";
        cin >> choice;

        switch (choice) {
            case 1:
                cout << "Enter value to enqueue: ";
                cin >> value;
                cq.enqueue(value);
                break;
            case 2:
                cq.dequeue();
                break;
            case 3:
                cq.display();
                break;
            case 4:
                cout << "isEmpty: " << (cq.isEmpty() ? "Yes" : "No")
                     << " | isFull: " << (cq.isFull() ? "Yes" : "No") << "\n";
                break;
            case 0:
                cout << "Exiting...\n";
                break;
            default:
                cout << "Invalid choice. Please try again.\n";
        }
    } while (choice != 0);

    return 0;
}
