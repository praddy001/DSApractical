from collections import deque
import heapq


# 0 = Free cell, 1 = Wall/Obstacle
DIRECTIONS = [(-1, 0), (1, 0), (0, -1), (0, 1)]


def manhattan_distance(a, b):
    return abs(a[0] - b[0]) + abs(a[1] - b[1])


def reconstruct_path(came_from, start, goal):
    if goal not in came_from and goal != start:
        return None
    path = []
    curr = goal
    while curr != start:
        path.append(curr)
        curr = came_from[curr]
    path.append(start)
    path.reverse()
    return path


def bfs_search(maze, start, goal):
    """Unweighted shortest path search using Breadth-First Search."""
    rows, cols = len(maze), len(maze[0])
    queue = deque([start])
    came_from = {}
    visited = {start}
    nodes_explored = 0

    while queue:
        curr = queue.popleft()
        nodes_explored += 1

        if curr == goal:
            return reconstruct_path(came_from, start, goal), nodes_explored

        for dr, dc in DIRECTIONS:
            nr, nc = curr[0] + dr, curr[1] + dc
            nxt = (nr, nc)
            if 0 <= nr < rows and 0 <= nc < cols and maze[nr][nc] == 0 and nxt not in visited:
                visited.add(nxt)
                came_from[nxt] = curr
                queue.append(nxt)

    return None, nodes_explored


def astar_search(maze, start, goal):
    """Heuristic-guided shortest path search using A* (Manhattan heuristic)."""
    rows, cols = len(maze), len(maze[0])
    open_heap = [(manhattan_distance(start, goal), 0, start)]  # (f_score, g_score, cell)
    came_from = {}
    g_score = {start: 0}
    closed_set = set()
    nodes_explored = 0

    while open_heap:
        _, current_g, curr = heapq.heappop(open_heap)

        if curr in closed_set:
            continue
        closed_set.add(curr)
        nodes_explored += 1

        if curr == goal:
            return reconstruct_path(came_from, start, goal), nodes_explored

        for dr, dc in DIRECTIONS:
            nr, nc = curr[0] + dr, curr[1] + dc
            nxt = (nr, nc)
            if 0 <= nr < rows and 0 <= nc < cols and maze[nr][nc] == 0:
                tentative_g = current_g + 1
                if tentative_g < g_score.get(nxt, float("inf")):
                    came_from[nxt] = curr
                    g_score[nxt] = tentative_g
                    f_score = tentative_g + manhattan_distance(nxt, goal)
                    heapq.heappush(open_heap, (f_score, tentative_g, nxt))

    return None, nodes_explored


def visualize_maze(maze, path, start, goal, title="Maze"):
    path_set = set(path) if path else set()
    print(f"\n=== {title} ===")
    for r in range(len(maze)):
        row_chars = []
        for c in range(len(maze[0])):
            pos = (r, c)
            if pos == start:
                row_chars.append("S")
            elif pos == goal:
                row_chars.append("G")
            elif pos in path_set:
                row_chars.append("*")
            elif maze[r][c] == 1:
                row_chars.append("#")
            else:
                row_chars.append(".")
        print("  " + " ".join(row_chars))


if __name__ == "__main__":
    maze = [
        [0, 0, 0, 1, 0, 0],
        [1, 1, 0, 1, 0, 1],
        [0, 0, 0, 0, 0, 0],
        [0, 1, 1, 1, 1, 0],
        [0, 0, 0, 0, 0, 0],
    ]
    start = (0, 0)
    goal = (4, 5)

    # 1. Static Maze Solving: BFS vs A*
    bfs_path, bfs_explored = bfs_search(maze, start, goal)
    astar_path, astar_explored = astar_search(maze, start, goal)

    print(f"BFS Path Length: {len(bfs_path) - 1} steps | Nodes Explored: {bfs_explored}")
    visualize_maze(maze, bfs_path, start, goal, "Static Maze - BFS Path (*)")

    print(f"\nA*  Path Length: {len(astar_path) - 1} steps | Nodes Explored: {astar_explored}")
    visualize_maze(maze, astar_path, start, goal, "Static Maze - A* Path (*)")

    # 2. Dynamic Maze Modification & Replanning
    print("\n[Dynamic Event] Obstacle placed at (2, 4) blocking original route!")
    maze[2][4] = 1
    replanned_path, replanned_explored = astar_search(maze, start, goal)

    if replanned_path:
        print(f"Replanned A* Path Length: {len(replanned_path) - 1} steps | Nodes Explored: {replanned_explored}")
        print("New Path:", replanned_path)
        visualize_maze(maze, replanned_path, start, goal, "Dynamic Maze - Replanned A* Path (*)")
    else:
        print("No valid path exists after obstacle placement.")
