"""Runs the Python solution printed in each LeetCode post against known or brute-force answers.

Usage: python3 scripts/test_leetcode_solutions.py
"""
import itertools
import posixpath
import random
import re
from collections import Counter
from pathlib import Path
from types import SimpleNamespace

POSTS = Path(__file__).resolve().parent.parent / "src/content/posts/leetcode"
rng = random.Random(7)
TESTS = {}


def test(slug):
    def add(fn):
        TESTS[slug] = fn
        return fn
    return add


def load(slug):
    text = (POSTS / f"{slug}.mdx").read_text()
    section = text.split("## What the code is really saying", 1)[1]
    scope = {}
    exec(re.search(r"```python\n(.*?)```", section, re.S)[1], scope)
    return scope


def ints(low, high, size):
    return [rng.randint(low, high) for _ in range(size)]


def word(letters, size):
    return "".join(rng.choice(letters) for _ in range(size))


def heap_tree(Node, values):
    """Tree from heap order: children of i are 2i + 1 and 2i + 2, None means no node."""
    nodes = [None if v is None else Node(v) for v in values]
    for i, node in enumerate(nodes):
        if node:
            node.left = nodes[2 * i + 1] if 2 * i + 1 < len(nodes) else None
            node.right = nodes[2 * i + 2] if 2 * i + 2 < len(nodes) else None
    return nodes[0] if nodes else None


