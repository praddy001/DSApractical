import heapq


class CampusGraph:
    def __init__(self):
        # Adjacency list: { department: [(neighbor_department, distance_in_meters), ...] }
        self.adj_list = {}

    def add_department(self, name):
        if name not in self.adj_list:
            self.adj_list[name] = []

    def add_path(self, dept1, dept2, distance):
        self.add_department(dept1)
        self.add_department(dept2)
        self.adj_list[dept1].append((dept2, distance))
        self.adj_list[dept2].append((dept1, distance))

    def display_graph(self):
        print("\n=== Campus Network (Adjacency List) ===")
        for dept, neighbors in self.adj_list.items():
            connections = ", ".join([f"{nbr} ({dist}m)" for nbr, dist in neighbors])
            print(f"  {dept:18} -> {connections}")

    # Prim's Algorithm for Minimum Spanning Tree (MST)
    def prim_mst(self, start_dept):
        if start_dept not in self.adj_list:
            print(f"[Error] Department '{start_dept}' not found.")
            return [], 0

        visited = set()
        min_heap = [(0, start_dept, None)]  # (weight, current_node, parent_node)
        mst_edges = []
        total_distance = 0

        while min_heap and len(visited) < len(self.adj_list):
            weight, current, parent = heapq.heappop(min_heap)

            if current in visited:
                continue

            visited.add(current)
            if parent is not None:
                mst_edges.append((parent, current, weight))
                total_distance += weight

            for neighbor, edge_weight in self.adj_list[current]:
                if neighbor not in visited:
                    heapq.heappush(min_heap, (edge_weight, neighbor, current))

        return mst_edges, total_distance


if __name__ == "__main__":
    campus = CampusGraph()

    # Adding college campus departments and fiber/walkway distances (in meters)
    campus.add_path("Main Gate", "Admin Block", 120)
    campus.add_path("Main Gate", "Library", 180)
    campus.add_path("Admin Block", "Computer Science", 150)
    campus.add_path("Admin Block", "Library", 90)
    campus.add_path("Computer Science", "IT Dept", 70)
    campus.add_path("Computer Science", "Mechanical", 210)
    campus.add_path("IT Dept", "Library", 130)
    campus.add_path("IT Dept", "Electronics", 110)
    campus.add_path("Mechanical", "Civil Dept", 140)
    campus.add_path("Electronics", "Civil Dept", 160)
    campus.add_path("Library", "Mechanical", 250)

    campus.display_graph()

    mst_edges, total_dist = campus.prim_mst("Main Gate")

    print("\n=== Minimum Spanning Tree (Prim's Algorithm) ===")
    for u, v, dist in mst_edges:
        print(f"  {u:18} <--> {v:18} | Distance: {dist} m")

    print(f"\nTotal Minimum Cable/Path Distance: {total_dist} meters")
