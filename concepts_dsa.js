window.GO_CONCEPTS = (window.GO_CONCEPTS || []).concat([
	{
		id: "dsa-two-sum",
		level: "DSA",
		category: "Arrays & Hashing",
		number: "22",
		title: "Two Sum — Complement Hash Map (O(n))",
		tagline: "Find two distinct indices whose values sum to `target` in one O(n) pass by indexing seen complements in a hash map.",
		explanation: [
			{
				heading: "Problem & Constraints",
				body: "Given an integer slice `nums` and an integer `target`, return the indices `[i, j]` (`i != j`) such that `nums[i] + nums[j] == target`. Assume a valid pair exists; elements may repeat (e.g., `[3, 3], target = 6`), and the array is not guaranteed to be sorted."
			},
			{
				heading: "Why Naive Fails & Why Optimal Works",
				body: "Checking every pair `(i, j)` with nested loops takes `O(n^2)` time, which times out for `n = 10^5`. Sorting first would scramble the original indices unless we allocate index pairs (`O(n log n)`). Instead, at each element `x = nums[i]`, we only care whether its exact complement `need = target - x` has already appeared. Storing `seen[value] = index` in a Go `map[int]int` turns the inner search into an `O(1)` lookup."
			},
			{
				heading: "Complexity Tradeoff",
				body: "Single-pass hashing cuts runtime from `O(n^2)` to **O(n)** expected time at the cost of **O(n)** extra hash-map space. Checking `seen[need]` *before* inserting `seen[x] = i` cleanly handles duplicate values like `3 + 3 = 6` without ever pairing an index with itself."
			}
		],
		keyTakeaways: [
			"Turn \"find partner satisfying `a + b == target`\" into an `O(1)` complement lookup `need = target - x`.",
			"Always check the map *before* inserting the current index so `[3, 3], target=6` returns `[0, 1]`, not `[0, 0]`.",
			"Pre-size `make(map[int]int, len(nums))` to reduce map bucket reallocations on large inputs.",
			"Time: `O(n)` average | Space: `O(n)`."
		],
		visual: {
			type: "stepper",
			steps: [
				{
					label: "Naive vs Complement",
					caption: "Replace the `O(n^2)` nested pair scan with an `O(1)` lookup for `need = target - x` in `seen`.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparing O(n^2) nested scan with O(n) complement hash map">
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">1. Two Sum: nums = [2, 11, 7, 15], target = 9</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Instead of scanning all pairs, ask: have I already seen (target - x)?</text>

  <rect x="28" y="76" width="290" height="148" rx="10" fill="#f43f5e" fill-opacity="0.10" stroke="#f43f5e" stroke-width="1.5"/>
  <rect x="44" y="88" width="128" height="22" rx="6" fill="#e11d48"/>
  <text x="108" y="103" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">Naive O(n^2)</text>
  <text x="44" y="136" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">for i := range nums {</text>
  <text x="44" y="158" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">  for j := i+1; j &lt; n; j++</text>
  <text x="44" y="180" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">}</text>
  <text x="44" y="206" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.75">~5B ops when n = 100,000</text>

  <rect x="352" y="76" width="300" height="148" rx="10" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <rect x="368" y="88" width="144" height="22" rx="6" fill="#059669"/>
  <text x="440" y="103" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">Optimal O(n)</text>
  <text x="368" y="136" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">need := target - x</text>
  <text x="368" y="158" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">if j, ok := seen[need]; ok</text>
  <text x="368" y="180" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">seen[x] = i</text>
  <text x="368" y="206" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.75">100k ops + O(n) map space</text>

  <text x="340" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Trading O(n) memory for O(1) lookup turns quadratic search into a single linear pass.</text>
</svg>`
				},
				{
					label: "Insert Misses",
					caption: "For `i=0 (2)` and `i=1 (11)`, neither complement (`7`, `-2`) is in `seen`, so both are recorded.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Indexing first two elements into seen map">
  <defs>
    <marker id="arr-c22-s2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0ea5e9"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">2. Pass i=0 and i=1: misses get stored in seen[val] = idx</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">target = 9</text>

  <rect x="28" y="84" width="68" height="58" rx="8" fill="#0ea5e9" fill-opacity="0.18" stroke="#0ea5e9" stroke-width="1.8"/>
  <text x="62" y="118" text-anchor="middle" font-family="ui-monospace, monospace" font-size="16" font-weight="700" fill="currentColor">2</text>
  <text x="62" y="160" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.72">i=0</text>

  <rect x="106" y="84" width="68" height="58" rx="8" fill="#0ea5e9" fill-opacity="0.18" stroke="#0ea5e9" stroke-width="1.8"/>
  <text x="140" y="118" text-anchor="middle" font-family="ui-monospace, monospace" font-size="16" font-weight="700" fill="currentColor">11</text>
  <text x="140" y="160" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.72">i=1</text>

  <rect x="184" y="84" width="68" height="58" rx="8" fill="#64748b" fill-opacity="0.08" stroke="#64748b" stroke-dasharray="4 3"/>
  <text x="218" y="118" text-anchor="middle" font-family="ui-monospace, monospace" font-size="16" fill="currentColor" opacity="0.55">7</text>
  <text x="218" y="160" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.55">i=2</text>

  <rect x="262" y="84" width="68" height="58" rx="8" fill="#64748b" fill-opacity="0.08" stroke="#64748b" stroke-dasharray="4 3"/>
  <text x="296" y="118" text-anchor="middle" font-family="ui-monospace, monospace" font-size="16" fill="currentColor" opacity="0.55">15</text>
  <text x="296" y="160" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.55">i=3</text>

  <line x1="340" y1="113" x2="394" y2="113" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c22-s2)"/>

  <rect x="406" y="76" width="246" height="136" rx="10" fill="#8b5cf6" fill-opacity="0.12" stroke="#8b5cf6" stroke-width="1.5"/>
  <rect x="422" y="88" width="124" height="22" rx="6" fill="#7c3aed"/>
  <text x="484" y="103" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">seen map</text>
  <text x="422" y="136" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">seen[2]  = 0  (need 7: miss)</text>
  <text x="422" y="164" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">seen[11] = 1  (need -2: miss)</text>
  <text x="422" y="192" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.72">Stored value -&gt; index</text>

  <text x="340" y="254" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Every missed element becomes instantly discoverable for any future partner.</text>
</svg>`
				},
				{
					label: "Complement Hit",
					caption: "At `i=2 (x=7)`, `need = 9 - 7 = 2` hits `seen[2] == 0`, immediately returning `[0, 2]`.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Complement hit at index 2 returning [0, 2]">
  <defs>
    <marker id="arr-c22-s3" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#10b981"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">3. At i=2 (x=7): need = 9 - 7 = 2 hits seen[2] == 0</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Returns [0, 2] immediately without scanning i=3</text>

  <rect x="28" y="84" width="68" height="58" rx="8" fill="#10b981" fill-opacity="0.22" stroke="#10b981" stroke-width="2"/>
  <text x="62" y="118" text-anchor="middle" font-family="ui-monospace, monospace" font-size="16" font-weight="700" fill="currentColor">2</text>
  <text x="62" y="160" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="currentColor">[0] match</text>

  <rect x="106" y="84" width="68" height="58" rx="8" fill="#64748b" fill-opacity="0.10" stroke="#64748b"/>
  <text x="140" y="118" text-anchor="middle" font-family="ui-monospace, monospace" font-size="16" fill="currentColor">11</text>

  <rect x="184" y="84" width="68" height="58" rx="8" fill="#10b981" fill-opacity="0.22" stroke="#10b981" stroke-width="2"/>
  <text x="218" y="118" text-anchor="middle" font-family="ui-monospace, monospace" font-size="16" font-weight="700" fill="currentColor">7</text>
  <text x="218" y="160" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="currentColor">[2] cur</text>

  <rect x="262" y="84" width="68" height="58" rx="8" fill="#64748b" fill-opacity="0.06" stroke="#64748b" stroke-dasharray="4 3"/>
  <text x="296" y="118" text-anchor="middle" font-family="ui-monospace, monospace" font-size="16" fill="currentColor" opacity="0.45">15</text>

  <line x1="340" y1="113" x2="394" y2="113" stroke="#10b981" stroke-width="2.2" marker-end="url(#arr-c22-s3)"/>

  <rect x="406" y="76" width="246" height="136" rx="10" fill="#10b981" fill-opacity="0.14" stroke="#10b981" stroke-width="1.8"/>
  <rect x="422" y="88" width="94" height="22" rx="6" fill="#059669"/>
  <text x="469" y="103" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">HIT!</text>
  <text x="422" y="136" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">need := 9 - 7 = 2</text>
  <text x="422" y="162" font-family="ui-monospace, monospace" font-size="12.5" fill="currentColor">j, ok := seen[2] // 0, true</text>
  <text x="422" y="190" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">return []int{0, 2}</text>

  <text x="340" y="254" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">2 + 7 == 9 found in 3 steps—index 3 (15) never even needs to be visited.</text>
</svg>`
				},
				{
					label: "Duplicate Safe Order",
					caption: "Checking `seen[need]` before writing `seen[x] = i` guarantees `[3, 3], target=6` returns `[0, 1]`.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Handling duplicate numbers without self-matching">
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">4. Edge case [3, 3], target = 6: lookup BEFORE insert</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Prevents an element from matching itself (i == j)</text>

  <rect x="28" y="78" width="296" height="138" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
  <rect x="44" y="90" width="96" height="22" rx="6" fill="#0284c7"/>
  <text x="92" y="105" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">i = 0 (3)</text>
  <text x="44" y="138" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">1. lookup seen[3] -&gt; false</text>
  <text x="44" y="164" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">2. insert seen[3] = 0</text>
  <text x="44" y="192" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.75">Cannot self-pair with i=0</text>

  <rect x="356" y="78" width="296" height="138" rx="10" fill="#10b981" fill-opacity="0.14" stroke="#10b981" stroke-width="1.8"/>
  <rect x="372" y="90" width="96" height="22" rx="6" fill="#059669"/>
  <text x="420" y="105" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">i = 1 (3)</text>
  <text x="372" y="138" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">1. lookup seen[3] -&gt; 0, true</text>
  <text x="372" y="164" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">2. return []int{0, 1}</text>
  <text x="372" y="192" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.75">Returns before seen[3] overwrites</text>

  <text x="340" y="254" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Single-pass lookup-then-insert avoids overwriting seen[3] before pairing.</text>
</svg>`
				}
			]
		},
		code: {
			filename: "two_sum.go",
			source: `package main

import "fmt"

func twoSum(nums []int, target int) []int {
	seen := make(map[int]int, len(nums))
	for i, x := range nums {
		need := target - x
		if j, ok := seen[need]; ok {
			return []int{j, i}
		}
		seen[x] = i
	}
	return nil
}

func main() {
	fmt.Println("case 1:", twoSum([]int{2, 11, 7, 15}, 9))
	fmt.Println("case 2:", twoSum([]int{3, 3}, 6))
	fmt.Println("case 3:", twoSum([]int{-1, -2, -3, -4, -5}, -8))
}`,
			expectedOutput: `case 1: [0 2]
case 2: [0 1]
case 3: [2 4]`,
			walkthrough: [
				{ lines: "6", note: "Pre-allocate `seen` map (`value -> index`) sized to `len(nums)` to minimize hash bucket splits." },
				{ lines: "8-11", note: "Check `seen[target - x]` *before* inserting `x` so duplicate elements (`[3, 3]`) match distinct indices." },
				{ lines: "12", note: "Record current value and index for future iterations." }
			]
		}
	},
	{
		id: "dsa-sliding-window",
		level: "DSA",
		category: "Sliding Window",
		number: "23",
		title: "Longest Substring Without Repeating Characters — Sliding Window (O(n))",
		tagline: "Maintain a non-repeating window `[left..right]` and jump `left` past duplicates in `O(1)` using a fixed `[256]int` last-seen array.",
		explanation: [
			{
				heading: "Problem & Constraints",
				body: "Given a string `s`, find the length of the longest contiguous substring with all unique characters (for example, `\"abcabcbb\"` -> `3` for `\"abc\"`, `\"bbbbb\"` -> `1`, `\"pwwkew\"` -> `3` for `\"wke\"`)."
			},
			{
				heading: "Why Naive Fails & Why Optimal Works",
				body: "Testing all `O(n^2)` substrings for uniqueness takes `O(n^3)` (or `O(n^2)` with a set). Instead, keep a valid window `[left..right]` whose characters are guaranteed unique. As `right` advances, if `s[right]` was previously seen at `prev >= left`, we don't need to step `left` one-by-one—`left` jumps straight to `prev + 1`."
			},
			{
				heading: "Complexity Tradeoff",
				body: "For ASCII bytes, tracking `lastSeen[256]int` (initialized to `-1`, or storing `index + 1` on a zero-valued `[256]int`!) avoids even allocating a heap `map`, giving **O(n)** time and **O(1)** stack space (`2 KB`). Notice the crucial guard `prev >= left` (or `nextStart > left`): stale indices before `left` must never pull `left` backward."
			}
		],
		keyTakeaways: [
			"Storing `lastPos[ch] = i + 1` lets a zero-valued `[256]int` array work without initializing `-1`.",
			"Only advance `left` monotonically (`if lastPos[ch] > left { left = lastPos[ch] }`) so stale matches before `left` are ignored.",
			"Sliding window updates `best = max(best, right - left + 1)` at every step in a single pass.",
			"Time: `O(n)` | Space: `O(1)` for ASCII (`O(k)` alphabet size for arbitrary Unicode runes)."
		],
		visual: {
			type: "stepper",
			steps: [
				{
					label: "Window & Last-Seen",
					caption: "Track `[left..right]` plus `lastPos[ch]` (1-based next safe start) in a zero-value `[256]int` array.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sliding window pointers and last-seen table">
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">1. Sliding window invariant: all chars inside [left..right] are unique</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">s = "abcabcbb", lastPos[ch] stores (index + 1)</text>

  <rect x="28" y="84" width="54" height="54" rx="8" fill="#10b981" fill-opacity="0.18" stroke="#10b981"/>
  <text x="55" y="116" text-anchor="middle" font-family="ui-monospace, monospace" font-size="17" font-weight="700" fill="currentColor">a</text>
  <text x="55" y="156" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" fill="currentColor" opacity="0.72">0</text>

  <rect x="88" y="84" width="54" height="54" rx="8" fill="#64748b" fill-opacity="0.08" stroke="#64748b" stroke-dasharray="4 3"/>
  <text x="115" y="116" text-anchor="middle" font-family="ui-monospace, monospace" font-size="17" fill="currentColor" opacity="0.5">b</text>
  <text x="115" y="156" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" fill="currentColor" opacity="0.5">1</text>

  <rect x="148" y="84" width="54" height="54" rx="8" fill="#64748b" fill-opacity="0.08" stroke="#64748b" stroke-dasharray="4 3"/>
  <text x="175" y="116" text-anchor="middle" font-family="ui-monospace, monospace" font-size="17" fill="currentColor" opacity="0.5">c</text>
  <rect x="208" y="84" width="54" height="54" rx="8" fill="#64748b" fill-opacity="0.08" stroke="#64748b" stroke-dasharray="4 3"/>
  <text x="235" y="116" text-anchor="middle" font-family="ui-monospace, monospace" font-size="17" fill="currentColor" opacity="0.5">a</text>
  <rect x="268" y="84" width="54" height="54" rx="8" fill="#64748b" fill-opacity="0.08" stroke="#64748b" stroke-dasharray="4 3"/>
  <text x="295" y="116" text-anchor="middle" font-family="ui-monospace, monospace" font-size="17" fill="currentColor" opacity="0.5">b</text>
  <rect x="328" y="84" width="54" height="54" rx="8" fill="#64748b" fill-opacity="0.08" stroke="#64748b" stroke-dasharray="4 3"/>
  <text x="355" y="116" text-anchor="middle" font-family="ui-monospace, monospace" font-size="17" fill="currentColor" opacity="0.5">c</text>

  <rect x="412" y="76" width="240" height="138" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
  <rect x="428" y="88" width="128" height="22" rx="6" fill="#0284c7"/>
  <text x="492" y="103" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">lastPos[256]int</text>
  <text x="428" y="136" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">left = 0, right = 0</text>
  <text x="428" y="162" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">lastPos['a'] = 1</text>
  <text x="428" y="188" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">best = 1</text>

  <text x="340" y="254" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Using [256]int on the stack avoids heap map allocations completely.</text>
</svg>`
				},
				{
					label: "Expand Cleanly",
					caption: "`right` reaches index `2` (`\"abc\"`): all characters are unseen inside `[0..2]`, growing `best` to `3`.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Window expanding across abc to length 3">
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">2. Expand right=0..2: window "abc" has 0 repeats -> best = 3</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">right=2 ('c'): lastPos['c'] was 0 (&lt;= left), so left stays 0</text>

  <rect x="28" y="76" width="178" height="72" rx="10" fill="#10b981" fill-opacity="0.14" stroke="#10b981" stroke-width="2"/>
  <text x="56" y="116" text-anchor="middle" font-family="ui-monospace, monospace" font-size="18" font-weight="700" fill="currentColor">a</text>
  <text x="116" y="116" text-anchor="middle" font-family="ui-monospace, monospace" font-size="18" font-weight="700" fill="currentColor">b</text>
  <text x="176" y="116" text-anchor="middle" font-family="ui-monospace, monospace" font-size="18" font-weight="700" fill="currentColor">c</text>
  <text x="56" y="166" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="currentColor">L=0</text>
  <text x="176" y="166" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="currentColor">R=2</text>

  <rect x="218" y="84" width="54" height="54" rx="8" fill="#64748b" fill-opacity="0.08" stroke="#64748b" stroke-dasharray="4 3"/>
  <text x="245" y="116" text-anchor="middle" font-family="ui-monospace, monospace" font-size="17" fill="currentColor" opacity="0.5">a</text>
  <rect x="278" y="84" width="54" height="54" rx="8" fill="#64748b" fill-opacity="0.08" stroke="#64748b" stroke-dasharray="4 3"/>
  <text x="305" y="116" text-anchor="middle" font-family="ui-monospace, monospace" font-size="17" fill="currentColor" opacity="0.5">b</text>
  <rect x="338" y="84" width="54" height="54" rx="8" fill="#64748b" fill-opacity="0.08" stroke="#64748b" stroke-dasharray="4 3"/>
  <text x="365" y="116" text-anchor="middle" font-family="ui-monospace, monospace" font-size="17" fill="currentColor" opacity="0.5">c</text>

  <rect x="412" y="76" width="240" height="138" rx="10" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <rect x="428" y="88" width="110" height="22" rx="6" fill="#059669"/>
  <text x="483" y="103" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">best = 3</text>
  <text x="428" y="136" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">lastPos['a'] = 1</text>
  <text x="428" y="160" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">lastPos['b'] = 2</text>
  <text x="428" y="184" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">lastPos['c'] = 3</text>

  <text x="340" y="254" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Window length is always (right - left + 1) = (2 - 0 + 1) = 3.</text>
</svg>`
				},
				{
					label: "Jump Left on Repeat",
					caption: "At `right=3 ('a')`, `lastPos['a'] == 1 > left (0)`, so `left` jumps straight to `1` (window `\"bca\"`).",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Left pointer jumping past duplicate character">
  <defs>
    <marker id="arr-c23-s3" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#f59e0b"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">3. Duplicate 'a' at R=3: left jumps to lastPos['a'] = 1</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Evicts old 'a' at index 0 in O(1); new window is "bca" (len 3)</text>

  <rect x="28" y="84" width="54" height="54" rx="8" fill="#f43f5e" fill-opacity="0.14" stroke="#f43f5e"/>
  <text x="55" y="116" text-anchor="middle" font-family="ui-monospace, monospace" font-size="17" fill="currentColor" opacity="0.55">a</text>
  <text x="55" y="156" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="currentColor">dropped</text>

  <rect x="92" y="76" width="180" height="72" rx="10" fill="#10b981" fill-opacity="0.14" stroke="#10b981" stroke-width="2"/>
  <text x="122" y="116" text-anchor="middle" font-family="ui-monospace, monospace" font-size="18" font-weight="700" fill="currentColor">b</text>
  <text x="182" y="116" text-anchor="middle" font-family="ui-monospace, monospace" font-size="18" font-weight="700" fill="currentColor">c</text>
  <text x="242" y="116" text-anchor="middle" font-family="ui-monospace, monospace" font-size="18" font-weight="700" fill="currentColor">a</text>
  <text x="122" y="166" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="currentColor">L=1</text>
  <text x="242" y="166" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="currentColor">R=3</text>

  <path d="M55,176 Q88,196 118,176" fill="none" stroke="#f59e0b" stroke-width="2" marker-end="url(#arr-c23-s3)"/>

  <rect x="412" y="76" width="240" height="138" rx="10" fill="#f59e0b" fill-opacity="0.12" stroke="#f59e0b" stroke-width="1.5"/>
  <rect x="428" y="88" width="128" height="22" rx="6" fill="#d97706"/>
  <text x="492" y="103" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">Jump left = 1</text>
  <text x="428" y="136" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">lastPos['a'] = 1 &gt; 0</text>
  <text x="428" y="160" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">update lastPos['a'] = 4</text>
  <text x="428" y="186" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">len = 3 - 1 + 1 = 3</text>

  <text x="340" y="254" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Even as right keeps advancing, left never moves backward.</text>
</svg>`
				},
				{
					label: "Ignore Stale Index",
					caption: "In `\"abba\"`, when `R=3 ('a')`, `lastPos['a'] == 1 < left (2)`: the guard prevents `left` from jumping backward!",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Monotonic left pointer ignoring stale index in abba">
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">4. Classic edge case "abba": ignore stale indices &lt; left</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">At R=3 ('a'), left is already at 2 because of "bb"</text>

  <rect x="28" y="84" width="54" height="54" rx="8" fill="#64748b" fill-opacity="0.10" stroke="#64748b"/>
  <text x="55" y="116" text-anchor="middle" font-family="ui-monospace, monospace" font-size="17" fill="currentColor" opacity="0.55">a</text>
  <text x="55" y="156" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" fill="currentColor" opacity="0.65">0 (stale)</text>

  <rect x="88" y="84" width="54" height="54" rx="8" fill="#64748b" fill-opacity="0.10" stroke="#64748b"/>
  <text x="115" y="116" text-anchor="middle" font-family="ui-monospace, monospace" font-size="17" fill="currentColor" opacity="0.55">b</text>
  <text x="115" y="156" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" fill="currentColor" opacity="0.65">1</text>

  <rect x="150" y="76" width="124" height="72" rx="10" fill="#10b981" fill-opacity="0.14" stroke="#10b981" stroke-width="2"/>
  <text x="180" y="116" text-anchor="middle" font-family="ui-monospace, monospace" font-size="18" font-weight="700" fill="currentColor">b</text>
  <text x="242" y="116" text-anchor="middle" font-family="ui-monospace, monospace" font-size="18" font-weight="700" fill="currentColor">a</text>
  <text x="180" y="166" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="currentColor">L=2</text>
  <text x="242" y="166" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="currentColor">R=3</text>

  <rect x="316" y="76" width="336" height="138" rx="10" fill="#8b5cf6" fill-opacity="0.12" stroke="#8b5cf6" stroke-width="1.5"/>
  <rect x="332" y="88" width="168" height="22" rx="6" fill="#7c3aed"/>
  <text x="416" y="103" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">Monotonic Guard</text>
  <text x="332" y="136" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">if lastPos['a'] &gt; left {</text>
  <text x="332" y="158" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">    left = lastPos['a']</text>
  <text x="332" y="180" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">} // 1 &gt; 2 is false -&gt; keep L=2!</text>
  <text x="332" y="202" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">Window "ba" stays valid (len 2)</text>

  <text x="340" y="254" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Without the > left check, left would jump back to 1 and include the duplicate "bb"!</text>
</svg>`
				}
			]
		},
		code: {
			filename: "longest_unique_substr.go",
			source: `package main

import "fmt"

func lengthOfLongestSubstring(s string) int {
	var lastPos [256]int
	left, best := 0, 0
	for right := 0; right < len(s); right++ {
		ch := s[right]
		if lastPos[ch] > left {
			left = lastPos[ch]
		}
		lastPos[ch] = right + 1
		if cur := right - left + 1; cur > best {
			best = cur
		}
	}
	return best
}

func main() {
	for _, s := range []string{"abcabcbb", "bbbbb", "pwwkew", "abba", ""} {
		fmt.Printf("%q -> %d\\n", s, lengthOfLongestSubstring(s))
	}
}`,
			expectedOutput: `"abcabcbb" -> 3
"bbbbb" -> 1
"pwwkew" -> 3
"abba" -> 2
"" -> 0`,
			walkthrough: [
				{ lines: "6", note: "Stack-allocated `[256]int` stores `index + 1` so zero values cleanly mean \"unseen\"." },
				{ lines: "10-12", note: "If `ch` was seen inside `[left..right]`, advance `left` monotonically past the prior occurrence." },
				{ lines: "13-16", note: "Record `right + 1` and update `best` with the current window width `right - left + 1`." }
			]
		}
	},
	{
		id: "dsa-monotonic-stack",
		level: "DSA",
		category: "Stacks & Queues",
		number: "24",
		title: "Daily Temperatures — Monotonic Decreasing Stack (O(n))",
		tagline: "Find how many days until a warmer temperature for every day in `O(n)` using a stack of unresolved indices sorted by decreasing temperature.",
		explanation: [
			{
				heading: "Problem & Constraints",
				body: "Given daily temperatures `temps` (`len <= 10^5`), return a slice `ans` where `ans[i]` is the number of days you must wait after day `i` to get a strictly warmer temperature (`0` if no warmer day ever arrives)."
			},
			{
				heading: "Why Naive Fails & Why Optimal Works",
				body: "Scanning forward from each day `i` to find the first `j > i` with `temps[j] > temps[i]` takes `O(n^2)` on monotonically decreasing inputs like `[90, 89, 88, ...]`. Instead, store indices of waiting days on a stack. Whenever today's temperature `temps[i]` is warmer than the day at the stack top, today resolves that day's answer (`i - top`) and pops it—keeping the stack monotonically non-increasing."
			},
			{
				heading: "Complexity Tradeoff",
				body: "Even though a `for` loop pops inside the outer `for` loop, each index is pushed **once** and popped **at most once**. Total stack operations never exceed `2n`, yielding strict **O(n)** time and **O(n)** worst-case stack space."
			}
		],
		keyTakeaways: [
			"Monotonic decreasing stacks answer \"next greater element to the right\" in `O(n)` amortized time.",
			"Store **indices** (not raw temperatures) on the stack so the wait distance `i - prevIdx` is computed directly.",
			"Indices remaining on the stack at the end automatically keep their `0` zero-value answer.",
			"Time: `O(n)` | Space: `O(n)`."
		],
		visual: {
			type: "stepper",
			steps: [
				{
					label: "Decreasing Stack Rule",
					caption: "The stack holds indices of unresolved days whose temperatures stay strictly non-increasing from bottom to top.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Monotonic decreasing stack invariant">
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">1. Monotonic stack stores indices waiting for a warmer day</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">temps = [73, 74, 75, 71, 69, 72]</text>

  <rect x="28" y="78" width="330" height="138" rx="10" fill="#0ea5e9" fill-opacity="0.10" stroke="#0ea5e9" stroke-width="1.5"/>
  <text x="44" y="104" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="currentColor">When a warmer day arrives:</text>
  <text x="44" y="132" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">while temps[i] &gt; temps[top]:</text>
  <text x="44" y="156" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">  prev := pop()</text>
  <text x="44" y="180" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">  ans[prev] = i - prev</text>
  <text x="44" y="204" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.72">Then push i onto stack</text>

  <rect x="382" y="78" width="270" height="138" rx="10" fill="#8b5cf6" fill-opacity="0.12" stroke="#8b5cf6" stroke-width="1.5"/>
  <rect x="398" y="90" width="134" height="22" rx="6" fill="#7c3aed"/>
  <text x="465" y="105" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">Stack Invariant</text>
  <text x="398" y="138" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">bottom &gt;= ... &gt;= top</text>
  <text x="398" y="164" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor">Cooler days stack on top;</text>
  <text x="398" y="186" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor">warmer day sweeps smaller tops.</text>

  <text x="340" y="254" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">ans starts zero-filled—any day never popped automatically keeps 0.</text>
</svg>`
				},
				{
					label: "Stack Cooler Days",
					caption: "Days `2 (75)`, `3 (71)`, and `4 (69)` decrease monotonically, so all three stack up waiting.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Stacking cooler days 75, 71, 69">
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">2. Days i=2..4: 75 -&gt; 71 -&gt; 69 decrease, so indices pile up</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">73 and 74 already resolved (ans[0]=1, ans[1]=1)</text>

  <rect x="28" y="84" width="52" height="52" rx="7" fill="#10b981" fill-opacity="0.16" stroke="#10b981"/>
  <text x="54" y="114" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="currentColor">73</text>
  <text x="54" y="152" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" fill="currentColor">ans=1</text>

  <rect x="86" y="84" width="52" height="52" rx="7" fill="#10b981" fill-opacity="0.16" stroke="#10b981"/>
  <text x="112" y="114" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="currentColor">74</text>
  <text x="112" y="152" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" fill="currentColor">ans=1</text>

  <rect x="144" y="84" width="52" height="52" rx="7" fill="#0ea5e9" fill-opacity="0.18" stroke="#0ea5e9" stroke-width="1.8"/>
  <text x="170" y="114" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="currentColor">75</text>
  <text x="170" y="152" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" fill="currentColor">[2]</text>

  <rect x="202" y="84" width="52" height="52" rx="7" fill="#0ea5e9" fill-opacity="0.18" stroke="#0ea5e9" stroke-width="1.8"/>
  <text x="228" y="114" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="currentColor">71</text>
  <text x="228" y="152" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" fill="currentColor">[3]</text>

  <rect x="260" y="84" width="52" height="52" rx="7" fill="#0ea5e9" fill-opacity="0.18" stroke="#0ea5e9" stroke-width="1.8"/>
  <text x="286" y="114" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="currentColor">69</text>
  <text x="286" y="152" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" fill="currentColor">[4]</text>

  <rect x="318" y="84" width="52" height="52" rx="7" fill="#64748b" fill-opacity="0.08" stroke="#64748b" stroke-dasharray="4 3"/>
  <text x="344" y="114" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" fill="currentColor" opacity="0.5">72</text>
  <text x="344" y="152" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" fill="currentColor" opacity="0.5">[5]</text>

  <rect x="404" y="72" width="248" height="154" rx="10" fill="#8b5cf6" fill-opacity="0.10" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="528" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="currentColor">Decreasing Stack (Top Up)</text>
  <rect x="424" y="104" width="208" height="32" rx="6" fill="#0284c7"/>
  <text x="528" y="125" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#ffffff">[TOP] idx=4 (69)</text>
  <rect x="424" y="142" width="208" height="32" rx="6" fill="#0ea5e9" fill-opacity="0.18" stroke="#0ea5e9"/>
  <text x="528" y="163" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">idx=3 (71)</text>
  <rect x="424" y="180" width="208" height="32" rx="6" fill="#0ea5e9" fill-opacity="0.18" stroke="#0ea5e9"/>
  <text x="528" y="201" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">idx=2 (75)</text>

  <text x="340" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Notice temperatures inside the stack always descend: 75 &gt; 71 &gt; 69.</text>
</svg>`
				},
				{
					label: "Multi-Pop Resolve",
					caption: "Day `5 (72)` is warmer than `69` and `71`, popping both (`ans[4]=1`, `ans[3]=2`) before stopping at `75`.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Warmer day 72 popping days 4 and 3 from stack">
  <defs>
    <marker id="arr-c24-s3" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#10b981"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">3. Day i=5 (72) arrives: pops 69 &amp; 71, stops below 75</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">72 &gt; 69 (pop 4), 72 &gt; 71 (pop 3), 72 &lt;= 75 (stop &amp; push 5)</text>

  <rect x="28" y="80" width="166" height="128" rx="10" fill="#f59e0b" fill-opacity="0.14" stroke="#f59e0b" stroke-width="1.8"/>
  <rect x="44" y="92" width="110" height="22" rx="6" fill="#d97706"/>
  <text x="99" y="107" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">i=5 (72)</text>
  <text x="44" y="140" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">ans[4] = 5-4 = 1</text>
  <text x="44" y="166" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">ans[3] = 5-3 = 2</text>
  <text x="44" y="192" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">75 stays unresolved</text>

  <line x1="194" y1="144" x2="262" y2="144" stroke="#10b981" stroke-width="2.2" marker-end="url(#arr-c24-s3)"/>

  <rect x="274" y="76" width="378" height="146" rx="10" fill="#10b981" fill-opacity="0.10" stroke="#10b981" stroke-width="1.5"/>
  <text x="463" y="98" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="currentColor">Updated Stack After Multi-Pop</text>

  <rect x="294" y="110" width="162" height="44" rx="8" fill="#64748b" fill-opacity="0.10" stroke="#64748b" stroke-dasharray="4 3"/>
  <text x="375" y="137" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.65">popped: [4], [3]</text>

  <rect x="470" y="110" width="162" height="44" rx="8" fill="#059669"/>
  <text x="551" y="137" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#ffffff">[TOP] idx=5 (72)</text>

  <rect x="470" y="164" width="162" height="44" rx="8" fill="#0ea5e9" fill-opacity="0.18" stroke="#0ea5e9"/>
  <text x="551" y="191" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">idx=2 (75)</text>

  <text x="340" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">ans = [1, 1, 0, 2, 1, 0] — idx=2 (75) and idx=5 (72) have no warmer future day.</text>
</svg>`
				},
				{
					label: "Amortized O(n)",
					caption: "Every index enters the stack once and leaves at most once, bounding total work to `<= 2N` operations.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Amortized O(n) push and pop accounting">
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">4. Why nested while-pop is still O(n), not O(n^2)</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Amortized accounting over all N elements</text>

  <rect x="28" y="78" width="296" height="138" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
  <rect x="44" y="90" width="128" height="22" rx="6" fill="#0284c7"/>
  <text x="108" y="105" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">Total Pushes</text>
  <text x="44" y="142" font-family="ui-monospace, monospace" font-size="16" font-weight="700" fill="currentColor">Exactly N pushes</text>
  <text x="44" y="172" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.78">Outer loop pushes each i once.</text>

  <rect x="356" y="78" width="296" height="138" rx="10" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <rect x="372" y="90" width="128" height="22" rx="6" fill="#059669"/>
  <text x="436" y="105" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">Total Pops</text>
  <text x="372" y="142" font-family="ui-monospace, monospace" font-size="16" font-weight="700" fill="currentColor">At most N pops</text>
  <text x="372" y="172" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.78">Once popped, an index never returns.</text>

  <text x="340" y="254" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Total push + pop steps &lt;= 2N -&gt; strict O(n) time and O(n) worst-case space.</text>
</svg>`
				}
			]
		},
		code: {
			filename: "daily_temperatures.go",
			source: `package main

import "fmt"

func dailyTemperatures(temps []int) []int {
	ans := make([]int, len(temps))
	stack := make([]int, 0, len(temps))

	for i, t := range temps {
		for len(stack) > 0 && temps[stack[len(stack)-1]] < t {
			prev := stack[len(stack)-1]
			stack = stack[:len(stack)-1]
			ans[prev] = i - prev
		}
		stack = append(stack, i)
	}
	return ans
}

func main() {
	fmt.Println("case 1:", dailyTemperatures([]int{73, 74, 75, 71, 69, 72, 76, 73}))
	fmt.Println("case 2:", dailyTemperatures([]int{30, 40, 50, 60}))
	fmt.Println("case 3:", dailyTemperatures([]int{90, 80, 70}))
}`,
			expectedOutput: `case 1: [1 1 4 2 1 1 0 0]
case 2: [1 1 1 0]
case 3: [0 0 0]`,
			walkthrough: [
				{ lines: "6-7", note: "Pre-allocate `ans` (zero-filled for unresolved days) and slice-backed `stack` storing indices." },
				{ lines: "10-14", note: "Pop every waiting day cooler than `t` and set its wait distance `i - prev`." },
				{ lines: "15", note: "Push today's index `i` onto the monotonic decreasing stack." }
			]
		}
	},
	{
		id: "dsa-merge-intervals",
		level: "DSA",
		category: "Intervals & Search",
		number: "25",
		title: "Merge Overlapping Intervals — Sort + Greedy Sweep (O(n log n))",
		tagline: "Sort intervals by start time, then sweep once greedily—extending `end = max(end, cur.end)` on overlap or starting a new group.",
		explanation: [
			{
				heading: "Problem & Constraints",
				body: "Given a collection of intervals `[start, end]` (`start <= end`), merge all overlapping intervals and return a slice of mutually disjoint intervals covering the same ranges (e.g., `[[1,3],[8,10],[2,6],[15,18]]` -> `[[1,6],[8,10],[15,18]]`)."
			},
			{
				heading: "Why Naive Fails & Why Optimal Works",
				body: "Without sorting, any new interval could bridge multiple existing groups, requiring `O(n^2)` pairwise merges. Once sorted by `start` ascending, every interval that *can* overlap the current active interval must appear immediately next in the list (`cur.start <= last.end`). That makes a single greedy sweep exact."
			},
			{
				heading: "Complexity Tradeoff",
				body: "Sorting dominates at **O(n log n)** time (`slices.SortFunc`), followed by an **O(n)** greedy pass. Space is **O(n)** for the output slice (or `O(log n)` auxiliary stack space if merging in-place)."
			}
		],
		keyTakeaways: [
			"Sorting by `start` turns arbitrary interval overlap detection into a simple adjacency check: `cur[0] <= last[1]`.",
			"Always use `max(last[1], cur[1])` when merging so nested intervals like `[1,10]` + `[2,5]` don't shrink.",
			"Go 1.21+ `slices.SortFunc` + `cmp.Compare` is cleaner and faster than legacy `sort.Slice`.",
			"Time: `O(n log n)` | Space: `O(n)` output."
		],
		visual: {
			type: "stepper",
			steps: [
				{
					label: "Sort by Start",
					caption: "`slices.SortFunc` orders `[1,3], [8,10], [2,6], [15,18]` by start coordinate so overlaps sit adjacent.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sorting intervals by start coordinate">
  <defs>
    <marker id="arr-c25-s1" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0ea5e9"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">1. Sort intervals by start ascending (O(n log n))</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Adjacent intervals are now the only candidates that can overlap</text>

  <rect x="28" y="76" width="248" height="142" rx="10" fill="#64748b" fill-opacity="0.10" stroke="#64748b"/>
  <text x="44" y="100" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="currentColor">Unsorted Input</text>
  <text x="44" y="128" font-family="ui-monospace, monospace" font-size="12.5" fill="currentColor">[ 1,  3]</text>
  <text x="44" y="154" font-family="ui-monospace, monospace" font-size="12.5" fill="currentColor">[ 8, 10]</text>
  <text x="44" y="180" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">[ 2,  6]  &lt;-- out of order</text>
  <text x="44" y="206" font-family="ui-monospace, monospace" font-size="12.5" fill="currentColor">[15, 18]</text>

  <line x1="276" y1="147" x2="366" y2="147" stroke="#0ea5e9" stroke-width="2.2" marker-end="url(#arr-c25-s1)"/>
  <text x="321" y="133" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" font-weight="700" fill="currentColor">SortFunc</text>

  <rect x="378" y="76" width="274" height="142" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
  <text x="394" y="100" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="currentColor">Sorted by start</text>
  <text x="394" y="128" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">1. [ 1,  3]</text>
  <text x="394" y="154" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">2. [ 2,  6]  &lt;-- overlaps [1,3]!</text>
  <text x="394" y="180" font-family="ui-monospace, monospace" font-size="12.5" fill="currentColor">3. [ 8, 10]</text>
  <text x="394" y="206" font-family="ui-monospace, monospace" font-size="12.5" fill="currentColor">4. [15, 18]</text>

  <text x="340" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Tie-breaking on start isn't even strictly needed because we take max(end).</text>
</svg>`
				},
				{
					label: "Merge Overlap",
					caption: "`[2,6]` starts at `2 <= 3` (last end), so we merge them in-place into `[1, 6]`.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Merging overlapping intervals [1,3] and [2,6]">
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">2. Overlap (cur.start &lt;= last.end): extend last.end = max(3, 6)</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">[1, 3] + [2, 6] -&gt; [1, 6]</text>

  <line x1="40" y1="204" x2="640" y2="204" stroke="#64748b" stroke-width="1.5"/>
  <text x="64" y="222" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor">0</text>
  <text x="144" y="222" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor">2</text>
  <text x="224" y="222" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor">4</text>
  <text x="304" y="222" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor">6</text>
  <text x="384" y="222" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor">8</text>
  <text x="464" y="222" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor">10</text>

  <rect x="104" y="84" width="80" height="32" rx="6" fill="#0ea5e9" fill-opacity="0.20" stroke="#0ea5e9" stroke-width="1.5"/>
  <text x="144" y="105" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">[1, 3]</text>

  <rect x="144" y="122" width="160" height="32" rx="6" fill="#f59e0b" fill-opacity="0.22" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="224" y="143" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">[2, 6]</text>

  <rect x="104" y="162" width="200" height="32" rx="6" fill="#059669"/>
  <text x="204" y="183" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="#ffffff">merged: [1, 6]</text>

  <rect x="384" y="122" width="80" height="32" rx="6" fill="#64748b" fill-opacity="0.12" stroke="#64748b" stroke-dasharray="4 3"/>
  <text x="424" y="143" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">[8,10]</text>

  <text x="340" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Even touching endpoints like [1, 3] and [3, 6] satisfy 3 &lt;= 3 and merge cleanly.</text>
</svg>`
				},
				{
					label: "Append Disjoint",
					caption: "`[8,10]` (`8 > 6`) and `[15,18]` (`15 > 10`) have gaps after the active interval, so they append as new groups.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Appending disjoint intervals [8,10] and [15,18]">
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">3. Gap (cur.start &gt; last.end): append new disjoint interval</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Result: [[1, 6], [8, 10], [15, 18]]</text>

  <line x1="36" y1="184" x2="644" y2="184" stroke="#64748b" stroke-width="1.5"/>

  <rect x="58" y="122" width="160" height="42" rx="8" fill="#10b981" fill-opacity="0.18" stroke="#10b981" stroke-width="1.8"/>
  <text x="138" y="148" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">[1, 6]</text>

  <text x="248" y="148" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.72">8 &gt; 6</text>

  <rect x="278" y="122" width="104" height="42" rx="8" fill="#0ea5e9" fill-opacity="0.18" stroke="#0ea5e9" stroke-width="1.8"/>
  <text x="330" y="148" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">[8, 10]</text>

  <text x="434" y="148" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.72">15 &gt; 10</text>

  <rect x="486" y="122" width="124" height="42" rx="8" fill="#8b5cf6" fill-opacity="0.18" stroke="#8b5cf6" stroke-width="1.8"/>
  <text x="548" y="148" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">[15, 18]</text>

  <text x="340" y="246" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Sorted order guarantees later intervals never overlap earlier groups after a gap.</text>
</svg>`
				},
				{
					label: "Nested Interval Trap",
					caption: "When `[1,10]` precedes `[2,5]`, taking `max(10, 5)` keeps `[1,10]` intact instead of shrinking to `[1,5]`.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Nested interval containment requires max(end)">
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">4. Edge case: nested intervals [1, 10] and [2, 5]</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Never assign last.end = cur.end directly—always use max()</text>

  <rect x="40" y="84" width="380" height="40" rx="8" fill="#0ea5e9" fill-opacity="0.16" stroke="#0ea5e9" stroke-width="1.8"/>
  <text x="230" y="109" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">[1, 10]</text>

  <rect x="86" y="132" width="132" height="36" rx="8" fill="#f59e0b" fill-opacity="0.20" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="152" y="155" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">[2, 5]</text>

  <rect x="40" y="178" width="380" height="38" rx="8" fill="#059669"/>
  <text x="230" y="202" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="#ffffff">end = max(10, 5) = 10  -&gt;  [1, 10]</text>

  <rect x="448" y="84" width="204" height="132" rx="10" fill="#f43f5e" fill-opacity="0.10" stroke="#f43f5e" stroke-width="1.5"/>
  <rect x="464" y="96" width="124" height="22" rx="6" fill="#e11d48"/>
  <text x="526" y="111" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">Bug if no max</text>
  <text x="464" y="144" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">last.end = cur.end</text>
  <text x="464" y="170" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor">Shrinks [1,10] to [1,5]!</text>
  <text x="464" y="196" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.75">Loses range (5..10]</text>

  <text x="340" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">In Go 1.21+, the built-in max(last[1], cur[1]) handles this in one clean expression.</text>
</svg>`
				}
			]
		},
		code: {
			filename: "merge_intervals.go",
			source: `package main

import (
	"cmp"
	"fmt"
	"slices"
)

func mergeIntervals(intervals [][2]int) [][2]int {
	if len(intervals) == 0 {
		return nil
	}
	slices.SortFunc(intervals, func(a, b [2]int) int {
		return cmp.Compare(a[0], b[0])
	})

	merged := [][2]int{intervals[0]}
	for _, cur := range intervals[1:] {
		last := &merged[len(merged)-1]
		if cur[0] <= last[1] {
			last[1] = max(last[1], cur[1])
		} else {
			merged = append(merged, cur)
		}
	}
	return merged
}

func main() {
	fmt.Println("case 1:", mergeIntervals([][2]int{{1, 3}, {8, 10}, {2, 6}, {15, 18}}))
	fmt.Println("case 2:", mergeIntervals([][2]int{{1, 10}, {2, 5}, {10, 12}}))
}`,
			expectedOutput: `case 1: [[1 6] [8 10] [15 18]]
case 2: [[1 12]]`,
			walkthrough: [
				{ lines: "13-15", note: "Sort intervals in-place by `start` (`a[0]`) using `slices.SortFunc` and `cmp.Compare`." },
				{ lines: "19-24", note: "Take a pointer `last` to the active merged interval; extend `last[1]` with `max` on overlap or append a new group." }
			]
		}
	},
	{
		id: "dsa-lru-cache",
		level: "DSA",
		category: "Design & Cache",
		number: "26",
		title: "LRU Cache — container/list + Hash Map (O(1) Get/Put)",
		tagline: "Combine Go's `container/list` doubly-linked list with a hash map to achieve strict `O(1)` `Get`, `Put`, promotion, and eviction.",
		explanation: [
			{
				heading: "Problem & Constraints",
				body: "Design a fixed-capacity `LRUCache` supporting `Get(key)` and `Put(key, value)` both in strict **O(1)** time. When inserting a new key at capacity, evict the **Least Recently Used** entry before inserting."
			},
			{
				heading: "Why Naive Fails & Why Optimal Works",
				body: "A hash map alone has `O(1)` lookup but cannot track recency order without scanning `O(n)` timestamps on eviction. A slice or singly-linked list cannot promote an arbitrary middle element to the front in `O(1)`. Pairing `map[int]*list.Element` with a doubly-linked list (`container/list`) gives `O(1)` node lookup via the map AND `O(1)` pointer relinking (`MoveToFront` / `PushFront` / `Remove(Back())`)."
			},
			{
				heading: "Complexity Tradeoff",
				body: "Storing `{key, val}` inside each `*list.Element` (rather than `val` alone) is critical: on eviction of `ll.Back()`, you need the evicted node's `key` to `delete(cache, key)` in **O(1)**. Time: **O(1)** per operation | Space: **O(capacity)**."
			}
		],
		keyTakeaways: [
			"Hash map gives `O(1)` lookup by key; doubly-linked list gives `O(1)` promotion and tail eviction.",
			"Store `{key, value}` inside the list node so `Back()` eviction knows which key to delete from the map.",
			"`Put` on an existing key must **update** the value AND call `MoveToFront`—do not evict!",
			"Time: `O(1)` `Get`/`Put` | Space: `O(capacity)`."
		],
		visual: {
			type: "stepper",
			steps: [
				{
					label: "Map + Doubly List",
					caption: "`cache[key]` points directly to `*list.Element` nodes ordered MRU (front) to LRU (back).",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="LRU cache combining hash map and container/list">
  <defs>
    <marker id="arr-c26-s1" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0ea5e9"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">1. O(1) design: map[int]*list.Element + doubly-linked list</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Map finds any node in O(1); list relinks MRU/LRU pointers in O(1)</text>

  <rect x="28" y="78" width="210" height="138" rx="10" fill="#8b5cf6" fill-opacity="0.12" stroke="#8b5cf6" stroke-width="1.5"/>
  <rect x="44" y="90" width="124" height="22" rx="6" fill="#7c3aed"/>
  <text x="106" y="105" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">cache map</text>
  <text x="44" y="138" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">key -&gt; *list.Element</text>
  <text x="44" y="166" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.78">O(1) direct pointer</text>
  <text x="44" y="188" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.78">into middle of list</text>

  <line x1="238" y1="147" x2="296" y2="147" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c26-s1)"/>

  <rect x="308" y="78" width="344" height="138" rx="10" fill="#0ea5e9" fill-opacity="0.10" stroke="#0ea5e9" stroke-width="1.5"/>
  <text x="480" y="104" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="currentColor">container/list (MRU Front &lt;-&gt; LRU Back)</text>

  <rect x="328" y="124" width="134" height="58" rx="8" fill="#10b981" fill-opacity="0.18" stroke="#10b981"/>
  <text x="395" y="148" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">Front (MRU)</text>
  <text x="395" y="168" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor">{key, val}</text>

  <text x="480" y="158" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="currentColor">&lt;-&gt;</text>

  <rect x="498" y="124" width="134" height="58" rx="8" fill="#f59e0b" fill-opacity="0.18" stroke="#f59e0b"/>
  <text x="565" y="148" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">Back (LRU)</text>
  <text x="565" y="168" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor">{key, val}</text>

  <text x="340" y="254" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Storing key inside each node lets Back() delete the evicted key from cache in O(1).</text>
</svg>`
				},
				{
					label: "Put(1,A) & Put(2,B)",
					caption: "With capacity `2`, `Put(1,A)` then `Put(2,B)` places `2:B` at Front and `1:A` at Back.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Inserting two keys into capacity-2 LRU cache">
  <defs>
    <marker id="arr-c26-s2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#8b5cf6"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">2. Put(1, "A"), Put(2, "B") -&gt; cap = 2 full</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Newest entry 2 sits at Front (MRU); oldest entry 1 sits at Back (LRU)</text>

  <rect x="28" y="80" width="184" height="128" rx="10" fill="#8b5cf6" fill-opacity="0.12" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="120" y="104" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">cache (len=2)</text>
  <rect x="44" y="118" width="152" height="34" rx="6" fill="#0ea5e9" fill-opacity="0.16" stroke="#0ea5e9"/>
  <text x="120" y="140" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">2 -&gt; node(2:"B")</text>
  <rect x="44" y="160" width="152" height="34" rx="6" fill="#f59e0b" fill-opacity="0.16" stroke="#f59e0b"/>
  <text x="120" y="182" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">1 -&gt; node(1:"A")</text>

  <line x1="212" y1="135" x2="296" y2="135" stroke="#8b5cf6" stroke-width="2" marker-end="url(#arr-c26-s2)"/>
  <line x1="212" y1="177" x2="478" y2="177" stroke="#8b5cf6" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#arr-c26-s2)"/>

  <rect x="308" y="88" width="150" height="84" rx="10" fill="#10b981" fill-opacity="0.16" stroke="#10b981" stroke-width="1.8"/>
  <rect x="322" y="98" width="60" height="18" rx="4" fill="#059669"/>
  <text x="352" y="111" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" font-weight="700" fill="#ffffff">MRU</text>
  <text x="383" y="148" text-anchor="middle" font-family="ui-monospace, monospace" font-size="15" font-weight="700" fill="currentColor">2 : "B"</text>

  <text x="476" y="134" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="currentColor">&lt;-&gt;</text>

  <rect x="494" y="88" width="158" height="84" rx="10" fill="#f59e0b" fill-opacity="0.16" stroke="#f59e0b" stroke-width="1.8"/>
  <rect x="508" y="98" width="60" height="18" rx="4" fill="#d97706"/>
  <text x="538" y="111" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" font-weight="700" fill="#ffffff">LRU</text>
  <text x="573" y="148" text-anchor="middle" font-family="ui-monospace, monospace" font-size="15" font-weight="700" fill="currentColor">1 : "A"</text>

  <text x="340" y="252" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">At this point, key 1 is next in line for eviction unless accessed again.</text>
</svg>`
				},
				{
					label: "Get(1) Promotes",
					caption: "`Get(1)` finds node `1` via map and calls `ll.MoveToFront(el)` in `O(1)`, making `2` the new LRU tail.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Get(1) promoting node 1 to front">
  <defs>
    <marker id="arr-c26-s3" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#10b981"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">3. Get(1) -&gt; "A": MoveToFront promotes 1 to MRU in O(1)</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Node 2 automatically shifts to Back (new LRU victim)</text>

  <rect x="28" y="84" width="210" height="114" rx="10" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <text x="44" y="114" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">Get(1):</text>
  <text x="44" y="140" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">el := cache[1]</text>
  <text x="44" y="164" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">ll.MoveToFront(el)</text>
  <text x="44" y="186" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">return "A", true</text>

  <line x1="238" y1="141" x2="296" y2="141" stroke="#10b981" stroke-width="2.2" marker-end="url(#arr-c26-s3)"/>

  <rect x="308" y="88" width="150" height="96" rx="10" fill="#10b981" fill-opacity="0.18" stroke="#10b981" stroke-width="2"/>
  <rect x="322" y="98" width="60" height="18" rx="4" fill="#059669"/>
  <text x="352" y="111" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" font-weight="700" fill="#ffffff">MRU</text>
  <text x="383" y="154" text-anchor="middle" font-family="ui-monospace, monospace" font-size="15" font-weight="700" fill="currentColor">1 : "A"</text>

  <text x="476" y="140" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="currentColor">&lt;-&gt;</text>

  <rect x="494" y="88" width="158" height="96" rx="10" fill="#f59e0b" fill-opacity="0.16" stroke="#f59e0b" stroke-width="1.8"/>
  <rect x="508" y="98" width="60" height="18" rx="4" fill="#d97706"/>
  <text x="538" y="111" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" font-weight="700" fill="#ffffff">LRU</text>
  <text x="573" y="154" text-anchor="middle" font-family="ui-monospace, monospace" font-size="15" font-weight="700" fill="currentColor">2 : "B"</text>

  <text x="340" y="252" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">MoveToFront updates just 4 neighbor pointers—zero element shifting.</text>
</svg>`
				},
				{
					label: "Evict Tail on Put",
					caption: "`Put(3, \"C\")` evicts tail `2: \"B\"` from both `ll` and `cache`, then pushes `3: \"C\"` to the front.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Evicting LRU tail 2 when inserting key 3">
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">4. Put(3, "C") at capacity: evict Back() (2), PushFront(3)</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Final list: [3:"C"] &lt;-&gt; [1:"A"]; Get(2) returns miss</text>

  <rect x="28" y="88" width="150" height="96" rx="10" fill="#0ea5e9" fill-opacity="0.18" stroke="#0ea5e9" stroke-width="2"/>
  <rect x="42" y="98" width="60" height="18" rx="4" fill="#0284c7"/>
  <text x="72" y="111" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" font-weight="700" fill="#ffffff">MRU</text>
  <text x="103" y="154" text-anchor="middle" font-family="ui-monospace, monospace" font-size="15" font-weight="700" fill="currentColor">3 : "C"</text>

  <text x="196" y="140" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="currentColor">&lt;-&gt;</text>

  <rect x="214" y="88" width="150" height="96" rx="10" fill="#10b981" fill-opacity="0.14" stroke="#10b981" stroke-width="1.8"/>
  <rect x="228" y="98" width="60" height="18" rx="4" fill="#059669"/>
  <text x="258" y="111" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" font-weight="700" fill="#ffffff">LRU</text>
  <text x="289" y="154" text-anchor="middle" font-family="ui-monospace, monospace" font-size="15" font-weight="700" fill="currentColor">1 : "A"</text>

  <rect x="404" y="84" width="248" height="106" rx="10" fill="#f43f5e" fill-opacity="0.12" stroke="#f43f5e" stroke-width="1.5"/>
  <rect x="420" y="96" width="124" height="22" rx="6" fill="#e11d48"/>
  <text x="482" y="111" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">Evicted key 2</text>
  <text x="420" y="144" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">ll.Remove(tail)</text>
  <text x="420" y="168" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">delete(cache, 2)</text>

  <text x="340" y="252" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Wrap LRUCache with a sync.Mutex if accessed concurrently from multiple goroutines.</text>
</svg>`
				}
			]
		},
		code: {
			filename: "lru_cache.go",
			source: `package main

import (
	"container/list"
	"fmt"
)

type entry struct {
	key int
	val string
}

type LRUCache struct {
	cap   int
	ll    *list.List
	cache map[int]*list.Element
}

func NewLRUCache(capacity int) *LRUCache {
	return &LRUCache{
		cap:   capacity,
		ll:    list.New(),
		cache: make(map[int]*list.Element, capacity),
	}
}

func (c *LRUCache) Get(key int) (string, bool) {
	if el, ok := c.cache[key]; ok {
		c.ll.MoveToFront(el)
		return el.Value.(*entry).val, true
	}
	return "", false
}

func (c *LRUCache) Put(key int, val string) {
	if el, ok := c.cache[key]; ok {
		el.Value.(*entry).val = val
		c.ll.MoveToFront(el)
		return
	}
	if c.ll.Len() == c.cap {
		tail := c.ll.Back()
		c.ll.Remove(tail)
		delete(c.cache, tail.Value.(*entry).key)
	}
	c.cache[key] = c.ll.PushFront(&entry{key: key, val: val})
}

func main() {
	lru := NewLRUCache(2)
	lru.Put(1, "A")
	lru.Put(2, "B")
	v1, ok1 := lru.Get(1)
	lru.Put(3, "C") // evicts key 2
	v2, ok2 := lru.Get(2)
	v3, ok3 := lru.Get(3)
	fmt.Printf("get(1)=(%q,%v) get(2)=(%q,%v) get(3)=(%q,%v)\\n", v1, ok1, v2, ok2, v3, ok3)
}`,
			expectedOutput: `get(1)=("A",true) get(2)=("",false) get(3)=("C",true)`,
			walkthrough: [
				{ lines: "8-17", note: "`entry` stores both `key` and `val` inside each `*list.Element` so tail eviction can delete from `cache`." },
				{ lines: "27-33", note: "`Get` promotes the hit node via `MoveToFront` in `O(1)`." },
				{ lines: "35-47", note: "`Put` updates existing keys in place, or evicts `ll.Back()` at capacity before pushing the new node to the front." }
			]
		}
	},
	{
		id: "dsa-number-of-islands",
		level: "DSA",
		category: "Graphs & Trees",
		number: "27",
		title: "Number of Islands — Grid BFS/DFS Flood Fill (O(R*C))",
		tagline: "Count connected land components in a 2D grid by sinking each discovered island via BFS/DFS flood fill in `O(R*C)` time.",
		explanation: [
			{
				heading: "Problem & Constraints",
				body: "Given an `R x C` 2D grid of `'1'` (land) and `'0'` (water), count how many distinct islands exist, where land cells connect horizontally or vertically (4-directional). Example: a `4 x 5` grid with a `2x2` top-left cluster, a `1x1` center cell, and a `1x2` bottom-right cluster has `3` islands."
			},
			{
				heading: "Why Naive Fails & Why Optimal Works",
				body: "Checking local neighbors alone double-counts U-shaped or L-shaped islands. Instead, treat the grid as an implicit graph: scan row-by-row, and whenever you hit an unvisited `'1'`, increment `islands++` and launch a flood fill (BFS queue or DFS) to flip every reachable `'1'` in that component to `'0'`. Future scan steps skip those already-sunk cells."
			},
			{
				heading: "Complexity Tradeoff",
				body: "Every cell `(r, c)` is scanned once and enqueued/sunk at most once, so runtime is **O(R * C)**. Using iterative BFS bounds queue memory to **O(min(R, C))** (and avoids stack overflow on huge `10^5`-cell snaking grids where recursive DFS uses `O(R * C)` call-stack space)."
			}
		],
		keyTakeaways: [
			"Mark cells visited (`grid[nr][nc] = '0'`) **when pushing** to the BFS queue, never when popping—otherwise duplicates flood the queue!",
			"Iterative BFS avoids Go goroutine stack growth on massive snaking grids (`O(min(R,C))` queue vs `O(R*C)` DFS stack).",
			"If mutating the input grid is forbidden, maintain a flat `visited := make([]bool, rows*cols)` slice.",
			"Time: `O(R * C)` | Space: `O(min(R, C))` for BFS."
		],
		visual: {
			type: "stepper",
			steps: [
				{
					label: "Scan Hits Land",
					caption: "Row-by-row scan skips `'0'` water and finds the first `'1'` at `(0,0)` -> `islands = 1`.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Grid scan finding first land cell at (0,0)">
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">1. Outer scan finds first '1' at (0, 0) -&gt; islands = 1</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Trigger flood fill to sink the entire connected component</text>

  <rect x="44" y="72" width="48" height="38" rx="6" fill="#059669"/>
  <text x="68" y="96" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="#ffffff">1</text>
  <rect x="98" y="72" width="48" height="38" rx="6" fill="#10b981" fill-opacity="0.20" stroke="#10b981"/>
  <text x="122" y="96" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="currentColor">1</text>
  <rect x="152" y="72" width="48" height="38" rx="6" fill="#64748b" fill-opacity="0.10" stroke="#64748b"/>
  <text x="176" y="96" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" fill="currentColor" opacity="0.55">0</text>
  <rect x="206" y="72" width="48" height="38" rx="6" fill="#64748b" fill-opacity="0.10" stroke="#64748b"/>
  <text x="230" y="96" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" fill="currentColor" opacity="0.55">0</text>

  <rect x="44" y="116" width="48" height="38" rx="6" fill="#10b981" fill-opacity="0.20" stroke="#10b981"/>
  <text x="68" y="140" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="currentColor">1</text>
  <rect x="98" y="116" width="48" height="38" rx="6" fill="#64748b" fill-opacity="0.10" stroke="#64748b"/>
  <text x="122" y="140" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" fill="currentColor" opacity="0.55">0</text>
  <rect x="152" y="116" width="48" height="38" rx="6" fill="#64748b" fill-opacity="0.10" stroke="#64748b"/>
  <text x="176" y="140" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" fill="currentColor" opacity="0.55">0</text>
  <rect x="206" y="116" width="48" height="38" rx="6" fill="#64748b" fill-opacity="0.10" stroke="#64748b"/>
  <text x="230" y="140" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" fill="currentColor" opacity="0.55">0</text>

  <rect x="44" y="160" width="48" height="38" rx="6" fill="#64748b" fill-opacity="0.10" stroke="#64748b"/>
  <text x="68" y="184" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" fill="currentColor" opacity="0.55">0</text>
  <rect x="98" y="160" width="48" height="38" rx="6" fill="#64748b" fill-opacity="0.10" stroke="#64748b"/>
  <text x="122" y="184" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" fill="currentColor" opacity="0.55">0</text>
  <rect x="152" y="160" width="48" height="38" rx="6" fill="#0ea5e9" fill-opacity="0.18" stroke="#0ea5e9"/>
  <text x="176" y="184" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="currentColor">1</text>
  <rect x="206" y="160" width="48" height="38" rx="6" fill="#64748b" fill-opacity="0.10" stroke="#64748b"/>
  <text x="230" y="184" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" fill="currentColor" opacity="0.55">0</text>

  <rect x="304" y="76" width="348" height="122" rx="10" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <rect x="320" y="88" width="128" height="22" rx="6" fill="#059669"/>
  <text x="384" y="103" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">islands = 1</text>
  <text x="320" y="138" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">Start BFS at (0, 0)</text>
  <text x="320" y="162" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">grid[0][0] = '0' // sink on push</text>
  <text x="320" y="184" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">queue = [(0, 0)]</text>

  <text x="340" y="248" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Marking cells as '0' immediately upon enqueuing prevents duplicate visits.</text>
</svg>`
				},
				{
					label: "BFS Flood Fill",
					caption: "4-directional neighbors `(0,1)` and `(1,0)` are discovered, flipped to `'0'`, and sunk as part of Island 1.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="BFS flood fill sinking connected island 1">
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">2. 4-way BFS expands to (0, 1) &amp; (1, 0), sinking Island 1</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Dirs: (-1,0), (1,0), (0,-1), (0,1)</text>

  <rect x="44" y="72" width="48" height="38" rx="6" fill="#f59e0b" fill-opacity="0.22" stroke="#f59e0b"/>
  <text x="68" y="96" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">0*</text>
  <rect x="98" y="72" width="48" height="38" rx="6" fill="#f59e0b" fill-opacity="0.22" stroke="#f59e0b"/>
  <text x="122" y="96" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">0*</text>
  <rect x="152" y="72" width="48" height="38" rx="6" fill="#64748b" fill-opacity="0.10" stroke="#64748b"/>
  <text x="176" y="96" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" fill="currentColor" opacity="0.55">0</text>
  <rect x="206" y="72" width="48" height="38" rx="6" fill="#64748b" fill-opacity="0.10" stroke="#64748b"/>
  <text x="230" y="96" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" fill="currentColor" opacity="0.55">0</text>

  <rect x="44" y="116" width="48" height="38" rx="6" fill="#f59e0b" fill-opacity="0.22" stroke="#f59e0b"/>
  <text x="68" y="140" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">0*</text>
  <rect x="98" y="116" width="48" height="38" rx="6" fill="#64748b" fill-opacity="0.10" stroke="#64748b"/>
  <text x="122" y="140" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" fill="currentColor" opacity="0.55">0</text>
  <rect x="152" y="116" width="48" height="38" rx="6" fill="#64748b" fill-opacity="0.10" stroke="#64748b"/>
  <text x="176" y="140" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" fill="currentColor" opacity="0.55">0</text>
  <rect x="206" y="116" width="48" height="38" rx="6" fill="#64748b" fill-opacity="0.10" stroke="#64748b"/>
  <text x="230" y="140" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" fill="currentColor" opacity="0.55">0</text>

  <rect x="44" y="160" width="48" height="38" rx="6" fill="#64748b" fill-opacity="0.10" stroke="#64748b"/>
  <text x="68" y="184" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" fill="currentColor" opacity="0.55">0</text>
  <rect x="98" y="160" width="48" height="38" rx="6" fill="#64748b" fill-opacity="0.10" stroke="#64748b"/>
  <text x="122" y="184" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" fill="currentColor" opacity="0.55">0</text>
  <rect x="152" y="160" width="48" height="38" rx="6" fill="#0ea5e9" fill-opacity="0.18" stroke="#0ea5e9"/>
  <text x="176" y="184" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="currentColor">1</text>
  <rect x="206" y="160" width="48" height="38" rx="6" fill="#64748b" fill-opacity="0.10" stroke="#64748b"/>
  <text x="230" y="184" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" fill="currentColor" opacity="0.55">0</text>

  <rect x="304" y="76" width="348" height="122" rx="10" fill="#f59e0b" fill-opacity="0.12" stroke="#f59e0b" stroke-width="1.5"/>
  <rect x="320" y="88" width="144" height="22" rx="6" fill="#d97706"/>
  <text x="392" y="103" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">Island 1 Sunk</text>
  <text x="320" y="138" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor">Visited cells flipped '1' -&gt; '0*'</text>
  <text x="320" y="162" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor">Queue empties when water surrounds it</text>
  <text x="320" y="184" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">Outer scan resumes at (0, 1)</text>

  <text x="340" y="248" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Diagonal cells like (2,2) are NOT neighbors in 4-directional island counting.</text>
</svg>`
				},
				{
					label: "Next Component",
					caption: "The outer scan skips all sunk `0*` cells and discovers the next unvisited `'1'` at `(2, 2)` -> `islands = 2`.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Discovering second island at (2,2)">
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">3. Outer scan skips sunk cells and hits (2, 2) -&gt; islands = 2</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Each unvisited '1' guarantees a brand-new connected component</text>

  <rect x="44" y="72" width="48" height="38" rx="6" fill="#64748b" fill-opacity="0.10" stroke="#64748b"/>
  <text x="68" y="96" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" fill="currentColor" opacity="0.5">0</text>
  <rect x="98" y="72" width="48" height="38" rx="6" fill="#64748b" fill-opacity="0.10" stroke="#64748b"/>
  <text x="122" y="96" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" fill="currentColor" opacity="0.5">0</text>
  <rect x="152" y="72" width="48" height="38" rx="6" fill="#64748b" fill-opacity="0.10" stroke="#64748b"/>
  <text x="176" y="96" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" fill="currentColor" opacity="0.5">0</text>
  <rect x="206" y="72" width="48" height="38" rx="6" fill="#64748b" fill-opacity="0.10" stroke="#64748b"/>
  <text x="230" y="96" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" fill="currentColor" opacity="0.5">0</text>

  <rect x="44" y="116" width="48" height="38" rx="6" fill="#64748b" fill-opacity="0.10" stroke="#64748b"/>
  <text x="68" y="140" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" fill="currentColor" opacity="0.5">0</text>
  <rect x="98" y="116" width="48" height="38" rx="6" fill="#64748b" fill-opacity="0.10" stroke="#64748b"/>
  <text x="122" y="140" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" fill="currentColor" opacity="0.5">0</text>
  <rect x="152" y="116" width="48" height="38" rx="6" fill="#64748b" fill-opacity="0.10" stroke="#64748b"/>
  <text x="176" y="140" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" fill="currentColor" opacity="0.5">0</text>
  <rect x="206" y="116" width="48" height="38" rx="6" fill="#64748b" fill-opacity="0.10" stroke="#64748b"/>
  <text x="230" y="140" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" fill="currentColor" opacity="0.5">0</text>

  <rect x="44" y="160" width="48" height="38" rx="6" fill="#64748b" fill-opacity="0.10" stroke="#64748b"/>
  <text x="68" y="184" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" fill="currentColor" opacity="0.5">0</text>
  <rect x="98" y="160" width="48" height="38" rx="6" fill="#64748b" fill-opacity="0.10" stroke="#64748b"/>
  <text x="122" y="184" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" fill="currentColor" opacity="0.5">0</text>
  <rect x="152" y="160" width="48" height="38" rx="6" fill="#0284c7"/>
  <text x="176" y="184" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="#ffffff">1</text>
  <rect x="206" y="160" width="48" height="38" rx="6" fill="#64748b" fill-opacity="0.10" stroke="#64748b"/>
  <text x="230" y="184" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" fill="currentColor" opacity="0.5">0</text>

  <rect x="304" y="76" width="348" height="122" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
  <rect x="320" y="88" width="128" height="22" rx="6" fill="#0284c7"/>
  <text x="384" y="103" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">islands = 2</text>
  <text x="320" y="138" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">Found (2, 2) == '1'</text>
  <text x="320" y="162" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor">Flood fill sinks (2, 2)</text>
  <text x="320" y="184" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="currentColor">No neighbors are land -&gt; done</text>

  <text x="340" y="248" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Even complex U-shaped islands are sunk in one pass and counted once.</text>
</svg>`
				},
				{
					label: "BFS vs DFS Memory",
					caption: "Every cell is visited `<= 2` times (`O(R*C)` total), while BFS keeps peak queue memory to `O(min(R, C))`.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparing BFS queue space O(min(R,C)) with DFS stack O(R*C)">
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">4. Complexity: O(R*C) time; BFS caps memory at O(min(R, C))</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Choose iterative BFS on huge grids to avoid deep recursion stacks</text>

  <rect x="28" y="78" width="296" height="138" rx="10" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <rect x="44" y="90" width="136" height="22" rx="6" fill="#059669"/>
  <text x="112" y="105" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">Iterative BFS</text>
  <text x="44" y="138" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">Time:  O(R * C)</text>
  <text x="44" y="164" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">Space: O(min(R, C))</text>
  <text x="44" y="192" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.78">Wavefront grows diagonally at most</text>

  <rect x="356" y="78" width="296" height="138" rx="10" fill="#8b5cf6" fill-opacity="0.12" stroke="#8b5cf6" stroke-width="1.5"/>
  <rect x="372" y="90" width="136" height="22" rx="6" fill="#7c3aed"/>
  <text x="440" y="105" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">Recursive DFS</text>
  <text x="372" y="138" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">Time:  O(R * C)</text>
  <text x="372" y="164" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">Space: O(R * C) worst</text>
  <text x="372" y="192" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.78">Snaking 1000x1000 grid = 1M frames</text>

  <text x="340" y="254" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">If input immutability matters, pass a cloned grid or separate visited []bool slice.</text>
</svg>`
				}
			]
		},
		code: {
			filename: "number_of_islands.go",
			source: `package main

import "fmt"

type cell struct{ r, c int }

func numIslands(grid [][]byte) int {
	if len(grid) == 0 {
		return 0
	}
	rows, cols := len(grid), len(grid[0])
	dirs := [4]cell{{-1, 0}, {1, 0}, {0, -1}, {0, 1}}
	islands := 0

	for r := 0; r < rows; r++ {
		for c := 0; c < cols; c++ {
			if grid[r][c] != '1' {
				continue
			}
			islands++
			grid[r][c] = '0'
			queue := []cell{{r, c}}

			for len(queue) > 0 {
				cur := queue[0]
				queue = queue[1:]
				for _, d := range dirs {
					nr, nc := cur.r+d.r, cur.c+d.c
					if nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] == '1' {
						grid[nr][nc] = '0'
						queue = append(queue, cell{nr, nc})
					}
				}
			}
		}
	}
	return islands
}

func main() {
	g1 := [][]byte{
		[]byte("11000"),
		[]byte("11000"),
		[]byte("00100"),
		[]byte("00011"),
	}
	g2 := [][]byte{
		[]byte("11110"),
		[]byte("11010"),
		[]byte("11000"),
		[]byte("00000"),
	}
	fmt.Println("grid 1 islands:", numIslands(g1))
	fmt.Println("grid 2 islands:", numIslands(g2))
}`,
			expectedOutput: `grid 1 islands: 3
grid 2 islands: 1`,
			walkthrough: [
				{ lines: "15-22", note: "Outer scan increments `islands` on the first `'1'` of a component, sinks it immediately to `'0'`, and seeds the BFS queue." },
				{ lines: "24-34", note: "BFS pops a cell and checks all 4 directions, flipping valid `'1'` neighbors to `'0'` *before* appending to prevent duplicate queuing." }
			]
		}
	}
]);