def random_tree(levels=4, low=-9, high=9):
    values = []
    for i in range(2 ** levels - 1):
        parent = True if i == 0 else values[(i - 1) // 2] is not None
        values.append(rng.randint(low, high) if parent and (i == 0 or rng.random() < 0.7) else None)
    return values


def shape(node):
    return node and (node.val, shape(node.left), shape(node.right))


def linked(Node, values):
    head = None
    for v in reversed(values):
        node = Node(v)
        node.next = head
        head = node
    return head


def unlinked(node):
    out = []
    while node:
        out.append(node.val)
        node = node.next
        assert len(out) < 1000, "list has a cycle"
    return out


@test("container-with-most-water")
def _(m):
    for _ in range(500):
        h = ints(0, 9, rng.randint(2, 9))
        assert m["Solution"]().maxArea(h) == max(min(h[i], h[j]) * (j - i) for i in range(len(h)) for j in range(i + 1, len(h)))


@test("invert-binary-tree")
def _(m):
    flip = lambda s: s and (s[0], flip(s[2]), flip(s[1]))
    for _ in range(200):
        values = random_tree()
        assert shape(m["Solution"]().invertTree(heap_tree(m["TreeNode"], values))) == flip(shape(heap_tree(m["TreeNode"], values)))
    assert m["Solution"]().invertTree(None) is None


@test("unique-paths")
def _(m):
    ways = lambda r, c: 1 if r == 1 or c == 1 else ways(r - 1, c) + ways(r, c - 1)
    assert all(m["Solution"]().uniquePaths(r, c) == ways(r, c) for r in range(1, 7) for c in range(1, 7))
    assert m["Solution"]().uniquePaths(16, 16) == 155117520


@test("valid-anagram")
def _(m):
    for _ in range(2000):
        s, t = word("ab", rng.randint(0, 4)), word("abc", rng.randint(0, 4))
        assert m["Solution"]().isAnagram(s, t) == (sorted(s) == sorted(t))


@test("group-anagrams")
def _(m):
    out = m["Solution"]().groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"])
    assert out == [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]
    assert m["Solution"]().groupAnagrams([""]) == [[""]]


@test("encode-and-decode-strings")
def _(m):
    codec = m["Codec"]()
    for _ in range(1000):
        strs = [word("a#1,", rng.randint(0, 12)) for _ in range(rng.randint(0, 4))]
        assert codec.decode(codec.encode(strs)) == strs


@test("longest-consecutive-sequence")
def _(m):
    for _ in range(1000):
        nums = ints(-6, 8, rng.randint(0, 9))
        best = max((k for a in nums for k in range(1, 12) if all(a + d in nums for d in range(k))), default=0)
        assert m["Solution"]().longestConsecutive(nums) == best


@test("valid-palindrome")
def _(m):
    for _ in range(3000):
        s = word("aA1,", rng.randint(1, 7))
        clean = [c.lower() for c in s if c.isalnum()]
        assert m["Solution"]().isPalindrome(s) == (clean == clean[::-1])
    assert m["Solution"]().isPalindrome("A man, a plan, a canal: Panama")


@test("best-time-to-buy-and-sell-stock")
def _(m):
    for _ in range(1000):
        p = ints(0, 9, rng.randint(1, 8))
        assert m["Solution"]().maxProfit(p) == max([0] + [b - a for a, b in itertools.combinations(p, 2)])


@test("longest-repeating-character-replacement")
def _(m):
    for _ in range(2000):
        s, k = word("ABC", rng.randint(1, 9)), rng.randint(0, 3)
        best = max(j - i for i in range(len(s)) for j in range(i + 1, len(s) + 1) if j - i - max(Counter(s[i:j]).values()) <= k)
        assert m["Solution"]().characterReplacement(s, k) == best


@test("minimum-window-substring")
def _(m):
    for _ in range(3000):
        s, t = word("ABC", rng.randint(1, 9)), word("ABC", rng.randint(1, 4))
        good = [s[i:j] for i in range(len(s)) for j in range(i + 1, len(s) + 1) if not Counter(t) - Counter(s[i:j])]
        out = m["Solution"]().minWindow(s, t)
        assert (out in good and len(out) == min(map(len, good))) if good else out == ""


def rotated():
    nums = sorted(rng.sample(range(-20, 20), rng.randint(1, 9)))
    k = rng.randrange(len(nums))
    return nums[k:] + nums[:k]


@test("find-minimum-in-rotated-sorted-array")
def _(m):
    for _ in range(1000):
        nums = rotated()
        assert m["Solution"]().findMin(nums) == min(nums)


@test("search-in-rotated-sorted-array")
def _(m):
    for _ in range(3000):
        nums, t = rotated(), rng.randint(-21, 21)
        assert m["Solution"]().search(nums, t) == (nums.index(t) if t in nums else -1)


@test("merge-two-sorted-lists")
def _(m):
    for _ in range(500):
        a, b = sorted(ints(0, 9, rng.randint(0, 5))), sorted(ints(0, 9, rng.randint(0, 5)))
        out = m["Solution"]().mergeTwoLists(linked(m["ListNode"], a), linked(m["ListNode"], b))
        assert unlinked(out) == sorted(a + b)


@test("reorder-list")
def _(m):
    for n in range(0, 12):
        head = linked(m["ListNode"], list(range(n)))
        m["Solution"]().reorderList(head)
        rest, want = list(range(n)), []
        while rest:
            want.append(rest.pop(0))
            if rest:
                want.append(rest.pop())
        assert unlinked(head) == want


@test("remove-nth-node-from-end-of-list")
def _(m):
    for size in range(1, 8):
        for n in range(1, size + 1):
            want = list(range(size))
            del want[-n]
            assert unlinked(m["Solution"]().removeNthFromEnd(linked(m["ListNode"], range(size)), n)) == want


@test("merge-k-sorted-lists")
def _(m):
    for _ in range(500):
        lists = [sorted(ints(0, 5, rng.randint(0, 4))) for _ in range(rng.randint(0, 5))]
        out = m["Solution"]().mergeKLists([linked(m["ListNode"], x) for x in lists])
        assert unlinked(out) == sorted(sum(lists, []))


@test("same-tree")
def _(m):
    for _ in range(3000):
        a, b = random_tree(2, 0, 1), random_tree(2, 0, 1)
        p, q = heap_tree(m["TreeNode"], a), heap_tree(m["TreeNode"], b)
        assert m["Solution"]().isSameTree(p, q) == (shape(p) == shape(q))


@test("subtree-of-another-tree")
def _(m):
    def every(node):
        return [] if not node else [shape(node)] + every(node.left) + every(node.right)
    for _ in range(3000):
        root, sub = (heap_tree(m["TreeNode"], random_tree(n, 0, 1)) for n in (4, 2))
        assert m["Solution"]().isSubtree(root, sub) == (shape(sub) in every(root))


def random_bst(Node, values):
    root = None
    for v in values:
        if not root:
            root = Node(v)
            continue
        node = root
        while True:
            side = "left" if v < node.val else "right"
            if not getattr(node, side):
                setattr(node, side, Node(v))
                break
            node = getattr(node, side)
    return root


@test("lowest-common-ancestor-of-a-binary-search-tree")
def _(m):
    def path(node, v):
        return [node.val] if node.val == v else [node.val] + path(node.left if v < node.val else node.right, v)
    for _ in range(1000):
        values = rng.sample(range(50), rng.randint(2, 12))
        root = random_bst(m["TreeNode"], values)
        p, q = rng.sample(values, 2)
        want = [a for a, b in zip(path(root, p), path(root, q)) if a == b][-1]
        assert m["Solution"]().lowestCommonAncestor(root, m["TreeNode"](p), m["TreeNode"](q)).val == want


def levels_of(root):
    out, level = [], [root] if root else []
    while level:
        out.append([n.val for n in level])
        level = [c for n in level for c in (n.left, n.right) if c]
    return out


@test("binary-tree-level-order-traversal")
def _(m):
    for _ in range(300):
        root = heap_tree(m["TreeNode"], random_tree())
        assert m["Solution"]().levelOrder(root) == levels_of(root)
    assert m["Solution"]().levelOrder(None) == []


def inorder(node):
    return inorder(node.left) + [node.val] + inorder(node.right) if node else []


def preorder(node):
    return [node.val] + preorder(node.left) + preorder(node.right) if node else []


@test("validate-binary-search-tree")
def _(m):
    seen = Counter()
    for _ in range(4000):
        root = heap_tree(m["TreeNode"], random_tree(3, 0, 6))
        vals = inorder(root)
        want = all(a < b for a, b in zip(vals, vals[1:]))
        seen[want] += 1
        assert m["Solution"]().isValidBST(root) == want
    assert seen[True] > 50
    assert m["Solution"]().isValidBST(random_bst(m["TreeNode"], rng.sample(range(99), 30)))


@test("construct-binary-tree-from-preorder-and-inorder-traversal")
def _(m):
    for _ in range(500):
        size = rng.randint(1, 9)
        root = random_bst(m["TreeNode"], rng.sample(range(50), size))
        assert shape(m["Solution"]().buildTree(preorder(root), inorder(root))) == shape(root)


@test("binary-tree-maximum-path-sum")
def _(m):
    def down(n):
        return [] if not n else [n.val] + [n.val + d for c in (n.left, n.right) for d in down(c)]
    def paths(n):
        if not n:
            return []
        a, b = down(n.left), down(n.right)
        return down(n) + [n.val + x + y for x in a for y in b] + paths(n.left) + paths(n.right)
    for _ in range(500):
        root = heap_tree(m["TreeNode"], random_tree())
        assert m["Solution"]().maxPathSum(root) == max(paths(root))


@test("serialize-and-deserialize-binary-tree")
def _(m):
    for _ in range(300):
        root = heap_tree(m["TreeNode"], random_tree())
        assert shape(m["Codec"]().deserialize(m["Codec"]().serialize(root))) == shape(root)
    assert m["Codec"]().deserialize(m["Codec"]().serialize(None)) is None


@test("implement-trie-prefix-tree")
def _(m):
    for _ in range(300):
        trie, words = m["Trie"](), [word("ab", rng.randint(1, 4)) for _ in range(5)]
        for w in words:
            trie.insert(w)
        for _ in range(10):
            q = word("ab", rng.randint(1, 4))
            assert trie.search(q) == (q in words)
            assert trie.startsWith(q) == any(w.startswith(q) for w in words)


@test("design-add-and-search-words-data-structure")
def _(m):
    for _ in range(300):
        trie, words = m["WordDictionary"](), [word("ab", rng.randint(1, 4)) for _ in range(4)]
        for w in words:
            trie.addWord(w)
        for _ in range(10):
            q = word("ab.", rng.randint(1, 4))
            assert trie.search(q) == any(re.fullmatch(q, w) for w in words)


def spells(board, w):
    def go(r, c, i, used):
        if not (0 <= r < len(board) and 0 <= c < len(board[0])) or (r, c) in used or board[r][c] != w[i]:
            return False
        return i == len(w) - 1 or any(go(r + a, c + b, i + 1, used | {(r, c)}) for a, b in ((0, 1), (1, 0), (0, -1), (-1, 0)))
    return any(go(r, c, 0, frozenset()) for r in range(len(board)) for c in range(len(board[0])))


@test("word-search-ii")
def _(m):
    for _ in range(400):
        board = [list(word("abc", 3)) for _ in range(rng.randint(1, 3))]
        words = list({word("abc", rng.randint(1, 5)) for _ in range(6)})
        want = sorted(w for w in words if spells(board, w))
        assert sorted(m["Solution"]().findWords([r[:] for r in board], words)) == want
    assert sorted(m["Solution"]().findWords([list("oat"), list("eth"), list("rae")], ["eat", "oath", "tea", "rain"])) == ["eat", "oath"]


@test("find-median-from-data-stream")
def _(m):
    from statistics import median
    for _ in range(200):
        finder, seen = m["MedianFinder"](), []
        for x in ints(-9, 9, 12):
            finder.addNum(x)
            seen.append(x)
            assert finder.findMedian() == median(seen)


def sums_to(cands, target, start=0):
    if target == 0:
        return [[]]
    return [[cands[i]] + rest for i in range(start, len(cands)) if cands[i] <= target for rest in sums_to(cands, target - cands[i], i)]


@test("combination-sum")
def _(m):
    for _ in range(300):
        cands, target = sorted(rng.sample(range(2, 10), rng.randint(1, 5))), rng.randint(1, 14)
        assert sorted(m["Solution"]().combinationSum(cands[::-1], target)) == sorted(sums_to(cands, target))


@test("word-search")
def _(m):
    for _ in range(2000):
        board = [list(word("ab", 3)) for _ in range(rng.randint(1, 3))]
        w = word("ab", rng.randint(1, 6))
        assert m["Solution"]().exist([r[:] for r in board], w) == spells(board, w)


@test("clone-graph")
def _(m):
    Node = m["Node"]
    for _ in range(200):
        nodes = [Node(i) for i in range(rng.randint(1, 7))]
        for i in range(1, len(nodes)):
            for j in {rng.randrange(i) for _ in range(2)}:
                nodes[i].neighbors.append(nodes[j])
                nodes[j].neighbors.append(nodes[i])
        copy, seen, stack = m["Solution"]().cloneGraph(nodes[0]), {}, []
        stack.append(copy)
        while stack:
            c = stack.pop()
            if c.val in seen:
                assert seen[c.val] is c
                continue
            seen[c.val] = c
            assert c not in nodes and [x.val for x in c.neighbors] == [x.val for x in nodes[c.val].neighbors]
            stack.extend(c.neighbors)
        assert len(seen) == len(nodes)
    assert m["Solution"]().cloneGraph(None) is None


@test("pacific-atlantic-water-flow")
def _(m):
    def down(h, r, c):
        seen, stack = {(r, c)}, [(r, c)]
        while stack:
            r, c = stack.pop()
            for y, x in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if 0 <= y < len(h) and 0 <= x < len(h[0]) and (y, x) not in seen and h[y][x] <= h[r][c]:
                    seen.add((y, x))
                    stack.append((y, x))
        return seen
    for _ in range(300):
        R, C = rng.randint(1, 4), rng.randint(1, 4)
        h = [ints(0, 5, C) for _ in range(R)]
        want = [[r, c] for r in range(R) for c in range(C) if any(y == 0 or x == 0 for y, x in down(h, r, c)) and any(y == R - 1 or x == C - 1 for y, x in down(h, r, c))]
        assert sorted(m["Solution"]().pacificAtlantic(h)) == want


def order_exists(n, pairs):
    left, done = set(range(n)), set()
    while True:
        free = {c for c in left if all(b in done for a, b in pairs if a == c)}
        if not free:
            return not left
        left -= free
        done |= free


@test("course-schedule")
def _(m):
    for _ in range(1000):
        n = rng.randint(1, 5)
        pairs = [[rng.randrange(n), rng.randrange(n)] for _ in range(rng.randint(0, 5))]
        assert m["Solution"]().canFinish(n, pairs) == order_exists(n, pairs)


def group_count(n, edges):
    label = list(range(n))
    for _ in range(n):
        for a, b in edges:
            label[a] = label[b] = min(label[a], label[b])
    return len(set(label))


def random_edges(n):
    pairs = list(itertools.combinations(range(n), 2))
    return [list(e) for e in rng.sample(pairs, rng.randint(0, min(len(pairs), n + 1)))]


@test("graph-valid-tree")
def _(m):
    for _ in range(3000):
        n = rng.randint(1, 5)
        edges = random_edges(n)
        assert m["Solution"]().validTree(n, edges) == (len(edges) == n - 1 and group_count(n, edges) == 1)


@test("number-of-connected-components-in-an-undirected-graph")
def _(m):
    for _ in range(1000):
        n = rng.randint(1, 8)
        edges = random_edges(n)
        assert m["Solution"]().countComponents(n, edges) == group_count(n, edges)


@test("alien-dictionary")
def _(m):
    seen = Counter()
    for _ in range(2000):
        words = [word("abcd", rng.randint(1, 3)) for _ in range(rng.randint(1, 4))]
        if rng.random() < 0.5:
            words.sort()
        letters = sorted(set("".join(words)))
        good = {"".join(p) for p in itertools.permutations(letters) if words == sorted(words, key=lambda w: [p.index(c) for c in w])}
        out = m["Solution"]().alienOrder(words)
        seen[bool(good)] += 1
        assert out in good if good else out == ""
    assert min(seen.values()) > 100


@test("house-robber")
def _(m):
    for _ in range(1000):
        nums = ints(0, 9, rng.randint(1, 8))
        plans = (s for k in range(len(nums) + 1) for s in itertools.combinations(range(len(nums)), k) if all(b - a > 1 for a, b in zip(s, s[1:])))
        assert m["Solution"]().rob(nums) == max(sum(nums[i] for i in s) for s in plans)


@test("house-robber-ii")
def _(m):
    for _ in range(1000):
        nums = ints(0, 9, rng.randint(1, 8))
        n = len(nums)
        plans = (s for k in range(n + 1) for s in itertools.combinations(range(n), k) if all(b - a > 1 for a, b in zip(s, s[1:])) and not (n > 1 and s and s[0] == 0 and s[-1] == n - 1))
        assert m["Solution"]().rob(nums) == max(sum(nums[i] for i in s) for s in plans)


def pieces(s):
    return [s[i:j] for i in range(len(s)) for j in range(i + 1, len(s) + 1)]


@test("longest-palindromic-substring")
def _(m):
    for _ in range(1000):
        s = word("abc", rng.randint(1, 9))
        out = m["Solution"]().longestPalindrome(s)
        assert out in s and out == out[::-1] and len(out) == max(len(p) for p in pieces(s) if p == p[::-1])


@test("palindromic-substrings")
def _(m):
    for _ in range(1000):
        s = word("ab", rng.randint(1, 9))
        assert m["Solution"]().countSubstrings(s) == sum(p == p[::-1] for p in pieces(s))


@test("decode-ways")
def _(m):
    ways = lambda s: 1 if not s else 0 if s[0] == "0" else ways(s[1:]) + (ways(s[2:]) if len(s) > 1 and int(s[:2]) <= 26 else 0)
    for _ in range(2000):
        s = word("01236", rng.randint(1, 8))
        assert m["Solution"]().numDecodings(s) == ways(s), s


@test("coin-change")
def _(m):
    for _ in range(300):
        coins, amount = rng.sample(range(1, 9), rng.randint(1, 3)), rng.randint(0, 14)
        found = sums_to(sorted(coins), amount)
        assert m["Solution"]().coinChange(coins, amount) == (min(map(len, found)) if found else -1)


@test("maximum-product-subarray")
def _(m):
    from math import prod
    for _ in range(2000):
        nums = ints(-4, 4, rng.randint(1, 7))
        assert m["Solution"]().maxProduct(nums) == max(prod(p) for p in pieces(nums))


@test("word-break")
def _(m):
    for _ in range(2000):
        words = [word("ab", rng.randint(1, 3)) for _ in range(rng.randint(1, 3))]
        s = word("ab", rng.randint(1, 8))
        assert m["Solution"]().wordBreak(s, words) == bool(re.fullmatch("(" + "|".join(words) + ")+", s))


@test("longest-increasing-subsequence")
def _(m):
    for _ in range(500):
        nums = ints(-5, 5, rng.randint(1, 8))
        best = max(k for k in range(1, 9) for c in itertools.combinations(nums, k) if all(a < b for a, b in zip(c, c[1:])))
        assert m["Solution"]().lengthOfLIS(nums) == best


@test("combination-sum-iv")
def _(m):
    ways = lambda nums, t: 1 if t == 0 else sum(ways(nums, t - n) for n in nums if n <= t)
    for _ in range(300):
        nums, t = rng.sample(range(1, 8), rng.randint(1, 4)), rng.randint(1, 10)
        assert m["Solution"]().combinationSum4(nums, t) == ways(nums, t)


def subsequences(s):
    return {"".join(c) for k in range(len(s) + 1) for c in itertools.combinations(s, k)}


@test("longest-common-subsequence")
def _(m):
    for _ in range(500):
        a, b = word("abc", rng.randint(1, 7)), word("abc", rng.randint(1, 7))
        assert m["Solution"]().longestCommonSubsequence(a, b) == max(map(len, subsequences(a) & subsequences(b)))


@test("jump-game")
def _(m):
    can = lambda n, i=0: i >= len(n) - 1 or any(can(n, i + s) for s in range(1, n[i] + 1))
    for _ in range(1000):
        nums = ints(0, 3, rng.randint(1, 7))
        assert m["Solution"]().canJump(nums) == can(nums)


def random_spans(size, top=12):
    return [sorted(rng.sample(range(top), 2)) for _ in range(size)]


def clash(a, b):
    return a[0] < b[1] and b[0] < a[1]


@test("insert-interval")
def _(m):
    for _ in range(1000):
        cuts = sorted(rng.sample(range(20), 2 * rng.randint(0, 5)))
        have = [cuts[i:i + 2] for i in range(0, len(cuts), 2)]
        new = sorted(ints(0, 20, 2))
        half = {p for a, b in have + [new] for p in range(2 * a, 2 * b + 1)}
        want = []
        for p in sorted(half):
            if want and p == want[-1][1] + 1:
                want[-1][1] = p
            else:
                want.append([p, p])
        assert m["Solution"]().insert([i[:] for i in have], new[:]) == [[a // 2, b // 2] for a, b in want]


@test("non-overlapping-intervals")
def _(m):
    for _ in range(500):
        have = random_spans(rng.randint(1, 6))
        best = max(k for k in range(1, len(have) + 1) for c in itertools.combinations(have, k) if not any(clash(a, b) for a, b in itertools.combinations(c, 2)))
        assert m["Solution"]().eraseOverlapIntervals(have) == len(have) - best


@test("meeting-rooms")
def _(m):
    for _ in range(1000):
        have = random_spans(rng.randint(0, 4), 16)
        assert m["Solution"]().canAttendMeetings(have) == (not any(clash(a, b) for a, b in itertools.combinations(have, 2)))


@test("meeting-rooms-ii")
def _(m):
    for _ in range(500):
        have = random_spans(rng.randint(1, 8))
        assert m["Solution"]().minMeetingRooms(have) == max(sum(a <= t < b for a, b in have) for t in range(12))


@test("rotate-image")
def _(m):
    for _ in range(100):
        n = rng.randint(1, 6)
        grid = [ints(0, 99, n) for _ in range(n)]
        want = [list(r) for r in zip(*grid[::-1])]
        m["Solution"]().rotate(grid)
        assert grid == want


@test("spiral-matrix")
def _(m):
    def peel(g):
        return list(g[0]) + peel(list(zip(*g[1:]))[::-1]) if g else []
    for _ in range(300):
        cols = rng.randint(1, 5)
        grid = [ints(0, 99, cols) for _ in range(rng.randint(1, 5))]
        assert m["Solution"]().spiralOrder(grid) == peel(grid)


@test("set-matrix-zeroes")
def _(m):
    for _ in range(1000):
        cols = rng.randint(1, 4)
        grid = [ints(0, 5, cols) for _ in range(rng.randint(1, 4))]
        want = [[0 if 0 in row or any(r[c] == 0 for r in grid) else row[c] for c in range(cols)] for row in grid]
        m["Solution"]().setZeroes(grid)
        assert grid == want


@test("number-of-1-bits")
def _(m):
    for n in list(range(300)) + ints(0, 2 ** 32 - 1, 300):
        assert m["Solution"]().hammingWeight(n) == bin(n).count("1")


@test("counting-bits")
def _(m):
    for n in range(100):
        assert m["Solution"]().countBits(n) == [bin(i).count("1") for i in range(n + 1)]


@test("reverse-bits")
def _(m):
    for n in [0, 1, 2 ** 32 - 1] + ints(0, 2 ** 32 - 1, 300):
        assert m["Solution"]().reverseBits(n) == int(f"{n:032b}"[::-1], 2)


@test("sum-of-two-integers")
def _(m):
    for a, b in [(-1, 1), (-2, -3), (0, 0), (2 ** 30, 2 ** 30 - 1), (-2 ** 31, 0)] + [ints(-2 ** 30, 2 ** 30 - 1, 2) for _ in range(500)]:
        assert m["Solution"]().getSum(a, b) == a + b


@test("valid-sudoku")
def _(m):
    seen = Counter()
    for _ in range(1000):
        board = [["."] * 9 for _ in range(9)]
        for _ in range(rng.randint(0, 14)):
            board[rng.randrange(9)][rng.randrange(9)] = str(rng.randint(1, 9))
        units = board + [list(c) for c in zip(*board)] + [[board[r + y][c + x] for y in range(3) for x in range(3)] for r in (0, 3, 6) for c in (0, 3, 6)]
        want = all(max(Counter(d for d in u if d != ".").values(), default=1) == 1 for u in units)
        seen[want] += 1
        assert m["Solution"]().isValidSudoku(board) == want
    assert min(seen.values()) > 50


@test("two-sum-ii-input-array-is-sorted")
def _(m):
    for _ in range(1000):
        nums = sorted(ints(-9, 9, rng.randint(2, 8)))
        a, b = sorted(rng.sample(range(len(nums)), 2))
        i, j = m["Solution"]().twoSum(nums, nums[a] + nums[b])
        assert i < j and nums[i - 1] + nums[j - 1] == nums[a] + nums[b]


@test("trapping-rain-water")
def _(m):
    for _ in range(1000):
        h = ints(0, 6, rng.randint(1, 10))
        assert m["Solution"]().trap(h) == sum(min(max(h[:i + 1]), max(h[i:])) - x for i, x in enumerate(h))
    assert m["Solution"]().trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]) == 6


@test("permutation-in-string")
def _(m):
    for _ in range(2000):
        a, b = word("abc", rng.randint(1, 4)), word("abcd", rng.randint(1, 8))
        assert m["Solution"]().checkInclusion(a, b) == any(sorted(p) == sorted(a) for p in pieces(b))


@test("sliding-window-maximum")
def _(m):
    for _ in range(1000):
        nums = ints(-9, 9, rng.randint(1, 10))
        k = rng.randint(1, len(nums))
        assert m["Solution"]().maxSlidingWindow(nums, k) == [max(nums[i:i + k]) for i in range(len(nums) - k + 1)]


@test("min-stack")
def _(m):
    for _ in range(200):
        stack, plain = m["MinStack"](), []
        for _ in range(30):
            if plain and rng.random() < 0.45:
                stack.pop()
                plain.pop()
            else:
                plain.append(rng.randint(-5, 5))
                stack.push(plain[-1])
            if plain:
                assert (stack.top(), stack.getMin()) == (plain[-1], min(plain))


@test("evaluate-reverse-polish-notation")
def _(m):
    def expr(depth):
        if depth == 0 or rng.random() < 0.3:
            n = rng.randint(-9, 9)
            return [str(n)], n
        (a, x), (b, y), op = expr(depth - 1), expr(depth - 1), rng.choice("+-*/")
        if op == "/" and y == 0:
            op = "+"
        value = {"+": x + y, "-": x - y, "*": x * y}.get(op)
        if op == "/":
            value = abs(x) // abs(y) * (1 if (x < 0) == (y < 0) else -1)
        return a + b + [op], value
    for _ in range(1000):
        tokens, want = expr(3)
        assert m["Solution"]().evalRPN(tokens) == want, tokens


@test("daily-temperatures")
def _(m):
    for _ in range(500):
        t = ints(30, 40, rng.randint(1, 10))
        assert m["Solution"]().dailyTemperatures(t) == [next((j - i for j in range(i + 1, len(t)) if t[j] > t[i]), 0) for i in range(len(t))]


@test("car-fleet")
def _(m):
    from fractions import Fraction
    for _ in range(1000):
        n = rng.randint(1, 6)
        pos, speed = rng.sample(range(12), n), ints(1, 5, n)
        arrive = {}
        for p, s in sorted(zip(pos, speed), reverse=True):
            arrive[p] = max([Fraction(12 - p, s)] + list(arrive.values()))
        assert m["Solution"]().carFleet(12, pos, speed) == len(set(arrive.values()))


@test("largest-rectangle-in-histogram")
def _(m):
    for _ in range(1000):
        h = ints(0, 6, rng.randint(1, 9))
        assert m["Solution"]().largestRectangleArea(h) == max(min(p) * len(p) for p in pieces(h))


@test("search-a-2d-matrix")
def _(m):
    for _ in range(500):
        rows, cols = rng.randint(1, 4), rng.randint(1, 4)
        flat = sorted(rng.sample(range(40), rows * cols))
        t = rng.randrange(40)
        assert m["Solution"]().searchMatrix([flat[i * cols:(i + 1) * cols] for i in range(rows)], t) == (t in flat)


@test("koko-eating-bananas")
def _(m):
    for _ in range(500):
        piles = ints(1, 20, rng.randint(1, 5))
        h = rng.randint(len(piles), 30)
        want = next(k for k in range(1, 21) if sum(-(-p // k) for p in piles) <= h)
        assert m["Solution"]().minEatingSpeed(piles, h) == want


@test("time-based-key-value-store")
def _(m):
    for _ in range(200):
        store, log, now = m["TimeMap"](), [], 0
        for _ in range(12):
            now += rng.randint(1, 3)
            log.append((rng.choice("ab"), word("xyz", 2), now))
            store.set(*log[-1])
            key, t = rng.choice("abc"), rng.randint(0, now + 2)
            assert store.get(key, t) == next((v for k, v, s in reversed(log) if k == key and s <= t), "")


@test("median-of-two-sorted-arrays")
def _(m):
    from statistics import median
    for _ in range(3000):
        a, b = sorted(ints(-9, 9, rng.randint(0, 6))), sorted(ints(-9, 9, rng.randint(0, 6)))
        if a or b:
            assert m["Solution"]().findMedianSortedArrays(a, b) == median(a + b)


@test("copy-list-with-random-pointer")
def _(m):
    assert m["Solution"]().copyRandomList(None) is None
    for _ in range(200):
        nodes = [m["Node"](v) for v in ints(0, 3, rng.randint(1, 6))]
        for a, b in zip(nodes, nodes[1:]):
            a.next = b
        for n in nodes:
            n.random = rng.choice(nodes + [None])
        head = m["Solution"]().copyRandomList(nodes[0])
        copies = []
        while head:
            copies.append(head)
            head = head.next
        assert [c.val for c in copies] == [n.val for n in nodes] and not set(copies) & set(nodes)
        for n, c in zip(nodes, copies):
            assert c.random is (copies[nodes.index(n.random)] if n.random else None)


@test("add-two-numbers")
def _(m):
    for _ in range(500):
        a, b = rng.randrange(10 ** rng.randint(1, 5)), rng.randrange(10 ** rng.randint(1, 5))
        digits = lambda n: linked(m["ListNode"], [int(d) for d in str(n)[::-1]])
        assert unlinked(m["Solution"]().addTwoNumbers(digits(a), digits(b))) == [int(d) for d in str(a + b)[::-1]]


@test("find-the-duplicate-number")
def _(m):
    for _ in range(1000):
        n = rng.randint(1, 8)
        dup = rng.randint(1, n)
        times = rng.randint(2, n + 1)
        nums = [dup] * times + rng.sample([x for x in range(1, n + 1) if x != dup], n + 1 - times)
        rng.shuffle(nums)
        assert m["Solution"]().findDuplicate(nums[:]) == dup


@test("lru-cache")
def _(m):
    from collections import OrderedDict
    for _ in range(300):
        cap = rng.randint(1, 4)
        cache, plain = m["LRUCache"](cap), OrderedDict()
        for _ in range(40):
            k = rng.randint(1, 6)
            if rng.random() < 0.5:
                if k in plain:
                    plain.move_to_end(k)
                assert cache.get(k) == plain.get(k, -1)
            else:
                v = rng.randint(1, 99)
                cache.put(k, v)
                plain[k] = v
                plain.move_to_end(k)
                if len(plain) > cap:
                    plain.popitem(last=False)


@test("reverse-nodes-in-k-group")
def _(m):
    for n in range(1, 12):
        for k in range(1, n + 1):
            v = list(range(n))
            want = [x for i in range(0, n, k) for x in (v[i:i + k][::-1] if i + k <= n else v[i:])]
            assert unlinked(m["Solution"]().reverseKGroup(linked(m["ListNode"], v), k)) == want


def nodes_of(root):
    return [root] + nodes_of(root.left) + nodes_of(root.right) if root else []


def height_of(root):
    return 1 + max(height_of(root.left), height_of(root.right)) if root else 0


@test("diameter-of-binary-tree")
def _(m):
    for _ in range(300):
        root = heap_tree(m["TreeNode"], random_tree())
        assert m["Solution"]().diameterOfBinaryTree(root) == max(height_of(n.left) + height_of(n.right) for n in nodes_of(root))


@test("balanced-binary-tree")
def _(m):
    seen = Counter()
    for _ in range(500):
        root = heap_tree(m["TreeNode"], random_tree())
        want = all(abs(height_of(n.left) - height_of(n.right)) <= 1 for n in nodes_of(root))
        seen[want] += 1
        assert m["Solution"]().isBalanced(root) == want
    assert min(seen.values()) > 50 and m["Solution"]().isBalanced(None)


@test("binary-tree-right-side-view")
def _(m):
    assert m["Solution"]().rightSideView(None) == []
    for _ in range(300):
        root = heap_tree(m["TreeNode"], random_tree())
        assert m["Solution"]().rightSideView(root) == [level[-1] for level in levels_of(root)]


@test("count-good-nodes-in-binary-tree")
def _(m):
    for _ in range(300):
        values = random_tree()
        want = 0
        for i, v in enumerate(values):
            up, j = [], i
            while j:
                j = (j - 1) // 2
                up.append(values[j])
            want += v is not None and all(u <= v for u in up)
        assert m["Solution"]().goodNodes(heap_tree(m["TreeNode"], values)) == want


@test("kth-largest-element-in-a-stream")
def _(m):
    for _ in range(200):
        k = rng.randint(1, 4)
        nums = ints(-9, 9, rng.randint(k - 1, 6) if k <= 6 else k)
        best = m["KthLargest"](k, nums)
        for v in ints(-9, 9, 10):
            nums = nums + [v]
            assert best.add(v) == sorted(nums)[-k]


@test("last-stone-weight")
def _(m):
    for _ in range(300):
        s = ints(1, 12, rng.randint(1, 8))
        left = s[:]
        while len(left) > 1:
            left.sort()
            left.append(left.pop() - left.pop())
        assert m["Solution"]().lastStoneWeight(s) == left[0]


@test("k-closest-points-to-origin")
def _(m):
    dist = lambda p: p[0] ** 2 + p[1] ** 2
    for _ in range(300):
        pts = [ints(-9, 9, 2) for _ in range(rng.randint(1, 8))]
        k = rng.randint(1, len(pts))
        out = m["Solution"]().kClosest(pts, k)
        assert all(p in pts for p in out) and sorted(map(dist, out)) == sorted(map(dist, pts))[:k]


@test("kth-largest-element-in-an-array")
def _(m):
    for _ in range(500):
        nums = ints(-5, 5, rng.randint(1, 10))
        k = rng.randint(1, len(nums))
        assert m["Solution"]().findKthLargest(nums[:], k) == sorted(nums)[-k]


@test("task-scheduler")
def _(m):
    def shortest(tasks, n):
        seen, level, time = set(), {(tuple(sorted(Counter(tasks).items())), ())}, 0
        while True:
            nxt = set()
            for left, recent in level:
                if not any(c for _, c in left):
                    return time
                nxt.add((left, (recent + ("",))[-n:] if n else ()))
                for i, (t, c) in enumerate(left):
                    if c and t not in recent:
                        nxt.add((left[:i] + ((t, c - 1),) + left[i + 1:], (recent + (t,))[-n:] if n else ()))
            level = nxt - seen
            seen |= nxt
            time += 1
    for _ in range(120):
        tasks, n = word("ABC", rng.randint(1, 6)), rng.randint(0, 3)
        assert m["Solution"]().leastInterval(list(tasks), n) == shortest(tasks, n), (tasks, n)


@test("design-twitter")
def _(m):
    for _ in range(100):
        net, log, fans = m["Twitter"](), [], {u: set() for u in range(4)}
        for i in range(60):
            a, b, what = rng.randrange(4), rng.randrange(4), rng.random()
            if what < 0.6:
                net.postTweet(a, i)
                log.append((a, i))
            elif a != b and what < 0.8:
                net.follow(a, b)
                fans[a].add(b)
            elif a != b:
                net.unfollow(a, b)
                fans[a].discard(b)
            assert net.getNewsFeed(a) == [t for u, t in reversed(log) if u == a or u in fans[a]][:10]


@test("subsets-ii")
def _(m):
    for _ in range(300):
        nums = ints(0, 3, rng.randint(0, 6))
        want = {tuple(sorted(c)) for k in range(len(nums) + 1) for c in itertools.combinations(nums, k)}
        assert sorted(map(tuple, m["Solution"]().subsetsWithDup(nums))) == sorted(want)


@test("combination-sum-ii")
def _(m):
    for _ in range(500):
        nums, t = ints(1, 6, rng.randint(1, 7)), rng.randint(1, 12)
        want = {tuple(sorted(c)) for k in range(1, len(nums) + 1) for c in itertools.combinations(nums, k) if sum(c) == t}
        assert sorted(map(tuple, m["Solution"]().combinationSum2(nums, t))) == sorted(want)


@test("palindrome-partitioning")
def _(m):
    def splits(s):
        return [[]] if not s else [[s[:i]] + rest for i in range(1, len(s) + 1) for rest in splits(s[i:])]
    for _ in range(200):
        s = word("ab", rng.randint(1, 7))
        assert sorted(m["Solution"]().partition(s)) == sorted(p for p in splits(s) if all(x == x[::-1] for x in p))


@test("letter-combinations-of-a-phone-number")
def _(m):
    assert m["Solution"]().letterCombinations("") == []
    for _ in range(50):
        d = word("23456789", rng.randint(1, 4))
        assert sorted(m["Solution"]().letterCombinations(d)) == sorted("".join(p) for p in itertools.product(*(m["KEYS"][x] for x in d)))
    assert "".join(m["KEYS"].values()) == "abcdefghijklmnopqrstuvwxyz"


@test("n-queens")
def _(m):
    for n in range(1, 8):
        want = [p for p in itertools.permutations(range(n)) if all(abs(p[i] - p[j]) != j - i for i in range(n) for j in range(i + 1, n))]
        assert sorted(tuple(row.index("Q") for row in b) for b in m["Solution"]().solveNQueens(n)) == want


def regions(cells):
    left, out = set(cells), []
    while left:
        stack, group = [left.pop()], []
        while stack:
            r, c = stack.pop()
            group.append((r, c))
            for p in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if p in left:
                    left.remove(p)
                    stack.append(p)
        out.append(group)
    return out


def random_grid(values, low=1, high=5):
    cols = rng.randint(low, high)
    return [[rng.choice(values) for _ in range(cols)] for _ in range(rng.randint(low, high))]


def cells_with(grid, *values):
    return [(r, c) for r, row in enumerate(grid) for c, v in enumerate(row) if v in values]


@test("max-area-of-island")
def _(m):
    for _ in range(500):
        grid = random_grid([0, 1])
        want = max(map(len, regions(cells_with(grid, 1))), default=0)
        assert m["Solution"]().maxAreaOfIsland(grid) == want


@test("surrounded-regions")
def _(m):
    for _ in range(500):
        grid = random_grid("XXO", 1, 6)
        R, C = len(grid), len(grid[0])
        want = [row[:] for row in grid]
        for group in regions(cells_with(grid, "O")):
            if not any(r in (0, R - 1) or c in (0, C - 1) for r, c in group):
                for r, c in group:
                    want[r][c] = "X"
        m["Solution"]().solve(grid)
        assert grid == want


def steps_from(grid, sources, walls):
    """Shortest distances by repeated relaxation."""
    dist = {p: 0 for p in sources}
    for _ in range(len(grid) * len(grid[0])):
        for r, row in enumerate(grid):
            for c, v in enumerate(row):
                if v not in walls:
                    near = [dist[p] + 1 for p in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)) if p in dist]
                    if near and min(near) < dist.get((r, c), 999):
                        dist[r, c] = min(near)
    return dist


@test("rotting-oranges")
def _(m):
    for _ in range(500):
        grid = random_grid([0, 1, 1, 1, 2], 1, 4)
        dist = steps_from(grid, cells_with(grid, 2), {0})
        want = max((dist.get(p, 999) for p in cells_with(grid, 1)), default=0)
        assert m["Solution"]().orangesRotting(grid) == (-1 if want == 999 else want)


@test("walls-and-gates")
def _(m):
    for _ in range(500):
        grid = random_grid([-1, 0, m["INF"], m["INF"], m["INF"]])
        dist = steps_from(grid, cells_with(grid, 0), {-1})
        want = [[v if v == -1 else dist.get((r, c), m["INF"]) for c, v in enumerate(row)] for r, row in enumerate(grid)]
        m["Solution"]().wallsAndGates(grid)
        assert grid == want


@test("course-schedule-ii")
def _(m):
    for _ in range(1000):
        n = rng.randint(1, 5)
        pairs = [[rng.randrange(n), rng.randrange(n)] for _ in range(rng.randint(0, 5))]
        out = m["Solution"]().findOrder(n, pairs)
        if order_exists(n, pairs):
            assert sorted(out) == list(range(n)) and all(out.index(b) < out.index(a) for a, b in pairs)
        else:
            assert out == []


@test("redundant-connection")
def _(m):
    for _ in range(500):
        n = rng.randint(3, 7)
        edges = [[rng.randint(1, i - 1), i] for i in range(2, n + 1)]
        edges.append(rng.choice([[a, b] for a, b in itertools.combinations(range(1, n + 1), 2) if [a, b] not in edges]))
        rng.shuffle(edges)
        ok = [e for i, e in enumerate(edges) if group_count(n + 1, edges[:i] + edges[i + 1:]) == 2]
        assert m["Solution"]().findRedundantConnection(edges) == ok[-1]


@test("word-ladder")
def _(m):
    for _ in range(300):
        words = list({word("abc", 3) for _ in range(8)})
        a, b = word("abc", 3), word("abc", 3)
        if a == b:
            continue
        near = lambda x, y: sum(p != q for p, q in zip(x, y)) == 1
        dist = {a: 1}
        for _ in words:
            for w in words:
                near_by = [dist[v] + 1 for v in dist if near(v, w)]
                if near_by and min(near_by) < dist.get(w, 99):
                    dist[w] = min(near_by)
        assert m["Solution"]().ladderLength(a, b, words) == (dist.get(b, 0) if b in words else 0)


@test("reconstruct-itinerary")
def _(m):
    def routes(city, left):
        if not left:
            return [[city]]
        return [[city] + rest for i, (a, b) in enumerate(left) if a == city for rest in routes(b, left[:i] + left[i + 1:])]
    for _ in range(300):
        trip = ["JFK"] + [rng.choice(["JFK", "ATL", "SFO", "KUL"]) for _ in range(rng.randint(1, 6))]
        tickets = [list(p) for p in zip(trip, trip[1:])]
        rng.shuffle(tickets)
        assert m["Solution"]().findItinerary(tickets) == min(routes("JFK", tickets))


@test("min-cost-to-connect-all-points")
def _(m):
    for _ in range(100):
        pts = [list(p) for p in {tuple(ints(-5, 5, 2)) for _ in range(rng.randint(1, 5))}]
        n = len(pts)
        pairs = list(itertools.combinations(range(n), 2))
        cost = lambda es: sum(abs(pts[a][0] - pts[b][0]) + abs(pts[a][1] - pts[b][1]) for a, b in es)
        want = min(cost(es) for es in itertools.combinations(pairs, n - 1) if group_count(n, es) == 1)
        assert m["Solution"]().minCostConnectPoints(pts) == want


def cheapest(n, edges, src, flights):
    """Best price per node with at most that many edges, by walking every route."""
    best = {src: 0}
    stack = [(src, 0, 0)]
    while stack:
        node, used, cost = stack.pop()
        best[node] = min(best.get(node, cost), cost)
        if used < flights:
            stack += [(b, used + 1, cost + w) for a, b, w in edges if a == node]
    return best


def random_routes(n):
    pairs = [(a, b) for a in range(n) for b in range(n) if a != b]
    return [[a, b, rng.randint(1, 9)] for a, b in rng.sample(pairs, rng.randint(1, min(7, len(pairs))))]


@test("network-delay-time")
def _(m):
    seen = Counter()
    for _ in range(500):
        n = rng.randint(2, 4)
        edges = random_routes(n)
        best = cheapest(n, edges, 0, n - 1)
        want = max(best.values()) if len(best) == n else -1
        seen[want >= 0] += 1
        assert m["Solution"]().networkDelayTime([[a + 1, b + 1, w] for a, b, w in edges], n, 1) == want
    assert min(seen.values()) > 50


@test("swim-in-rising-water")
def _(m):
    for _ in range(300):
        n = rng.randint(1, 4)
        flat = rng.sample(range(n * n), n * n)
        grid = [flat[i * n:(i + 1) * n] for i in range(n)]
        want = next(t for t in range(n * n) if any((0, 0) in g and (n - 1, n - 1) in g for g in regions([(r, c) for r in range(n) for c in range(n) if grid[r][c] <= t])))
        assert m["Solution"]().swimInWater(grid) == want


@test("cheapest-flights-within-k-stops")
def _(m):
    for _ in range(500):
        n = rng.randint(2, 5)
        edges, k = random_routes(n), rng.randint(0, 3)
        assert m["Solution"]().findCheapestPrice(n, edges, 0, n - 1, k) == cheapest(n, edges, 0, k + 1).get(n - 1, -1)


@test("min-cost-climbing-stairs")
def _(m):
    walk = lambda c, i: 0 if i >= len(c) else c[i] + min(walk(c, i + 1), walk(c, i + 2))
    for _ in range(500):
        c = ints(0, 9, rng.randint(2, 9))
        assert m["Solution"]().minCostClimbingStairs(c) == min(walk(c, 0), walk(c, 1))


@test("partition-equal-subset-sum")
def _(m):
    seen = Counter()
    for _ in range(1000):
        nums = ints(1, 12, rng.randint(1, 7))
        want = any(2 * sum(c) == sum(nums) for k in range(len(nums) + 1) for c in itertools.combinations(nums, k))
        seen[want] += 1
        assert m["Solution"]().canPartition(nums) == want
    assert min(seen.values()) > 50


@test("best-time-to-buy-and-sell-stock-with-cooldown")
def _(m):
    def best(p, day=0, holding=False):
        if day >= len(p):
            return 0
        wait = best(p, day + 1, holding)
        return max(wait, p[day] + best(p, day + 2)) if holding else max(wait, best(p, day + 1, True) - p[day])
    for _ in range(500):
        p = ints(0, 9, rng.randint(1, 8))
        assert m["Solution"]().maxProfit(p) == best(p)


@test("coin-change-ii")
def _(m):
    for _ in range(300):
        coins, amount = rng.sample(range(1, 9), rng.randint(1, 4)), rng.randint(0, 14)
        assert m["Solution"]().change(amount, coins) == len(sums_to(coins, amount))


@test("target-sum")
def _(m):
    for _ in range(500):
        nums, t = ints(0, 5, rng.randint(1, 7)), rng.randint(-9, 9)
        want = sum(sum(s * x for s, x in zip(signs, nums)) == t for signs in itertools.product((1, -1), repeat=len(nums)))
        assert m["Solution"]().findTargetSumWays(nums, t) == want


@test("interleaving-string")
def _(m):
    mix = lambda a, b: {a + b} if not a or not b else {a[0] + x for x in mix(a[1:], b)} | {b[0] + x for x in mix(a, b[1:])}
    for _ in range(1000):
        a, b = word("ab", rng.randint(0, 4)), word("ab", rng.randint(0, 4))
        c = "".join(rng.sample(a + b, len(a + b))) + ("a" if rng.random() < 0.1 else "")
        assert m["Solution"]().isInterleave(a, b, c) == (c in mix(a, b))


@test("longest-increasing-path-in-a-matrix")
def _(m):
    def walk(g, r, c):
        return 1 + max((walk(g, y, x) for y, x in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)) if 0 <= y < len(g) and 0 <= x < len(g[0]) and g[y][x] > g[r][c]), default=0)
    for _ in range(300):
        g = random_grid(range(8), 1, 4)
        assert m["Solution"]().longestIncreasingPath(g) == max(walk(g, r, c) for r in range(len(g)) for c in range(len(g[0])))


