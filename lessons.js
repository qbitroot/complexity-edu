// Each reveal pairs one or two actual Python lines with the explanation beside them.
const lessons = [
  {
    name: "Subset Sum",
    page: 49,
    ref: "§4.3.5",
    question: "Can we pick some of these numbers to add up to exactly 9?",
    idea: "Remember which sums we can make so far. For each new number, keep the old sums and add the number to each of them to get new ones.",
    run: [
      [
        "Start with zero",
        "Picking nothing makes 0. Each box stands for a possible total, up to our target of 9.",
      ],
      [
        "Consider 3",
        "Skip it and keep 0, or take it and reach 3. We can’t reach 6 yet because there’s only one 3.",
      ],
      [
        "Add 4 to the old sums",
        "Starting from 0 and 3 gives us 4 and 7. We also keep 0 and 3 in case we skip the 4.",
      ],
      [
        "Reach the target",
        "Adding 5 to 0, 3 and 4 gives 5, 8 and 9. We can ignore 7 + 5 because the numbers can only increase our total.",
      ],
      [
        "Check the last number",
        "The 7 gives us no new sums up to 9. The answer is still yes: take 4 and 5, and skip 3 and 7.",
      ],
    ],
    code: [
      [
        "def subset_sum(nums, target):",
        "Ask a yes-or-no question",
        "Give the function a list of nonnegative integers and a target, like [3, 4, 5, 7] and 9. Each entry can be used once.",
      ],
      [
        "    can = [False] * (target + 1)\n    can[0] = True",
        "Mark the starting sum",
        "Make a box for every sum from 0 through 9. Only the empty choice is possible so far.",
      ],
      [
        "    for x in nums:",
        "Pick up one number",
        "Each pass updates the boxes to include choices that use this number.",
      ],
      [
        "        for s in range(target, x - 1, -1):",
        "Read from right to left",
        "We need the old, smaller sums. Going backwards stops us from marking 3 and then using that fresh mark to make 6 with the same 3.",
      ],
      [
        "            if can[s - x]:\n                can[s] = True",
        "Can we fill the gap?",
        "For a sum of 9 with x = 5, look at box 4. It’s marked, so mark 9 too. Skipping 5 leaves every old mark intact.",
      ],
      [
        "    return can[target]",
        "Read the target box",
        "Box 9 says True. For n numbers and target T, we use O(nT) time and O(T) space. A large target means a long row, even if it takes few digits to write.",
      ],
    ],
  },
  {
    name: "Equal Partition",
    page: 52,
    ref: "§4.4.2",
    question: "Can we split all four numbers into two groups with equal sums?",
    idea: "Find just one group worth half the total. Everything left over must make the other half, so we can reuse Subset Sum.",
    run: [
      [
        "Find the halfway point",
        "The four numbers add up to 14. Each side needs 7. An odd total would make an equal split impossible.",
      ],
      [
        "Build one side",
        "After 2 and 3 we can make 0, 2, 3 and 5. Adding 4 to the saved 3 reaches 7.",
      ],
      [
        "Use the leftovers",
        "The 2 and 5 go together automatically. Both sides total 7, and every number appears once.",
      ],
    ],
    code: [
      [
        "def partition(nums):\n    total = sum(nums)",
        "Add everything up",
        "Use the same nonnegative integers as in Subset Sum. The total determines our target.",
      ],
      [
        "    if total % 2:\n        return False",
        "Rule out odd totals",
        "A remainder of 1 means the two equal groups would each need half a unit.",
      ],
      [
        "    return subset_sum(nums, total // 2)",
        "Reuse the first function",
        "Call the Subset Sum function from lesson 1 with target 7. Its True answer settles both groups. For total S, this takes O(nS) time and O(S) space.",
      ],
    ],
  },
  {
    name: "0/1 Knapsack",
    page: 70,
    ref: "§6.3",
    question: "Which items give the most value in a bag that holds 5 kg?",
    idea: "For every exact value, remember the lightest way to earn it. If two choices earn the same amount, the lighter one leaves more room for later items.",
    run: [
      [
        "Pack A or leave it",
        "Each column is a value. Below it is the least weight needed. A gives value 3 for 2 kg. A dash means we can’t make that value yet.",
      ],
      [
        "Try B as well",
        "B gives 4 for 3 kg. Combine it with the saved entry for 3 to get value 7 at a weight of 5 kg.",
      ],
      [
        "Compare C with A + B",
        "C alone earns 7 but weighs 6 kg. Keep the lighter 5 kg entry. Higher values all exceed the limit.",
      ],
      [
        "Trace the choices back",
        "Value 7 stayed the same when C arrived, so skip C. It first appeared with B. Take B, subtract its value of 4, then take A for the remaining 3.",
      ],
    ],
    code: [
      [
        "def pack(items, limit):\n    top = sum(v for w, v in items)",
        "Set the table width",
        "Items are (weight, value) pairs. Even taking everything can’t earn more than the sum of all values.",
      ],
      [
        '    rows = [[0] + [float("inf")] * top]',
        "Start with an empty bag",
        "Zero value costs zero weight. Infinity marks values we can’t make yet, so any real weight will beat it.",
      ],
      [
        "    for w, v in items:\n        old = rows[-1]",
        "Use the previous row",
        "Look up what was possible before this item arrived. That keeps us from taking it twice.",
      ],
      [
        "        row = old.copy()",
        "Allow skipping",
        "Copy every previous answer. These are our choices if we leave the new item out.",
      ],
      [
        "        for s in range(v, top + 1):\n            take = old[s - v] + w",
        "Try taking it",
        "To earn 7 with B, first earn 3, then add B’s weight. The result is 2 + 3 = 5 kg.",
      ],
      [
        "            row[s] = min(old[s], take)\n        rows.append(row)",
        "Keep the lighter choice",
        "For each value, compare skipping with taking. Save this row so we can retrace our choices later.",
      ],
      [
        "    s = max(i for i, w in enumerate(rows[-1])\n            if w <= limit)",
        "Find the best value",
        "Read the final row. The largest column whose weight fits the bag is 7.",
      ],
      [
        "    chosen = []\n    for i in reversed(range(len(items))):",
        "Walk back through the rows",
        "Start with C and work backwards. Item i transforms row i into row i + 1.",
      ],
      [
        "        if rows[i + 1][s] < rows[i][s]:\n            chosen.append(i)",
        "Did the weight improve?",
        "If it got lighter, we needed this item. On a tie, the previous row already gives a solution.",
      ],
      [
        "            s -= items[i][1]\n    return chosen[::-1]",
        "Return the chosen indices",
        "Subtract each chosen value and reverse the list. We get [0, 1], or A and B. Time and space are O(n × total value), so large values can be expensive.",
      ],
    ],
  },
  {
    name: "Scaled Knapsack",
    page: 71,
    ref: "§6.3",
    question: "Can we shrink the value table and still pack a good bag?",
    idea: "Round values down into larger units, then solve the smaller knapsack exactly. Keep weights unchanged so the chosen items always fit.",
    run: [
      [
        "Choose a unit",
        "With three items, a largest value of 80 and a factor of 1.5, the notes give a unit of (1.5 − 1) × 80 ÷ 4 = 10.",
      ],
      [
        "Round down",
        "Count only whole tens. The table now needs columns 0 to 15 instead of 0 to 163. The weight limit stays at 5 kg.",
      ],
      [
        "Check the real value",
        "A scores 8, beating B + C at 7. In real units A earns 80 and B + C earn 83. Rounding cost us 3, within the allowed factor of 1.5.",
      ],
    ],
    code: [
      [
        "def scaled(items, limit, alpha):",
        "Choose the trade-off",
        "Pick a factor above 1 and at most 2. Closer to 1 means finer rounding and a result closer to the optimum.",
      ],
      [
        "    ids = [i for i, (w, v) in enumerate(items)\n           if w <= limit]",
        "Remove impossible items",
        "Keep original indices so we can return them later. An overweight item must not set our rounding scale.",
      ],
      [
        "    if not ids:\n        return []",
        "Handle an empty choice",
        "If nothing fits, the empty bag is optimal.",
      ],
      [
        "    high = max(items[i][1] for i in ids)\n    unit = (alpha - 1) * high / (len(ids) + 1)",
        "Limit the rounding loss",
        "Each item loses less than one unit. Dividing by the item count plus one keeps the accumulated loss small relative to the best single item.",
      ],
      [
        "    d = max(1, int(unit))\n    valid = [items[i] for i in ids]",
        "Choose a safe divisor",
        "Round the unit down. If it would be zero, use 1 to solve exactly. Gather only the items that fit.",
      ],
      [
        "    small = [(w, v // d) for w, v in valid]",
        "Count whole units",
        "Keep each weight unchanged. Divide the value by the unit and drop the remainder, turning 39 into 3.",
      ],
      [
        "    take = pack(small, limit)\n    return [ids[i] for i in take]",
        "Use lesson 3’s solver",
        "Map its choices back to the original items. The optimum is at most alpha times their real value. The table takes O(n³ / (alpha − 1)) time.",
      ],
    ],
  },
  {
    name: "Traveling Salesman",
    page: 119,
    ref: "A.2",
    question: "What’s the cheapest round trip that visits each city once?",
    idea: "Two routes that visited the same cities and ended in the same place have identical options ahead. Keep only the cheaper route for each such pair.",
    run: [
      [
        "Start at A",
        "Record the cost of each first hop: B costs 2, C costs 6 and D costs 4. The edge labels give the distances in either direction.",
      ],
      [
        "Extend a shorter trip",
        "To visit B and C and finish at C, take the saved cost to B and add the road to C. That costs 2 + 3 = 5.",
      ],
      [
        "Compare arrivals at D",
        "A → B → C → D costs 5 + 2 = 7. A → C → B → D costs 6 + 3 + 7 = 16. Only the cheaper arrival matters.",
      ],
      [
        "Close the loop",
        "Add the road home for each possible endpoint. Ending at B or D costs 11 including the return, while ending at C costs 17. The minimum is 11.",
      ],
    ],
    code: [
      [
        "from functools import cache\ndef tour(d):",
        "Read the distance table",
        "Number cities from 0, with A as home. Entry d[i][j] is the cost of going from i to j.",
      ],
      [
        "    cities = frozenset(range(1, len(d)))",
        "Set aside home",
        "A frozenset stores cities without an order and can serve as a lookup key.",
      ],
      [
        "    @cache\n    def cost(seen, end):",
        "Save each answer",
        "Ask for the cheapest trip from home through exactly these other cities, finishing at end. Python remembers each answer.",
      ],
      [
        "        if len(seen) == 1:\n            return d[0][end]",
        "Use a direct road",
        "If there’s only one city to visit, drive straight there. This stops the recursion.",
      ],
      [
        "        rest = seen - {end}",
        "Remove the last stop",
        "Before going to D, the trip must have covered all the other cities in this set.",
      ],
      [
        "        return min(cost(rest, j) + d[j][end]\n                   for j in rest)",
        "Try each previous city",
        "Reuse the cheapest trip ending at j, then pay for one more road. Take the cheapest arrival.",
      ],
      [
        "    return min((cost(cities, j) + d[j][0]\n                for j in cities), default=0)",
        "Pay for the trip home",
        "With no other cities the cost is zero. Otherwise compare all final stops. Held–Karp uses O(n² × 2ⁿ) transitions, plus Python set overhead.",
      ],
    ],
  },
  {
    name: "Job Scheduling",
    page: 120,
    ref: "A.2",
    question:
      "If A must finish before C, which order minimizes weighted finish times?",
    idea: "Try each job that can legally go last. The finish time of that job is the total duration of the set, so we can reuse the best order for the other jobs.",
    run: [
      [
        "Price a finish time",
        "A takes 2 hours. B and C take 1 each. Every hour until a job finishes costs its weight: 1 for A, 3 for B and 2 for C.",
      ],
      [
        "Put B last",
        "A must precede C, so the order is A, C, B. They finish at hours 2, 3 and 4. The cost is 1×2 + 2×3 + 3×4 = 20.",
      ],
      [
        "Put C last",
        "For A and B alone, B first costs 3×1 + 1×3 = 6, beating A first at 11. Add C at hour 4 for another 8.",
      ],
      [
        "Keep the best order",
        "A can’t finish last because C needs it. Of the two legal endings, C wins: B, A, C costs 14.",
      ],
    ],
    code: [
      [
        "from functools import cache\ndef schedule(p, w, before):",
        "Describe each job",
        "Use lists of durations and weights. Each pair (a, b) in before means a must precede b. Assume no circular dependencies.",
      ],
      [
        "    @cache\n    def best(jobs):",
        "Remember the best cost",
        "A set of jobs always takes the same total time. We only need its cheapest legal ordering cost once.",
      ],
      [
        "        if not jobs:\n            return 0",
        "Start at zero",
        "An empty schedule has no finish times to pay for.",
      ],
      [
        "        finish = sum(p[j] for j in jobs)",
        "Find the last finish time",
        "Run jobs without gaps. For all three jobs, the final one finishes at hour 4, however we order them.",
      ],
      [
        "        blocked = {a for a, b in before\n                   if b in jobs}",
        "Find jobs that must go earlier",
        "If C is still in the set, A cannot go last.",
      ],
      [
        "        return min(best(jobs - {j}) + w[j] * finish\n                   for j in jobs - blocked)",
        "Charge the last job",
        "Take the best smaller schedule and add the last job’s weight times its finish time. Compare every legal ending.",
      ],
      [
        "    return best(frozenset(range(len(p))))",
        "Ask about all jobs",
        "The lowest total is 14. Caching means we solve at most 2ⁿ sets instead of checking n! full orders.",
      ],
    ],
  },
  {
    name: "Graph Coloring",
    page: 120,
    ref: "A.2",
    question:
      "How few colors can we use if neighbors must have different colors?",
    idea: "Give one color to a group with no edges inside it. Remove that group and reuse the fewest colors needed for what remains. Try every eligible group.",
    run: [
      [
        "Share a color",
        "A and D have no edge between them. They can both take purple. This group is maximal: no other vertex can join it.",
      ],
      [
        "Solve the smaller graph",
        "B and C are neighbors. They can’t share a color, so the remaining graph needs two more colors.",
      ],
      [
        "Check the minimum",
        "Three colors work. The triangle A, B, C forces three different colors, so no other first group can do better.",
      ],
    ],
    code: [
      [
        "from functools import cache\nfrom itertools import combinations",
        "Prepare two tools",
        "One remembers previous answers. The other lists groups of a given size without repeating different orders.",
      ],
      [
        "def colors(adj):\n    @cache",
        "Read the graph",
        "Use a dictionary mapping each vertex to its set of neighbors in an undirected graph. Cache answers for the remaining vertices.",
      ],
      [
        "    def best(left):\n        answer = len(left)",
        "Give everyone a color",
        "One color per vertex always works. For an empty graph this already gives zero.",
      ],
      [
        "        for k in range(1, len(left) + 1):\n            for group in combinations(left, k):",
        "Try each nonempty group",
        "The notes use maximal groups. For readability we test all groups, which costs more time.",
      ],
      [
        "                g = set(group)\n                if all(not adj[v] & g for v in g):",
        "Check for shared edges",
        "Intersect each member’s neighbors with the group. Every intersection must be empty.",
      ],
      [
        "                    rest = best(left - g)\n                    answer = min(answer, 1 + rest)",
        "Spend one color",
        "Reuse the answer for the remaining vertices, then add one for this group. Keep the smallest result.",
      ],
      [
        "        return answer\n    return best(frozenset(adj))",
        "Start with the entire graph",
        "The answer is 3. Each vertex is gone, in the new group, or still waiting. That gives at most 3ⁿ group checks across all states.",
      ],
    ],
  },
  {
    name: "Hamiltonian Path",
    page: 121,
    ref: "A.3",
    question:
      "Can we follow the arrows from S to T and visit every vertex once?",
    idea: "Count walks of exactly three steps, even ones that repeat a vertex. Then subtract walks that miss a required stop. Only paths that visit everyone survive.",
    run: [
      [
        "Count step by step",
        "Start with one way to reach S. Each arrow passes its starting count to the next step. After one step we have one way to reach A.",
      ],
      [
        "Allow repeated stops",
        "After two steps we can be at A or B. Both have an arrow to T, so two walks reach T in three steps.",
      ],
      [
        "Exclude missing stops",
        "Ban B and count again: S → A → A → T remains. Banning A leaves zero walks. Add back walks missing both, since we subtracted them twice.",
      ],
      [
        "Read the count",
        "2 − 1 − 0 + 0 = 1. The surviving walk must use both middle spots for different vertices. It’s a Hamiltonian path.",
      ],
    ],
    code: [
      [
        "from itertools import combinations\ndef paths(adj, s, t):",
        "Count paths between two stops",
        "Use a dictionary of outgoing neighbors, including an empty list for any dead end. Start and finish are distinct.",
      ],
      [
        "    middle = set(adj) - {s, t}\n    total = 0",
        "Identify required stops",
        "Only the middle vertices might be missing from a walk that starts at S and ends at T.",
      ],
      [
        "    for k in range(len(middle) + 1):\n        for group in combinations(middle, k):",
        "Try every ban list",
        "Start with no bans, then exclude one vertex at a time, then pairs, and so on.",
      ],
      [
        "            banned = set(group)\n            ways = {s: 1}",
        "Restart the count",
        "There is one zero-step walk at S. Missing dictionary entries mean zero.",
      ],
      [
        "            for _ in range(len(adj) - 1):\n                nxt = {}",
        "Advance one step",
        "With four vertices we need exactly three moves. A fresh dictionary keeps steps separate.",
      ],
      [
        "                for u, count in ways.items():\n                    for v in adj[u]:",
        "Follow each arrow",
        "Every walk ending at u can continue along each outgoing edge.",
      ],
      [
        "                        if v not in banned:\n                            nxt[v] = nxt.get(v, 0) + count",
        "Merge arrivals",
        "Skip forbidden stops. Otherwise add the incoming count to any walks that already reached v this round.",
      ],
      [
        "                ways = nxt",
        "Keep just one layer",
        "The next round only needs counts from this round. There’s no need to store all walks.",
      ],
      [
        "            total += (-1)**k * ways.get(t, 0)\n    return total",
        "Cancel incomplete walks",
        "Odd ban sizes subtract and even ones add back overlaps. A positive count means yes. With r middle vertices, this runs 2ʳ small counting tables in sequence.",
      ],
    ],
  },
  {
    name: "Bin Packing",
    page: 123,
    ref: "A.3",
    question: "Can two bins of capacity 3 hold both items, of sizes 2 and 3?",
    idea: "Count ways to fill one bin, temporarily allowing copies. Combine bins and cancel arrangements that miss an item. If every item appears, we can discard extra copies.",
    run: [
      [
        "Count one bin",
        "The empty list uses 0 space. Appending A makes size 2, and appending B makes size 3. Nothing else fits.",
      ],
      [
        "Combine two bins",
        "Each bin has three options, so there are 3 × 3 = 9 ordered pairs. Some leave an item out.",
      ],
      [
        "Subtract missing items",
        "Without A, each bin has two choices: empty or B. That removes 4 pairs. Likewise remove 4 without B. Add back the double-empty pair once.",
      ],
      [
        "Check for a packing",
        "9 − 4 − 4 + 1 = 2. Both surviving pairs put one item in each bin. A positive count proves the items fit.",
      ],
    ],
    code: [
      [
        "from itertools import combinations\ndef fits(sizes, bins, cap):",
        "Describe the bins",
        "Use positive integer sizes, identical capacity limits and a fixed number of bins. Each item has its own index.",
      ],
      [
        "    ids = set(range(len(sizes)))\n    total = 0",
        "Keep items distinct",
        "Even two items of the same size must both appear. Count by index to tell them apart.",
      ],
      [
        "    for k in range(len(ids) + 1):\n        for group in combinations(ids, k):",
        "Exclude sets of items",
        "As in the path problem, count all possibilities first, then correct for everything that’s missing.",
      ],
      [
        "            allowed = ids - set(group)\n            ways = [1] + [0] * cap",
        "Start with one empty list",
        "Box j counts ordered lists that fill exactly j units in one bin. Only the empty list is known so far.",
      ],
      [
        "            for j in range(1, cap + 1):\n                for i in allowed:",
        "Choose the last item",
        "Build small totals first. For each total, consider each allowed item as the last one added.",
      ],
      [
        "                    if sizes[i] <= j:\n                        ways[j] += ways[j - sizes[i]]",
        "Reuse smaller lists",
        "Append the item to every list that fills the remaining space. Copies are allowed at this counting stage.",
      ],
      [
        "            pairs = sum(ways) ** bins",
        "Combine independent bins",
        "Sum all legal fill levels. Raise that number to the bin count because each bin chooses its own list.",
      ],
      [
        "            total += (-1)**k * pairs\n    return total > 0",
        "Keep complete arrangements",
        "Alternating signs cancel every arrangement missing an item. The count includes copies, but removing extras only frees space. We fill 2ⁿ tables, each taking O(n × capacity) additions.",
      ],
    ],
  },
];
