from collections import deque


class Node:
    def __init__(self, key):
        self.key = key
        self.left = None
        self.right = None


class BinarySearchTree:
    def __init__(self):
        self.root = None

    # 1. Insert with duplicate handling
    def insert(self, key):
        if self.root is None:
            self.root = Node(key)
            print(f"[Inserted] Root node {key} created.")
            return
        self._insert_recursive(self.root, key)

    def _insert_recursive(self, node, key):
        if key == node.key:
            print(f"[Duplicate] Key {key} already exists. Duplicate ignored.")
            return
        elif key < node.key:
            if node.left is None:
                node.left = Node(key)
                print(f"[Inserted] {key} to the left of {node.key}.")
            else:
                self._insert_recursive(node.left, key)
        else:
            if node.right is None:
                node.right = Node(key)
                print(f"[Inserted] {key} to the right of {node.key}.")
            else:
                self._insert_recursive(node.right, key)

    # 2. Search
    def search(self, key):
        return self._search_recursive(self.root, key)

    def _search_recursive(self, node, key):
        if node is None:
            return None
        if key == node.key:
            return node
        elif key < node.key:
            return self._search_recursive(node.left, key)
        else:
            return self._search_recursive(node.right, key)

    # 3. Delete
    def delete(self, key):
        self.root, deleted = self._delete_recursive(self.root, key)
        if deleted:
            print(f"[Deleted] Key {key} removed from BST.")
        else:
            print(f"[Not Found] Key {key} does not exist in BST.")

    def _delete_recursive(self, node, key):
        if node is None:
            return None, False

        if key < node.key:
            node.left, deleted = self._delete_recursive(node.left, key)
            return node, deleted
        elif key > node.key:
            node.right, deleted = self._delete_recursive(node.right, key)
            return node, deleted
        else:
            # Case 1: No child or Case 2: One child
            if node.left is None:
                return node.right, True
            elif node.right is None:
                return node.left, True

            # Case 3: Two children -> Replace with inorder successor (min in right subtree)
            successor = self._min_value_node(node.right)
            node.key = successor.key
            node.right, _ = self._delete_recursive(node.right, successor.key)
            return node, True

    def _min_value_node(self, node):
        current = node
        while current.left is not None:
            current = current.left
        return current

    # 4. Traversals: Inorder, Preorder, Postorder, Level-order
    def inorder(self):
        result = []
        self._inorder_rec(self.root, result)
        return result

    def _inorder_rec(self, node, result):
        if node:
            self._inorder_rec(node.left, result)
            result.append(node.key)
            self._inorder_rec(node.right, result)

    def preorder(self):
        result = []
        self._preorder_rec(self.root, result)
        return result

    def _preorder_rec(self, node, result):
        if node:
            result.append(node.key)
            self._preorder_rec(node.left, result)
            self._preorder_rec(node.right, result)

    def postorder(self):
        result = []
        self._postorder_rec(self.root, result)
        return result

    def _postorder_rec(self, node, result):
        if node:
            self._postorder_rec(node.left, result)
            self._postorder_rec(node.right, result)
            result.append(node.key)

    def level_order(self):
        if self.root is None:
            return []
        result = []
        queue = deque([self.root])
        while queue:
            curr = queue.popleft()
            result.append(curr.key)
            if curr.left:
                queue.append(curr.left)
            if curr.right:
                queue.append(curr.right)
        return result

    # 5. Tree Depth (Height)
    def depth(self):
        return self._depth_rec(self.root)

    def _depth_rec(self, node):
        if node is None:
            return 0
        return 1 + max(self._depth_rec(node.left), self._depth_rec(node.right))

    # 6. Mirror Image (returns a mirrored copy without mutating original)
    def mirror_image(self):
        mirrored_tree = BinarySearchTree()
        mirrored_tree.root = self._mirror_rec(self.root)
        return mirrored_tree

    def _mirror_rec(self, node):
        if node is None:
            return None
        new_node = Node(node.key)
        new_node.left = self._mirror_rec(node.right)
        new_node.right = self._mirror_rec(node.left)
        return new_node

    # 7. Create a Deep Copy
    def create_copy(self):
        copied_tree = BinarySearchTree()
        copied_tree.root = self._copy_rec(self.root)
        return copied_tree

    def _copy_rec(self, node):
        if node is None:
            return None
        new_node = Node(node.key)
        new_node.left = self._copy_rec(node.left)
        new_node.right = self._copy_rec(node.right)
        return new_node

    # 8. Display Parent-Child Relationships
    def display_parent_child(self):
        if self.root is None:
            print("Tree is empty.")
            return
        print("\nParent -> Children:")
        queue = deque([self.root])
        while queue:
            curr = queue.popleft()
            left_val = curr.left.key if curr.left else "None"
            right_val = curr.right.key if curr.right else "None"
            print(f"  Parent {curr.key}: Left -> {left_val}, Right -> {right_val}")
            if curr.left:
                queue.append(curr.left)
            if curr.right:
                queue.append(curr.right)

    # 9. Display Leaf Nodes
    def get_leaf_nodes(self):
        leaves = []
        self._collect_leaves(self.root, leaves)
        return leaves

    def _collect_leaves(self, node, leaves):
        if node is None:
            return
        if node.left is None and node.right is None:
            leaves.append(node.key)
            return
        self._collect_leaves(node.left, leaves)
        self._collect_leaves(node.right, leaves)


if __name__ == "__main__":
    bst = BinarySearchTree()
    values = [50, 30, 70, 20, 40, 60, 80, 30]  # Includes duplicate 30

    print("=== Building Binary Search Tree ===")
    for val in values:
        bst.insert(val)

    print("\n=== Traversals ===")
    print("Inorder (Sorted):", bst.inorder())
    print("Preorder        :", bst.preorder())
    print("Postorder       :", bst.postorder())
    print("Level-order     :", bst.level_order())

    print("\n=== Tree Properties ===")
    print("Tree Depth      :", bst.depth())
    print("Leaf Nodes      :", bst.get_leaf_nodes())
    bst.display_parent_child()

    print("\n=== Search ===")
    target = 40
    print(f"Search {target}:", "Found" if bst.search(target) else "Not Found")

    print("\n=== Copy & Mirror Image ===")
    copy_bst = bst.create_copy()
    print("Copied Tree Inorder :", copy_bst.inorder())
    mirror_bst = bst.mirror_image()
    print("Mirrored Inorder    :", mirror_bst.inorder())

    print("\n=== Deletion ===")
    bst.delete(20)  # Leaf
    bst.delete(30)  # One/Two children
    bst.delete(50)  # Root with two children
    print("Inorder after deletions:", bst.inorder())