@test("distinct-subsequences")
def _(m):
    for _ in range(500):
        s, t = word("ab", rng.randint(1, 8)), word("ab", rng.randint(1, 4))
        assert m["Solution"]().numDistinct(s, t) == sum("".join(c) == t for c in itertools.combinations(s, len(t)))


@test("edit-distance")
def _(m):
    def slow(a, b):
        if not a or not b:
            return len(a + b)
        return min(slow(a[1:], b) + 1, slow(a, b[1:]) + 1, slow(a[1:], b[1:]) + (a[0] != b[0]))
    for _ in range(200):
        a, b = word("abc", rng.randint(0, 5)), word("abc", rng.randint(0, 5))
        assert m["Solution"]().minDistance(a, b) == slow(a, b)


@test("burst-balloons")
def _(m):
    def slow(a):
        p = [1] + a + [1]
        return max((p[i] * p[i + 1] * p[i + 2] + slow(a[:i] + a[i + 1:]) for i in range(len(a))), default=0)
    for _ in range(200):
        a = ints(0, 9, rng.randint(1, 5))
        assert m["Solution"]().maxCoins(a) == slow(a)


@test("regular-expression-matching")
def _(m):
    seen = Counter()
    for _ in range(3000):
        s = word("ab", rng.randint(0, 5))
        p = "".join(rng.choice("ab.") + rng.choice(["", "", "*"]) for _ in range(rng.randint(1, 4)))
        want = bool(re.fullmatch(p, s))
        seen[want] += 1
        assert m["Solution"]().isMatch(s, p) == want
    assert min(seen.values()) > 200


