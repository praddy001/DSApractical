#include <iostream>
#include <iomanip>
#include <cstring>
#include <cstdlib>
#include <chrono>

using namespace std;
using namespace std::chrono;

struct Student {
    int id;
    char name[50];
    float cgpa;
};

// Display all student records in a formatted table
void displayStudents(const Student* students, int count) {
    if (count == 0) {
        cout << "\n[!] Database is empty.\n";
        return;
    }
    cout << "\n" << string(56, '-') << "\n";
    cout << left << setw(10) << "ID"
         << setw(30) << "Name"
         << right << setw(12) << "CGPA" << "\n";
    cout << string(56, '-') << "\n";
    for (int i = 0; i < count; i++) {
        cout << left << setw(10) << students[i].id
             << setw(30) << students[i].name
             << right << setw(12) << fixed << setprecision(2) << students[i].cgpa << "\n";
    }
    cout << string(56, '-') << "\n";
}

// Expand capacity dynamically using realloc()
Student* addStudentRecord(Student* students, int& count, int& capacity) {
    if (count >= capacity) {
        int newCapacity = (capacity == 0) ? 2 : capacity * 2;
        Student* temp = (Student*)realloc(students, newCapacity * sizeof(Student));
        if (temp == nullptr) {
            cout << "[Error] Memory reallocation failed!\n";
            return students;
        }
        students = temp;
        capacity = newCapacity;
        cout << "[Info] Capacity dynamically expanded via realloc() to " << capacity << " records.\n";
    }

    Student s;
    cout << "Enter Student ID: ";
    cin >> s.id;
    cin.ignore();
    cout << "Enter Student Name: ";
    cin.getline(s.name, 50);
    cout << "Enter Student CGPA: ";
    cin >> s.cgpa;

    students[count++] = s;
    cout << "[Success] Student record added.\n";
    return students;
}

// Linear Search by Student ID (works on unsorted or sorted data)
int linearSearchByID(const Student* students, int count, int targetId, int& comparisons) {
    comparisons = 0;
    for (int i = 0; i < count; i++) {
        comparisons++;
        if (students[i].id == targetId) {
            return i;
        }
    }
    return -1;
}

// Sort by ID (Insertion Sort helper before Binary Search)
void sortByID(Student* students, int count) {
    for (int i = 1; i < count; i++) {
        Student key = students[i];
        int j = i - 1;
        while (j >= 0 && students[j].id > key.id) {
            students[j + 1] = students[j];
            j--;
        }
        students[j + 1] = key;
    }
}

// Binary Search by Student ID (requires array sorted by ID)
int binarySearchByID(const Student* students, int count, int targetId, int& comparisons) {
    int low = 0, high = count - 1;
    comparisons = 0;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        comparisons++;
        if (students[mid].id == targetId) {
            return mid;
        } else if (students[mid].id < targetId) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return -1;
}

// Bubble Sort alphabetically by Name
void bubbleSortByName(Student* students, int count) {
    for (int i = 0; i < count - 1; i++) {
        bool swapped = false;
        for (int j = 0; j < count - i - 1; j++) {
            if (strcmp(students[j].name, students[j + 1].name) > 0) {
                Student temp = students[j];
                students[j] = students[j + 1];
                students[j + 1] = temp;
                swapped = true;
            }
        }
        if (!swapped) break;
    }
}

// Selection Sort by CGPA (ascending = true, descending = false)
void selectionSortByCGPA(Student* students, int count, bool ascending) {
    for (int i = 0; i < count - 1; i++) {
        int targetIdx = i;
        for (int j = i + 1; j < count; j++) {
            if (ascending ? (students[j].cgpa < students[targetIdx].cgpa)
                          : (students[j].cgpa > students[targetIdx].cgpa)) {
                targetIdx = j;
            }
        }
        if (targetIdx != i) {
            Student temp = students[i];
            students[i] = students[targetIdx];
            students[targetIdx] = temp;
        }
    }
}

