def merge(orders, left, mid, right):
    """Merge two sorted sublists of delivery orders based on delivery_time."""
    left_half = orders[left:mid + 1]
    right_half = orders[mid + 1:right + 1]

    i = 0  # Pointer for left_half
    j = 0  # Pointer for right_half
    k = left  # Pointer for merged orders list

    while i < len(left_half) and j < len(right_half):
        if left_half[i]["delivery_time"] <= right_half[j]["delivery_time"]:
            orders[k] = left_half[i]
            i += 1
        else:
            orders[k] = right_half[j]
            j += 1
        k += 1

    # Copy any remaining elements from left_half
    while i < len(left_half):
        orders[k] = left_half[i]
        i += 1
        k += 1

    # Copy any remaining elements from right_half
    while j < len(right_half):
        orders[k] = right_half[j]
        j += 1
        k += 1


def merge_sort(orders, left, right):
    """Divide and Conquer Merge Sort on delivery orders."""
    if left < right:
        mid = (left + right) // 2

        # Divide into two halves
        merge_sort(orders, left, mid)
        merge_sort(orders, mid + 1, right)

        # Conquer: merge sorted halves
        merge(orders, left, mid, right)


def display_orders(title, orders):
    print(f"\n=== {title} ===")
    print(f"{'Order ID':<12} {'Customer':<18} {'Delivery Time (mins)':>20}")
    print("-" * 52)
    for order in orders:
        print(f"{order['order_id']:<12} {order['customer']:<18} {order['delivery_time']:>20}")


if __name__ == "__main__":
    delivery_orders = [
        {"order_id": "ORD-105", "customer": "Aarav Patel", "delivery_time": 42},
        {"order_id": "ORD-101", "customer": "Sneha Nair", "delivery_time": 18},
        {"order_id": "ORD-108", "customer": "Vikram Singh", "delivery_time": 55},
        {"order_id": "ORD-103", "customer": "Meera Joshi", "delivery_time": 25},
        {"order_id": "ORD-102", "customer": "Riya Kulkarni", "delivery_time": 12},
        {"order_id": "ORD-107", "customer": "Karan Desai", "delivery_time": 34},
    ]

    display_orders("Unsorted Online Delivery Orders", delivery_orders)

    merge_sort(delivery_orders, 0, len(delivery_orders) - 1)

    display_orders("Sorted Orders by Estimated Delivery Time", delivery_orders)

    print("\n--- Complexity Summary ---")
    print("Time Complexity : O(n log n) in Best, Average, and Worst cases")
    print("Space Complexity: O(n) auxiliary space for temporary subarrays")