@test("jump-game-ii")
def _(m):
    def fewest(n):
        best = [0] + [99] * (len(n) - 1)
        for i in range(len(n)):
            for j in range(i + 1, min(len(n), i + n[i] + 1)):
                best[j] = min(best[j], best[i] + 1)
        return best[-1]
    for _ in range(1000):
        nums = ints(1, 4, rng.randint(1, 9))
        assert m["Solution"]().jump(nums) == fewest(nums)


@test("gas-station")
def _(m):
    seen = Counter()
    for _ in range(3000):
        n = rng.randint(1, 6)
        gas, cost = ints(0, 6, n), ints(0, 6, n)
        good = [s for s in range(n) if all(sum(gas[(s + i) % n] - cost[(s + i) % n] for i in range(k + 1)) >= 0 for k in range(n))]
        out = m["Solution"]().canCompleteCircuit(gas, cost)
        seen[bool(good)] += 1
        assert out in good if good else out == -1
    assert min(seen.values()) > 200


@test("hand-of-straights")
def _(m):
    def can(hand, g):
        if not hand:
            return True
        rest = sorted(hand)
        for x in range(rest[0], rest[0] + g):
            if x not in rest:
                return False
            rest.remove(x)
        return can(rest, g)
    seen = Counter()
    for _ in range(3000):
        g = rng.randint(1, 3)
        hand = [x for s in ints(1, 5, rng.randint(1, 3)) for x in range(s, s + g)]
        if rng.random() < 0.6:
            hand[rng.randrange(len(hand))] = rng.randint(1, 7)
        rng.shuffle(hand)
        seen[can(hand, g)] += 1
        assert m["Solution"]().isNStraightHand(hand, g) == can(hand, g)
    assert min(seen.values()) > 200 and not m["Solution"]().isNStraightHand([1, 2, 3], 2)


