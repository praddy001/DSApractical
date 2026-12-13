class Parcel:
    def __init__(self, parcel_id, weight, profit):
        self.parcel_id = parcel_id
        self.weight = weight
        self.profit = profit
        self.ratio = profit / weight if weight > 0 else 0.0


def fractional_knapsack(parcels, capacity):
    """
    Greedy Fractional Knapsack:
    Sort parcels by descending profit-to-weight ratio and pick whole or partial parcels.
    """
    # Sort parcels by profit/weight ratio in descending order
    sorted_parcels = sorted(parcels, key=lambda p: p.ratio, reverse=True)

    total_profit = 0.0
    remaining_capacity = capacity
    selected_parcels = []

    for parcel in sorted_parcels:
        if remaining_capacity <= 0:
            break

        if parcel.weight <= remaining_capacity:
            # Take the entire parcel
            fraction = 1.0
            profit_gained = parcel.profit
            remaining_capacity -= parcel.weight
        else:
            # Take a partial fraction of the parcel
            fraction = remaining_capacity / parcel.weight
            profit_gained = parcel.profit * fraction
            remaining_capacity = 0

        total_profit += profit_gained
        selected_parcels.append({
            "parcel_id": parcel.parcel_id,
            "weight_taken": parcel.weight * fraction,
            "fraction": fraction,
            "profit_gained": profit_gained,
            "ratio": parcel.ratio
        })

    return total_profit, selected_parcels


if __name__ == "__main__":
    parcels = [
        Parcel("P1", weight=10, profit=60),
        Parcel("P2", weight=20, profit=100),
        Parcel("P3", weight=30, profit=120),
        Parcel("P4", weight=15, profit=90),
    ]
    truck_capacity = 50

    print("=== Available Parcels ===")
    print(f"{'Parcel':<8} {'Weight':>8} {'Profit':>8} {'Profit/Weight':>15}")
    print("-" * 42)
    for p in parcels:
        print(f"{p.parcel_id:<8} {p.weight:>8} {p.profit:>8} {p.ratio:>15.2f}")

    max_profit, chosen = fractional_knapsack(parcels, truck_capacity)

    print(f"\n=== Greedy Selection (Capacity: {truck_capacity} kg) ===")
    for item in chosen:
        pct = item["fraction"] * 100
        print(f"  {item['parcel_id']}: Taken {item['weight_taken']:.1f} kg ({pct:.1f}%) "
              f"| Ratio: {item['ratio']:.2f} | Profit: {item['profit_gained']:.2f}")

    print(f"\nMaximum Total Profit: {max_profit:.2f}")
