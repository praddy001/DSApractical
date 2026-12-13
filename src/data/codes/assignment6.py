def heapify(arr, n, i):
    """
    Maintain the Max-Heap property for subtree rooted at index i.
    n is the size of the heap.
    """
    largest = i          # Initialize largest as root
    left = 2 * i + 1     # Left child index
    right = 2 * i + 2    # Right child index

    # Check if left child exists and is greater than root
    if left < n and arr[left] > arr[largest]:
        largest = left

    # Check if right child exists and is greater than largest so far
    if right < n and arr[right] > arr[largest]:
        largest = right

    # Swap and continue heapifying if root is not the largest
    if largest != i:
        arr[i], arr[largest] = arr[largest], arr[i]
        heapify(arr, n, largest)


def build_max_heap(arr):
    """Build a Max-Heap from an unsorted array in O(n) time."""
    n = len(arr)
    # Start from the last non-leaf node and move upwards
    for i in range(n // 2 - 1, -1, -1):
        heapify(arr, n, i)


def heap_sort(arr):
    """Sort the array in ascending order using Max-Heap."""
    n = len(arr)

    # Step 1: Build a max heap
    build_max_heap(arr)
    print("Max-Heap constructed:", arr)

    # Step 2: Extract elements one by one from the heap
    for i in range(n - 1, 0, -1):
        # Move current root (maximum) to the end
        arr[0], arr[i] = arr[i], arr[0]
        # Heapify the reduced heap of size i
        heapify(arr, i, 0)

    return arr


if __name__ == "__main__":
    data = [42, 19, 73, 8, 55, 29, 91, 14, 63]
    print("Original Array      :", data)

    sorted_data = heap_sort(data.copy())
    print("Sorted (Ascending)  :", sorted_data)

    print("\n--- Complexity Summary ---")
    print("Build Max-Heap : O(n)")
    print("Heapify        : O(log n)")
    print("Heap Sort Time : O(n log n) [Best, Average, Worst]")
    print("Auxiliary Space: O(1) iterative / O(log n) recursive stack")