@test("merge-triplets-to-form-target-triplet")
def _(m):
    seen = Counter()
    for _ in range(2000):
        t, goal = [ints(1, 3, 3) for _ in range(rng.randint(1, 5))], ints(1, 3, 3)
        want = any([max(c) for c in zip(*pick)] == goal for k in range(1, len(t) + 1) for pick in itertools.combinations(t, k))
        seen[want] += 1
        assert m["Solution"]().mergeTriplets(t, goal) == want
    assert min(seen.values()) > 200


@test("partition-labels")
def _(m):
    for _ in range(1000):
        s = word("abcde", rng.randint(1, 9))
        cuts = [i for i in range(1, len(s) + 1) if not set(s[:i]) & set(s[i:])]
        assert m["Solution"]().partitionLabels(s) == [b - a for a, b in zip([0] + cuts, cuts)]


@test("valid-parenthesis-string")
def _(m):
    def plain(s):
        while "()" in s:
            s = s.replace("()", "")
        return not s
    seen = Counter()
    for _ in range(1500):
        s = word("()*", rng.randint(1, 6))
        want = any(plain("".join(next(it) if c == "*" else c for c in s)) for fill in itertools.product(["(", ")", ""], repeat=s.count("*")) for it in [iter(fill)])
        seen[want] += 1
        assert m["Solution"]().checkValidString(s) == want, s
    assert min(seen.values()) > 100