// Performance comparison: Linear Search (before sorting) vs Binary Search (after sorting)
void compareSearchPerformance(Student* students, int count, int targetId) {
    if (count == 0) {
        cout << "[!] Add students before running performance comparison.\n";
        return;
    }

    int linComp = 0, binComp = 0;

    auto t1 = high_resolution_clock::now();
    int linIdx = linearSearchByID(students, count, targetId, linComp);
    auto t2 = high_resolution_clock::now();
    auto linDuration = duration_cast<nanoseconds>(t2 - t1).count();

    // Sort by ID for Binary Search
    auto s1 = high_resolution_clock::now();
    sortByID(students, count);
    auto s2 = high_resolution_clock::now();
    auto sortDuration = duration_cast<nanoseconds>(s2 - s1).count();

    auto b1 = high_resolution_clock::now();
    int binIdx = binarySearchByID(students, count, targetId, binComp);
    auto b2 = high_resolution_clock::now();
    auto binDuration = duration_cast<nanoseconds>(b2 - b1).count();

    cout << "\n=== Performance Comparison (Target ID: " << targetId << ") ===\n";
    cout << "Linear Search (Unsorted) : "
         << (linIdx != -1 ? "Found" : "Not Found")
         << " | Comparisons: " << linComp
         << " | Time: " << linDuration << " ns\n";
    cout << "Sorting by ID            : " << sortDuration << " ns\n";
    cout << "Binary Search (Sorted)   : "
         << (binIdx != -1 ? "Found" : "Not Found")
         << " | Comparisons: " << binComp
         << " | Time: " << binDuration << " ns\n";
}

int main() {
    int capacity = 3;
    int count = 3;

    // Initial dynamic allocation using malloc()
    Student* students = (Student*)malloc(capacity * sizeof(Student));
    if (students == nullptr) {
        cerr << "Initial memory allocation failed!\n";
        return 1;
    }

    // Seed initial records
    students[0] = {104, "Rohan Sharma", 8.65f};
    students[1] = {101, "Ananya Verma", 9.30f};
    students[2] = {103, "Kabir Mehta", 7.95f};

    int choice;
    do {
        cout << "\n===== STUDENT DATABASE MENU =====\n";
        cout << "1. Display All Students\n";
        cout << "2. Add Student (uses realloc)\n";
        cout << "3. Linear Search by ID\n";
        cout << "4. Binary Search by ID\n";
        cout << "5. Bubble Sort by Name\n";
        cout << "6. Selection Sort by CGPA (Ascending)\n";
        cout << "7. Selection Sort by CGPA (Descending)\n";
        cout << "8. Search Performance Comparison (Before vs After Sorting)\n";
        cout << "0. Exit\n";
        cout << "Enter choice: ";
        cin >> choice;

        switch (choice) {
            case 1:
                displayStudents(students, count);
                break;
            case 2:
                students = addStudentRecord(students, count, capacity);
                break;
            case 3: {
                int id, comp = 0;
                cout << "Enter ID for Linear Search: ";
                cin >> id;
                int idx = linearSearchByID(students, count, id, comp);
                if (idx != -1)
                    cout << "Found: " << students[idx].name << " (CGPA: " << students[idx].cgpa
                         << ") in " << comp << " comparisons.\n";
                else
                    cout << "Student ID " << id << " not found (" << comp << " comparisons).\n";
                break;
            }
            case 4: {
                int id, comp = 0;
                cout << "Enter ID for Binary Search: ";
                cin >> id;
                sortByID(students, count);
                int idx = binarySearchByID(students, count, id, comp);
                if (idx != -1)
                    cout << "Found: " << students[idx].name << " (CGPA: " << students[idx].cgpa
                         << ") in " << comp << " comparisons.\n";
                else
                    cout << "Student ID " << id << " not found (" << comp << " comparisons).\n";
                break;
            }
            case 5:
                bubbleSortByName(students, count);
                cout << "[Sorted by Name using Bubble Sort]\n";
                displayStudents(students, count);
                break;
            case 6:
                selectionSortByCGPA(students, count, true);
                cout << "[Sorted by CGPA Ascending using Selection Sort]\n";
                displayStudents(students, count);
                break;
            case 7:
                selectionSortByCGPA(students, count, false);
                cout << "[Sorted by CGPA Descending using Selection Sort]\n";
                displayStudents(students, count);
                break;
            case 8: {
                int id;
                cout << "Enter Student ID to benchmark: ";
                cin >> id;
                compareSearchPerformance(students, count, id);
                break;
            }
            case 0:
                cout << "Freeing memory and exiting...\n";
                break;
            default:
                cout << "Invalid choice. Try again.\n";
        }
    } while (choice != 0);

    free(students);
    return 0;
}
