def naive_string_match(text, pattern):
    """
    Case-sensitive Naive String Matching algorithm.
    Returns a list of all 0-based starting indices where pattern occurs in text.
    """
    n = len(text)
    m = len(pattern)

    # Edge case: Empty pattern handling
    if m == 0:
        print("[Warning] Pattern is empty. Returning no match indices.")
        return []

    if m > n:
        return []

    matches = []

    # Slide pattern over text one character at a time
    for i in range(n - m + 1):
        match_found = True
        for j in range(m):
            # Case-sensitive character-by-character comparison
            if text[i + j] != pattern[j]:
                match_found = False
                break
        if match_found:
            matches.append(i)

    return matches


def highlight_matches(text, pattern, indices):
    """Visualizes matches inside the text."""
    if not indices:
        return "No occurrences found."
    output = []
    for idx in indices:
        snippet = text[max(0, idx - 4):min(len(text), idx + len(pattern) + 4)]
        output.append(f"  Index {idx:>2}: ...{snippet}...")
    return "\n".join(output)


if __name__ == "__main__":
    text = "Data Structures and Algorithms: Data drives Algorithms and data science."
    pattern = "Data"

    print(f"Text    : \"{text}\"")
    print(f"Pattern : \"{pattern}\" (Case-sensitive)")

    indices = naive_string_match(text, pattern)
    print(f"\nMatching starting indices: {indices}")
    print(highlight_matches(text, pattern, indices))

    # Demonstrating empty pattern handling
    print("\n--- Testing Empty Pattern ---")
    empty_res = naive_string_match(text, "")
    print("Result for empty pattern:", empty_res)