@test("minimum-interval-to-include-each-query")
def _(m):
    for _ in range(1000):
        have = [sorted(ints(1, 12, 2)) for _ in range(rng.randint(1, 6))]
        qs = ints(1, 13, rng.randint(1, 6))
        assert m["Solution"]().minInterval(have, qs) == [min((b - a + 1 for a, b in have if a <= q <= b), default=-1) for q in qs]


@test("happy-number")
def _(m):
    assert [n for n in range(1, 50) if m["Solution"]().isHappy(n)] == [1, 7, 10, 13, 19, 23, 28, 31, 32, 44, 49]


@test("plus-one")
def _(m):
    for n in range(1200):
        assert m["Solution"]().plusOne([int(d) for d in str(n)]) == [int(d) for d in str(n + 1)]


@test("powx-n")
def _(m):
    for _ in range(1000):
        x, n = rng.choice([-2.5, -1.0, 0.5, 1.1, 3.0]), rng.randint(-30, 30)
        assert abs(m["Solution"]().myPow(x, n) / x ** n - 1) < 1e-9
    assert m["Solution"]().myPow(1.0, -2 ** 31) == 1.0


@test("multiply-strings")
def _(m):
    for _ in range(1000):
        a, b = rng.randrange(10 ** rng.randint(1, 6)), rng.randrange(10 ** rng.randint(1, 6))
        assert m["Solution"]().multiply(str(a), str(b)) == str(a * b)


@test("detect-squares")
def _(m):
    for _ in range(200):
        box, pts = m["DetectSquares"](), []
        for _ in range(12):
            pts.append(ints(0, 3, 2))
            box.add(pts[-1])
            x, y = ints(0, 3, 2)
            want = sum(pts.count([x + dx, y]) * pts.count([x, y + dy]) * pts.count([x + dx, y + dy]) for d in (1, 2, 3) for dx in (d, -d) for dy in (d, -d))
            assert box.count([x, y]) == want


@test("reverse-integer")
def _(m):
    for x in [0, 1534236469, -2 ** 31, 2 ** 31 - 1, 1463847412, -1463847412, 7463847412 // 10] + ints(-2 ** 31, 2 ** 31 - 1, 2000):
        r = int(str(abs(x))[::-1]) * (-1 if x < 0 else 1)
        assert m["Solution"]().reverse(x) == (r if -2 ** 31 <= r < 2 ** 31 else 0)


@test("binary-search")
def _(m):
    for _ in range(1000):
        nums = sorted(rng.sample(range(-20, 20), rng.randint(1, 12)))
        t = rng.randint(-22, 22)
        assert m["Solution"]().search(nums, t) == (nums.index(t) if t in nums else -1)


@test("valid-parentheses")
def _(m):
    def plain(s):
        for _ in s:
            s = s.replace("()", "").replace("[]", "").replace("{}", "")
        return not s
    for n in range(1, 6):
        for s in map("".join, itertools.product("()[]{}", repeat=n)):
            assert m["Solution"]().isValid(s) == plain(s)


@test("number-of-islands")
def _(m):
    for _ in range(500):
        grid = random_grid("01")
        want = len(regions(cells_with(grid, "1")))
        assert m["Solution"]().numIslands(grid) == want


@test("merge-intervals")
def _(m):
    for _ in range(500):
        have = [sorted(ints(0, 25, 2)) for _ in range(rng.randint(1, 6))]
        out = m["Solution"]().merge([i[:] for i in have])
        cover = lambda spans: {p for a, b in spans for p in range(2 * a, 2 * b + 1)}
        assert cover(out) == cover(have) and all(a[1] < b[0] for a, b in zip(out, out[1:]))


@test("climbing-stairs")
def _(m):
    ways = lambda n: 1 if n <= 1 else ways(n - 1) + ways(n - 2)
    assert all(m["Solution"]().climbStairs(n) == ways(n) for n in range(1, 18))


@test("linked-list-cycle")
def _(m):
    assert m["Solution"]().hasCycle(None) is False
    for n in range(1, 10):
        for back in range(-1, n):
            nodes = [m["ListNode"](0) for _ in range(n)]
            for a, b in zip(nodes, nodes[1:]):
                a.next = b
            if back >= 0:
                nodes[-1].next = nodes[back]
            assert m["Solution"]().hasCycle(nodes[0]) is (back >= 0)


@test("dot-product-of-two-sparse-vectors")
def _(m):
    for _ in range(500):
        n = rng.randint(1, 8)
        a, b = ([x * rng.randint(0, 1) for x in ints(-5, 5, n)] for _ in range(2))
        assert m["SparseVector"](a).dotProduct(m["SparseVector"](b)) == sum(x * y for x, y in zip(a, b))


@test("sparse-matrix-multiplication")
def _(m):
    for _ in range(300):
        r, n, c = ints(1, 4, 3)
        a, b = ([[rng.choice([0, 0, 1, -2, 3]) for _ in range(w)] for _ in range(h)] for h, w in ((r, n), (n, c)))
        assert m["Solution"]().multiply(a, b) == [[sum(a[i][k] * b[k][j] for k in range(n)) for j in range(c)] for i in range(r)]


@test("random-pick-with-weight")
def _(m):
    draws = iter(range(1, 7))  # every possible draw exactly once
    m["random"] = SimpleNamespace(randint=lambda low, high: next(draws) if (low, high) == (1, 6) else None)
    box = m["Solution"]([1, 3, 2])
    assert Counter(box.pickIndex() for _ in range(6)) == {0: 1, 1: 3, 2: 2}


@test("linked-list-random-node")
def _(m):
    m["random"].seed(1)
    box = m["Solution"](linked(m["ListNode"], [4, 5, 6, 7]))
    seen = Counter(box.getRandom() for _ in range(20000))
    assert set(seen) == {4, 5, 6, 7} and all(abs(c / 20000 - 0.25) < 0.02 for c in seen.values())


@test("implement-rand10-using-rand7")
def _(m):
    seen = Counter()
    for pair in itertools.product(range(1, 8), repeat=2):
        rolls = iter(pair)
        m["rand7"] = lambda: next(rolls)
        try:
            seen[m["Solution"]().rand10()] += 1
        except StopIteration:  # rejected: it asked for a third roll
            seen["again"] += 1
    assert seen == {**{n: 4 for n in range(1, 11)}, "again": 9}


@test("range-sum-query-2d-immutable")
def _(m):
    for _ in range(300):
        g = random_grid(range(-5, 6), 1, 5)
        (r1, r2), (c1, c2) = (sorted(ints(0, size - 1, 2)) for size in (len(g), len(g[0])))
        assert m["NumMatrix"](g).sumRegion(r1, c1, r2, c2) == sum(sum(row[c1:c2 + 1]) for row in g[r1:r2 + 1])


@test("image-smoother")
def _(m):
    for _ in range(300):
        g = random_grid(range(256), 1, 5)
        near = lambda r, c: [g[y][x] for y in range(len(g)) for x in range(len(g[0])) if abs(y - r) < 2 and abs(x - c) < 2]
        want = [[sum(near(r, c)) // len(near(r, c)) for c in range(len(g[0]))] for r in range(len(g))]
        assert m["Solution"]().imageSmoother(g) == want


@test("moving-average-from-data-stream")
def _(m):
    for _ in range(300):
        size, nums = rng.randint(1, 5), ints(-9, 9, 10)
        box = m["MovingAverage"](size)
        for i, x in enumerate(nums):
            last = nums[max(0, i + 1 - size):i + 1]
            assert abs(box.next(x) - sum(last) / len(last)) < 1e-9


@test("top-k-frequent-words")
def _(m):
    for _ in range(500):
        words = [word("abc", rng.randint(1, 2)) for _ in range(rng.randint(1, 12))]
        k = rng.randint(1, len(set(words)))
        assert m["Solution"]().topKFrequent(words, k) == sorted(set(words), key=lambda w: (-words.count(w), w))[:k]


@test("design-search-autocomplete-system")
def _(m):
    for _ in range(200):
        have = {word("ab ", rng.randint(1, 4)): rng.randint(1, 4) for _ in range(6)}
        box, typed = m["AutocompleteSystem"](list(have), list(have.values())), ""
        for _ in range(25):
            c = rng.choice("ab #") if typed else rng.choice("ab ")
            typed += c
            want = sorted((s for s in have if s.startswith(typed)), key=lambda s: (-have[s], s))[:3]
            assert box.input(c) == want
            if c == "#":
                have[typed[:-1]] = have.get(typed[:-1], 0) + 1
                typed = ""


@test("word-break-ii")
def _(m):
    for _ in range(500):
        s, words = word("ab", rng.randint(1, 7)), list({word("ab", rng.randint(1, 3)) for _ in range(4)})
        want = []
        for cuts in itertools.product((0, 1), repeat=len(s) - 1):
            text = "".join(ch + " " * cut for ch, cut in zip(s, cuts + (0,)))
            if all(part in words for part in text.split()):
                want.append(text)
        assert sorted(m["Solution"]().wordBreak(s, words)) == sorted(want)


@test("lfu-cache")
def _(m):
    for _ in range(500):
        cap = rng.randint(0, 3)
        box, have = m["LFUCache"](cap), {}  # key -> [uses, last used, value]
        for now in range(30):
            key = rng.randint(1, 5)
            if rng.random() < 0.5:
                assert box.get(key) == (have[key][2] if key in have else -1)
                if key in have:
                    have[key][:2] = have[key][0] + 1, now
            elif cap:
                box.put(key, now)
                if key not in have and len(have) == cap:
                    del have[min(have, key=have.get)]
                have[key] = [have.get(key, [0])[0] + 1, now, now]
            else:
                box.put(key, now)


@test("split-array-largest-sum")
def _(m):
    for _ in range(500):
        nums = ints(0, 9, rng.randint(1, 8))
        k = rng.randint(1, len(nums))
        want = min(
            max(sum(nums[a:b]) for a, b in zip((0,) + cuts, cuts + (len(nums),)))
            for cuts in itertools.combinations(range(1, len(nums)), k - 1)
        )
        assert m["Solution"]().splitArray(nums, k) == want


@test("subarray-sum-equals-k")
def _(m):
    for _ in range(1000):
        nums, k = ints(-3, 3, rng.randint(1, 9)), rng.randint(-4, 4)
        assert m["Solution"]().subarraySum(nums, k) == sum(sum(p) == k for p in pieces(nums))


@test("insert-delete-getrandom-o1")
def _(m):
    for _ in range(200):
        box, have = m["RandomizedSet"](), set()
        for _ in range(30):
            x = rng.randint(1, 5)
            if rng.random() < 0.5:
                assert box.insert(x) == (x not in have)
                have.add(x)
            else:
                assert box.remove(x) == (x in have)
                have.discard(x)
            assert sorted(box.values) == sorted(have)
            assert not have or box.getRandom() in have


@test("lowest-common-ancestor-of-a-binary-tree")
def _(m):
    for _ in range(500):
        root = heap_tree(m["TreeNode"], random_tree())
        p, q = rng.choice(nodes_of(root)), rng.choice(nodes_of(root))
        shared = [n for n in nodes_of(root) if {id(p), id(q)} <= {id(x) for x in nodes_of(n)}]
        assert m["Solution"]().lowestCommonAncestor(root, p, q) is min(shared, key=lambda n: len(nodes_of(n)))


@test("accounts-merge")
def _(m):
    for _ in range(500):
        have = [["Ann"] + rng.sample("abcdefgh", rng.randint(1, 3)) for _ in range(rng.randint(1, 6))]
        groups = []
        for _, *mails in have:
            touching = [g for g in groups if g & set(mails)]
            groups = [g for g in groups if g not in touching] + [set(mails).union(*touching)]
        assert sorted(m["Solution"]().accountsMerge(have)) == sorted(["Ann"] + sorted(g) for g in groups)


@test("decode-string")
def _(m):
    def make(depth):
        code = text = ""
        for _ in range(rng.randint(1, 3)):
            if depth and rng.random() < 0.6:
                k, (c, t) = rng.choice([1, 2, 3, 11]), make(depth - 1)
                code, text = code + f"{k}[{c}]", text + k * t
            else:
                w = word("abc", rng.randint(1, 2))
                code, text = code + w, text + w
        return code, text
    for _ in range(500):
        code, text = make(3)
        assert m["Solution"]().decodeString(code) == text


@test("basic-calculator-ii")
def _(m):
    for _ in range(1000):
        s = str(rng.randint(0, 99))
        for _ in range(rng.randint(0, 5)):
            s += rng.choice(["+", "-", "*", "/", " + ", " / "]) + str(rng.randint(1, 20))
        total = 0
        for sign, term in re.findall(r"([-+]?)([^-+]+)", s.replace(" ", "")):
            value = 1
            for op, n in re.findall(r"([*/]?)(\d+)", term):
                value = value // int(n) if op == "/" else value * int(n)
            total += -value if sign == "-" else value
        assert m["Solution"]().calculate(s) == total, s


@test("next-permutation")
def _(m):
    for _ in range(500):
        nums = ints(1, 4, rng.randint(1, 5))
        order = sorted(set(itertools.permutations(nums)))
        want = order[(order.index(tuple(nums)) + 1) % len(order)]
        m["Solution"]().nextPermutation(nums)
        assert tuple(nums) == want


@test("shortest-path-in-binary-matrix")
def _(m):
    seen = Counter()
    for _ in range(500):
        n = rng.randint(1, 5)
        g = [[int(rng.random() < 0.35) for _ in range(n)] for _ in range(n)]
        far = {(0, 0): 1} if not g[0][0] else {}
        for _ in range(n * n):  # relax until nothing can change any more
            for r, c in cells_with(g, 0):
                near = [far[y, x] + 1 for y in (r - 1, r, r + 1) for x in (c - 1, c, c + 1) if (y, x) in far]
                if near:
                    far[r, c] = min(far.get((r, c), 99), *near, 99)
        want = far.get((n - 1, n - 1), -1)
        seen[want > 0] += 1
        assert m["Solution"]().shortestPathBinaryMatrix(g) == want
    assert min(seen.values()) > 50


@test("all-nodes-distance-k-in-binary-tree")
def _(m):
    for _ in range(500):
        values = [None if v is None else i for i, v in enumerate(random_tree())]
        root, k = heap_tree(m["TreeNode"], values), rng.randint(0, 5)
        target = rng.choice(nodes_of(root))
        def line(i):
            return [i] + (line((i - 1) // 2) if i else [])
        def gap(a, b):
            return len(set(line(a)) ^ set(line(b)))
        want = [v for v in values if v is not None and gap(v, target.val) == k]
        assert sorted(m["Solution"]().distanceK(root, target, k)) == want


@test("minimum-remove-to-make-valid-parentheses")
def _(m):
    def valid(s):
        s = s.replace("a", "")
        while "()" in s:
            s = s.replace("()", "")
        return not s
    for _ in range(1000):
        s = word("()a", rng.randint(1, 8))
        options = {t for t in map("".join, subsequences(s)) if valid(t) and t.count("a") == s.count("a")} | ({""} if "a" not in s else set())
        out = m["Solution"]().minRemoveToMakeValid(s)
        assert out in options and len(out) == max(map(len, options)), s


@test("find-first-and-last-position-of-element-in-sorted-array")
def _(m):
    for _ in range(1000):
        nums, t = sorted(ints(0, 6, rng.randint(0, 9))), rng.randint(-1, 7)
        at = [i for i, x in enumerate(nums) if x == t]
        assert m["Solution"]().searchRange(nums, t) == ([at[0], at[-1]] if at else [-1, -1])


@test("longest-common-prefix")
def _(m):
    for _ in range(1000):
        words = [word("ab", rng.randint(0, 5)) for _ in range(rng.randint(1, 4))]
        want = max((words[0][:i] for i in range(len(words[0]) + 1) if all(w.startswith(words[0][:i]) for w in words)), key=len)
        assert m["Solution"]().longestCommonPrefix(words) == want


@test("is-subsequence")
def _(m):
    for _ in range(1000):
        s, t = word("abc", rng.randint(0, 3)), word("abc", rng.randint(0, 7))
        assert m["Solution"]().isSubsequence(s, t) == any("".join(c) == s for c in itertools.combinations(t, len(s)))


@test("remove-duplicates-from-sorted-array")
def _(m):
    for _ in range(500):
        nums = sorted(ints(0, 6, rng.randint(1, 10)))
        want = sorted(set(nums))
        size = m["Solution"]().removeDuplicates(nums)
        assert size == len(want) and nums[:size] == want


@test("rotate-array")
def _(m):
    for _ in range(500):
        nums, k = ints(0, 9, rng.randint(1, 8)), rng.randint(0, 20)
        want = [nums[(i - k) % len(nums)] for i in range(len(nums))]
        m["Solution"]().rotate(nums, k)
        assert nums == want


@test("sort-colors")
def _(m):
    for size in range(1, 7):
        for colors in itertools.product((0, 1, 2), repeat=size):
            nums = list(colors)
            m["Solution"]().sortColors(nums)
            assert nums == sorted(colors)


@test("first-missing-positive")
def _(m):
    for _ in range(2000):
        nums = ints(-2, 8, rng.randint(1, 8))
        want = next(n for n in itertools.count(1) if n not in nums)
        assert m["Solution"]().firstMissingPositive(nums[:]) == want


@test("candy")
def _(m):
    def fewest(r):
        fair = lambda s: all((a <= b or x > y) and (b <= a or y > x) for a, b, x, y in zip(r, r[1:], s, s[1:]))
        return min(sum(s) for s in itertools.product(range(1, len(r) + 1), repeat=len(r)) if fair(s))
    for _ in range(150):
        ratings = ints(0, 4, rng.randint(1, 5))
        assert m["Solution"]().candy(ratings) == fewest(ratings)


@test("minimum-size-subarray-sum")
def _(m):
    for _ in range(1000):
        nums, t = ints(1, 6, rng.randint(1, 8)), rng.randint(1, 25)
        assert m["Solution"]().minSubArrayLen(t, nums) == min((len(p) for p in pieces(nums) if sum(p) >= t), default=0)


@test("find-peak-element")
def _(m):
    for size in range(1, 7):
        for nums in itertools.permutations(range(size)):
            i = m["Solution"]().findPeakElement(list(nums))
            assert all(nums[j] < nums[i] for j in (i - 1, i + 1) if 0 <= j < size)


@test("sqrtx")
def _(m):
    for x in list(range(500)) + ints(0, 2 ** 31 - 1, 500):
        root = m["Solution"]().mySqrt(x)
        assert root ** 2 <= x < (root + 1) ** 2


@test("asteroid-collision")
def _(m):
    def slow(rocks):
        for i, (a, b) in enumerate(zip(rocks, rocks[1:])):
            if a > 0 > b:
                return slow(rocks[:i] + [x for x in (a, b) if a != -b and abs(x) == max(a, -b)] + rocks[i + 2:])
        return rocks
    for _ in range(1000):
        rocks = [x * rng.choice([1, -1]) for x in ints(1, 5, rng.randint(1, 8))]
        assert m["Solution"]().asteroidCollision(rocks) == slow(rocks)


@test("simplify-path")
def _(m):
    for _ in range(1000):
        path = "/" + "".join(rng.choice(["a", "b", ".", "..", "...", "", "/"]) + "/" for _ in range(rng.randint(0, 8)))
        assert m["Solution"]().simplifyPath(path) == "/" + posixpath.normpath(path).lstrip("/")


@test("intersection-of-two-linked-lists")
def _(m):
    for x, y, z in itertools.product(range(4), repeat=3):
        if x + z and y + z:
            end = linked(m["ListNode"], [0] * z)
            heads = []
            for size in (x, y):
                head = linked(m["ListNode"], [0] * size)
                last = head
                while last and last.next:
                    last = last.next
                if last:
                    last.next = end
                heads.append(head or end)
            assert m["Solution"]().getIntersectionNode(*heads) is end


@test("palindrome-linked-list")
def _(m):
    for size in range(1, 8):
        for values in itertools.product((1, 2), repeat=size):
            assert m["Solution"]().isPalindrome(linked(m["ListNode"], values)) == (values == values[::-1])


@test("symmetric-tree")
def _(m):
    flip = lambda s: s and (s[0], flip(s[2]), flip(s[1]))
    seen = Counter()
    for _ in range(1000):
        side = random_tree(3, 1, 2)
        root = m["TreeNode"](0, heap_tree(m["TreeNode"], side), heap_tree(m["TreeNode"], side))
        nodes = [root.right] if rng.random() < 0.7 else []
        for node in nodes:  # mirror the right side
            node.left, node.right = node.right, node.left
            nodes += [c for c in (node.left, node.right) if c]
        want = shape(root) == flip(shape(root))
        seen[want] += 1
        assert m["Solution"]().isSymmetric(root) == want
    assert min(seen.values()) > 50 and m["Solution"]().isSymmetric(None)


@test("path-sum-iii")
def _(m):
    def down(node):
        return [node.val] + [node.val + s for c in (node.left, node.right) if c for s in down(c)]
    for _ in range(500):
        root, t = heap_tree(m["TreeNode"], random_tree(4, -3, 3)), rng.randint(-4, 4)
        assert m["Solution"]().pathSum(root, t) == sum(down(n).count(t) for n in nodes_of(root))
    assert m["Solution"]().pathSum(None, 0) == 0


@test("binary-tree-zigzag-level-order-traversal")
def _(m):
    for _ in range(300):
        values = random_tree()
        want = [[v for v in values[2 ** d - 1:2 ** (d + 1) - 1] if v is not None][::-1 if d % 2 else 1] for d in range(4)]
        assert m["Solution"]().zigzagLevelOrder(heap_tree(m["TreeNode"], values)) == [row for row in want if row]
    assert m["Solution"]().zigzagLevelOrder(None) == []


@test("evaluate-division")
def _(m):
    for _ in range(500):
        value = {c: 2.0 ** rng.randint(-3, 3) for c in "abcdef"}
        pairs = [rng.sample("abcdef", 2) for _ in range(rng.randint(1, 5))]
        group = {c: {c} for pair in pairs for c in pair}
        for a, b in pairs:
            joined = group[a] | group[b]
            for c in joined:
                group[c] = joined
        asked = [[rng.choice("abcdefx"), rng.choice("abcdefx")] for _ in range(6)]
        want = [value[a] / value[b] if a in group and b in group[a] else -1.0 for a, b in asked]
        assert m["Solution"]().calcEquation(pairs, [value[a] / value[b] for a, b in pairs], asked) == want


@test("maximal-square")
def _(m):
    for _ in range(500):
        g = random_grid("0111", 1, 5)
        full = lambda r, c, k: all(row[c:c + k] == ["1"] * k for row in g[r:r + k])
        sizes = [k for k in range(1, min(len(g), len(g[0])) + 1) for r in range(len(g) - k + 1) for c in range(len(g[0]) - k + 1) if full(r, c, k)]
        assert m["Solution"]().maximalSquare(g) == max(sizes, default=0) ** 2


@test("perfect-squares")
def _(m):
    squares = [k * k for k in range(1, 9)]
    for n in range(1, 65):
        want = next(k for k in range(1, 5) if any(sum(c) == n for c in itertools.combinations_with_replacement(squares, k)))
        assert m["Solution"]().numSquares(n) == want


# --- more tests above this line ---


def main():
    failed = 0
    for slug, fn in TESTS.items():
        try:
            fn(load(slug))
        except Exception as error:  # report every broken post, not just the first
            failed += 1
            print(f"FAIL {slug}: {type(error).__name__}: {error}")
    done = [p.stem for p in POSTS.glob("*.mdx") if "<ProblemVisualizer" in p.read_text()]
    untested = sorted(set(done) - set(TESTS))
    print(f"{len(TESTS) - failed} of {len(TESTS)} solutions pass; {len(untested)} posts without a test {' '.join(untested)}")
    raise SystemExit(bool(failed or untested))


if __name__ == "__main__":
    main()
