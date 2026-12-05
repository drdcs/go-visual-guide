window.GO_CONCEPTS = [
	{
		id: "zero-values-returns",
		level: "Core",
		category: "Fundamentals",
		number: "01",
		title: "Zero Values, Variables & Multiple Returns",
		tagline: "Every uninitialized variable starts in a deterministic zero state, and functions return values alongside errors directly.",
		explanation: [
			{
				heading: "Zero Values: Safe Defaults by Design",
				body: "In Go, declaring a variable with `var` never leaves random garbage in memory. Numbers start at `0`, booleans at `false`, strings at `\"\"`, and reference types (slices, maps, pointers, interfaces, channels) at `nil`. Standard library structs like `sync.Mutex` and `bytes.Buffer` are intentionally designed so their zero value is immediately ready to use."
			},
			{
				heading: "`var` Declarations vs. Short `:=` Inference",
				body: "Use `var` at package scope or when you want an explicit zero value or explicit type. Inside functions, the short declaration operator `:=` declares and initializes in one step by inferring the type from the right-hand expression."
			},
			{
				heading: "Multiple Return Values Instead of Exceptions",
				body: "Go functions routinely return two or more values—most commonly `(result, err)` or `(value, ok)`. Both values travel directly back to the caller without wrapper tuples or try/catch control flow, keeping error paths explicit and visible."
			}
		],
		keyTakeaways: [
			"Every Go type has a predictable zero value: `0`, `false`, `\"\"`, or `nil`.",
			"Zero-value-useful structs avoid mandatory constructors for common cases.",
			"Short declaration `:=` works only inside functions and requires at least one new variable on the left.",
			"Idiomatic functions return `(value, error)` or `(value, ok)` instead of throwing exceptions."
		],
		visual: {
			type: "stepper",
			steps: [
				{
					label: "Zero Values",
					caption: "Declaring variables with `var` initializes each memory slot to its type's deterministic zero value.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Zero values for int, string, bool, and slice">
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">1. var declarations allocate deterministic zero values</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">No uninitialized garbage memory exists in Go</text>

  <rect x="28" y="72" width="144" height="148" rx="10" fill="#0ea5e9" fill-opacity="0.10" stroke="#0ea5e9" stroke-width="1.5"/>
  <rect x="42" y="84" width="54" height="22" rx="6" fill="#0284c7"/>
  <text x="69" y="99" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">int</text>
  <text x="42" y="130" font-family="ui-monospace, monospace" font-size="13" font-weight="600" fill="currentColor">var count</text>
  <rect x="42" y="152" width="116" height="46" rx="8" fill="#64748b" fill-opacity="0.12" stroke="#64748b" stroke-opacity="0.35"/>
  <text x="100" y="181" text-anchor="middle" font-family="ui-monospace, monospace" font-size="20" font-weight="700" fill="currentColor">0</text>

  <rect x="188" y="72" width="144" height="148" rx="10" fill="#10b981" fill-opacity="0.10" stroke="#10b981" stroke-width="1.5"/>
  <rect x="202" y="84" width="66" height="22" rx="6" fill="#059669"/>
  <text x="235" y="99" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">string</text>
  <text x="202" y="130" font-family="ui-monospace, monospace" font-size="13" font-weight="600" fill="currentColor">var label</text>
  <rect x="202" y="152" width="116" height="46" rx="8" fill="#64748b" fill-opacity="0.12" stroke="#64748b" stroke-opacity="0.35"/>
  <text x="260" y="181" text-anchor="middle" font-family="ui-monospace, monospace" font-size="20" font-weight="700" fill="currentColor">""</text>

  <rect x="348" y="72" width="144" height="148" rx="10" fill="#f59e0b" fill-opacity="0.10" stroke="#f59e0b" stroke-width="1.5"/>
  <rect x="362" y="84" width="56" height="22" rx="6" fill="#d97706"/>
  <text x="390" y="99" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">bool</text>
  <text x="362" y="130" font-family="ui-monospace, monospace" font-size="13" font-weight="600" fill="currentColor">var ready</text>
  <rect x="362" y="152" width="116" height="46" rx="8" fill="#64748b" fill-opacity="0.12" stroke="#64748b" stroke-opacity="0.35"/>
  <text x="420" y="180" text-anchor="middle" font-family="ui-monospace, monospace" font-size="17" font-weight="700" fill="currentColor">false</text>

  <rect x="508" y="72" width="144" height="148" rx="10" fill="#8b5cf6" fill-opacity="0.10" stroke="#8b5cf6" stroke-width="1.5"/>
  <rect x="522" y="84" width="60" height="22" rx="6" fill="#7c3aed"/>
  <text x="552" y="99" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">[]int</text>
  <text x="522" y="130" font-family="ui-monospace, monospace" font-size="13" font-weight="600" fill="currentColor">var items</text>
  <rect x="522" y="152" width="116" height="46" rx="8" fill="#64748b" fill-opacity="0.12" stroke="#64748b" stroke-opacity="0.35"/>
  <text x="580" y="180" text-anchor="middle" font-family="ui-monospace, monospace" font-size="17" font-weight="700" fill="currentColor">nil</text>

  <text x="340" y="254" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Safe defaults mean zero-value variables are immediately inspectable without crashes.</text>
</svg>`
				},
				{
					label: "Short := Inference",
					caption: "Inside functions, `:=` infers each variable's static type from the right-hand value at compile time.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Short variable declaration inference">
  <defs>
    <marker id="arr-c1-s2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0ea5e9"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">2. Short declaration := infers static types at compile time</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Allowed inside function bodies only</text>

  <rect x="28" y="76" width="236" height="66" rx="10" fill="#64748b" fill-opacity="0.10" stroke="#64748b" stroke-opacity="0.35"/>
  <text x="46" y="104" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="currentColor">port := 8080</text>
  <text x="46" y="126" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.70">Integer literal defaults to int</text>

  <line x1="274" y1="109" x2="366" y2="109" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c1-s2)"/>
  <text x="320" y="99" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" font-weight="600" fill="currentColor" opacity="0.82">inferred</text>

  <rect x="378" y="76" width="274" height="66" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
  <rect x="394" y="94" width="44" height="26" rx="6" fill="#0284c7"/>
  <text x="416" y="111" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#ffffff">int</text>
  <text x="454" y="113" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="currentColor">port = 8080</text>

  <rect x="28" y="162" width="236" height="66" rx="10" fill="#64748b" fill-opacity="0.10" stroke="#64748b" stroke-opacity="0.35"/>
  <text x="46" y="190" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="currentColor">host := "localhost"</text>
  <text x="46" y="212" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.70">Quoted literal infers string</text>

  <line x1="274" y1="195" x2="366" y2="195" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c1-s2)"/>
  <text x="320" y="185" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" font-weight="600" fill="currentColor" opacity="0.82">inferred</text>

  <rect x="378" y="162" width="274" height="66" rx="10" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <rect x="394" y="180" width="62" height="26" rx="6" fill="#059669"/>
  <text x="425" y="197" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#ffffff">string</text>
  <text x="470" y="199" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="currentColor">host = "localhost"</text>

  <text x="340" y="258" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Once inferred, port and host remain strictly typed for the rest of the scope.</text>
</svg>`
				},
				{
					label: "Multiple Return",
					caption: "A function returns both its computed value and an `error` signal—using zero value `0` on failure.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Multiple return values success and error paths">
  <defs>
    <marker id="arr-c1-s3-ok" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#10b981"/>
    </marker>
    <marker id="arr-c1-s3-err" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#f43f5e"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">3. Functions return (result, error) directly</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">func divide(a, b int) (int, error)</text>

  <rect x="28" y="78" width="240" height="68" rx="10" fill="#0ea5e9" fill-opacity="0.10" stroke="#0ea5e9" stroke-width="1.5"/>
  <text x="46" y="106" font-family="ui-monospace, monospace" font-size="13.5" font-weight="700" fill="currentColor">divide(10, 2)</text>
  <text x="46" y="128" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.70">Divisor != 0 -&gt; succeeds</text>

  <line x1="278" y1="112" x2="352" y2="112" stroke="#10b981" stroke-width="2" marker-end="url(#arr-c1-s3-ok)"/>

  <rect x="364" y="78" width="136" height="68" rx="10" fill="#10b981" fill-opacity="0.14" stroke="#10b981" stroke-width="1.5"/>
  <text x="432" y="102" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" font-weight="600" fill="currentColor" opacity="0.72">slot 1: int</text>
  <text x="432" y="128" text-anchor="middle" font-family="ui-monospace, monospace" font-size="18" font-weight="700" fill="currentColor">5</text>

  <rect x="514" y="78" width="138" height="68" rx="10" fill="#10b981" fill-opacity="0.14" stroke="#10b981" stroke-width="1.5"/>
  <text x="583" y="102" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" font-weight="600" fill="currentColor" opacity="0.72">slot 2: error</text>
  <text x="583" y="128" text-anchor="middle" font-family="ui-monospace, monospace" font-size="17" font-weight="700" fill="currentColor">nil</text>

  <rect x="28" y="166" width="240" height="68" rx="10" fill="#f43f5e" fill-opacity="0.10" stroke="#f43f5e" stroke-width="1.5"/>
  <text x="46" y="194" font-family="ui-monospace, monospace" font-size="13.5" font-weight="700" fill="currentColor">divide(10, 0)</text>
  <text x="46" y="216" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.70">Divisor == 0 -&gt; returns error</text>

  <line x1="278" y1="200" x2="352" y2="200" stroke="#f43f5e" stroke-width="2" marker-end="url(#arr-c1-s3-err)"/>

  <rect x="364" y="166" width="136" height="68" rx="10" fill="#64748b" fill-opacity="0.12" stroke="#64748b" stroke-opacity="0.4"/>
  <text x="432" y="190" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" font-weight="600" fill="currentColor" opacity="0.72">zero value: int</text>
  <text x="432" y="216" text-anchor="middle" font-family="ui-monospace, monospace" font-size="18" font-weight="700" fill="currentColor">0</text>

  <rect x="514" y="166" width="138" height="68" rx="10" fill="#f43f5e" fill-opacity="0.14" stroke="#f43f5e" stroke-width="1.5"/>
  <text x="583" y="190" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" font-weight="600" fill="currentColor" opacity="0.72">slot 2: error</text>
  <text x="583" y="216" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">"divide by 0"</text>

  <text x="340" y="262" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">On error, returning the zero value 0 avoids meaningless partial data.</text>
</svg>`
				},
				{
					label: "Caller Check",
					caption: "The caller unpacks both bindings in one statement and guards early on `err != nil`.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Unpacking multiple returns and checking err != nil">
  <defs>
    <marker id="arr-c1-s4" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#64748b"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">4. Caller unpacks both values and handles err inline</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">q, err := divide(10, 2)</text>

  <rect x="28" y="76" width="230" height="72" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
  <rect x="44" y="88" width="90" height="22" rx="6" fill="#0284c7"/>
  <text x="89" y="103" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">unpack</text>
  <text x="44" y="132" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="currentColor">q, err := divide(...)</text>

  <line x1="258" y1="112" x2="310" y2="112" stroke="#64748b" stroke-width="2" marker-end="url(#arr-c1-s4)"/>

  <rect x="322" y="76" width="150" height="72" rx="10" fill="#f59e0b" fill-opacity="0.12" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="397" y="105" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">if err != nil</text>
  <text x="397" y="128" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.72">Branch on error</text>

  <line x1="472" y1="95" x2="516" y2="95" stroke="#64748b" stroke-width="1.8" marker-end="url(#arr-c1-s4)"/>
  <line x1="397" y1="148" x2="397" y2="178" stroke="#64748b" stroke-width="1.8" marker-end="url(#arr-c1-s4)"/>

  <rect x="526" y="72" width="126" height="48" rx="8" fill="#f43f5e" fill-opacity="0.14" stroke="#f43f5e" stroke-width="1.5"/>
  <text x="589" y="92" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="currentColor">true -&gt; return</text>
  <text x="589" y="109" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">Handle failure</text>

  <rect x="292" y="186" width="360" height="50" rx="10" fill="#10b981" fill-opacity="0.14" stroke="#10b981" stroke-width="1.5"/>
  <text x="472" y="208" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">false (err == nil) -&gt; use q safely</text>
  <text x="472" y="226" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">Happy path stays flat and unindented</text>

  <text x="340" y="262" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Use _ (blank identifier) only when intentionally discarding a return value.</text>
</svg>`
				}
			]
		},
		code: {
			filename: "zero_and_returns.go",
			source: `package main

import (
	"errors"
	"fmt"
)

func divide(a, b int) (int, error) {
	if b == 0 {
		return 0, errors.New("cannot divide by zero")
	}
	return a / b, nil
}

func main() {
	// Zero values: deterministic defaults without initialization
	var retries int
	var label string
	var active bool
	fmt.Printf("defaults: retries=%d label=%q active=%v\\n", retries, label, active)

	// Short variable declaration infers types from values
	host := "localhost"
	port := 8080

	q, err := divide(10, 2)
	if err != nil {
		fmt.Println("error:", err)
		return
	}
	fmt.Printf("server=%s:%d quotient=%d\\n", host, port, q)
}`,
			walkthrough: [
				{ lines: "8-13", note: "Multiple returns `(int, error)`: returns zero value `0` paired with an error when `b == 0`, or the quotient with `nil`." },
				{ lines: "17-20", note: "`var` declarations start at predictable zero values (`0`, `\"\"`, `false`)—no uninitialized memory." },
				{ lines: "23-24", note: "Short declarations `:=` infer `string` and `int` cleanly inside the function body." },
				{ lines: "26-30", note: "Unpack both return values and return early if `err != nil`, keeping the success path unindented." }
			]
		}
	},
	{
		id: "slices-backing-arrays",
		level: "Core",
		category: "Data Structures",
		number: "02",
		title: "Slices & Backing Arrays (len / cap / append)",
		tagline: "A slice is a 3-word header pointing to a contiguous backing array—shared on sub-slicing, reallocated when capacity runs out.",
		explanation: [
			{
				heading: "The 3-Word Slice Header",
				body: "Unlike fixed-size arrays (`[4]int`), a slice (`[]int`) is a lightweight 24-byte descriptor containing a pointer (`ptr`) to an element in a backing array, the active length (`len`), and the maximum capacity (`cap`) before reallocation."
			},
			{
				heading: "Sub-Slicing Shares the Backing Array",
				body: "Creating `sub := s[1:3]` does not copy elements. It creates a new 3-word header whose `ptr` points directly into index `1` of the same backing array. Writing `sub[0] = 99` also changes `s[1]`."
			},
			{
				heading: "How `append` Grows Capacity",
				body: "If `len < cap`, `append` writes into the next unused slot in the existing backing array. Once `len == cap`, `append` allocates a larger backing array, copies existing items over, and returns an updated slice header pointing to the new array."
			}
		],
		keyTakeaways: [
			"Passing a slice to a function copies only the 3-word `(ptr, len, cap)` header, not the elements.",
			"`len(s)` is the visible element count; `cap(s)` is space from `ptr` to the end of the backing array.",
			"Sub-slices share underlying memory until an `append` forces reallocation (use `s[low:high:max]` to limit capacity).",
			"Always assign the return value of `append`: `s = append(s, item)`."
		],
		visual: {
			type: "stepper",
			steps: [
				{
					label: "Header & Array",
					caption: "`s := make([]int, 2, 4)` creates a 3-word header (`len: 2, cap: 4`) pointing to a 4-slot backing array.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Slice header pointing to backing array">
  <defs>
    <marker id="arr-c2-s1" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0ea5e9"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">1. Slice header (ptr, len, cap) points to a backing array</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">s := make([]int, 2, 4); s[0] = 10; s[1] = 20</text>

  <rect x="28" y="84" width="214" height="122" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
  <rect x="42" y="96" width="84" height="22" rx="6" fill="#0284c7"/>
  <text x="84" y="111" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">slice s</text>
  <text x="44" y="142" font-family="ui-monospace, monospace" font-size="13" fill="currentColor">ptr : 0xc00010</text>
  <text x="44" y="166" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">len : 2</text>
  <text x="44" y="190" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">cap : 4</text>

  <line x1="242" y1="138" x2="316" y2="138" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c2-s1)"/>

  <text x="330" y="96" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="currentColor">Backing Array [4]int @ 0xc00010</text>

  <rect x="330" y="112" width="76" height="66" rx="8" fill="#10b981" fill-opacity="0.16" stroke="#10b981" stroke-width="1.5"/>
  <text x="368" y="150" text-anchor="middle" font-family="ui-monospace, monospace" font-size="17" font-weight="700" fill="currentColor">10</text>
  <text x="368" y="196" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.68">[0]</text>

  <rect x="414" y="112" width="76" height="66" rx="8" fill="#10b981" fill-opacity="0.16" stroke="#10b981" stroke-width="1.5"/>
  <text x="452" y="150" text-anchor="middle" font-family="ui-monospace, monospace" font-size="17" font-weight="700" fill="currentColor">20</text>
  <text x="452" y="196" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.68">[1]</text>

  <rect x="498" y="112" width="76" height="66" rx="8" fill="#64748b" fill-opacity="0.08" stroke="#64748b" stroke-dasharray="4 3"/>
  <text x="536" y="150" text-anchor="middle" font-family="ui-monospace, monospace" font-size="15" fill="currentColor" opacity="0.45">0</text>
  <text x="536" y="196" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.68">[2] spare</text>

  <rect x="582" y="112" width="76" height="66" rx="8" fill="#64748b" fill-opacity="0.08" stroke="#64748b" stroke-dasharray="4 3"/>
  <text x="620" y="150" text-anchor="middle" font-family="ui-monospace, monospace" font-size="15" fill="currentColor" opacity="0.45">0</text>
  <text x="620" y="196" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.68">[3] spare</text>

  <text x="340" y="254" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Green slots are inside len (2); dashed slots are spare capacity up to cap (4).</text>
</svg>`
				},
				{
					label: "Append In-Place",
					caption: "Because `len (2) < cap (4)`, `append(s, 30)` writes `30` into slot `[2]` without allocating.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Append within capacity reuses backing array">
  <defs>
    <marker id="arr-c2-s2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0ea5e9"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">2. append(s, 30) writes in-place while len &lt; cap</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">s = append(s, 30)  // ptr stays 0xc00010, len becomes 3</text>

  <rect x="28" y="84" width="214" height="122" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
  <rect x="42" y="96" width="84" height="22" rx="6" fill="#0284c7"/>
  <text x="84" y="111" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">slice s</text>
  <text x="44" y="142" font-family="ui-monospace, monospace" font-size="13" fill="currentColor">ptr : 0xc00010</text>
  <text x="44" y="166" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">len : 3 (+1)</text>
  <text x="44" y="190" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">cap : 4</text>

  <line x1="242" y1="138" x2="316" y2="138" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c2-s2)"/>

  <text x="330" y="96" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="currentColor">Same Backing Array @ 0xc00010</text>

  <rect x="330" y="112" width="76" height="66" rx="8" fill="#10b981" fill-opacity="0.16" stroke="#10b981" stroke-width="1.5"/>
  <text x="368" y="150" text-anchor="middle" font-family="ui-monospace, monospace" font-size="17" font-weight="700" fill="currentColor">10</text>
  <text x="368" y="196" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.68">[0]</text>

  <rect x="414" y="112" width="76" height="66" rx="8" fill="#10b981" fill-opacity="0.16" stroke="#10b981" stroke-width="1.5"/>
  <text x="452" y="150" text-anchor="middle" font-family="ui-monospace, monospace" font-size="17" font-weight="700" fill="currentColor">20</text>
  <text x="452" y="196" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.68">[1]</text>

  <rect x="498" y="112" width="76" height="66" rx="8" fill="#f59e0b" fill-opacity="0.22" stroke="#f59e0b" stroke-width="2"/>
  <text x="536" y="150" text-anchor="middle" font-family="ui-monospace, monospace" font-size="17" font-weight="700" fill="currentColor">30</text>
  <text x="536" y="196" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="currentColor">[2] new!</text>

  <rect x="582" y="112" width="76" height="66" rx="8" fill="#64748b" fill-opacity="0.08" stroke="#64748b" stroke-dasharray="4 3"/>
  <text x="620" y="150" text-anchor="middle" font-family="ui-monospace, monospace" font-size="15" fill="currentColor" opacity="0.45">0</text>
  <text x="620" y="196" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.68">[3] spare</text>

  <text x="340" y="254" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Zero heap allocations occurred because spare capacity existed in the array.</text>
</svg>`
				},
				{
					label: "Sub-Slice Aliasing",
					caption: "`sub := s[1:3]` points to index `[1]` of the same backing array (`cap: 3`), so writes affect both slices.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sub-slicing shares the same backing array">
  <defs>
    <marker id="arr-c2-s3-s" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0ea5e9"/>
    </marker>
    <marker id="arr-c2-s3-sub" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#8b5cf6"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">3. Sub-slicing creates a second header into the same array</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">sub := s[1:3]; sub[0] = 99  // updates shared slot [1]</text>

  <rect x="28" y="68" width="196" height="82" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
  <text x="42" y="90" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">s (len:3, cap:4)</text>
  <text x="42" y="114" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">ptr: 0xc00010</text>
  <text x="42" y="135" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.72">starts at [0]</text>

  <rect x="28" y="164" width="196" height="82" rx="10" fill="#8b5cf6" fill-opacity="0.12" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="42" y="186" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">sub (len:2, cap:3)</text>
  <text x="42" y="210" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">ptr: 0xc00018</text>
  <text x="42" y="231" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.72">starts at [1] (+8 bytes)</text>

  <path d="M224,104 C265,104 300,118 336,128" fill="none" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c2-s3-s)"/>
  <path d="M224,205 C280,205 360,205 446,184" fill="none" stroke="#8b5cf6" stroke-width="2" marker-end="url(#arr-c2-s3-sub)"/>

  <rect x="330" y="110" width="76" height="66" rx="8" fill="#10b981" fill-opacity="0.14" stroke="#10b981" stroke-width="1.5"/>
  <text x="368" y="148" text-anchor="middle" font-family="ui-monospace, monospace" font-size="17" font-weight="700" fill="currentColor">10</text>
  <text x="368" y="194" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.68">[0]</text>

  <rect x="414" y="110" width="76" height="66" rx="8" fill="#8b5cf6" fill-opacity="0.22" stroke="#8b5cf6" stroke-width="2"/>
  <text x="452" y="148" text-anchor="middle" font-family="ui-monospace, monospace" font-size="17" font-weight="700" fill="currentColor">99</text>
  <rect x="424" y="84" width="56" height="18" rx="5" fill="#7c3aed"/>
  <text x="452" y="96" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" font-weight="700" fill="#ffffff">shared!</text>

  <rect x="498" y="110" width="76" height="66" rx="8" fill="#8b5cf6" fill-opacity="0.14" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="536" y="148" text-anchor="middle" font-family="ui-monospace, monospace" font-size="17" font-weight="700" fill="currentColor">30</text>

  <rect x="582" y="110" width="76" height="66" rx="8" fill="#64748b" fill-opacity="0.08" stroke="#64748b" stroke-dasharray="4 3"/>
  <text x="620" y="148" text-anchor="middle" font-family="ui-monospace, monospace" font-size="15" fill="currentColor" opacity="0.45">0</text>

  <text x="340" y="264" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">s[1] is now 99 too! Use copy() or s[1:3:3] to prevent accidental mutation.</text>
</svg>`
				},
				{
					label: "Reallocate on Overflow",
					caption: "When `append(s, 40, 50)` exceeds `cap: 4`, Go allocates a new array (`cap: 8`), copies elements, and updates `s.ptr`.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Append exceeding capacity allocates new backing array">
  <defs>
    <marker id="arr-c2-s4-sub" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#8b5cf6"/>
    </marker>
    <marker id="arr-c2-s4-s" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#10b981"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">4. Exceeding cap triggers a new backing array and copy</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">s = append(s, 40, 50)  // len=5 &gt; cap=4 -&gt; new array cap=8</text>

  <rect x="28" y="72" width="188" height="68" rx="10" fill="#8b5cf6" fill-opacity="0.12" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="42" y="96" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">sub (len:2, cap:3)</text>
  <text x="42" y="120" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor">ptr: 0xc00018 (old)</text>

  <line x1="216" y1="106" x2="294" y2="106" stroke="#8b5cf6" stroke-width="2" marker-end="url(#arr-c2-s4-sub)"/>

  <text x="306" y="80" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" font-weight="600" fill="currentColor" opacity="0.68">Old Array [4]int (kept alive by sub)</text>
  <rect x="306" y="88" width="52" height="42" rx="6" fill="#64748b" fill-opacity="0.10" stroke="#64748b" stroke-opacity="0.4"/>
  <text x="332" y="114" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" fill="currentColor">10</text>
  <rect x="364" y="88" width="52" height="42" rx="6" fill="#8b5cf6" fill-opacity="0.16" stroke="#8b5cf6"/>
  <text x="390" y="114" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="currentColor">99</text>
  <rect x="422" y="88" width="52" height="42" rx="6" fill="#8b5cf6" fill-opacity="0.16" stroke="#8b5cf6"/>
  <text x="448" y="114" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="currentColor">30</text>
  <rect x="480" y="88" width="52" height="42" rx="6" fill="#64748b" fill-opacity="0.06" stroke="#64748b" stroke-dasharray="3 3"/>
  <text x="506" y="114" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" fill="currentColor" opacity="0.4">0</text>

  <rect x="28" y="164" width="188" height="72" rx="10" fill="#10b981" fill-opacity="0.14" stroke="#10b981" stroke-width="1.5"/>
  <text x="42" y="188" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">s (len:5, cap:8)</text>
  <text x="42" y="212" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="currentColor">ptr: 0xc00900 (new!)</text>

  <line x1="216" y1="200" x2="294" y2="200" stroke="#10b981" stroke-width="2" marker-end="url(#arr-c2-s4-s)"/>

  <text x="306" y="172" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" font-weight="700" fill="currentColor">New Backing Array [8]int @ 0xc00900</text>
  <rect x="306" y="180" width="42" height="44" rx="6" fill="#10b981" fill-opacity="0.16" stroke="#10b981"/>
  <text x="327" y="207" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">10</text>
  <rect x="352" y="180" width="42" height="44" rx="6" fill="#10b981" fill-opacity="0.16" stroke="#10b981"/>
  <text x="373" y="207" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">99</text>
  <rect x="398" y="180" width="42" height="44" rx="6" fill="#10b981" fill-opacity="0.16" stroke="#10b981"/>
  <text x="419" y="207" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">30</text>
  <rect x="444" y="180" width="42" height="44" rx="6" fill="#f59e0b" fill-opacity="0.22" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="465" y="207" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">40</text>
  <rect x="490" y="180" width="42" height="44" rx="6" fill="#f59e0b" fill-opacity="0.22" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="511" y="207" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">50</text>
  <rect x="536" y="180" width="40" height="44" rx="6" fill="#64748b" fill-opacity="0.06" stroke="#64748b" stroke-dasharray="3 3"/>
  <rect x="580" y="180" width="40" height="44" rx="6" fill="#64748b" fill-opacity="0.06" stroke="#64748b" stroke-dasharray="3 3"/>
  <rect x="624" y="180" width="36" height="44" rx="6" fill="#64748b" fill-opacity="0.06" stroke="#64748b" stroke-dasharray="3 3"/>

  <text x="340" y="262" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Now s and sub are decoupled—mutating s no longer touches sub.</text>
</svg>`
				}
			]
		},
		code: {
			filename: "slices_backing.go",
			source: `package main

import "fmt"

func main() {
	s := make([]int, 2, 4)
	s[0], s[1] = 10, 20

	// Fits in spare capacity (len 2 -> 3, cap stays 4)
	s = append(s, 30)

	// Sub-slice shares the same backing array
	sub := s[1:3]
	sub[0] = 99
	fmt.Printf("shared: s=%v sub=%v\\n", s, sub)

	// Exceeds cap (4): allocates a new backing array for s
	s = append(s, 40, 50)
	s[1] = 777
	fmt.Printf("detached: s=%v (cap=%d) sub=%v\\n", s, cap(s), sub)
}`,
			walkthrough: [
				{ lines: "6-7", note: "Allocate a slice of length 2 backed by a 4-element array (`len=2, cap=4`)." },
				{ lines: "10", note: "Appending `30` fills slot `[2]` in-place without allocating new memory." },
				{ lines: "13-15", note: "`sub` shares the backing array starting at index 1, so `sub[0] = 99` mutates `s[1]` too." },
				{ lines: "18-20", note: "Appending `40, 50` exceeds `cap=4`, moving `s` to a fresh array so `s[1] = 777` leaves `sub` untouched." }
			]
		}
	},
	{
		id: "maps-hash-buckets",
		level: "Core",
		category: "Data Structures",
		number: "03",
		title: "Maps & Hash Buckets",
		tagline: "Go maps are pointers to an `hmap` header organizing keys into 8-slot buckets indexed by randomized hashes.",
		explanation: [
			{
				heading: "Nil Maps vs. Allocated `hmap`",
				body: "A `var m map[string]int` variable holds a `nil` pointer. Reading from a `nil` map is safe and returns the value type's zero value, but writing to a `nil` map triggers an immediate runtime panic. Always allocate with `make(map[K]V)` or a map literal `{}` before inserting."
			},
			{
				heading: "Hashing into 8-Slot Buckets (`bmap`)",
				body: "Under the hood, a map points to an `hmap` descriptor with `2^B` buckets. Each lookup hashes the key: the low bits select the bucket index, and the top 8 bits (`tophash`) are checked across the bucket's 8 compact key slots before comparing full keys."
			},
			{
				heading: "Comma-ok Idiom & Randomized Iteration",
				body: "Use `val, ok := m[key]` to tell apart a missing key (`0, false`) from a key explicitly stored with a zero value (`0, true`). Map iteration intentionally starts at a randomized bucket offset on every loop so programs never depend on insertion order."
			}
		],
		keyTakeaways: [
			"Reading a `nil` map returns `(zeroValue, false)`; writing to a `nil` map panics.",
			"Use `v, ok := m[k]` whenever zero values are valid map entries.",
			"You cannot take the address `&m[k]` because bucket growth relocates entries in memory.",
			"Maps are not concurrency-safe for writes; guard shared maps with `sync.RWMutex` or use `sync.Map`."
		],
		visual: {
			type: "stepper",
			steps: [
				{
					label: "Nil vs Initialized",
					caption: "A `nil` map has no backing `hmap` (reads return zero, writes panic), whereas `make` allocates `hmap` and buckets.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Nil map versus initialized hmap">
  <defs>
    <marker id="arr-c3-s1" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#10b981"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">1. Nil map vs. initialized map (hmap pointer)</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Always initialize with make(map[K]V) or literal before writing</text>

  <rect x="28" y="72" width="292" height="148" rx="10" fill="#f43f5e" fill-opacity="0.10" stroke="#f43f5e" stroke-width="1.5"/>
  <rect x="44" y="84" width="84" height="22" rx="6" fill="#e11d48"/>
  <text x="86" y="99" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">nil map</text>
  <text x="44" y="130" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">var m map[string]int</text>
  <text x="44" y="158" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">m == nil  // ptr is 0x0</text>
  <text x="44" y="182" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor">Read m["k"] -&gt; 0, false (safe)</text>
  <text x="44" y="202" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="currentColor">Write m["k"] = 1 -&gt; PANIC!</text>

  <rect x="348" y="72" width="304" height="148" rx="10" fill="#10b981" fill-opacity="0.10" stroke="#10b981" stroke-width="1.5"/>
  <rect x="364" y="84" width="110" height="22" rx="6" fill="#059669"/>
  <text x="419" y="99" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">make(map)</text>
  <text x="364" y="128" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">m := make(map[string]int)</text>

  <rect x="364" y="144" width="108" height="58" rx="8" fill="#64748b" fill-opacity="0.12" stroke="#64748b" stroke-opacity="0.4"/>
  <text x="418" y="166" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">hmap</text>
  <text x="418" y="186" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.75">count: 0, B: 0</text>

  <line x1="472" y1="173" x2="516" y2="173" stroke="#10b981" stroke-width="2" marker-end="url(#arr-c3-s1)"/>

  <rect x="526" y="144" width="110" height="58" rx="8" fill="#0ea5e9" fill-opacity="0.14" stroke="#0ea5e9" stroke-width="1.5"/>
  <text x="581" y="166" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">Bucket 0</text>
  <text x="581" y="186" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.75">8 key/val slots</text>

  <text x="340" y="254" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Passing a map copies the 8-byte hmap pointer—both caller and callee share the entries.</text>
</svg>`
				},
				{
					label: "Hash & Bucket Scan",
					caption: "Low hash bits choose the bucket; top 8 bits (`tophash`) filter the 8 slots before comparing full keys.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hash bits selecting bucket and tophash">
  <defs>
    <marker id="arr-c3-s2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0ea5e9"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">2. Key hash splits into tophash (filter) and bucket index</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">m["go"] = 2009</text>

  <rect x="28" y="82" width="144" height="54" rx="10" fill="#0ea5e9" fill-opacity="0.14" stroke="#0ea5e9" stroke-width="1.5"/>
  <text x="100" y="105" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="currentColor">key: "go"</text>
  <text x="100" y="124" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.72">hashed with seed</text>

  <line x1="172" y1="109" x2="218" y2="109" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c3-s2)"/>

  <rect x="228" y="76" width="184" height="66" rx="10" fill="#64748b" fill-opacity="0.10" stroke="#64748b" stroke-opacity="0.4"/>
  <text x="320" y="96" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" font-weight="700" fill="currentColor" opacity="0.75">64-bit hash</text>
  <rect x="240" y="104" width="66" height="28" rx="6" fill="#7c3aed"/>
  <text x="273" y="122" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#ffffff">0xA7</text>
  <text x="322" y="122" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" fill="currentColor" opacity="0.6">...</text>
  <rect x="338" y="104" width="62" height="28" rx="6" fill="#0284c7"/>
  <text x="369" y="122" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#ffffff">b=2</text>

  <line x1="412" y1="109" x2="454" y2="109" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c3-s2)"/>

  <rect x="464" y="68" width="188" height="156" rx="10" fill="#0ea5e9" fill-opacity="0.10" stroke="#0ea5e9" stroke-width="1.5"/>
  <text x="558" y="88" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">Bucket 2 (bmap)</text>
  <rect x="478" y="98" width="160" height="26" rx="5" fill="#8b5cf6" fill-opacity="0.18" stroke="#8b5cf6"/>
  <text x="558" y="115" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="currentColor">tophash: [A7|12|00|..]</text>
  <rect x="478" y="132" width="160" height="36" rx="5" fill="#10b981" fill-opacity="0.18" stroke="#10b981"/>
  <text x="558" y="154" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="currentColor">keys[0]: "go"</text>
  <rect x="478" y="176" width="160" height="36" rx="5" fill="#10b981" fill-opacity="0.18" stroke="#10b981"/>
  <text x="558" y="198" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="currentColor">vals[0]: 2009</text>

  <text x="340" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Grouping 8 keys together in one bucket keeps CPU cache lookups fast.</text>
</svg>`
				},
				{
					label: "Comma-ok Lookup",
					caption: "`v, ok := m[k]` distinguishes an explicit `0` entry (`0, true`) from an absent key (`0, false`).",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comma-ok map lookup disambiguation">
  <defs>
    <marker id="arr-c3-s3" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#64748b"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">3. Comma-ok distinguishes stored zero values from missing keys</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">scores := map[string]int{"ada": 0}</text>

  <rect x="28" y="76" width="236" height="68" rx="10" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <text x="46" y="104" font-family="ui-monospace, monospace" font-size="13.5" font-weight="700" fill="currentColor">v, ok := scores["ada"]</text>
  <text x="46" y="126" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.72">Key exists with value 0</text>

  <line x1="264" y1="110" x2="332" y2="110" stroke="#64748b" stroke-width="2" marker-end="url(#arr-c3-s3)"/>

  <rect x="344" y="76" width="144" height="68" rx="10" fill="#64748b" fill-opacity="0.12" stroke="#64748b" stroke-opacity="0.4"/>
  <text x="416" y="102" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" fill="currentColor" opacity="0.72">v (int)</text>
  <text x="416" y="128" text-anchor="middle" font-family="ui-monospace, monospace" font-size="18" font-weight="700" fill="currentColor">0</text>

  <rect x="504" y="76" width="148" height="68" rx="10" fill="#10b981" fill-opacity="0.16" stroke="#10b981" stroke-width="1.5"/>
  <text x="578" y="102" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" fill="currentColor" opacity="0.72">ok (bool)</text>
  <text x="578" y="128" text-anchor="middle" font-family="ui-monospace, monospace" font-size="17" font-weight="700" fill="currentColor">true</text>

  <rect x="28" y="164" width="236" height="68" rx="10" fill="#f59e0b" fill-opacity="0.12" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="46" y="192" font-family="ui-monospace, monospace" font-size="13.5" font-weight="700" fill="currentColor">v, ok := scores["bob"]</text>
  <text x="46" y="214" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.72">Key is absent from buckets</text>

  <line x1="264" y1="198" x2="332" y2="198" stroke="#64748b" stroke-width="2" marker-end="url(#arr-c3-s3)"/>

  <rect x="344" y="164" width="144" height="68" rx="10" fill="#64748b" fill-opacity="0.12" stroke="#64748b" stroke-opacity="0.4"/>
  <text x="416" y="190" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" fill="currentColor" opacity="0.72">v (zero value)</text>
  <text x="416" y="216" text-anchor="middle" font-family="ui-monospace, monospace" font-size="18" font-weight="700" fill="currentColor">0</text>

  <rect x="504" y="164" width="148" height="68" rx="10" fill="#f43f5e" fill-opacity="0.14" stroke="#f43f5e" stroke-width="1.5"/>
  <text x="578" y="190" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" fill="currentColor" opacity="0.72">ok (bool)</text>
  <text x="578" y="216" text-anchor="middle" font-family="ui-monospace, monospace" font-size="17" font-weight="700" fill="currentColor">false</text>

  <text x="340" y="262" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Never rely on v == 0 alone to test key presence—always inspect ok.</text>
</svg>`
				},
				{
					label: "Bucket Growth",
					caption: "When load exceeds ~6.5 entries per bucket, `B` increments and entries evacuate incrementally into `2^(B+1)` buckets.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Incremental bucket evacuation during map growth">
  <defs>
    <marker id="arr-c3-s4" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#f59e0b"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">4. Growth doubles buckets (2^B -&gt; 2^(B+1)) and evacuates</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Why Go forbids taking &amp;m[key]: entries relocate in memory</text>

  <rect x="28" y="76" width="210" height="148" rx="10" fill="#f59e0b" fill-opacity="0.12" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="133" y="100" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="currentColor">Old Buckets (B = 1, 2 buckets)</text>
  <rect x="44" y="114" width="178" height="40" rx="6" fill="#64748b" fill-opacity="0.14" stroke="#64748b"/>
  <text x="133" y="138" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">Bucket 0 [7/8 full!]</text>
  <rect x="44" y="164" width="178" height="40" rx="6" fill="#64748b" fill-opacity="0.14" stroke="#64748b"/>
  <text x="133" y="188" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">Bucket 1 [6/8 full!]</text>

  <line x1="248" y1="150" x2="338" y2="150" stroke="#f59e0b" stroke-width="2.2" marker-end="url(#arr-c3-s4)"/>
  <text x="293" y="136" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" font-weight="700" fill="currentColor">split</text>

  <rect x="352" y="72" width="300" height="160" rx="10" fill="#10b981" fill-opacity="0.10" stroke="#10b981" stroke-width="1.5"/>
  <text x="502" y="96" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="currentColor">New Buckets (B = 2, 4 buckets)</text>

  <rect x="370" y="110" width="124" height="44" rx="6" fill="#10b981" fill-opacity="0.16" stroke="#10b981"/>
  <text x="432" y="136" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="currentColor">Bucket 0 (3/8)</text>

  <rect x="510" y="110" width="124" height="44" rx="6" fill="#10b981" fill-opacity="0.16" stroke="#10b981"/>
  <text x="572" y="136" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="currentColor">Bucket 1 (3/8)</text>

  <rect x="370" y="168" width="124" height="44" rx="6" fill="#10b981" fill-opacity="0.16" stroke="#10b981"/>
  <text x="432" y="194" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="currentColor">Bucket 2 (4/8)</text>

  <rect x="510" y="168" width="124" height="44" rx="6" fill="#10b981" fill-opacity="0.16" stroke="#10b981"/>
  <text x="572" y="194" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="currentColor">Bucket 3 (3/8)</text>

  <text x="340" y="260" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Buckets migrate gradually on writes/deletes to avoid long stop-the-world pauses.</text>
</svg>`
				}
			]
		},
		code: {
			filename: "maps_buckets.go",
			source: `package main

import "fmt"

func main() {
	// Always initialize before writing (a nil map panics on insert)
	status := make(map[string]int, 4)
	status["ok"] = 0
	status["created"] = 201

	// Comma-ok distinguishes a stored 0 from a missing key
	if code, ok := status["ok"]; ok {
		fmt.Printf("ok is present with value %d\\n", code)
	}
	if _, ok := status["missing"]; !ok {
		fmt.Println("missing key not found")
	}

	delete(status, "created")
	fmt.Println("remaining entries:", len(status))
}`,
			walkthrough: [
				{ lines: "7-9", note: "`make(map[string]int, 4)` pre-sizes buckets for ~4 keys and avoids writing to a `nil` map." },
				{ lines: "12-14", note: "`code, ok := status[\"ok\"]` yields `0, true` because `\"ok\"` exists with value `0`." },
				{ lines: "15-17", note: "Looking up `\"missing\"` yields `0, false`; checking `!ok` catches absent keys accurately." },
				{ lines: "19-20", note: "`delete` safely removes a key (and is a no-op if the key isn't present)." }
			]
		}
	},
	{
		id: "structs-pointers-interfaces",
		level: "Core",
		category: "Types & Abstraction",
		number: "04",
		title: "Structs, Pointers & Implicit Interfaces",
		tagline: "Structs group contiguous fields, pointers share memory addresses, and interfaces decouple behavior without an `implements` keyword.",
		explanation: [
			{
				heading: "Structs & Value vs. Pointer Semantics",
				body: "A struct stores its fields contiguously in memory. Assigning or passing a struct copies every field. Taking its address (`&u`) yields a `*User` pointer—an 8-byte memory address allowing functions and methods to mutate the original struct in place."
			},
			{
				heading: "Value vs. Pointer Receivers",
				body: "Define a value receiver `(u User)` for read-only methods on small immutable types, and a pointer receiver `(u *User)` when the method modifies state or when consistency across the type's method set matters. Go automatically takes `&u` when you call a pointer method on an addressable variable."
			},
			{
				heading: "Implicit Interfaces & the 2-Word Interface Box",
				body: "A type implements an interface automatically simply by defining matching methods—no `implements` declaration needed. At runtime, an interface variable is a 2-word pair `(type, data)`. That is why an interface holding a typed `nil` pointer `(*Email)(nil)` is **not** equal to `nil`!"
			}
		],
		keyTakeaways: [
			"Interfaces are satisfied implicitly—define small interfaces in the package that consumes them.",
			"Prefer pointer receivers `(r *T)` whenever any method mutates state, and keep receivers consistent across a type.",
			"An interface value holds `(itab/type, data)`; it is `nil` only when **both** words are `nil`.",
			"Go has no pointer arithmetic—pointers exist solely for sharing and mutation."
		],
		visual: {
			type: "stepper",
			steps: [
				{
					label: "Struct & Pointer",
					caption: "`u` holds contiguous fields in memory; `p := &u` stores the address `0xc00010` pointing to `u`.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Struct memory layout and pointer reference">
  <defs>
    <marker id="arr-c4-s1" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#8b5cf6"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">1. Struct fields live contiguously; pointers hold their address</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">u := Counter{Name: "hits", Count: 1}; p := &amp;u</text>

  <rect x="28" y="84" width="210" height="114" rx="10" fill="#8b5cf6" fill-opacity="0.12" stroke="#8b5cf6" stroke-width="1.5"/>
  <rect x="44" y="96" width="96" height="22" rx="6" fill="#7c3aed"/>
  <text x="92" y="111" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">p (*Counter)</text>
  <text x="44" y="144" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="currentColor">0xc00010</text>
  <text x="44" y="172" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.72">8-byte memory address</text>

  <line x1="238" y1="140" x2="346" y2="140" stroke="#8b5cf6" stroke-width="2.2" marker-end="url(#arr-c4-s1)"/>
  <text x="292" y="128" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="currentColor">*p</text>

  <rect x="358" y="76" width="294" height="134" rx="10" fill="#0ea5e9" fill-opacity="0.10" stroke="#0ea5e9" stroke-width="1.5"/>
  <text x="376" y="100" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">u (Counter) @ 0xc00010</text>

  <rect x="376" y="114" width="258" height="36" rx="6" fill="#64748b" fill-opacity="0.12" stroke="#64748b" stroke-opacity="0.35"/>
  <text x="390" y="137" font-family="ui-monospace, monospace" font-size="13" fill="currentColor">Name  : "hits"</text>

  <rect x="376" y="158" width="258" height="36" rx="6" fill="#10b981" fill-opacity="0.14" stroke="#10b981"/>
  <text x="390" y="181" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">Count : 1</text>

  <text x="340" y="252" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Passing u copies all fields; passing p copies only the 8-byte address.</text>
</svg>`
				},
				{
					label: "Method Receivers",
					caption: "A value receiver operates on a copy (`Count` unchanged outside); a `*Counter` receiver mutates `u.Count` in place.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Value receiver versus pointer receiver mutation">
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">2. Value receiver reads a copy; pointer receiver mutates original</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">func (c *Counter) Inc() { c.Count++ }</text>

  <rect x="28" y="76" width="290" height="148" rx="10" fill="#64748b" fill-opacity="0.10" stroke="#64748b" stroke-opacity="0.45"/>
  <rect x="44" y="88" width="128" height="22" rx="6" fill="#64748b"/>
  <text x="108" y="103" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">(c Counter) copy</text>
  <text x="44" y="134" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">Read-only Summary()</text>
  <text x="44" y="160" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.75">Receives a fresh copy of u.</text>
  <text x="44" y="184" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.75">Changes inside do NOT affect u.</text>

  <rect x="352" y="76" width="300" height="148" rx="10" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <rect x="368" y="88" width="136" height="22" rx="6" fill="#059669"/>
  <text x="436" y="103" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">(c *Counter) ptr</text>
  <text x="368" y="134" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">u.Inc()  // (&amp;u).Inc()</text>
  <text x="368" y="160" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.80">Follows address 0xc00010</text>
  <rect x="368" y="176" width="268" height="32" rx="6" fill="#10b981" fill-opacity="0.18" stroke="#10b981"/>
  <text x="502" y="197" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">u.Count: 1 -&gt; 2 (in place)</text>

  <text x="340" y="254" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Go automatically takes &amp;u when calling a pointer method on an addressable variable.</text>
</svg>`
				},
				{
					label: "Implicit Interface",
					caption: "Any type that defines `Notify() string` satisfies `Notifier` automatically—no `implements` keyword.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Implicit structural interface satisfaction">
  <defs>
    <marker id="arr-c4-s3" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0ea5e9"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">3. Structural typing: matching methods satisfy interfaces automatically</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">No "implements" keyword required</text>

  <rect x="28" y="74" width="260" height="68" rx="10" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <text x="44" y="98" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">type Email struct</text>
  <text x="44" y="122" font-family="ui-monospace, monospace" font-size="12" fill="currentColor" opacity="0.86">func (e Email) Notify() string</text>

  <rect x="28" y="160" width="260" height="68" rx="10" fill="#8b5cf6" fill-opacity="0.12" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="44" y="184" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">type Slack struct</text>
  <text x="44" y="208" font-family="ui-monospace, monospace" font-size="12" fill="currentColor" opacity="0.86">func (s Slack) Notify() string</text>

  <path d="M288,108 L382,138" fill="none" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c4-s3)"/>
  <path d="M288,194 L382,164" fill="none" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c4-s3)"/>

  <rect x="394" y="96" width="258" height="110" rx="10" fill="#0ea5e9" fill-opacity="0.14" stroke="#0ea5e9" stroke-width="1.8"/>
  <rect x="410" y="108" width="138" height="22" rx="6" fill="#0284c7"/>
  <text x="479" y="123" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">interface Notifier</text>
  <text x="410" y="156" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">Notify() string</text>
  <text x="410" y="182" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.75">Both Email and Slack fit here</text>

  <text x="340" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Concrete types don't import the interface—consumers define the contracts they need.</text>
</svg>`
				},
				{
					label: "2-Word Interface Box",
					caption: "An interface value stores `(itab/type, data)`. A typed nil pointer sets `type != nil`, so `n != nil`!",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Interface 2-word representation and typed-nil pitfall">
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">4. Interface values hold 2 words: (type, data)</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">n == nil is true ONLY when both type and data are nil</text>

  <rect x="28" y="76" width="196" height="142" rx="10" fill="#10b981" fill-opacity="0.10" stroke="#10b981" stroke-width="1.5"/>
  <text x="126" y="100" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">var n Notifier</text>
  <rect x="44" y="114" width="164" height="34" rx="6" fill="#64748b" fill-opacity="0.12" stroke="#64748b"/>
  <text x="126" y="136" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">type: nil</text>
  <rect x="44" y="154" width="164" height="34" rx="6" fill="#64748b" fill-opacity="0.12" stroke="#64748b"/>
  <text x="126" y="176" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">data: nil</text>
  <text x="126" y="208" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="currentColor">n == nil -&gt; true</text>

  <rect x="242" y="76" width="196" height="142" rx="10" fill="#0ea5e9" fill-opacity="0.10" stroke="#0ea5e9" stroke-width="1.5"/>
  <text x="340" y="100" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">n = &amp;Email{...}</text>
  <rect x="258" y="114" width="164" height="34" rx="6" fill="#0ea5e9" fill-opacity="0.18" stroke="#0ea5e9"/>
  <text x="340" y="136" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">type: *Email</text>
  <rect x="258" y="154" width="164" height="34" rx="6" fill="#0ea5e9" fill-opacity="0.18" stroke="#0ea5e9"/>
  <text x="340" y="176" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">data: 0xc00040</text>
  <text x="340" y="208" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="currentColor">n == nil -&gt; false</text>

  <rect x="456" y="76" width="196" height="142" rx="10" fill="#f43f5e" fill-opacity="0.12" stroke="#f43f5e" stroke-width="1.5"/>
  <text x="554" y="100" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="currentColor">var e *Email = nil; n = e</text>
  <rect x="472" y="114" width="164" height="34" rx="6" fill="#f59e0b" fill-opacity="0.22" stroke="#f59e0b"/>
  <text x="554" y="136" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">type: *Email</text>
  <rect x="472" y="154" width="164" height="34" rx="6" fill="#64748b" fill-opacity="0.12" stroke="#64748b"/>
  <text x="554" y="176" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">data: nil</text>
  <rect x="480" y="194" width="148" height="20" rx="5" fill="#e11d48"/>
  <text x="554" y="208" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">n == nil -&gt; FALSE!</text>

  <text x="340" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Classic trap: always return untyped nil for errors, never a nil concrete pointer.</text>
</svg>`
				}
			]
		},
		code: {
			filename: "structs_interfaces.go",
			source: `package main

import "fmt"

type Notifier interface {
	Notify() string
}

type Counter struct {
	Name  string
	Count int
}

// Pointer receiver mutates the original Counter
func (c *Counter) Inc() {
	c.Count++
}

// Implicitly satisfies Notifier (no "implements" keyword)
func (c Counter) Notify() string {
	return fmt.Sprintf("%s=%d", c.Name, c.Count)
}

func sendAlert(n Notifier) {
	fmt.Println("alert:", n.Notify())
}

func main() {
	c := Counter{Name: "requests", Count: 1}
	c.Inc() // Go automatically passes &c
	sendAlert(c)
}`,
			walkthrough: [
				{ lines: "5-7", note: "A tiny 1-method interface `Notifier`—any type with `Notify() string` satisfies it automatically." },
				{ lines: "15-17", note: "Pointer receiver `(c *Counter)` lets `Inc()` increment `c.Count` on the caller's struct." },
				{ lines: "20-22", note: "Implementing `Notify() string` makes `Counter` satisfy `Notifier` implicitly." },
				{ lines: "29-31", note: "`c.Inc()` takes `&c` automatically, and `sendAlert(c)` boxes `c` into the `Notifier` interface." }
			]
		}
	},
	{
		id: "errors-defer-stack",
		level: "Core",
		category: "Control Flow & Errors",
		number: "05",
		title: "Explicit Errors & defer LIFO Stack",
		tagline: "Errors are values inspected inline, wrapped with `%w`, and cleaned up deterministically via `defer`'s LIFO stack.",
		explanation: [
			{
				heading: "Errors Are Ordinary Values",
				body: "Go's built-in `error` is a single-method interface (`Error() string`). Instead of hidden exception unwinding, functions return an `error` explicitly so every failure path is visible right where it happens."
			},
			{
				heading: "Wrapping with `%w` & `errors.Is` / `errors.As`",
				body: "When propagating an error up the call stack, `fmt.Errorf(\"open config: %w\", err)` adds context while preserving the original error inside a chain. Callers inspect that chain reliably using `errors.Is(err, target)` or `errors.As(err, &customErr)`."
			},
			{
				heading: "How `defer` Works (LIFO Stack)",
				body: "A `defer` statement schedules a function call to run when the surrounding function returns—whether normally or via a panic. Arguments to a deferred call are evaluated immediately when `defer` executes, and multiple defers run in **Last-In, First-Out (LIFO)** order."
			}
		],
		keyTakeaways: [
			"Check `if err != nil` right after the call and `defer` cleanup only after verifying acquisition succeeded.",
			"Use `fmt.Errorf(\"...: %w\", err)` to wrap errors so `errors.Is` and `errors.As` still match root causes.",
			"Multiple `defer` statements execute in reverse (LIFO) order—ideal for nested locks and files.",
			"Arguments in `defer fn(x)` capture `x` immediately, not when the function later returns."
		],
		visual: {
			type: "stepper",
			steps: [
				{
					label: "Guard Before Defer",
					caption: "Check `err != nil` immediately after opening a resource before scheduling `defer` cleanup.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Acquire resource and check error before defer">
  <defs>
    <marker id="arr-c5-s1" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#64748b"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">1. Acquire resource and guard on err != nil first</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">f, err := os.Open(path)</text>

  <rect x="28" y="84" width="210" height="72" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
  <text x="133" y="114" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">os.Open(path)</text>
  <text x="133" y="136" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.72">Returns (*File, error)</text>

  <line x1="238" y1="120" x2="292" y2="120" stroke="#64748b" stroke-width="2" marker-end="url(#arr-c5-s1)"/>

  <rect x="304" y="84" width="144" height="72" rx="10" fill="#f59e0b" fill-opacity="0.14" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="376" y="114" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">err != nil?</text>
  <text x="376" y="136" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.72">Check before defer!</text>

  <line x1="448" y1="102" x2="496" y2="102" stroke="#64748b" stroke-width="1.8" marker-end="url(#arr-c5-s1)"/>
  <line x1="376" y1="156" x2="376" y2="184" stroke="#64748b" stroke-width="1.8" marker-end="url(#arr-c5-s1)"/>

  <rect x="506" y="74" width="146" height="58" rx="8" fill="#f43f5e" fill-opacity="0.14" stroke="#f43f5e" stroke-width="1.5"/>
  <text x="579" y="98" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="currentColor">Yes: return err</text>
  <text x="579" y="118" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">Wrap with %w</text>

  <rect x="272" y="192" width="380" height="46" rx="8" fill="#10b981" fill-opacity="0.14" stroke="#10b981" stroke-width="1.5"/>
  <text x="462" y="220" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">No (err == nil): safe to defer f.Close()</text>

  <text x="340" y="264" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Deferring before checking err would call Close() on a nil *os.File.</text>
</svg>`
				},
				{
					label: "Push to Defer Stack",
					caption: "Each `defer` statement pushes a frame onto the current function's LIFO defer stack without running it yet.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pushing calls onto the LIFO defer stack">
  <defs>
    <marker id="arr-c5-s2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#8b5cf6"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">2. Execution pushes deferred calls onto a LIFO stack</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Arguments evaluate at the defer line; calls wait until return</text>

  <rect x="28" y="76" width="286" height="150" rx="10" fill="#64748b" fill-opacity="0.10" stroke="#64748b" stroke-opacity="0.4"/>
  <text x="44" y="102" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="currentColor">Function Body Timeline</text>
  <text x="44" y="130" font-family="ui-monospace, monospace" font-size="12.5" fill="currentColor">1. defer f.Close()</text>
  <text x="44" y="158" font-family="ui-monospace, monospace" font-size="12.5" fill="currentColor">2. mu.Lock()</text>
  <text x="44" y="186" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">3. defer mu.Unlock()</text>
  <text x="44" y="212" font-family="ui-monospace, monospace" font-size="12" fill="currentColor" opacity="0.68">4. // read file &amp; process...</text>

  <line x1="322" y1="126" x2="386" y2="180" stroke="#8b5cf6" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#arr-c5-s2)"/>
  <line x1="322" y1="182" x2="386" y2="128" stroke="#8b5cf6" stroke-width="2" marker-end="url(#arr-c5-s2)"/>

  <rect x="398" y="76" width="254" height="150" rx="10" fill="#8b5cf6" fill-opacity="0.10" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="525" y="98" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="currentColor">Defer Stack (Top = Runs First)</text>

  <rect x="418" y="110" width="214" height="44" rx="8" fill="#7c3aed"/>
  <text x="525" y="137" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="#ffffff">[TOP] mu.Unlock()</text>

  <rect x="418" y="164" width="214" height="44" rx="8" fill="#0ea5e9" fill-opacity="0.18" stroke="#0ea5e9" stroke-width="1.5"/>
  <text x="525" y="191" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">[1st] f.Close()</text>

  <text x="340" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Last-In, First-Out mirrors acquisition order so inner locks release before outer files.</text>
</svg>`
				},
				{
					label: "Return Unwinds LIFO",
					caption: "At `return`, Go pops `mu.Unlock()` first and `f.Close()` second before handing control back to the caller.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Return triggers LIFO execution of deferred calls">
  <defs>
    <marker id="arr-c5-s3" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#10b981"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">3. Hitting return pops and runs the defer stack in reverse</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Even early error returns run every registered defer</text>

  <rect x="28" y="88" width="136" height="84" rx="10" fill="#f59e0b" fill-opacity="0.14" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="96" y="122" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="currentColor">return ...</text>
  <text x="96" y="146" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">Triggers cleanup</text>

  <line x1="164" y1="130" x2="206" y2="130" stroke="#10b981" stroke-width="2" marker-end="url(#arr-c5-s3)"/>

  <rect x="216" y="88" width="136" height="84" rx="10" fill="#10b981" fill-opacity="0.14" stroke="#10b981" stroke-width="1.5"/>
  <rect x="230" y="98" width="60" height="20" rx="5" fill="#059669"/>
  <text x="260" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#ffffff">pop #1</text>
  <text x="284" y="146" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">mu.Unlock()</text>

  <line x1="352" y1="130" x2="394" y2="130" stroke="#10b981" stroke-width="2" marker-end="url(#arr-c5-s3)"/>

  <rect x="404" y="88" width="136" height="84" rx="10" fill="#10b981" fill-opacity="0.14" stroke="#10b981" stroke-width="1.5"/>
  <rect x="418" y="98" width="60" height="20" rx="5" fill="#059669"/>
  <text x="448" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#ffffff">pop #2</text>
  <text x="472" y="146" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">f.Close()</text>

  <line x1="540" y1="130" x2="574" y2="130" stroke="#10b981" stroke-width="2" marker-end="url(#arr-c5-s3)"/>

  <rect x="584" y="88" width="70" height="84" rx="10" fill="#0ea5e9" fill-opacity="0.14" stroke="#0ea5e9" stroke-width="1.5"/>
  <text x="619" y="134" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="currentColor">Exit</text>

  <text x="340" y="236" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Defers attach to the function, not {} blocks—avoid deferring inside unbounded for loops.</text>
</svg>`
				},
				{
					label: "Error Wrapping Chain",
					caption: "`fmt.Errorf(\"...: %w\", err)` builds an error chain that `errors.Is` walks to match root causes.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Wrapped error chain inspected by errors.Is">
  <defs>
    <marker id="arr-c5-s4" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#f43f5e"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">4. Wrapping errors with %w preserves root causes for errors.Is</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">errors.Is(err, os.ErrNotExist) walks Unwrap() links -&gt; true</text>

  <rect x="28" y="86" width="184" height="82" rx="10" fill="#f43f5e" fill-opacity="0.12" stroke="#f43f5e" stroke-width="1.5"/>
  <text x="120" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="currentColor">Outer Error</text>
  <text x="120" y="134" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor">"load app: %w"</text>
  <text x="120" y="154" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" fill="currentColor" opacity="0.72">Unwrap()</text>

  <line x1="212" y1="127" x2="246" y2="127" stroke="#f43f5e" stroke-width="2" marker-end="url(#arr-c5-s4)"/>

  <rect x="256" y="86" width="184" height="82" rx="10" fill="#f59e0b" fill-opacity="0.12" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="348" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="currentColor">Middle Error</text>
  <text x="348" y="134" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor">"read cfg: %w"</text>
  <text x="348" y="154" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" fill="currentColor" opacity="0.72">Unwrap()</text>

  <line x1="440" y1="127" x2="474" y2="127" stroke="#f43f5e" stroke-width="2" marker-end="url(#arr-c5-s4)"/>

  <rect x="484" y="86" width="168" height="82" rx="10" fill="#10b981" fill-opacity="0.14" stroke="#10b981" stroke-width="2"/>
  <text x="568" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="currentColor">Sentinel Root</text>
  <text x="568" y="136" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">os.ErrNotExist</text>
  <rect x="520" y="144" width="96" height="18" rx="4" fill="#059669"/>
  <text x="568" y="157" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" font-weight="700" fill="#ffffff">Match == true</text>

  <text x="340" y="230" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Prefer errors.Is(err, target) over err == target because wrapped errors are distinct values.</text>
</svg>`
				}
			]
		},
		code: {
			filename: "errors_defer.go",
			source: `package main

import (
	"errors"
	"fmt"
	"os"
)

func loadConfig(path string) ([]byte, error) {
	f, err := os.Open(path)
	if err != nil {
		return nil, fmt.Errorf("load config %q: %w", path, err)
	}
	defer f.Close()

	defer fmt.Println("cleanup step 1: after close scheduled")

	info, err := f.Stat()
	if err != nil {
		return nil, fmt.Errorf("stat config: %w", err)
	}
	buf := make([]byte, info.Size())
	_, err = f.Read(buf)
	return buf, err
}

func main() {
	_, err := loadConfig("missing.toml")
	if errors.Is(err, os.ErrNotExist) {
		fmt.Println("config file does not exist:", err)
	}
}`,
			walkthrough: [
				{ lines: "10-14", note: "Guard on `err != nil` immediately and wrap with `%w`, then register `defer f.Close()` only after opening succeeded." },
				{ lines: "16", note: "Registered second, so this `defer` executes **first** (LIFO) when `loadConfig` returns." },
				{ lines: "18-24", note: "Even if `f.Stat()` fails and returns early, both deferred calls still run in reverse order." },
				{ lines: "29-31", note: "`errors.Is` unwraps the `%w` chain and detects `os.ErrNotExist` cleanly." }
			]
		}
	},
	{
		id: "goroutines-gpm-scheduler",
		level: "Core",
		category: "Concurrency",
		number: "06",
		title: "Goroutines & G-P-M Scheduler",
		tagline: "Go multiplexes lightweight ~2 KB goroutines (G) across logical processors (P) and OS threads (M) with automatic work stealing.",
		explanation: [
			{
				heading: "Goroutines (`G`) vs. OS Threads (`M`)",
				body: "Prefixing a call with `go fn()` spawns a goroutine—a user-space execution unit starting at just ~2 KB of growable stack. OS threads (`M` for Machine) reserve megabytes of memory and require expensive kernel context switches."
			},
			{
				heading: "The G-P-M Scheduling Model",
				body: "Go's runtime uses an M:N scheduler built around three concepts: **G** (Goroutine), **M** (OS Thread / Machine), and **P** (Logical Processor, defaulting to `runtime.NumCPU()`). A `P` holds a lock-free Local Run Queue (`LRQ`) of runnable goroutines and pairs with an `M` to execute them."
			},
			{
				heading: "Syscall Handoff & Work Stealing",
				body: "If a running `G` blocks on a synchronous OS syscall, the `M` blocks with it—but the runtime detaches `P` and pairs it with a fresh or idle `M` so the remaining goroutines in `LRQ` never stall. When a `P` empties its own queue, it steals half of another `P`'s queue."
			}
		],
		keyTakeaways: [
			"Goroutines start with a tiny ~2 KB stack that grows and shrinks dynamically.",
			"`GOMAXPROCS` sets the count of `P`s (how many goroutines can execute Go code truly in parallel).",
			"Blocking syscalls trigger `P` handoff to another `M`, keeping CPU cores busy.",
			"Idle `P`s automatically steal work from busy `P`s to balance load without manual thread pools."
		],
		visual: {
			type: "stepper",
			steps: [
				{
					label: "Spawn Goroutines (G)",
					caption: "`go work()` creates lightweight 2 KB `G` tasks and places them into `P0`'s Local Run Queue.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Spawning goroutines into local run queue">
  <defs>
    <marker id="arr-c6-s1" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0ea5e9"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">1. go fn() spawns lightweight ~2 KB Goroutines (G)</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">for i := range 3 { go fetch(i) }</text>

  <rect x="28" y="84" width="170" height="114" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
  <text x="113" y="112" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">go fetch(0)</text>
  <text x="113" y="138" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">go fetch(1)</text>
  <text x="113" y="164" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">go fetch(2)</text>

  <line x1="198" y1="141" x2="262" y2="141" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c6-s1)"/>

  <rect x="274" y="76" width="378" height="136" rx="10" fill="#10b981" fill-opacity="0.10" stroke="#10b981" stroke-width="1.5"/>
  <rect x="290" y="88" width="194" height="24" rx="6" fill="#059669"/>
  <text x="387" y="104" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#ffffff">P0 Local Run Queue (LRQ)</text>

  <rect x="292" y="128" width="104" height="62" rx="8" fill="#0ea5e9" fill-opacity="0.18" stroke="#0ea5e9"/>
  <text x="344" y="156" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="currentColor">G1</text>
  <text x="344" y="176" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="currentColor" opacity="0.72">2 KB stack</text>

  <rect x="410" y="128" width="104" height="62" rx="8" fill="#0ea5e9" fill-opacity="0.18" stroke="#0ea5e9"/>
  <text x="462" y="156" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="currentColor">G2</text>
  <text x="462" y="176" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="currentColor" opacity="0.72">2 KB stack</text>

  <rect x="528" y="128" width="104" height="62" rx="8" fill="#0ea5e9" fill-opacity="0.18" stroke="#0ea5e9"/>
  <text x="580" y="156" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="currentColor">G3</text>
  <text x="580" y="176" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="currentColor" opacity="0.72">2 KB stack</text>

  <text x="340" y="252" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Spawning a goroutine requires no kernel thread syscall—just queuing a tiny struct.</text>
</svg>`
				},
				{
					label: "G-P-M Binding",
					caption: "Each logical `P` binds an OS thread `M` to execute one `G` at a time across available CPU cores.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="G-P-M model binding goroutines to processors and OS threads">
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">2. P (Processor) pairs M (OS Thread) with G (Goroutine)</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">GOMAXPROCS = 2 -&gt; 2 Gs execute truly in parallel</text>

  <rect x="28" y="72" width="296" height="154" rx="10" fill="#0ea5e9" fill-opacity="0.10" stroke="#0ea5e9" stroke-width="1.5"/>
  <text x="176" y="96" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="currentColor">CPU Core 0</text>
  <rect x="46" y="108" width="76" height="44" rx="8" fill="#7c3aed"/>
  <text x="84" y="135" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="#ffffff">M0</text>
  <rect x="138" y="108" width="76" height="44" rx="8" fill="#059669"/>
  <text x="176" y="135" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="#ffffff">P0</text>
  <rect x="230" y="108" width="76" height="44" rx="8" fill="#0284c7"/>
  <text x="268" y="135" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="#ffffff">G1</text>
  <rect x="46" y="168" width="260" height="42" rx="6" fill="#64748b" fill-opacity="0.12" stroke="#64748b" stroke-opacity="0.4"/>
  <text x="176" y="194" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">P0 LRQ: [ G3, G4 ]</text>

  <rect x="356" y="72" width="296" height="154" rx="10" fill="#0ea5e9" fill-opacity="0.10" stroke="#0ea5e9" stroke-width="1.5"/>
  <text x="504" y="96" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="currentColor">CPU Core 1</text>
  <rect x="374" y="108" width="76" height="44" rx="8" fill="#7c3aed"/>
  <text x="412" y="135" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="#ffffff">M1</text>
  <rect x="466" y="108" width="76" height="44" rx="8" fill="#059669"/>
  <text x="504" y="135" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="#ffffff">P1</text>
  <rect x="558" y="108" width="76" height="44" rx="8" fill="#0284c7"/>
  <text x="596" y="135" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="#ffffff">G2</text>
  <rect x="374" y="168" width="260" height="42" rx="6" fill="#64748b" fill-opacity="0.12" stroke="#64748b" stroke-opacity="0.4"/>
  <text x="504" y="194" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">P1 LRQ: [ G5 ]</text>

  <text x="340" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">M runs OS instructions; P supplies scheduling context and local run queue; G is your Go code.</text>
</svg>`
				},
				{
					label: "Syscall Handoff",
					caption: "When `G1` blocks in a kernel syscall, `M0` waits with it while `P0` detaches and grabs `M2` to run `G3`.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="P detaches from blocked M during syscall">
  <defs>
    <marker id="arr-c6-s3" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#10b981"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">3. Blocking syscall: P detaches from M0 and keeps running on M2</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">G1 calls blocking OS I/O -&gt; P0 refuses to sit idle</text>

  <rect x="28" y="76" width="262" height="148" rx="10" fill="#f43f5e" fill-opacity="0.10" stroke="#f43f5e" stroke-width="1.5"/>
  <text x="159" y="102" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="currentColor">Blocked in OS Kernel</text>
  <rect x="48" y="122" width="102" height="46" rx="8" fill="#64748b" fill-opacity="0.2" stroke="#64748b"/>
  <text x="99" y="150" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">M0 (paused)</text>
  <rect x="166" y="122" width="104" height="46" rx="8" fill="#f43f5e" fill-opacity="0.2" stroke="#f43f5e"/>
  <text x="218" y="150" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">G1 (syscall)</text>
  <text x="159" y="200" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.72">P0 detached!</text>

  <line x1="290" y1="150" x2="366" y2="150" stroke="#10b981" stroke-width="2.2" marker-end="url(#arr-c6-s3)"/>
  <text x="328" y="136" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" font-weight="700" fill="currentColor">handoff</text>

  <rect x="378" y="76" width="274" height="148" rx="10" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <text x="515" y="102" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="currentColor">Core 0 Continues Running</text>
  <rect x="394" y="122" width="76" height="46" rx="8" fill="#7c3aed"/>
  <text x="432" y="150" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="#ffffff">M2</text>
  <rect x="478" y="122" width="76" height="46" rx="8" fill="#059669"/>
  <text x="516" y="150" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="#ffffff">P0</text>
  <rect x="562" y="122" width="74" height="46" rx="8" fill="#0284c7"/>
  <text x="599" y="150" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="#ffffff">G3</text>
  <text x="515" y="200" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.75">G3 runs immediately on M2</text>

  <text x="340" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Network I/O is even cheaper: Go's netpoller parks Gs without blocking any M thread.</text>
</svg>`
				},
				{
					label: "Work Stealing",
					caption: "When `P1`'s local queue runs dry, `P1` steals half of `P0`'s queued goroutines to stay balanced.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Idle processor stealing goroutines from busy processor">
  <defs>
    <marker id="arr-c6-s4" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#f59e0b"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">4. Work stealing balances queues across CPU cores</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Idle P1 steals half of P0's Local Run Queue</text>

  <rect x="28" y="76" width="256" height="148" rx="10" fill="#0ea5e9" fill-opacity="0.10" stroke="#0ea5e9" stroke-width="1.5"/>
  <text x="156" y="102" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="currentColor">P0 (Busy Queue)</text>
  <rect x="46" y="122" width="64" height="54" rx="8" fill="#0284c7"/>
  <text x="78" y="154" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="#ffffff">G4</text>
  <rect x="122" y="122" width="64" height="54" rx="8" fill="#f59e0b" fill-opacity="0.22" stroke="#f59e0b" stroke-dasharray="4 3"/>
  <text x="154" y="154" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">G5</text>
  <rect x="198" y="122" width="64" height="54" rx="8" fill="#f59e0b" fill-opacity="0.22" stroke="#f59e0b" stroke-dasharray="4 3"/>
  <text x="230" y="154" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">G6</text>
  <text x="156" y="204" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.72">Keeps G4, gives away G5 &amp; G6</text>

  <line x1="284" y1="149" x2="386" y2="149" stroke="#f59e0b" stroke-width="2.4" marker-end="url(#arr-c6-s4)"/>
  <text x="335" y="135" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" font-weight="700" fill="currentColor">steal 50%</text>

  <rect x="396" y="76" width="256" height="148" rx="10" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <text x="524" y="102" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="currentColor">P1 (Was Idle -&gt; Active)</text>
  <rect x="434" y="122" width="80" height="54" rx="8" fill="#059669"/>
  <text x="474" y="154" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="#ffffff">G5</text>
  <rect x="530" y="122" width="80" height="54" rx="8" fill="#059669"/>
  <text x="570" y="154" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="#ffffff">G6</text>
  <text x="524" y="204" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.72">Runs G5 right away</text>

  <text x="340" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">No CPU core stays idle while runnable goroutines exist anywhere in the process.</text>
</svg>`
				}
			]
		},
		code: {
			filename: "goroutines_waitgroup.go",
			source: `package main

import (
	"fmt"
	"sync"
)

func main() {
	var wg sync.WaitGroup
	jobs := []string{"auth", "billing", "search"}

	for _, job := range jobs {
		wg.Add(1)
		go func(name string) {
			defer wg.Done()
			fmt.Println("running worker:", name)
		}(job)
	}

	// Wait until all spawned goroutines finish
	wg.Wait()
	fmt.Println("all workers complete")
}`,
			walkthrough: [
				{ lines: "9", note: "Zero-value `sync.WaitGroup` is ready to use immediately with no constructor." },
				{ lines: "13", note: "Call `wg.Add(1)` in the parent goroutine *before* `go` launches to avoid races with `wg.Wait()`." },
				{ lines: "14-17", note: "`go func(...)` schedules a lightweight goroutine onto a `P`'s run queue; `defer wg.Done()` guarantees completion tracking." },
				{ lines: "21", note: "`wg.Wait()` parks the `main` goroutine without wasting an OS thread until the counter hits `0`." }
			]
		}
	},
	{
		id: "channels-select",
		level: "Core",
		category: "Concurrency",
		number: "07",
		title: "Channels & select Multiplexing",
		tagline: "Channels are typed synchronization pipes; `select` lets a goroutine await whichever channel becomes ready first.",
		explanation: [
			{
				heading: "Unbuffered Rendezvous vs. Buffered Ring Queues",
				body: "An unbuffered channel (`make(chan T)`) synchronizes sender and receiver at the exact moment of handoff: whichever arrives first pauses until the partner meets it. A buffered channel (`make(chan T, N)`) stores up to `N` values in an internal ring buffer before blocking senders."
			},
			{
				heading: "Multiplexing with `select`",
				body: "`select` waits on multiple channel send/receive cases simultaneously—like a `switch` statement for concurrent events. If one case is ready, it runs; if multiple are ready, Go picks one pseudo-randomly; adding `default` makes it non-blocking."
			},
			{
				heading: "Closing Channels Cleanly",
				body: "Only the **sender** should call `close(ch)` to signal that no more values will ever arrive. Receivers detect closure with `v, ok := <-ch` (`ok == false`) or by looping with `for v := range ch`, which drains remaining buffered values and exits automatically."
			}
		],
		keyTakeaways: [
			"Unbuffered channels guarantee both synchronization and value transfer (rendezvous).",
			"Buffered channels decouple bursts up to capacity `N`; use them deliberately, not just to hide deadlocks.",
			"Sending on a closed channel panics; receiving from a closed channel returns `(zero, false)` immediately.",
			"Combine `select` with `time.After` or `ctx.Done()` to avoid waiting forever."
		],
		visual: {
			type: "stepper",
			steps: [
				{
					label: "Unbuffered Rendezvous",
					caption: "With capacity 0, sender `G1` pauses until receiver `G2` arrives at the channel, handing the value over directly.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Unbuffered channel rendezvous synchronization">
  <defs>
    <marker id="arr-c7-s1" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0ea5e9"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">1. Unbuffered channel (cap 0): synchronous handoff</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">ch := make(chan int)</text>

  <rect x="28" y="88" width="166" height="96" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
  <text x="111" y="118" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">Sender G1</text>
  <text x="111" y="144" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" fill="currentColor">ch &lt;- 42</text>
  <text x="111" y="168" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.72">Parks until G2 ready</text>

  <line x1="194" y1="136" x2="264" y2="136" stroke="#0ea5e9" stroke-width="2.2" marker-end="url(#arr-c7-s1)"/>

  <rect x="276" y="76" width="128" height="120" rx="12" fill="#8b5cf6" fill-opacity="0.14" stroke="#8b5cf6" stroke-width="2"/>
  <text x="340" y="106" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="currentColor">Rendezvous</text>
  <rect x="306" y="118" width="68" height="36" rx="8" fill="#7c3aed"/>
  <text x="340" y="141" text-anchor="middle" font-family="ui-monospace, monospace" font-size="15" font-weight="700" fill="#ffffff">42</text>
  <text x="340" y="178" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.72">cap: 0</text>

  <line x1="404" y1="136" x2="474" y2="136" stroke="#0ea5e9" stroke-width="2.2" marker-end="url(#arr-c7-s1)"/>

  <rect x="486" y="88" width="166" height="96" rx="10" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <text x="569" y="118" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">Receiver G2</text>
  <text x="569" y="144" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" fill="currentColor">v := &lt;-ch</text>
  <text x="569" y="168" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.72">Both resume together</text>

  <text x="340" y="246" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Direct copy from G1's stack to G2's stack—no intermediate buffer needed.</text>
</svg>`
				},
				{
					label: "Buffered Queue",
					caption: "A buffered channel `make(chan string, 3)` absorbs up to 3 values in FIFO order before blocking senders.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Buffered channel FIFO ring queue">
  <defs>
    <marker id="arr-c7-s2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#10b981"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">2. Buffered channel holds up to cap(ch) values in FIFO order</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">ch := make(chan string, 3)  // len=2, cap=3</text>

  <rect x="28" y="92" width="136" height="84" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
  <text x="96" y="126" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">ch &lt;- "B"</text>
  <text x="96" y="150" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.82">Does not block</text>

  <line x1="164" y1="134" x2="210" y2="134" stroke="#10b981" stroke-width="2" marker-end="url(#arr-c7-s2)"/>

  <rect x="220" y="76" width="248" height="118" rx="10" fill="#64748b" fill-opacity="0.08" stroke="#64748b" stroke-width="1.5"/>
  <text x="344" y="98" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="currentColor">FIFO Buffer (2 / 3 used)</text>

  <rect x="236" y="112" width="66" height="58" rx="8" fill="#10b981" fill-opacity="0.18" stroke="#10b981"/>
  <text x="269" y="146" text-anchor="middle" font-family="ui-monospace, monospace" font-size="15" font-weight="700" fill="currentColor">"A"</text>

  <rect x="311" y="112" width="66" height="58" rx="8" fill="#10b981" fill-opacity="0.18" stroke="#10b981"/>
  <text x="344" y="146" text-anchor="middle" font-family="ui-monospace, monospace" font-size="15" font-weight="700" fill="currentColor">"B"</text>

  <rect x="386" y="112" width="66" height="58" rx="8" fill="#64748b" fill-opacity="0.08" stroke="#64748b" stroke-dasharray="4 3"/>
  <text x="419" y="146" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" fill="currentColor" opacity="0.45">free</text>

  <line x1="468" y1="134" x2="508" y2="134" stroke="#10b981" stroke-width="2" marker-end="url(#arr-c7-s2)"/>

  <rect x="518" y="92" width="134" height="84" rx="10" fill="#8b5cf6" fill-opacity="0.12" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="585" y="126" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">&lt;-ch -&gt; "A"</text>
  <text x="585" y="150" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.72">Reads oldest first</text>

  <text x="340" y="246" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">A 4th send while full blocks until a receiver consumes an item; empty reads block too.</text>
</svg>`
				},
				{
					label: "select Multiplexer",
					caption: "`select` monitors multiple channels at once and executes whichever branch becomes ready first.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="select multiplexing multiple channels">
  <defs>
    <marker id="arr-c7-s3" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#10b981"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">3. select waits on multiple channel operations simultaneously</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Picks the ready branch (or pseudo-random if multiple ready)</text>

  <rect x="28" y="72" width="244" height="44" rx="8" fill="#10b981" fill-opacity="0.18" stroke="#10b981" stroke-width="2"/>
  <text x="44" y="99" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">case msg := &lt;-jobsCh:</text>
  <rect x="230" y="82" width="32" height="22" rx="5" fill="#059669"/>
  <text x="246" y="97" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" font-weight="700" fill="#ffffff">HIT</text>

  <rect x="28" y="128" width="244" height="44" rx="8" fill="#64748b" fill-opacity="0.10" stroke="#64748b" stroke-opacity="0.4"/>
  <text x="44" y="155" font-family="ui-monospace, monospace" font-size="12.5" fill="currentColor" opacity="0.72">case &lt;-quitCh:</text>

  <rect x="28" y="184" width="244" height="44" rx="8" fill="#64748b" fill-opacity="0.10" stroke="#64748b" stroke-opacity="0.4"/>
  <text x="44" y="211" font-family="ui-monospace, monospace" font-size="12.5" fill="currentColor" opacity="0.72">case &lt;-time.After(1s):</text>

  <line x1="272" y1="94" x2="346" y2="140" stroke="#10b981" stroke-width="2.4" marker-end="url(#arr-c7-s3)"/>

  <rect x="358" y="94" width="294" height="106" rx="12" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <rect x="376" y="108" width="76" height="22" rx="6" fill="#059669"/>
  <text x="414" y="123" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">select</text>
  <text x="376" y="156" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">Runs jobsCh branch</text>
  <text x="376" y="180" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.75">Cancels waiting on quitCh &amp; timer</text>

  <text x="340" y="258" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Wrap select in a for loop to process events continuously until quitCh fires.</text>
</svg>`
				},
				{
					label: "Close & Range Drain",
					caption: "When the sender calls `close(ch)`, `for v := range ch` drains remaining buffered values then stops cleanly.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Closing a channel and draining with range">
  <defs>
    <marker id="arr-c7-s4" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#64748b"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">4. close(ch) signals EOF; range drains remaining items then exits</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Only the sender should call close(ch)</text>

  <rect x="28" y="84" width="174" height="106" rx="10" fill="#f43f5e" fill-opacity="0.12" stroke="#f43f5e" stroke-width="1.5"/>
  <rect x="44" y="96" width="84" height="22" rx="6" fill="#e11d48"/>
  <text x="86" y="111" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">closed</text>
  <text x="44" y="142" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">close(ch)</text>
  <text x="44" y="168" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.82">New sends -&gt; PANIC</text>

  <line x1="202" y1="137" x2="246" y2="137" stroke="#64748b" stroke-width="2" marker-end="url(#arr-c7-s4)"/>

  <rect x="256" y="84" width="184" height="106" rx="10" fill="#0ea5e9" fill-opacity="0.10" stroke="#0ea5e9" stroke-width="1.5"/>
  <text x="348" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="currentColor">Remaining Buffer</text>
  <rect x="276" y="126" width="64" height="44" rx="6" fill="#10b981" fill-opacity="0.18" stroke="#10b981"/>
  <text x="308" y="153" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">"B"</text>
  <rect x="352" y="126" width="68" height="44" rx="6" fill="#64748b" fill-opacity="0.14" stroke="#64748b"/>
  <text x="386" y="153" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">EOF</text>

  <line x1="440" y1="137" x2="478" y2="137" stroke="#64748b" stroke-width="2" marker-end="url(#arr-c7-s4)"/>

  <rect x="488" y="84" width="164" height="106" rx="10" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <text x="570" y="116" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">for v := range ch</text>
  <text x="570" y="142" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor">1. reads "B"</text>
  <text x="570" y="166" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="currentColor">2. ok=false -&gt; exit</text>

  <text x="340" y="246" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Reads after draining a closed channel never block—they return (zeroValue, false).</text>
</svg>`
				}
			]
		},
		code: {
			filename: "channels_select.go",
			source: `package main

import (
	"fmt"
	"time"
)

func main() {
	jobs := make(chan string, 2)
	done := make(chan struct{})

	go func() {
		jobs <- "resize-img"
		jobs <- "send-email"
		close(jobs)
	}()

	go func() {
		for job := range jobs {
			fmt.Println("processed:", job)
		}
		close(done)
	}()

	select {
	case <-done:
		fmt.Println("finished cleanly")
	case <-time.After(500 * time.Millisecond):
		fmt.Println("timed out waiting for worker")
	}
}`,
			walkthrough: [
				{ lines: "9-10", note: "`jobs` is buffered with capacity 2; `done` is an unbuffered `chan struct{}` used purely for signaling." },
				{ lines: "12-16", note: "Producer pushes two jobs and calls `close(jobs)` so the consumer knows no more jobs will arrive." },
				{ lines: "18-23", note: "`for job := range jobs` drains every item and exits on close, then closes `done`." },
				{ lines: "25-30", note: "`select` races completion (`<-done`) against a 500ms timeout, choosing whichever fires first." }
			]
		}
	},
	{
		id: "context-cancellation",
		level: "Core",
		category: "Concurrency",
		number: "08",
		title: "Context Cancellation Tree",
		tagline: "Contexts propagate deadlines and cancellation signals downward from parents to children so goroutines stop wasted work cleanly.",
		explanation: [
			{
				heading: "A Downward Tree of Scopes",
				body: "Every request starts from a root (`context.Background()` or an incoming HTTP `r.Context()`). Calling `context.WithCancel` or `context.WithTimeout` creates a child context linked to its parent, forming a tree."
			},
			{
				heading: "Downward-Only Propagation",
				body: "When a parent context cancels or hits its deadline, its `Done()` channel closes—and that closure cascades immediately to **all** descendant contexts. Canceling a child context stops only that child and its own subtree, leaving its parent and siblings running."
			},
			{
				heading: "Cooperative Shutdown via `<-ctx.Done()`",
				body: "Go never kills goroutines forcibly. Workers cooperate by selecting on `<-ctx.Done()`, reading `ctx.Err()` (`context.Canceled` or `context.DeadlineExceeded`), releasing resources, and returning."
			}
		],
		keyTakeaways: [
			"Always pass `ctx context.Context` as the first parameter—do not store it inside struct fields.",
			"Always call `defer cancel()` after `WithCancel`, `WithTimeout`, or `WithDeadline` to prevent timer/goroutine leaks.",
			"Cancellation flows strictly downward: parent -> child -> grandchild.",
			"Inspect `ctx.Err()` after `<-ctx.Done()` to distinguish explicit cancellation from timeouts."
		],
		visual: {
			type: "stepper",
			steps: [
				{
					label: "Context Tree",
					caption: "Derived contexts form a parent-child tree starting from `context.Background()` down to individual subtasks.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Context parent-child tree">
  <defs>
    <marker id="arr-c8-s1" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#64748b"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">1. Deriving contexts builds a downward tree</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">reqCtx, cancel := context.WithTimeout(bg, 2*time.Second)</text>

  <rect x="220" y="66" width="240" height="44" rx="8" fill="#64748b" fill-opacity="0.14" stroke="#64748b" stroke-width="1.5"/>
  <text x="340" y="93" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">context.Background()</text>

  <line x1="340" y1="110" x2="340" y2="132" stroke="#64748b" stroke-width="2" marker-end="url(#arr-c8-s1)"/>

  <rect x="180" y="138" width="320" height="48" rx="8" fill="#0ea5e9" fill-opacity="0.14" stroke="#0ea5e9" stroke-width="1.5"/>
  <text x="340" y="160" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">reqCtx (WithTimeout: 2s)</text>
  <text x="340" y="177" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.72">defer cancel() cleans up timer</text>

  <line x1="270" y1="186" x2="180" y2="210" stroke="#64748b" stroke-width="2" marker-end="url(#arr-c8-s1)"/>
  <line x1="410" y1="186" x2="500" y2="210" stroke="#64748b" stroke-width="2" marker-end="url(#arr-c8-s1)"/>

  <rect x="52" y="216" width="240" height="42" rx="8" fill="#10b981" fill-opacity="0.14" stroke="#10b981" stroke-width="1.5"/>
  <text x="172" y="242" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">dbCtx (WithCancel)</text>

  <rect x="388" y="216" width="240" height="42" rx="8" fill="#10b981" fill-opacity="0.14" stroke="#10b981" stroke-width="1.5"/>
  <text x="508" y="242" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">cacheCtx (child)</text>
</svg>`
				},
				{
					label: "Workers Listen",
					caption: "Active goroutines watch `<-ctx.Done()` in a `select` alongside their work result channel.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Workers listening on ctx.Done() channel">
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">2. Workers listen on &lt;-ctx.Done() while performing tasks</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Done() stays open (blocking) until canceled or timed out</text>

  <rect x="28" y="78" width="286" height="142" rx="10" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <rect x="44" y="90" width="124" height="22" rx="6" fill="#059669"/>
  <text x="106" y="105" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">DB Worker (dbCtx)</text>
  <text x="44" y="138" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">select {</text>
  <text x="44" y="160" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">case res := &lt;-queryCh:</text>
  <text x="44" y="182" font-family="ui-monospace, monospace" font-size="12" fill="currentColor" opacity="0.72">case &lt;-ctx.Done(): // open</text>
  <text x="44" y="204" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">}</text>

  <rect x="366" y="78" width="286" height="142" rx="10" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <rect x="382" y="90" width="144" height="22" rx="6" fill="#059669"/>
  <text x="454" y="105" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">Cache Worker (cacheCtx)</text>
  <text x="382" y="138" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">select {</text>
  <text x="382" y="160" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">case hit := &lt;-redisCh:</text>
  <text x="382" y="182" font-family="ui-monospace, monospace" font-size="12" fill="currentColor" opacity="0.72">case &lt;-ctx.Done(): // open</text>
  <text x="382" y="204" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">}</text>

  <text x="340" y="254" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">As long as the Done() channel is open, both workers proceed normally.</text>
</svg>`
				},
				{
					label: "Cascade Cancellation",
					caption: "When `reqCtx` times out or cancels, its `Done()` closes and immediately cascades down to every child.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cancellation cascades from parent to children">
  <defs>
    <marker id="arr-c8-s3" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#f43f5e"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">3. Parent deadline / cancel() cascades downward to all children</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Background() stays healthy; only reqCtx subtree closes</text>

  <rect x="220" y="66" width="240" height="42" rx="8" fill="#10b981" fill-opacity="0.14" stroke="#10b981" stroke-width="1.5"/>
  <text x="340" y="92" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">Background() (unaffected)</text>

  <line x1="340" y1="108" x2="340" y2="128" stroke="#64748b" stroke-width="1.5"/>

  <rect x="170" y="132" width="340" height="48" rx="8" fill="#f43f5e" fill-opacity="0.18" stroke="#f43f5e" stroke-width="2"/>
  <text x="340" y="154" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">reqCtx CANCELED (Done() closed!)</text>
  <text x="340" y="172" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.84">Err() == DeadlineExceeded</text>

  <line x1="270" y1="180" x2="180" y2="210" stroke="#f43f5e" stroke-width="2.2" marker-end="url(#arr-c8-s3)"/>
  <line x1="410" y1="180" x2="500" y2="210" stroke="#f43f5e" stroke-width="2.2" marker-end="url(#arr-c8-s3)"/>

  <rect x="52" y="216" width="240" height="44" rx="8" fill="#f43f5e" fill-opacity="0.14" stroke="#f43f5e" stroke-width="1.5"/>
  <text x="172" y="243" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">dbCtx.Done() CLOSED</text>

  <rect x="388" y="216" width="240" height="44" rx="8" fill="#f43f5e" fill-opacity="0.14" stroke="#f43f5e" stroke-width="1.5"/>
  <text x="508" y="243" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">cacheCtx.Done() CLOSED</text>
</svg>`
				},
				{
					label: "Graceful Cleanup",
					caption: "Both workers wake immediately on `<-ctx.Done()`, abort pending work, and return `ctx.Err()`.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Workers exit cleanly via ctx.Done() branch">
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">4. Closed Done() wakes select branches for clean teardown</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">No orphaned goroutines or leaked connections</text>

  <rect x="28" y="78" width="286" height="144" rx="10" fill="#f59e0b" fill-opacity="0.12" stroke="#f59e0b" stroke-width="1.5"/>
  <rect x="44" y="90" width="124" height="22" rx="6" fill="#d97706"/>
  <text x="106" y="105" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">DB Worker</text>
  <text x="44" y="138" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">case &lt;-ctx.Done(): // FIRED</text>
  <text x="44" y="164" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">rollbackTx()</text>
  <text x="44" y="188" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">return ctx.Err()</text>

  <rect x="366" y="78" width="286" height="144" rx="10" fill="#f59e0b" fill-opacity="0.12" stroke="#f59e0b" stroke-width="1.5"/>
  <rect x="382" y="90" width="144" height="22" rx="6" fill="#d97706"/>
  <text x="454" y="105" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">Cache Worker</text>
  <text x="382" y="138" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">case &lt;-ctx.Done(): // FIRED</text>
  <text x="382" y="164" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">releaseConn()</text>
  <text x="382" y="188" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">return ctx.Err()</text>

  <text x="340" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Always call defer cancel() so timer resources are freed if work completes early.</text>
</svg>`
				}
			]
		},
		code: {
			filename: "context_tree.go",
			source: `package main

import (
	"context"
	"fmt"
	"time"
)

func slowQuery(ctx context.Context, name string) error {
	select {
	case <-time.After(300 * time.Millisecond):
		fmt.Println(name, "completed")
		return nil
	case <-ctx.Done():
		fmt.Println(name, "aborted:", ctx.Err())
		return ctx.Err()
	}
}

func main() {
	root := context.Background()
	ctx, cancel := context.WithTimeout(root, 100*time.Millisecond)
	defer cancel()

	_ = slowQuery(ctx, "user-lookup")
}`,
			walkthrough: [
				{ lines: "9", note: "Pass `ctx context.Context` as the first parameter by Go convention." },
				{ lines: "10-17", note: "`select` races work completion against `<-ctx.Done()`, returning `ctx.Err()` immediately if canceled." },
				{ lines: "22-23", note: "`WithTimeout` creates a child context with a 100ms deadline; `defer cancel()` prevents timer leaks." },
				{ lines: "25", note: "Because `slowQuery` takes 300ms, `ctx.Done()` fires at 100ms with `context.DeadlineExceeded`." }
			]
		}
	},
	{
		id: "stack-heap-escape",
		level: "Core",
		category: "Memory & Runtime",
		number: "09",
		title: "Stack vs Heap (Escape Analysis)",
		tagline: "The Go compiler decides at compile time whether variables stay on a fast per-goroutine stack or escape to the garbage-collected heap.",
		explanation: [
			{
				heading: "Goroutine Stack vs. Shared Heap",
				body: "Each goroutine owns a private stack where local frames are allocated and freed simply by moving a stack pointer—costing virtually zero CPU and zero garbage-collector work. The heap is shared across goroutines and periodically scanned by Go's concurrent GC."
			},
			{
				heading: "Escape Analysis at Compile Time",
				body: "Unlike C, returning `&local` in Go is completely safe. During compilation, Go's escape analysis tracks lifetimes: if a value never outlives the function frame, it stays on the stack; if a reference outlives it, the compiler allocates it on the heap instead."
			},
			{
				heading: "What Causes Values to Escape",
				body: "Returning a pointer up to a caller, capturing a variable by reference in a closure that outlives the function, boxing a value into an `any` (`interface{}`) parameter, or allocating a slice whose length isn't constant can cause heap escapes."
			}
		],
		keyTakeaways: [
			"You never manually choose stack vs. heap (`new(T)` can still stay on the stack!).",
			"Stack memory pops instantaneously on `return` with zero garbage collection overhead.",
			"Passing pointers *down* to helper functions usually stays on the stack; returning pointers *up* escapes.",
			"Inspect real compiler decisions with `go build -gcflags=\"-m\"` and measure allocations with `go test -bench . -benchmem`."
		],
		visual: {
			type: "stepper",
			steps: [
				{
					label: "Stays on Stack",
					caption: "A local variable whose address never leaves `sum()` is allocated on the goroutine stack and pops cleanly on return.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Non-escaping local variable stays on goroutine stack">
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">1. Does not escape: allocated on fast per-goroutine Stack</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">func sum(a, b int) int { total := a + b; return total }</text>

  <rect x="28" y="76" width="296" height="150" rx="10" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <rect x="44" y="88" width="144" height="22" rx="6" fill="#059669"/>
  <text x="116" y="103" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" font-weight="700" fill="#ffffff">Goroutine Stack</text>

  <rect x="44" y="122" width="264" height="86" rx="8" fill="#64748b" fill-opacity="0.10" stroke="#64748b"/>
  <text x="60" y="144" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">sum() frame</text>
  <text x="60" y="168" font-family="ui-monospace, monospace" font-size="12.5" fill="currentColor">a: 3, b: 4</text>
  <text x="60" y="192" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">total: 7 (copied out)</text>

  <rect x="356" y="76" width="296" height="150" rx="10" fill="#64748b" fill-opacity="0.06" stroke="#64748b" stroke-dasharray="5 4"/>
  <text x="504" y="106" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="currentColor" opacity="0.72">Shared Heap (GC Managed)</text>
  <text x="504" y="156" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" fill="currentColor" opacity="0.55">0 allocations here</text>

  <text x="340" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">When sum() returns, its stack pointer simply steps back—zero GC pressure.</text>
</svg>`
				},
				{
					label: "Pointer Escapes",
					caption: "Returning `&User{}` means the value outlives `newUser()`'s stack frame, so the compiler moves it to the Heap.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Returning pointer causes variable to escape to heap">
  <defs>
    <marker id="arr-c9-s2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#8b5cf6"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">2. Returning &amp;u outlives stack frame -&gt; escapes to Heap</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">func newUser(n string) *User { u := User{Name: n}; return &amp;u }</text>

  <rect x="28" y="76" width="268" height="150" rx="10" fill="#0ea5e9" fill-opacity="0.10" stroke="#0ea5e9" stroke-width="1.5"/>
  <rect x="44" y="88" width="140" height="22" rx="6" fill="#0284c7"/>
  <text x="114" y="103" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" font-weight="700" fill="#ffffff">Caller Stack Frame</text>
  <rect x="44" y="124" width="236" height="78" rx="8" fill="#64748b" fill-opacity="0.12" stroke="#64748b"/>
  <text x="60" y="150" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">ptr := newUser("Ada")</text>
  <text x="60" y="178" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">ptr = 0xc00080</text>

  <line x1="296" y1="164" x2="368" y2="164" stroke="#8b5cf6" stroke-width="2.2" marker-end="url(#arr-c9-s2)"/>
  <text x="332" y="150" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" font-weight="700" fill="currentColor">escapes</text>

  <rect x="380" y="76" width="272" height="150" rx="10" fill="#8b5cf6" fill-opacity="0.12" stroke="#8b5cf6" stroke-width="1.5"/>
  <rect x="396" y="88" width="128" height="22" rx="6" fill="#7c3aed"/>
  <text x="460" y="103" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" font-weight="700" fill="#ffffff">Shared Heap</text>
  <rect x="396" y="124" width="240" height="78" rx="8" fill="#8b5cf6" fill-opacity="0.16" stroke="#8b5cf6"/>
  <text x="412" y="150" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">User @ 0xc00080</text>
  <text x="412" y="178" font-family="ui-monospace, monospace" font-size="12.5" fill="currentColor">Name: "Ada"</text>

  <text x="340" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Safe in Go! Unlike C, returning &amp;local never creates a dangling pointer.</text>
</svg>`
				},
				{
					label: "Other Escape Triggers",
					caption: "Interfaces (`any`), captured closures, and dynamic-size slices also force heap promotion when lifetimes are unknown.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Common causes of heap escapes">
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">3. Common patterns that cause heap escapes</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Verify with: go build -gcflags="-m" main.go</text>

  <rect x="28" y="76" width="196" height="148" rx="10" fill="#f59e0b" fill-opacity="0.12" stroke="#f59e0b" stroke-width="1.5"/>
  <rect x="44" y="88" width="128" height="22" rx="6" fill="#d97706"/>
  <text x="108" y="103" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" font-weight="700" fill="#ffffff">Interface Boxing</text>
  <text x="44" y="136" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">fmt.Println(x)</text>
  <text x="44" y="162" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.75">Parameter type is any;</text>
  <text x="44" y="182" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.75">compiler cannot prove</text>
  <text x="44" y="202" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.75">how callee stores x.</text>

  <rect x="242" y="76" width="196" height="148" rx="10" fill="#8b5cf6" fill-opacity="0.12" stroke="#8b5cf6" stroke-width="1.5"/>
  <rect x="258" y="88" width="128" height="22" rx="6" fill="#7c3aed"/>
  <text x="322" y="103" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" font-weight="700" fill="#ffffff">Closure Capture</text>
  <text x="258" y="136" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">return func() { n++ }</text>
  <text x="258" y="162" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.75">Returned closure keeps</text>
  <text x="258" y="182" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.75">mutated n alive after</text>
  <text x="258" y="202" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.75">outer function returns.</text>

  <rect x="456" y="76" width="196" height="148" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
  <rect x="472" y="88" width="136" height="22" rx="6" fill="#0284c7"/>
  <text x="540" y="103" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" font-weight="700" fill="#ffffff">Dynamic Size</text>
  <text x="472" y="136" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">make([]byte, n)</text>
  <text x="472" y="162" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.75">When n is unknown at</text>
  <text x="472" y="182" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.75">compile time (or huge),</text>
  <text x="472" y="202" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.75">backing array escapes.</text>

  <text x="340" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Don't guess—optimize hot paths only after profiling with pprof or -benchmem.</text>
</svg>`
				},
				{
					label: "Cleanup Cost",
					caption: "Stack allocations pop in ~1 instruction on `return`; heap objects stay until the concurrent GC marks and sweeps them.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparing stack cleanup versus garbage collector sweep">
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">4. Cleanup cost: instant Stack pop vs. Tri-Color Mark &amp; Sweep GC</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Keep hot inner-loop values on the stack where practical</text>

  <rect x="28" y="76" width="296" height="148" rx="10" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <text x="176" y="102" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">Stack Cleanup (Instant)</text>
  <text x="48" y="134" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor">1. Private to one goroutine</text>
  <text x="48" y="160" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor">2. Freed at return automatically</text>
  <text x="48" y="186" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor">3. Zero GC scanning overhead</text>

  <rect x="356" y="76" width="296" height="148" rx="10" fill="#8b5cf6" fill-opacity="0.12" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="504" y="102" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">Heap Cleanup (GC Managed)</text>
  <text x="376" y="134" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor">1. Shared across goroutines</text>
  <text x="376" y="160" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor">2. Lives as long as reachable</text>
  <text x="376" y="186" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor">3. Reclaimed by Tri-Color GC</text>

  <text x="340" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Passing structs by value (User instead of *User) is often faster for small types.</text>
</svg>`
				}
			]
		},
		code: {
			filename: "escape_analysis.go",
			source: `package main

import "fmt"

type Point struct {
	X, Y int
}

// Stays on stack: value is copied out, address never escapes
func addPoints(a, b Point) Point {
	res := Point{X: a.X + b.X, Y: a.Y + b.Y}
	return res
}

// Escapes to heap: pointer &p outlives newPoint's stack frame
func newPoint(x, y int) *Point {
	p := Point{X: x, Y: y}
	return &p
}

func main() {
	sum := addPoints(Point{1, 2}, Point{3, 4})
	heapPtr := newPoint(sum.X, sum.Y)
	fmt.Println(heapPtr.X, heapPtr.Y)
}`,
			walkthrough: [
				{ lines: "10-13", note: "`res` stays on the stack because `addPoints` returns a copy of `Point`, not `&res`." },
				{ lines: "16-19", note: "Returning `&p` forces the compiler to promote `p` to the heap (`moved to heap: p` under `-gcflags=\"-m\"`)." },
				{ lines: "22-24", note: "Calling `fmt.Println` also boxes arguments into `any` (`interface{}`), which may allocate." }
			]
		}
	},
	{
		id: "net-http-middleware",
		level: "Core",
		category: "Standard Library",
		number: "10",
		title: "net/http Request & Middleware Pipeline",
		tagline: "`net/http` spawns a goroutine per request and composes middleware as onion-style `http.Handler` wrappers around Go 1.22+ routes.",
		explanation: [
			{
				heading: "One Goroutine per Request",
				body: "`http.Server` accepts incoming TCP connections and runs each request in its own goroutine, handing your handler a `http.ResponseWriter` (to write status/headers/body) and `*http.Request` (including `r.Context()` for cancellation)."
			},
			{
				heading: "Middleware as Onion-Style Wrappers",
				body: "Because `http.Handler` is a single-method interface (`ServeHTTP(w, r)`), middleware has the clean signature `func(http.Handler) http.Handler`. Each middleware runs pre-processing logic, calls `next.ServeHTTP(w, r)`, and then runs post-processing logic as the call unwinds."
			},
			{
				heading: "Method & Path Routing in `http.ServeMux`",
				body: "Since Go 1.22, the standard `http.NewServeMux()` supports HTTP method prefixes (`\"GET /users/{id}\"`) and wildcards (`r.PathValue(\"id\")`) directly—no third-party router needed for common REST APIs."
			}
		],
		keyTakeaways: [
			"Handlers execute concurrently across goroutines—never mutate shared state without synchronization.",
			"Middleware wraps handlers like nested layers: outer middleware runs first on entry and last on exit.",
			"Pass `r.Context()` into downstream DB/HTTP calls so client disconnects cancel ongoing work.",
			"Configure `ReadHeaderTimeout`, `ReadTimeout`, and `WriteTimeout` on `http.Server` in production."
		],
		visual: {
			type: "stepper",
			steps: [
				{
					label: "Accept & Goroutine",
					caption: "`http.Server` accepts a request and dispatches it in a dedicated goroutine carrying `(w, r)` and `r.Context()`.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="http.Server spawns goroutine per request">
  <defs>
    <marker id="arr-c10-s1" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0ea5e9"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">1. Incoming request spawns a goroutine with (w, r)</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">GET /users/42 HTTP/1.1</text>

  <rect x="28" y="88" width="150" height="92" rx="10" fill="#64748b" fill-opacity="0.12" stroke="#64748b" stroke-width="1.5"/>
  <text x="103" y="122" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">HTTP Client</text>
  <text x="103" y="148" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">GET /users/42</text>

  <line x1="178" y1="134" x2="236" y2="134" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c10-s1)"/>

  <rect x="248" y="88" width="160" height="92" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
  <text x="328" y="120" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">http.Server</text>
  <text x="328" y="146" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.75">Parses request,</text>
  <text x="328" y="164" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.75">spawns G</text>

  <line x1="408" y1="134" x2="466" y2="134" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c10-s1)"/>

  <rect x="478" y="76" width="174" height="118" rx="10" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <rect x="494" y="88" width="106" height="22" rx="6" fill="#059669"/>
  <text x="547" y="103" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">Goroutine G</text>
  <text x="494" y="134" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">w: ResponseWriter</text>
  <text x="494" y="156" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">r: *http.Request</text>
  <text x="494" y="178" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.82">r.Context() active</text>

  <text x="340" y="246" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">If the client disconnects early, r.Context().Done() closes automatically.</text>
</svg>`
				},
				{
					label: "Middleware Entry",
					caption: "The request flows inward through `loggingMiddleware` -> `authMiddleware` -> `ServeMux` pattern matching.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Middleware chain entry phase and ServeMux routing">
  <defs>
    <marker id="arr-c10-s2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0ea5e9"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">2. Middleware entry: outer -&gt; inner -&gt; ServeMux route match</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">handler := withLogging(withAuth(mux))</text>

  <rect x="28" y="88" width="176" height="96" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
  <text x="116" y="118" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">1. withLogging</text>
  <text x="116" y="142" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor">start := time.Now()</text>
  <text x="116" y="164" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="currentColor">next.ServeHTTP()</text>

  <line x1="204" y1="136" x2="246" y2="136" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c10-s2)"/>

  <rect x="256" y="88" width="176" height="96" rx="10" fill="#8b5cf6" fill-opacity="0.12" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="344" y="118" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">2. withAuth</text>
  <text x="344" y="142" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor">verify Bearer token</text>
  <text x="344" y="164" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="currentColor">next.ServeHTTP()</text>

  <line x1="432" y1="136" x2="474" y2="136" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c10-s2)"/>

  <rect x="484" y="88" width="168" height="96" rx="10" fill="#10b981" fill-opacity="0.14" stroke="#10b981" stroke-width="1.5"/>
  <text x="568" y="118" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">3. ServeMux</text>
  <text x="568" y="142" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="currentColor">GET /users/{id}</text>
  <text x="568" y="164" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor">id = "42"</text>

  <text x="340" y="246" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Auth middleware can short-circuit with 401 Unauthorized without calling next.</text>
</svg>`
				},
				{
					label: "Handler Writes Body",
					caption: "The matched endpoint extracts `r.PathValue(\"id\")`, sets headers/status, and writes JSON to `w`.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Handler reads PathValue and writes HTTP response">
  <defs>
    <marker id="arr-c10-s3" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#10b981"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">3. Endpoint handler runs business logic and writes to w</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Write headers BEFORE WriteHeader / Write</text>

  <rect x="28" y="78" width="276" height="142" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
  <rect x="44" y="90" width="128" height="22" rx="6" fill="#0284c7"/>
  <text x="108" y="105" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">getUserHandler</text>
  <text x="44" y="138" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">id := r.PathValue("id")</text>
  <text x="44" y="162" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">w.Header().Set(...)</text>
  <text x="44" y="186" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">w.WriteHeader(200)</text>
  <text x="44" y="208" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">w.Write(jsonBytes)</text>

  <line x1="304" y1="149" x2="366" y2="149" stroke="#10b981" stroke-width="2.2" marker-end="url(#arr-c10-s3)"/>

  <rect x="378" y="78" width="274" height="142" rx="10" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <text x="515" y="104" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="700" fill="currentColor">http.ResponseWriter Buffer</text>
  <rect x="396" y="118" width="238" height="84" rx="8" fill="#64748b" fill-opacity="0.10" stroke="#64748b"/>
  <text x="412" y="142" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">HTTP/1.1 200 OK</text>
  <text x="412" y="164" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor">Content-Type: application/json</text>
  <text x="412" y="186" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">{"id":"42"}</text>

  <text x="340" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Once w.Write() is called, headers are locked and streamed onto the socket.</text>
</svg>`
				},
				{
					label: "Middleware Unwind",
					caption: "Control returns outward through `withAuth` and back to `withLogging`, which logs elapsed latency.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Middleware call stack unwinding back to client">
  <defs>
    <marker id="arr-c10-s4" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#10b981"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">4. Onion unwind: post-processing runs from inner -&gt; outer</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Code after next.ServeHTTP(w, r) observes the completed response</text>

  <rect x="484" y="88" width="168" height="96" rx="10" fill="#10b981" fill-opacity="0.14" stroke="#10b981" stroke-width="1.5"/>
  <text x="568" y="122" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">getUserHandler</text>
  <text x="568" y="148" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.82">Returns</text>

  <line x1="484" y1="136" x2="442" y2="136" stroke="#10b981" stroke-width="2" marker-end="url(#arr-c10-s4)"/>

  <rect x="256" y="88" width="176" height="96" rx="10" fill="#8b5cf6" fill-opacity="0.12" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="344" y="122" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">withAuth</text>
  <text x="344" y="148" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.75">Returns</text>

  <line x1="256" y1="136" x2="214" y2="136" stroke="#10b981" stroke-width="2" marker-end="url(#arr-c10-s4)"/>

  <rect x="28" y="88" width="176" height="96" rx="10" fill="#0ea5e9" fill-opacity="0.14" stroke="#0ea5e9" stroke-width="2"/>
  <text x="116" y="118" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">withLogging</text>
  <text x="116" y="144" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="currentColor">log.Printf("1.4ms")</text>
  <text x="116" y="166" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.72">Post-handler metric</text>

  <text x="340" y="246" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Standard http.Handler composability avoids framework lock-in across Go services.</text>
</svg>`
				}
			]
		},
		code: {
			filename: "http_middleware.go",
			source: `package main

import (
	"fmt"
	"log"
	"net/http"
	"time"
)

func withLogging(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		start := time.Now()
		next.ServeHTTP(w, r) // Enter inner handler
		log.Printf("%s %s (%v)", r.Method, r.URL.Path, time.Since(start))
	})
}

func main() {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /users/{id}", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		fmt.Fprintf(w, "{\\"id\\":%q}\\n", r.PathValue("id"))
	})

	srv := &http.Server{
		Addr:              ":8080",
		Handler:           withLogging(mux),
		ReadHeaderTimeout: 5 * time.Second,
	}
	_ = srv
}`,
			walkthrough: [
				{ lines: "10-16", note: "`withLogging` wraps any `http.Handler`, recording `start` before `next.ServeHTTP` and logging duration afterward." },
				{ lines: "19-23", note: "Go 1.22+ `ServeMux` matches HTTP method + path parameter `{id}`, retrieved via `r.PathValue(\"id\")`." },
				{ lines: "25-29", note: "Production `http.Server` sets `ReadHeaderTimeout` and composes middleware cleanly around `mux`." }
			]
		}
	},
	{
		id: "advanced-goroutines",
		level: "Advanced",
		category: "Advanced Concurrency",
		number: "11",
		title: "Advanced Goroutines: Bounded Worker Pools, Fan-Out/Fan-In & Leak Prevention",
		tagline: "Cap concurrency with bounded worker pools or semaphores, merge outputs safely via fan-in, and guard every send with `ctx.Done()` to prevent leaks.",
		explanation: [
			{
				heading: "Why Unbounded `go handle(item)` Fails at Scale",
				body: "Spawning a goroutine per incoming item works in demos but fails catastrophically under traffic bursts: 100k concurrent tasks allocate hundreds of megabytes of stacks, overwhelm downstream DB connection pools, and trigger OOM kills. Production systems enforce backpressure via a fixed worker pool or a buffered semaphore channel (`sem := make(chan struct{}, maxWorkers)`)."
			},
			{
				heading: "Fan-Out / Fan-In Pipeline Lifecycle",
				body: "In a fan-out/fan-in pipeline, `N` workers pull from a shared `jobs` channel and send outputs into a merged `results` channel. A dedicated closer goroutine calls `wg.Wait()` and then `close(results)` so the downstream `for r := range results` loop terminates cleanly without deadlocking."
			},
			{
				heading: "Eliminating Goroutine Leaks",
				body: "A goroutine parked on an unbuffered send (`out <- val`) after its receiver timed out and exited stays pinned in memory forever—retaining its stack and heap references. Guard every send with `select { case out <- val: case <-ctx.Done(): return }` or use a capacity-1 buffer for single-shot results."
			}
		],
		keyTakeaways: [
			"Always bound concurrency (fixed worker pool or `make(chan struct{}, N)` semaphore) before hitting DBs or external APIs.",
			"Close the fan-in `results` channel from a separate goroutine right after `wg.Wait()` completes.",
			"Never perform an unguarded channel send in a cancelable workflow—always pair it with `case <-ctx.Done():`.",
			"Verify zero leaked goroutines in tests using `runtime.NumGoroutine()` or `goleak`."
		],
		visual: {
			type: "stepper",
			steps: [
				{
					label: "Goroutine Leak Trap",
					caption: "When a caller returns early on timeout, an unguarded `resCh <- val` leaves the worker blocked forever in memory.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Goroutine leak on unbuffered channel send after timeout">
  <defs>
    <marker id="arr-c11-s1" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#f43f5e"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">1. Leak trap: unbuffered send after caller times out</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Worker blocks forever because nobody will ever read resCh</text>

  <rect x="28" y="78" width="210" height="134" rx="10" fill="#f43f5e" fill-opacity="0.12" stroke="#f43f5e" stroke-width="1.5"/>
  <rect x="44" y="90" width="124" height="22" rx="6" fill="#e11d48"/>
  <text x="106" y="105" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">LEAKED Worker G</text>
  <text x="44" y="138" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">resCh &lt;- result</text>
  <text x="44" y="164" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.78">Parked permanently</text>
  <text x="44" y="186" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.78">Pins 2 KB+ stack + heap</text>

  <line x1="238" y1="145" x2="306" y2="145" stroke="#f43f5e" stroke-width="2.2" stroke-dasharray="5 3" marker-end="url(#arr-c11-s1)"/>

  <rect x="318" y="96" width="124" height="98" rx="10" fill="#64748b" fill-opacity="0.10" stroke="#64748b" stroke-width="1.5"/>
  <text x="380" y="130" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">resCh (cap 0)</text>
  <text x="380" y="156" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.72">0 readers</text>

  <rect x="470" y="78" width="182" height="134" rx="10" fill="#f59e0b" fill-opacity="0.12" stroke="#f59e0b" stroke-width="1.5"/>
  <rect x="486" y="90" width="110" height="22" rx="6" fill="#d97706"/>
  <text x="541" y="105" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">Caller Exited</text>
  <text x="486" y="138" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">case &lt;-ctx.Done():</text>
  <text x="486" y="164" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">return ErrTimeout</text>
  <text x="486" y="188" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">Never drains resCh</text>

  <text x="340" y="254" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Under sustained timeouts, leaked goroutines grow linearly until OOM.</text>
</svg>`
				},
				{
					label: "Bounded Fan-Out",
					caption: "A fixed pool of `N=3` workers pulls from `jobs`, capping active concurrency and applying natural backpressure.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bounded worker pool fan-out from jobs channel">
  <defs>
    <marker id="arr-c11-s2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0ea5e9"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">2. Bounded fan-out caps active concurrency to N workers</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">1,000 queued items processed safely by 3 persistent goroutines</text>

  <rect x="28" y="88" width="196" height="110" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
  <rect x="44" y="100" width="98" height="22" rx="6" fill="#0284c7"/>
  <text x="93" y="115" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">jobs chan</text>
  <text x="44" y="148" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">[J4 | J5 | J6 | ...]</text>
  <text x="44" y="174" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.72">Backpressure when full</text>

  <path d="M224,116 L328,94" fill="none" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c11-s2)"/>
  <path d="M224,143 L328,143" fill="none" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c11-s2)"/>
  <path d="M224,170 L328,192" fill="none" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c11-s2)"/>

  <rect x="340" y="72" width="160" height="42" rx="8" fill="#10b981" fill-opacity="0.14" stroke="#10b981" stroke-width="1.5"/>
  <text x="420" y="98" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">Worker 1 (J1)</text>

  <rect x="340" y="122" width="160" height="42" rx="8" fill="#10b981" fill-opacity="0.14" stroke="#10b981" stroke-width="1.5"/>
  <text x="420" y="148" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">Worker 2 (J2)</text>

  <rect x="340" y="172" width="160" height="42" rx="8" fill="#10b981" fill-opacity="0.14" stroke="#10b981" stroke-width="1.5"/>
  <text x="420" y="198" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">Worker 3 (J3)</text>

  <rect x="522" y="94" width="130" height="98" rx="10" fill="#8b5cf6" fill-opacity="0.12" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="587" y="126" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="currentColor">DB / API</text>
  <text x="587" y="150" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">max = 3</text>
  <text x="587" y="172" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.72">Protected pool</text>

  <text x="340" y="252" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Peak memory and downstream connections stay strictly O(N), regardless of backlog size.</text>
</svg>`
				},
				{
					label: "Fan-In & Close",
					caption: "Workers merge outputs into `results`; a closer goroutine runs `wg.Wait()` then `close(results)`.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fan-in results channel closed after WaitGroup">
  <defs>
    <marker id="arr-c11-s3" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#10b981"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">3. Fan-in: merge worker outputs and close after wg.Wait()</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">go func() { wg.Wait(); close(results) }()</text>

  <rect x="28" y="74" width="144" height="40" rx="8" fill="#0ea5e9" fill-opacity="0.14" stroke="#0ea5e9"/>
  <text x="100" y="99" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">Worker 1 Done</text>

  <rect x="28" y="124" width="144" height="40" rx="8" fill="#0ea5e9" fill-opacity="0.14" stroke="#0ea5e9"/>
  <text x="100" y="149" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">Worker 2 Done</text>

  <rect x="28" y="174" width="144" height="40" rx="8" fill="#0ea5e9" fill-opacity="0.14" stroke="#0ea5e9"/>
  <text x="100" y="199" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">Worker 3 Done</text>

  <path d="M172,94 L268,134" fill="none" stroke="#10b981" stroke-width="2" marker-end="url(#arr-c11-s3)"/>
  <path d="M172,144 L268,144" fill="none" stroke="#10b981" stroke-width="2" marker-end="url(#arr-c11-s3)"/>
  <path d="M172,194 L268,154" fill="none" stroke="#10b981" stroke-width="2" marker-end="url(#arr-c11-s3)"/>

  <rect x="280" y="88" width="180" height="110" rx="10" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <rect x="296" y="100" width="110" height="22" rx="6" fill="#059669"/>
  <text x="351" y="115" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">results chan</text>
  <text x="296" y="148" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">wg.Wait() -&gt; 0</text>
  <text x="296" y="174" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">close(results)</text>

  <line x1="460" y1="143" x2="500" y2="143" stroke="#10b981" stroke-width="2" marker-end="url(#arr-c11-s3)"/>

  <rect x="510" y="96" width="142" height="94" rx="10" fill="#8b5cf6" fill-opacity="0.12" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="581" y="128" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">for r := range</text>
  <text x="581" y="152" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor">Drains &amp; exits</text>
  <text x="581" y="172" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.72">Zero deadlocks</text>

  <text x="340" y="252" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Never close a shared channel from individual workers—only the post-WaitGroup closer.</text>
</svg>`
				},
				{
					label: "Context-Guarded Send",
					caption: "Every worker wraps both job reads and result writes with `case <-ctx.Done():` so cancellation exits cleanly.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Context-guarded channel send prevents goroutine leaks">
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">4. Leak-proof worker: guard every send with ctx.Done()</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Both receive and send race against cancellation</text>

  <rect x="28" y="76" width="320" height="148" rx="10" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <rect x="44" y="88" width="144" height="22" rx="6" fill="#059669"/>
  <text x="116" y="103" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">Safe Worker Loop</text>
  <text x="44" y="136" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">select {</text>
  <text x="44" y="158" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">case results &lt;- out:</text>
  <text x="44" y="180" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">case &lt;-ctx.Done():</text>
  <text x="44" y="202" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">    return // zero leak!</text>

  <rect x="372" y="76" width="280" height="148" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
  <rect x="388" y="88" width="136" height="22" rx="6" fill="#0284c7"/>
  <text x="456" y="103" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">Result Invariants</text>
  <text x="388" y="138" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor">1. Timeout fires -&gt; ctx closes</text>
  <text x="388" y="164" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor">2. Worker unblocks immediately</text>
  <text x="388" y="190" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="currentColor">3. wg.Done() -&gt; 0 goroutines left</text>

  <text x="340" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Rule of thumb: every goroutine you spawn must have a guaranteed termination path.</text>
</svg>`
				}
			]
		},
		code: {
			filename: "worker_pool.go",
			source: `package main

import (
	"context"
	"fmt"
	"sync"
	"time"
)

func runPool(ctx context.Context, workers int, inputs []int) <-chan int {
	jobs := make(chan int)
	results := make(chan int)

	var wg sync.WaitGroup
	for range workers {
		wg.Add(1)
		go func() {
			defer wg.Done()
			for {
				select {
				case <-ctx.Done():
					return
				case n, ok := <-jobs:
					if !ok {
						return
					}
					select {
					case results <- n * n:
					case <-ctx.Done():
						return
					}
				}
			}
		}()
	}

	go func() {
		defer close(jobs)
		for _, n := range inputs {
			select {
			case jobs <- n:
			case <-ctx.Done():
				return
			}
		}
	}()

	go func() {
		wg.Wait()
		close(results)
	}()

	return results
}

func main() {
	ctx, cancel := context.WithTimeout(context.Background(), 200*time.Millisecond)
	defer cancel()

	for sq := range runPool(ctx, 3, []int{2, 4, 6, 8, 10}) {
		fmt.Println("squared:", sq)
	}
}`,
			walkthrough: [
				{ lines: "14-25", note: "Fan-out: `workers` bounded goroutines read from `jobs` and exit cleanly on either `ctx.Done()` or channel close." },
				{ lines: "27-31", note: "Leak prevention: sending `n * n` to `results` is guarded by `case <-ctx.Done():` so cancellation never leaves a stranded sender." },
				{ lines: "37-46", note: "Producer goroutine feeds `inputs` respecting backpressure and `ctx.Done()`, then closes `jobs`." },
				{ lines: "48-51", note: "Fan-in closer waits for all workers via `wg.Wait()` before closing `results` so `range` terminates cleanly." }
			]
		}
	},
	{
		id: "mutex-rwmutex-sharding",
		level: "Advanced",
		category: "Advanced Concurrency",
		number: "12",
		title: "Mutex, RWMutex, Lock Contention & Sharded Maps",
		tagline: "Choose `Mutex` vs `RWMutex` wisely, avoid recursive read deadlocks and lock copies, and shard hot maps to eliminate multi-core contention.",
		explanation: [
			{
				heading: "`sync.Mutex` vs. `sync.RWMutex`",
				body: "`sync.Mutex` allows one goroutine inside a critical section at a time. `sync.RWMutex` lets unlimited readers hold `RLock()` concurrently while serializing writers with `Lock()`. However, `RWMutex` updates an atomic reader counter on every `RLock`/`RUnlock`—so for tiny microsecond critical sections or write-heavy workloads, a plain `Mutex` is often faster."
			},
			{
				heading: "Writer Starvation, Recursive `RLock` & Lock Copying",
				body: "To prevent writers from starving under continuous reads, Go's `RWMutex` blocks *new* `RLock()` callers as soon as a writer calls `Lock()`. That means calling `RLock()` twice recursively in the same goroutine deadlocks if a writer arrives in between! Also never copy a struct containing a mutex by value—always pass `*T`."
			},
			{
				heading: "N-Shard Lock Striping",
				body: "Even with `RWMutex`, a single global map lock becomes a multi-core bottleneck when writes exceed ~10% of traffic. Splitting the map into `N` independent shards (typically a power of 2 like 16 or 64) indexed by `fnvHash(key) & (N - 1)` lets different CPU cores update disjoint keys in parallel."
			}
		],
		keyTakeaways: [
			"Use `sync.Mutex` by default; switch to `sync.RWMutex` only when profiling proves read-heavy contention on longer reads.",
			"Never call `RLock()` re-entrantly in the same goroutine—a queued writer will deadlock it.",
			"Never copy structs embedding `sync.Mutex`/`sync.RWMutex` (`go vet` detects lock copying).",
			"Shard hot concurrent maps across `N` buckets (`hash(k) % N`) to scale write throughput across CPU cores."
		],
		visual: {
			type: "stepper",
			steps: [
				{
					label: "Mutex vs RWMutex",
					caption: "`Mutex` serializes all callers; `RWMutex` lets multiple readers proceed in parallel while writers take exclusive turns.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mutex exclusive lock versus RWMutex concurrent readers">
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">1. sync.Mutex (exclusive) vs. sync.RWMutex (shared reads)</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">RWMutex shines when reads dominate and last long enough to amortize atomics</text>

  <rect x="28" y="76" width="296" height="148" rx="10" fill="#f59e0b" fill-opacity="0.10" stroke="#f59e0b" stroke-width="1.5"/>
  <rect x="44" y="88" width="110" height="22" rx="6" fill="#d97706"/>
  <text x="99" y="103" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">sync.Mutex</text>
  <rect x="44" y="122" width="264" height="38" rx="6" fill="#10b981" fill-opacity="0.18" stroke="#10b981"/>
  <text x="176" y="146" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">G1 Lock() -&gt; active (1 at a time)</text>
  <rect x="44" y="170" width="264" height="38" rx="6" fill="#64748b" fill-opacity="0.12" stroke="#64748b" stroke-dasharray="4 3"/>
  <text x="176" y="194" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">G2, G3 waiting in FIFO queue</text>

  <rect x="356" y="76" width="296" height="148" rx="10" fill="#0ea5e9" fill-opacity="0.10" stroke="#0ea5e9" stroke-width="1.5"/>
  <rect x="372" y="88" width="124" height="22" rx="6" fill="#0284c7"/>
  <text x="434" y="103" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">sync.RWMutex</text>
  <rect x="372" y="122" width="264" height="38" rx="6" fill="#10b981" fill-opacity="0.18" stroke="#10b981"/>
  <text x="504" y="146" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">G1 + G2 + G3 RLock() -&gt; parallel</text>
  <rect x="372" y="170" width="264" height="38" rx="6" fill="#f43f5e" fill-opacity="0.14" stroke="#f43f5e"/>
  <text x="504" y="194" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">Writer G4 Lock() waits, blocks new R</text>

  <text x="340" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Once G4 requests Lock(), new readers queue behind G4 to prevent writer starvation.</text>
</svg>`
				},
				{
					label: "Deadlock & Copy Traps",
					caption: "Recursive `RLock()` deadlocks when a writer arrives between calls; copying a struct duplicates lock state.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Recursive RLock deadlock and mutex value copy pitfall">
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">2. Two classic traps: recursive RLock deadlock &amp; copying a Mutex</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Go locks are NOT re-entrant and must never be copied after first use</text>

  <rect x="28" y="76" width="296" height="148" rx="10" fill="#f43f5e" fill-opacity="0.10" stroke="#f43f5e" stroke-width="1.5"/>
  <rect x="44" y="88" width="166" height="22" rx="6" fill="#e11d48"/>
  <text x="127" y="103" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">Recursive RLock Trap</text>
  <text x="44" y="134" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">G1: mu.RLock()  // holds R</text>
  <text x="44" y="158" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">G2: mu.Lock()   // blocks new R</text>
  <text x="44" y="182" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">G1: mu.RLock()  // DEADLOCK!</text>
  <text x="44" y="206" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">G1 waits on G2; G2 waits on G1</text>

  <rect x="356" y="76" width="296" height="148" rx="10" fill="#f43f5e" fill-opacity="0.10" stroke="#f43f5e" stroke-width="1.5"/>
  <rect x="372" y="88" width="154" height="22" rx="6" fill="#e11d48"/>
  <text x="449" y="103" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">Value Copy Trap</text>
  <text x="372" y="134" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">func bad(c Cache) { ... }</text>
  <text x="372" y="160" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.80">Copies c.mu integer state while</text>
  <text x="372" y="180" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.80">another goroutine may hold it!</text>
  <text x="372" y="204" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="currentColor">Fix: func ok(c *Cache)</text>

  <text x="340" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Run go vet ./... in CI to catch accidental sync.Mutex copies automatically.</text>
</svg>`
				},
				{
					label: "Global Lock Bottleneck",
					caption: "A single `Mutex` protecting one big map forces all CPU cores into a single-file queue on writes.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Single global mutex creating multi-core write bottleneck">
  <defs>
    <marker id="arr-c12-s3" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#f43f5e"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">3. Contention: 1 global lock serializes all cores on writes</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Even disjoint keys like "user:1" and "user:99" block each other</text>

  <rect x="28" y="76" width="128" height="36" rx="8" fill="#0ea5e9" fill-opacity="0.14" stroke="#0ea5e9"/>
  <text x="92" y="99" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">Core 0: Set(A)</text>
  <rect x="28" y="122" width="128" height="36" rx="8" fill="#0ea5e9" fill-opacity="0.14" stroke="#0ea5e9"/>
  <text x="92" y="145" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">Core 1: Set(B)</text>
  <rect x="28" y="168" width="128" height="36" rx="8" fill="#0ea5e9" fill-opacity="0.14" stroke="#0ea5e9"/>
  <text x="92" y="191" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">Core 2: Set(C)</text>

  <path d="M156,94 L276,134" fill="none" stroke="#f43f5e" stroke-width="2" marker-end="url(#arr-c12-s3)"/>
  <path d="M156,140 L276,140" fill="none" stroke="#f43f5e" stroke-width="2" marker-end="url(#arr-c12-s3)"/>
  <path d="M156,186 L276,146" fill="none" stroke="#f43f5e" stroke-width="2" marker-end="url(#arr-c12-s3)"/>

  <rect x="288" y="90" width="144" height="100" rx="10" fill="#f43f5e" fill-opacity="0.14" stroke="#f43f5e" stroke-width="2"/>
  <rect x="304" y="102" width="112" height="22" rx="6" fill="#e11d48"/>
  <text x="360" y="117" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">1 Global Lock</text>
  <text x="360" y="150" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="currentColor">Bottleneck!</text>
  <text x="360" y="172" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">1 runs, 2 park</text>

  <rect x="466" y="90" width="186" height="100" rx="10" fill="#64748b" fill-opacity="0.10" stroke="#64748b"/>
  <text x="559" y="128" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">map[string]int</text>
  <text x="559" y="156" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.72">Throughput flatlines</text>
  <text x="559" y="174" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.72">as CPU cores increase</text>

  <text x="340" y="254" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">More CPU cores actually worsen tail latency due to mutex futex wakeups.</text>
</svg>`
				},
				{
					label: "N-Shard Striping",
					caption: "Hashing keys modulo `N` distributes writes across `N` independent `{RWMutex, map}` shards in parallel.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="N-shard lock striping across independent map shards">
  <defs>
    <marker id="arr-c12-s4" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#10b981"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">4. Lock striping: hash(key) % N routes to independent shards</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Disjoint shards lock independently -&gt; N-way parallel writes</text>

  <rect x="28" y="74" width="144" height="44" rx="8" fill="#0ea5e9" fill-opacity="0.14" stroke="#0ea5e9"/>
  <text x="100" y="101" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">Set("k1") -&gt; #0</text>
  <rect x="28" y="128" width="144" height="44" rx="8" fill="#8b5cf6" fill-opacity="0.14" stroke="#8b5cf6"/>
  <text x="100" y="155" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">Set("k2") -&gt; #2</text>
  <rect x="28" y="182" width="144" height="44" rx="8" fill="#10b981" fill-opacity="0.14" stroke="#10b981"/>
  <text x="100" y="209" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">Set("k3") -&gt; #3</text>

  <line x1="172" y1="96" x2="310" y2="96" stroke="#10b981" stroke-width="2" marker-end="url(#arr-c12-s4)"/>
  <line x1="172" y1="150" x2="310" y2="156" stroke="#10b981" stroke-width="2" marker-end="url(#arr-c12-s4)"/>
  <line x1="172" y1="204" x2="310" y2="204" stroke="#10b981" stroke-width="2" marker-end="url(#arr-c12-s4)"/>

  <rect x="322" y="72" width="330" height="36" rx="7" fill="#10b981" fill-opacity="0.14" stroke="#10b981"/>
  <text x="487" y="95" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">Shard 0: { RWMutex, map }  [Core 0]</text>

  <rect x="322" y="114" width="330" height="32" rx="7" fill="#64748b" fill-opacity="0.08" stroke="#64748b" stroke-dasharray="4 3"/>
  <text x="487" y="135" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.65">Shard 1: { RWMutex, map }  [idle]</text>

  <rect x="322" y="152" width="330" height="36" rx="7" fill="#10b981" fill-opacity="0.14" stroke="#10b981"/>
  <text x="487" y="175" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">Shard 2: { RWMutex, map }  [Core 1]</text>

  <rect x="322" y="194" width="330" height="36" rx="7" fill="#10b981" fill-opacity="0.14" stroke="#10b981"/>
  <text x="487" y="217" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">Shard 3: { RWMutex, map }  [Core 2]</text>

  <text x="340" y="258" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Power-of-2 shard counts (16 or 64) let you index via fast bitmask (hash &amp; 15).</text>
</svg>`
				}
			]
		},
		code: {
			filename: "sharded_map.go",
			source: `package main

import (
	"fmt"
	"hash/fnv"
	"sync"
)

const shardCount = 16

type shard struct {
	mu    sync.RWMutex
	items map[string]int
}

type ShardedMap struct {
	shards [shardCount]shard
}

func NewShardedMap() *ShardedMap {
	sm := &ShardedMap{}
	for i := range sm.shards {
		sm.shards[i].items = make(map[string]int)
	}
	return sm
}

func (sm *ShardedMap) shardFor(key string) *shard {
	h := fnv.New32a()
	_, _ = h.Write([]byte(key))
	return &sm.shards[h.Sum32()&(shardCount-1)]
}

func (sm *ShardedMap) Set(key string, val int) {
	s := sm.shardFor(key)
	s.mu.Lock()
	s.items[key] = val
	s.mu.Unlock()
}

func (sm *ShardedMap) Get(key string) (int, bool) {
	s := sm.shardFor(key)
	s.mu.RLock()
	v, ok := s.items[key]
	s.mu.RUnlock()
	return v, ok
}

func main() {
	cache := NewShardedMap()
	cache.Set("user:42", 9001)
	if v, ok := cache.Get("user:42"); ok {
		fmt.Println("cached value:", v)
	}
}`,
			walkthrough: [
				{ lines: "11-18", note: "Each `shard` owns its own `sync.RWMutex` and `map`; `ShardedMap` holds a fixed array of 16 shards so lookups avoid extra indirection." },
				{ lines: "28-32", note: "`shardFor` hashes the key with FNV-1a and masks the low bits (`& (shardCount - 1)`), routing keys deterministically." },
				{ lines: "34-47", note: "`Set` and `Get` lock only the target shard—allowing up to 16 independent concurrent writes across CPU cores." },
				{ lines: "49-54", note: "Always pass `*ShardedMap` by pointer so the embedded `RWMutex` values are never copied." }
			]
		}
	},
	{
		id: "sync-primitives-atomics",
		level: "Advanced",
		category: "Sync & Memory",
		number: "13",
		title: "WaitGroup, sync.Once, sync.Pool & Atomic CAS",
		tagline: "Master `WaitGroup` ordering, one-time initialization via `sync.Once`, zero-allocation buffer recycling with `sync.Pool`, and lock-free `CompareAndSwap`.",
		explanation: [
			{
				heading: "`WaitGroup` Ordering & `sync.Once`",
				body: "Calling `wg.Add(1)` inside the spawned goroutine races with `wg.Wait()`—always increment in the parent *before* `go`. For lazy singletons, `sync.Once` guarantees `Do(fn)` runs exactly once while blocking concurrent callers until `fn` completes (unlike a naive `if !init` check)."
			},
			{
				heading: "`sync.Pool` for High-Throughput Buffer Reuse",
				body: "`sync.Pool` caches temporary allocations (like `*bytes.Buffer` or encode slices) in per-`P` local slots so hot loops avoid repeated heap allocations and GC scans. Always `Reset()` objects before `Put`, and never store resources with persistent state like DB connections—the GC may clear idle pool entries at any cycle."
			},
			{
				heading: "Lock-Free Atomics & Compare-And-Swap (CAS)",
				body: "Since Go 1.19, typed wrappers (`atomic.Int64`, `atomic.Bool`, `atomic.Pointer[T]`) prevent alignment bugs and accidental non-atomic reads. `CompareAndSwap(old, new)` executes an atomic CPU instruction (`LOCK CMPXCHG` / `LDXR+STXR`) inside a retry loop to update state without locks."
			}
		],
		keyTakeaways: [
			"Always call `wg.Add(1)` before `go func()`, never inside the child goroutine.",
			"`sync.Once` synchronizes concurrent callers so nobody observes half-initialized state.",
			"Reset pooled buffers before `pool.Put(buf)` and never rely on `sync.Pool` items surviving GC.",
			"Use `atomic.Int64` / `CompareAndSwap` for counters, flags, and lock-free max/min tracking."
		],
		visual: {
			type: "stepper",
			steps: [
				{
					label: "wg.Add Before go",
					caption: "Calling `wg.Add(1)` in the parent before `go` ensures `wg.Wait()` cannot slip past before the counter increments.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Calling WaitGroup Add before spawning goroutine">
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">1. WaitGroup rule: call wg.Add(1) BEFORE go func()</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Prevents wg.Wait() from returning before child starts</text>

  <rect x="28" y="76" width="296" height="148" rx="10" fill="#f43f5e" fill-opacity="0.10" stroke="#f43f5e" stroke-width="1.5"/>
  <rect x="44" y="88" width="110" height="22" rx="6" fill="#e11d48"/>
  <text x="99" y="103" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">RACE BUG</text>
  <text x="44" y="134" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">go func() {</text>
  <text x="44" y="156" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">    wg.Add(1) // too late!</text>
  <text x="44" y="178" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">}()</text>
  <text x="44" y="204" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">wg.Wait() // sees 0, exits!</text>

  <rect x="356" y="76" width="296" height="148" rx="10" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <rect x="372" y="88" width="110" height="22" rx="6" fill="#059669"/>
  <text x="427" y="103" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">CORRECT</text>
  <text x="372" y="134" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">wg.Add(1) // parent sets 1</text>
  <text x="372" y="156" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">go func() {</text>
  <text x="372" y="178" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">    defer wg.Done()</text>
  <text x="372" y="204" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">}() ; wg.Wait() // parks safely</text>

  <text x="340" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Go 1.25 even introduces wg.Go(fn) to make this ordering impossible to get wrong.</text>
</svg>`
				},
				{
					label: "sync.Once Gate",
					caption: "`once.Do(init)` lets one winner initialize while concurrent callers block until initialization finishes.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="sync.Once serialization and fast atomic path">
  <defs>
    <marker id="arr-c13-s2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0ea5e9"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">2. sync.Once runs init() once and blocks latecomers until ready</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Atomic done==1 check makes subsequent calls nearly free</text>

  <rect x="28" y="76" width="150" height="44" rx="8" fill="#10b981" fill-opacity="0.16" stroke="#10b981" stroke-width="1.5"/>
  <text x="103" y="103" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">G1: once.Do()</text>

  <rect x="28" y="130" width="150" height="44" rx="8" fill="#f59e0b" fill-opacity="0.14" stroke="#f59e0b"/>
  <text x="103" y="157" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">G2: once.Do()</text>

  <rect x="28" y="184" width="150" height="44" rx="8" fill="#f59e0b" fill-opacity="0.14" stroke="#f59e0b"/>
  <text x="103" y="211" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">G3: once.Do()</text>

  <line x1="178" y1="98" x2="256" y2="128" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c13-s2)"/>
  <line x1="178" y1="152" x2="256" y2="152" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c13-s2)"/>
  <line x1="178" y1="206" x2="256" y2="176" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c13-s2)"/>

  <rect x="268" y="84" width="194" height="134" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
  <rect x="284" y="96" width="108" height="22" rx="6" fill="#0284c7"/>
  <text x="338" y="111" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">Once Gate</text>
  <text x="284" y="144" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">G1 runs init()</text>
  <text x="284" y="170" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.78">G2, G3 wait on mu</text>
  <text x="284" y="196" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="currentColor">done.Store(1)</text>

  <line x1="462" y1="151" x2="504" y2="151" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c13-s2)"/>

  <rect x="514" y="96" width="138" height="110" rx="10" fill="#10b981" fill-opacity="0.14" stroke="#10b981" stroke-width="1.5"/>
  <text x="583" y="128" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="currentColor">All Resume</text>
  <text x="583" y="152" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor">Fully initialized</text>
  <text x="583" y="176" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.75">done == 1</text>

  <text x="340" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Use sync.OnceValue(fn) in Go 1.21+ when initialization returns a computed value.</text>
</svg>`
				},
				{
					label: "sync.Pool Reuse",
					caption: "`sync.Pool` caches buffers in per-`P` local slots (`Get` -> `Reset` -> `Put`) to eliminate hot-path heap allocations.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="sync.Pool per-P object reuse cycle">
  <defs>
    <marker id="arr-c13-s3" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#10b981"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">3. sync.Pool recycles temporary objects via per-P local caches</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">GC may clear idle pool items between cycles (not a persistent cache)</text>

  <rect x="28" y="82" width="184" height="128" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
  <rect x="44" y="94" width="124" height="22" rx="6" fill="#0284c7"/>
  <text x="106" y="109" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">P0 Local Pool</text>
  <rect x="44" y="128" width="152" height="32" rx="6" fill="#10b981" fill-opacity="0.18" stroke="#10b981"/>
  <text x="120" y="149" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">priv: *bytes.Buffer</text>
  <text x="44" y="188" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">Lock-free private slot</text>

  <path d="M212,118 C258,92 310,92 350,114" fill="none" stroke="#10b981" stroke-width="2" marker-end="url(#arr-c13-s3)"/>
  <text x="282" y="92" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="currentColor">Get() (0 alloc)</text>

  <rect x="362" y="82" width="290" height="128" rx="10" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <text x="380" y="112" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">buf := pool.Get().(*Buffer)</text>
  <text x="380" y="140" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">buf.Reset() // clear old data!</text>
  <text x="380" y="166" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">encodePayload(buf)</text>
  <text x="380" y="192" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">defer pool.Put(buf)</text>

  <path d="M362,178 C312,208 258,208 216,184" fill="none" stroke="#10b981" stroke-width="2" marker-end="url(#arr-c13-s3)"/>
  <text x="284" y="216" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="currentColor">Put(buf)</text>

  <text x="340" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Cap max buffer size before Put() so one huge payload doesn't pin megabytes in the pool.</text>
</svg>`
				},
				{
					label: "Atomic CAS Loop",
					caption: "`CompareAndSwap(old, next)` atomically updates a word only if no other core modified it since `Load()`.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Atomic CompareAndSwap optimistic retry loop">
  <defs>
    <marker id="arr-c13-s4" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#8b5cf6"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">4. Lock-free CAS loop: optimistic read, verify, and swap</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">atomic.Int64.CompareAndSwap(old, candidate)</text>

  <rect x="28" y="88" width="154" height="96" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
  <text x="105" y="118" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">1. Load()</text>
  <text x="105" y="144" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">old = 40</text>
  <text x="105" y="168" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.72">next = 55</text>

  <line x1="182" y1="136" x2="226" y2="136" stroke="#8b5cf6" stroke-width="2" marker-end="url(#arr-c13-s4)"/>

  <rect x="236" y="88" width="212" height="96" rx="10" fill="#8b5cf6" fill-opacity="0.14" stroke="#8b5cf6" stroke-width="1.8"/>
  <text x="342" y="118" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">2. CAS(40 -&gt; 55)</text>
  <text x="342" y="144" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor">Hardware checks: *ptr == 40?</text>
  <text x="342" y="168" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="currentColor">Atomic single instruction</text>

  <line x1="448" y1="116" x2="496" y2="116" stroke="#8b5cf6" stroke-width="2" marker-end="url(#arr-c13-s4)"/>

  <rect x="506" y="76" width="146" height="58" rx="8" fill="#10b981" fill-opacity="0.16" stroke="#10b981" stroke-width="1.5"/>
  <text x="579" y="100" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">true: swapped!</text>
  <text x="579" y="120" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">Break loop</text>

  <rect x="506" y="148" width="146" height="58" rx="8" fill="#f59e0b" fill-opacity="0.14" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="579" y="172" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">false: changed</text>
  <text x="579" y="192" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">Retry from Load()</text>

  <text x="340" y="252" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Zero mutexes or OS thread sleeping—ideal for lock-free metrics and high-water marks.</text>
</svg>`
				}
			]
		},
		code: {
			filename: "sync_atomics.go",
			source: `package main

import (
	"bytes"
	"fmt"
	"sync"
	"sync/atomic"
)

var (
	initOnce sync.Once
	config   string
	highMark atomic.Int64
	bufPool  = sync.Pool{
		New: func() any { return new(bytes.Buffer) },
	}
)

func recordMax(val int64) {
	for {
		cur := highMark.Load()
		if val <= cur {
			return
		}
		if highMark.CompareAndSwap(cur, val) {
			return
		}
	}
}

func formatLine(msg string) string {
	initOnce.Do(func() { config = "prod" })

	buf := bufPool.Get().(*bytes.Buffer)
	buf.Reset()
	defer bufPool.Put(buf)

	fmt.Fprintf(buf, "[%s] %s", config, msg)
	return buf.String()
}

func main() {
	recordMax(42)
	recordMax(99)
	recordMax(15)
	fmt.Println(formatLine("ready"), "max=", highMark.Load())
}`,
			walkthrough: [
				{ lines: "14-16", note: "`sync.Pool` defines a `New` factory invoked only when the current `P`'s local cache has no reusable buffer." },
				{ lines: "19-29", note: "Lock-free CAS loop: `recordMax` atomically updates `highMark` only when `val > cur` and no concurrent writer beat it." },
				{ lines: "31-39", note: "`initOnce.Do` initializes `config` safely once; `bufPool.Get()` + `buf.Reset()` + `defer bufPool.Put(buf)` achieves zero-alloc formatting." }
			]
		}
	},
	{
		id: "memory-model-races",
		level: "Advanced",
		category: "Sync & Memory",
		number: "14",
		title: "Memory Model, Happens-Before, Data Races & False Sharing",
		tagline: "Understand happens-before ordering guarantees, how `-race` catches unsynchronized writes, and why cache-line padding eliminates false sharing.",
		explanation: [
			{
				heading: "The Go Memory Model & Happens-Before Edges",
				body: "Both the Go compiler and modern CPUs reorder independent reads/writes. A write in Goroutine A is only guaranteed visible to Goroutine B if a **happens-before** edge connects them: `go` statement creation, channel send -> receive (or `close`), `mu.Unlock()` -> `mu.Lock()`, `wg.Done()` -> `wg.Wait()`, or `once.Do`."
			},
			{
				heading: "Data Races & `go test -race`",
				body: "Even reading a `bool` flag written by another goroutine without synchronization is undefined behavior (a data race) and can spin forever in a cached CPU register. Compiling with `-race` links ThreadSanitizer shadow memory to track vector clocks per 8-byte word and trap races immediately."
			},
			{
				heading: "False Sharing on 64-Byte Cache Lines",
				body: "CPU cores sync RAM in 64-byte cache lines, not individual 8-byte integers. If Core 0 updates `a` (`atomic.Int64`) and Core 1 updates adjacent `b` inside the same struct, both cores bounce ownership of the shared 64-byte line back and forth—cutting throughput dramatically. Inserting `[56]byte` padding isolates hot atomics onto separate cache lines."
			}
		],
		keyTakeaways: [
			"Never rely on timing or sleep for visibility—establish explicit happens-before edges (channels, mutexes, atomics, WaitGroup).",
			"Always run CI tests with `go test -race ./...` to detect unsynchronized concurrent accesses.",
			"Zero data races != zero contention: adjacent per-core atomics still suffer false sharing across 64-byte cache lines.",
			"Pad hot per-shard counters (`_ [56]byte`) only after benchmarks confirm cache-line bouncing."
		],
		visual: {
			type: "stepper",
			steps: [
				{
					label: "Missing Happens-Before",
					caption: "Without synchronization, CPU/compiler reordering lets `ready = true` become visible before `data = 42`!",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Unsynchronized write reordering causing stale read">
  <defs>
    <marker id="arr-c14-s1" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#f43f5e"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">1. No happens-before edge: CPU/compiler may reorder writes</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Flag polling without atomics/mutex/channel is a DATA RACE</text>

  <rect x="28" y="78" width="240" height="136" rx="10" fill="#f59e0b" fill-opacity="0.12" stroke="#f59e0b" stroke-width="1.5"/>
  <rect x="44" y="90" width="96" height="22" rx="6" fill="#d97706"/>
  <text x="92" y="105" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">Goroutine A</text>
  <text x="44" y="138" font-family="ui-monospace, monospace" font-size="12.5" fill="currentColor">data = 42</text>
  <text x="44" y="162" font-family="ui-monospace, monospace" font-size="12.5" fill="currentColor">ready = true</text>
  <text x="44" y="192" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" font-weight="700" fill="currentColor">CPU reorders stores!</text>

  <line x1="268" y1="146" x2="368" y2="146" stroke="#f43f5e" stroke-width="2.2" stroke-dasharray="5 3" marker-end="url(#arr-c14-s1)"/>
  <text x="318" y="132" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" font-weight="700" fill="currentColor">no barrier</text>

  <rect x="380" y="78" width="272" height="136" rx="10" fill="#f43f5e" fill-opacity="0.12" stroke="#f43f5e" stroke-width="1.5"/>
  <rect x="396" y="90" width="96" height="22" rx="6" fill="#e11d48"/>
  <text x="444" y="105" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">Goroutine B</text>
  <text x="396" y="138" font-family="ui-monospace, monospace" font-size="12.5" fill="currentColor">if ready { // sees true</text>
  <text x="396" y="162" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">  print(data) // prints 0!</text>
  <text x="396" y="192" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">Or spins forever in register</text>

  <text x="340" y="252" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Without synchronization, Go makes zero guarantees about cross-goroutine visibility.</text>
</svg>`
				},
				{
					label: "Happens-Before Edge",
					caption: "A channel send -> receive (or `mu.Unlock` -> `mu.Lock`) establishes a strict happens-before memory barrier.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Channel synchronization creating happens-before edge">
  <defs>
    <marker id="arr-c14-s2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#10b981"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">2. Synchronization creates a formal happens-before edge</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">A write before send/Unlock is guaranteed visible after receive/Lock</text>

  <rect x="28" y="78" width="218" height="136" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
  <rect x="44" y="90" width="96" height="22" rx="6" fill="#0284c7"/>
  <text x="92" y="105" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">Goroutine A</text>
  <text x="44" y="138" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">1. data = 42</text>
  <text x="44" y="164" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">2. done &lt;- struct{}{}</text>
  <text x="44" y="194" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.72">Ordered before send</text>

  <line x1="246" y1="146" x2="404" y2="146" stroke="#10b981" stroke-width="2.4" marker-end="url(#arr-c14-s2)"/>
  <rect x="272" y="114" width="114" height="22" rx="5" fill="#059669"/>
  <text x="329" y="129" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#ffffff">happens-before</text>

  <rect x="416" y="78" width="236" height="136" rx="10" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <rect x="432" y="90" width="96" height="22" rx="6" fill="#059669"/>
  <text x="480" y="105" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">Goroutine B</text>
  <text x="432" y="138" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">3. &lt;-done</text>
  <text x="432" y="164" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">4. print(data) // 42!</text>
  <text x="432" y="194" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.72">Transitive guarantee</text>

  <text x="340" y="252" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Other edges: close(ch) -&gt; zero read, wg.Done() -&gt; wg.Wait(), mu.Unlock() -&gt; mu.Lock().</text>
</svg>`
				},
				{
					label: "-race Detector",
					caption: "Compiling with `go test -race` tracks vector clocks in shadow memory and traps concurrent unsynchronized writes.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Go race detector shadow memory vector clocks">
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">3. ThreadSanitizer (-race) tracks vector clocks per 8-byte word</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">go test -race ./...  (adds ~2-10x runtime cost; use in dev &amp; CI)</text>

  <rect x="28" y="76" width="290" height="146" rx="10" fill="#8b5cf6" fill-opacity="0.10" stroke="#8b5cf6" stroke-width="1.5"/>
  <rect x="44" y="88" width="136" height="22" rx="6" fill="#7c3aed"/>
  <text x="112" y="103" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">Shadow History</text>
  <text x="44" y="136" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">Addr 0xc00018 (data):</text>
  <text x="44" y="162" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor">Write by G1 @ clock=4</text>
  <text x="44" y="186" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor">Read  by G2 @ clock=2</text>
  <text x="44" y="210" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">No happens-before link!</text>

  <rect x="346" y="76" width="306" height="146" rx="10" fill="#f43f5e" fill-opacity="0.12" stroke="#f43f5e" stroke-width="1.5"/>
  <rect x="362" y="88" width="174" height="22" rx="6" fill="#e11d48"/>
  <text x="449" y="103" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">WARNING: DATA RACE</text>
  <text x="362" y="136" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor">Read at 0xc00018 by G2:</text>
  <text x="362" y="158" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor">Previous write by G1:</text>
  <text x="362" y="182" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.80">Prints exact file:line stack</text>
  <text x="362" y="204" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.80">traces for both goroutines.</text>

  <text x="340" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Note: -race only detects races on executed code paths—write concurrent tests to trigger them.</text>
</svg>`
				},
				{
					label: "Cache-Line Padding",
					caption: "Adjacent atomics share a 64-byte L1 cache line (false sharing); adding `[56]byte` padding isolates cores.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="False sharing versus 64-byte cache line padding">
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">4. False sharing: adjacent atomics bounce one 64-byte cache line</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Padding [56]byte gives each 8-byte atomic.Int64 its own L1 line</text>

  <rect x="28" y="74" width="624" height="72" rx="10" fill="#f43f5e" fill-opacity="0.10" stroke="#f43f5e" stroke-width="1.5"/>
  <text x="44" y="96" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="currentColor">False Sharing (Same 64-byte Cache Line -&gt; Cores Invalidate Each Other)</text>
  <rect x="44" y="106" width="136" height="28" rx="6" fill="#e11d48"/>
  <text x="112" y="124" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">a (Core 0)</text>
  <rect x="186" y="106" width="136" height="28" rx="6" fill="#d97706"/>
  <text x="254" y="124" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">b (Core 1)</text>
  <text x="342" y="124" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.80">ping-pong invalidations on every write!</text>

  <rect x="28" y="160" width="624" height="76" rx="10" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <text x="44" y="182" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="currentColor">Cache-Padded (Separate 64-byte Lines -&gt; Zero Cross-Core Bouncing)</text>
  <rect x="44" y="194" width="96" height="28" rx="6" fill="#059669"/>
  <text x="92" y="212" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">a (8B)</text>
  <rect x="146" y="194" width="188" height="28" rx="6" fill="#64748b" fill-opacity="0.16" stroke="#64748b" stroke-dasharray="4 3"/>
  <text x="240" y="212" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor">_ [56]byte pad</text>
  <rect x="352" y="194" width="96" height="28" rx="6" fill="#0284c7"/>
  <text x="400" y="212" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">b (8B)</text>
  <rect x="454" y="194" width="180" height="28" rx="6" fill="#64748b" fill-opacity="0.16" stroke="#64748b" stroke-dasharray="4 3"/>
  <text x="544" y="212" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor">_ [56]byte pad</text>

  <text x="340" y="262" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Notice golang.org/x/sys/cpu.CacheLinePad uses this exact technique for per-CPU counters.</text>
</svg>`
				}
			]
		},
		code: {
			filename: "memory_model_padding.go",
			source: `package main

import (
	"fmt"
	"sync"
	"sync/atomic"
)

// PaddedCounter prevents false sharing across 64-byte L1 cache lines.
type PaddedCounter struct {
	val atomic.Int64
	_   [56]byte
}

func main() {
	// Happens-before: channel send precedes receive cleanly under -race
	msg := ""
	ch := make(chan struct{})
	go func() {
		msg = "synchronized write"
		close(ch)
	}()
	<-ch

	var counters [2]PaddedCounter
	var wg sync.WaitGroup
	wg.Add(2)
	for i := range 2 {
		go func(idx int) {
			defer wg.Done()
			counters[idx].val.Add(100)
		}(i)
	}
	wg.Wait()
	fmt.Printf("%s: [%d, %d]\\n", msg, counters[0].val.Load(), counters[1].val.Load())
}`,
			walkthrough: [
				{ lines: "10-13", note: "`[56]byte` padding forces each `PaddedCounter` (`8 + 56 = 64` bytes) onto its own CPU cache line." },
				{ lines: "17-23", note: "`close(ch)` establishes a happens-before edge to `<-ch`, making `msg` visible with zero data race." },
				{ lines: "26-34", note: "Both goroutines increment disjoint cache-isolated counters concurrently and synchronize via `wg.Wait()`." }
			]
		}
	},
	{
		id: "graceful-shutdown",
		level: "Advanced",
		category: "Production Resilience",
		number: "15",
		title: "Graceful Shutdown, OS Signals & Draining In-Flight Work",
		tagline: "Catch `SIGINT`/`SIGTERM` via `signal.NotifyContext`, stop accepting new HTTP requests with `srv.Shutdown`, and drain background workers within a strict deadline.",
		explanation: [
			{
				heading: "Tying OS Signals to `context.Context`",
				body: "In Kubernetes or systemd, rolling deploys send `SIGTERM` before `SIGKILL`. Using `signal.NotifyContext(context.Background(), syscall.SIGINT, syscall.SIGTERM)` turns OS termination signals directly into a standard `<-ctx.Done()` event."
			},
			{
				heading: "Two-Phase `http.Server.Shutdown`",
				body: "Calling `srv.ListenAndServe()` in a goroutine lets `main` block on `<-sigCtx.Done()`. On signal, create a bounded `shutdownCtx` (e.g., 10s) and call `srv.Shutdown(shutdownCtx)`. `Shutdown` immediately closes the listener (no new connections) while letting in-flight HTTP handlers finish."
			},
			{
				heading: "Draining Background Workers Cleanly",
				body: "Once `srv.Shutdown` returns, no new jobs can be enqueued by HTTP handlers. Close the background job queue (`close(jobs)`) and wait for `wg.Wait()` (raced against `shutdownCtx.Done()`) so queued work flushes cleanly without exceeding the pod termination grace period."
			}
		],
		keyTakeaways: [
			"Use `signal.NotifyContext` with `SIGINT` and `SIGTERM`—always `defer stop()` so signal handlers deregister.",
			"Never call `srv.Close()` first; `srv.Shutdown(ctx)` drains active HTTP requests gracefully while rejecting new ones.",
			"Always bound `Shutdown` with `context.WithTimeout` so slow/stuck clients can't block deploys indefinitely.",
			"Drain background worker pools *after* HTTP ingress stops so no send-on-closed-channel panic occurs."
		],
		visual: {
			type: "stepper",
			steps: [
				{
					label: "Normal Serving",
					caption: "`http.Server` accepts traffic and queues background tasks while `main` waits on `<-sigCtx.Done()`.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Normal serving state awaiting OS signal">
  <defs>
    <marker id="arr-c15-s1" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#10b981"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">1. Steady state: HTTP ingress active, main blocks on sigCtx.Done()</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">sigCtx, stop := signal.NotifyContext(bg, SIGINT, SIGTERM)</text>

  <rect x="28" y="80" width="184" height="122" rx="10" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <rect x="44" y="92" width="110" height="22" rx="6" fill="#059669"/>
  <text x="99" y="107" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">http.Server</text>
  <text x="44" y="138" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">Accepting :8080</text>
  <text x="44" y="162" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor">In-flight: req1, req2</text>
  <text x="44" y="186" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.72">Queues async jobs</text>

  <line x1="212" y1="141" x2="268" y2="141" stroke="#10b981" stroke-width="2" marker-end="url(#arr-c15-s1)"/>

  <rect x="280" y="80" width="184" height="122" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
  <rect x="296" y="92" width="118" height="22" rx="6" fill="#0284c7"/>
  <text x="355" y="107" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">Worker Pool</text>
  <text x="296" y="138" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">jobs chan open</text>
  <text x="296" y="162" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor">Processing queue</text>
  <text x="296" y="186" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.72">wg count active</text>

  <rect x="492" y="80" width="160" height="122" rx="10" fill="#64748b" fill-opacity="0.10" stroke="#64748b"/>
  <text x="572" y="114" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">main()</text>
  <text x="572" y="144" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">&lt;-sigCtx.Done()</text>
  <text x="572" y="172" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.72">Waiting for signal</text>

  <text x="340" y="252" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">ListenAndServe runs in a background goroutine while main awaits termination signals.</text>
</svg>`
				},
				{
					label: "SIGTERM Arrives",
					caption: "Kubernetes/OS sends `SIGTERM`; `sigCtx.Done()` closes immediately and wakes `main` to begin shutdown.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="SIGTERM closes NotifyContext channel">
  <defs>
    <marker id="arr-c15-s2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#f59e0b"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">2. SIGTERM arrives -&gt; sigCtx.Done() closes and wakes main()</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">stop() restores default signal behavior if user hits Ctrl-C twice</text>

  <rect x="28" y="88" width="166" height="96" rx="10" fill="#f59e0b" fill-opacity="0.16" stroke="#f59e0b" stroke-width="2"/>
  <rect x="44" y="100" width="94" height="22" rx="6" fill="#d97706"/>
  <text x="91" y="115" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">OS Signal</text>
  <text x="44" y="148" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="currentColor">SIGTERM</text>
  <text x="44" y="170" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">Rolling deploy / stop</text>

  <line x1="194" y1="136" x2="248" y2="136" stroke="#f59e0b" stroke-width="2.2" marker-end="url(#arr-c15-s2)"/>

  <rect x="260" y="88" width="184" height="96" rx="10" fill="#f59e0b" fill-opacity="0.12" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="352" y="122" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">sigCtx.Done()</text>
  <text x="352" y="148" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">CLOSED</text>
  <text x="352" y="170" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">Wakes main goroutine</text>

  <line x1="444" y1="136" x2="496" y2="136" stroke="#f59e0b" stroke-width="2.2" marker-end="url(#arr-c15-s2)"/>

  <rect x="506" y="88" width="146" height="96" rx="10" fill="#0ea5e9" fill-opacity="0.14" stroke="#0ea5e9" stroke-width="1.5"/>
  <text x="579" y="122" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">WithTimeout</text>
  <text x="579" y="148" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">10s budget</text>
  <text x="579" y="170" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">Starts drain timer</text>

  <text x="340" y="248" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Derive the shutdown timeout from context.Background(), NOT the already-canceled sigCtx!</text>
</svg>`
				},
				{
					label: "Ordered Drain",
					caption: "`srv.Shutdown(drainCtx)` stops new HTTP connections and finishes active handlers, then `close(jobs)` drains workers.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ordered draining of HTTP server then worker queue">
  <defs>
    <marker id="arr-c15-s3" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#10b981"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">3. Ordered drain: stop ingress first, then flush worker queue</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Prevents HTTP handlers from writing into a closed jobs channel</text>

  <rect x="28" y="80" width="286" height="136" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
  <rect x="44" y="92" width="166" height="22" rx="6" fill="#0284c7"/>
  <text x="127" y="107" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">Phase A: HTTP Drain</text>
  <text x="44" y="138" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">srv.Shutdown(drainCtx)</text>
  <text x="44" y="164" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor">1. Closes TCP listener</text>
  <text x="44" y="186" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor">2. Waits for req1 &amp; req2</text>

  <line x1="314" y1="148" x2="358" y2="148" stroke="#10b981" stroke-width="2.2" marker-end="url(#arr-c15-s3)"/>

  <rect x="370" y="80" width="282" height="136" rx="10" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <rect x="386" y="92" width="166" height="22" rx="6" fill="#059669"/>
  <text x="469" y="107" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">Phase B: Worker Drain</text>
  <text x="386" y="138" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">close(jobs); wg.Wait()</text>
  <text x="386" y="164" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor">1. No more producers left</text>
  <text x="386" y="186" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor">2. Workers finish backlog</text>

  <text x="340" y="252" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">ListenAndServe returns http.ErrServerClosed on graceful Shutdown—treat it as non-fatal.</text>
</svg>`
				},
				{
					label: "Bounded Exit",
					caption: "Racing `wg.Wait()` against `drainCtx.Done()` ensures clean exit on completion or bounded fallback before `SIGKILL`.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bounded shutdown deadline racing WaitGroup completion">
  <defs>
    <marker id="arr-c15-s4" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#64748b"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">4. Bound worker drain with drainCtx so deploys never hang</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Exit cleanly before orchestrator sends hard SIGKILL</text>

  <rect x="28" y="88" width="246" height="98" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
  <text x="151" y="118" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">select {</text>
  <text x="151" y="142" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">case &lt;-drained:</text>
  <text x="151" y="166" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">case &lt;-drainCtx.Done():</text>

  <line x1="274" y1="118" x2="346" y2="104" stroke="#64748b" stroke-width="2" marker-end="url(#arr-c15-s4)"/>
  <line x1="274" y1="158" x2="346" y2="176" stroke="#64748b" stroke-width="2" marker-end="url(#arr-c15-s4)"/>

  <rect x="358" y="76" width="294" height="58" rx="8" fill="#10b981" fill-opacity="0.16" stroke="#10b981" stroke-width="1.5"/>
  <text x="505" y="100" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">drained closed -&gt; exit 0</text>
  <text x="505" y="120" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">Zero dropped requests or jobs</text>

  <rect x="358" y="148" width="294" height="58" rx="8" fill="#f43f5e" fill-opacity="0.14" stroke="#f43f5e" stroke-width="1.5"/>
  <text x="505" y="172" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">deadline exceeded -&gt; log &amp; exit 1</text>
  <text x="505" y="192" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">Avoids hanging past pod grace period</text>

  <text x="340" y="254" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Close DB pools and flush telemetry only after workers finish draining.</text>
</svg>`
				}
			]
		},
		code: {
			filename: "graceful_shutdown.go",
			source: `package main

import (
	"context"
	"errors"
	"fmt"
	"net/http"
	"os/signal"
	"sync"
	"syscall"
	"time"
)

func serve(ctx context.Context, srv *http.Server, jobs chan string) error {
	var wg sync.WaitGroup
	wg.Add(1)
	go func() {
		defer wg.Done()
		for job := range jobs {
			fmt.Println("flushed job:", job)
		}
	}()

	errCh := make(chan error, 1)
	go func() {
		if err := srv.ListenAndServe(); !errors.Is(err, http.ErrServerClosed) {
			errCh <- err
		}
		close(errCh)
	}()

	select {
	case err := <-errCh:
		return err
	case <-ctx.Done():
	}

	drainCtx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()

	// Phase 1: stop accepting new connections, finish active HTTP handlers
	if err := srv.Shutdown(drainCtx); err != nil {
		return err
	}
	// Phase 2: safe to close jobs once HTTP producers have stopped
	close(jobs)

	done := make(chan struct{})
	go func() { wg.Wait(); close(done) }()

	select {
	case <-done:
		return nil
	case <-drainCtx.Done():
		return drainCtx.Err()
	}
}

func main() {
	sigCtx, stop := signal.NotifyContext(context.Background(), syscall.SIGINT, syscall.SIGTERM)
	defer stop()

	jobs := make(chan string, 16)
	srv := &http.Server{Addr: ":0", ReadHeaderTimeout: 5 * time.Second}
	_, _ = sigCtx, jobs
	_ = srv
}`,
			walkthrough: [
				{ lines: "24-36", note: "`ListenAndServe` runs in a goroutine while `serve` waits on either a fatal bind error or `<-ctx.Done()`." },
				{ lines: "38-44", note: "Create a fresh `WithTimeout` from `context.Background()` and call `srv.Shutdown(drainCtx)` to finish active requests." },
				{ lines: "46-55", note: "After HTTP producers stop, `close(jobs)` and race `wg.Wait()` against `drainCtx.Done()` for bounded worker teardown." },
				{ lines: "59-61", note: "`signal.NotifyContext` binds `SIGINT`/`SIGTERM` cleanly to context cancellation." }
			]
		}
	},
	{
		id: "resilience-patterns",
		level: "Advanced",
		category: "Production Resilience",
		number: "16",
		title: "Singleflight, Rate Limiting & Circuit Breakers",
		tagline: "Eliminate thundering herds with `singleflight`, smooth traffic bursts via token buckets, and fail fast around unhealthy dependencies using circuit breakers.",
		explanation: [
			{
				heading: "Singleflight: Coalescing Thundering Herds",
				body: "When a popular cache entry expires, 500 simultaneous requests for the same key can stampede the database. A `Singleflight` group tracks in-flight keys: the first caller executes `fn()`, while duplicate callers wait on a shared `done` channel and receive the identical result."
			},
			{
				heading: "Token Bucket Rate Limiting",
				body: "A token bucket holds up to `burst` tokens and refills continuously at `rate` tokens per second. Each incoming request consumes 1 token; if the bucket is empty, the limiter immediately rejects (`429 Too Many Requests`) or waits—protecting downstream capacity from sudden spikes."
			},
			{
				heading: "Circuit Breaker State Machine",
				body: "Retrying a failing dependency under load amplifies outages. A circuit breaker tracks consecutive failures in **Closed** state; once failures cross a threshold, it trips to **Open** (failing fast without network calls). After a cooldown, it allows a probe in **Half-Open** before closing again."
			}
		],
		keyTakeaways: [
			"Singleflight deduplicates concurrent identical calls in flight (`Do(key, fn)`), cutting DB load from N to 1.",
			"Token buckets allow controlled bursts while enforcing a steady-state average rate.",
			"Circuit breakers fail fast during downstream outages so caller goroutines don't pile up waiting on timeouts.",
			"Layer them in order: Rate Limiter -> Singleflight -> Circuit Breaker -> Downstream Call."
		],
		visual: {
			type: "stepper",
			steps: [
				{
					label: "Singleflight",
					caption: "Concurrent callers for key `\"user:42\"` attach to one in-flight call so only 1 DB query executes.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Singleflight coalescing concurrent identical requests">
  <defs>
    <marker id="arr-c16-s1" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0ea5e9"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">1. Singleflight collapses N concurrent lookups for 1 key into 1 call</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Prevents cache-miss thundering herds from overloading DBs</text>

  <rect x="28" y="74" width="156" height="40" rx="8" fill="#0ea5e9" fill-opacity="0.14" stroke="#0ea5e9"/>
  <text x="106" y="99" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">Req 1 ("u:42")</text>
  <rect x="28" y="124" width="156" height="40" rx="8" fill="#64748b" fill-opacity="0.12" stroke="#64748b"/>
  <text x="106" y="149" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">Req 2 ("u:42")</text>
  <rect x="28" y="174" width="156" height="40" rx="8" fill="#64748b" fill-opacity="0.12" stroke="#64748b"/>
  <text x="106" y="199" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">Req 500 ("u:42")</text>

  <path d="M184,94 L268,128" fill="none" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c16-s1)"/>
  <path d="M184,144 L268,144" fill="none" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c16-s1)"/>
  <path d="M184,194 L268,160" fill="none" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c16-s1)"/>

  <rect x="280" y="84" width="204" height="122" rx="10" fill="#8b5cf6" fill-opacity="0.12" stroke="#8b5cf6" stroke-width="1.5"/>
  <rect x="296" y="96" width="116" height="22" rx="6" fill="#7c3aed"/>
  <text x="354" y="111" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">Flight["u:42"]</text>
  <text x="296" y="144" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">Leader: runs fn()</text>
  <text x="296" y="168" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor">Waiters block on wg</text>
  <text x="296" y="190" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.72">Share (val, err)</text>

  <line x1="484" y1="145" x2="526" y2="145" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c16-s1)"/>

  <rect x="536" y="102" width="116" height="86" rx="10" fill="#10b981" fill-opacity="0.14" stroke="#10b981" stroke-width="1.5"/>
  <text x="594" y="138" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="currentColor">1 DB Query</text>
  <text x="594" y="162" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">500x savings</text>

  <text x="340" y="252" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Once leader finishes, Flight["u:42"] is deleted from the map for future requests.</text>
</svg>`
				},
				{
					label: "Token Bucket",
					caption: "Tokens refill at steady rate `R` up to burst `B`; requests pass if `tokens >= 1` or fail fast with `429`.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Token bucket rate limiter allowing bursts up to capacity">
  <defs>
    <marker id="arr-c16-s2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#10b981"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">2. Token Bucket smooths traffic bursts at steady refill rate R</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">rate = 100 req/s, burst capacity = 4 tokens</text>

  <rect x="28" y="84" width="150" height="106" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
  <text x="103" y="114" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="currentColor">Refill Clock</text>
  <text x="103" y="140" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">+rate * elapsed</text>
  <text x="103" y="166" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">Capped at burst (4)</text>

  <line x1="178" y1="137" x2="224" y2="137" stroke="#10b981" stroke-width="2" marker-end="url(#arr-c16-s2)"/>

  <rect x="236" y="76" width="190" height="124" rx="10" fill="#10b981" fill-opacity="0.10" stroke="#10b981" stroke-width="1.5"/>
  <text x="331" y="100" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="currentColor">Bucket (3 / 4 tokens)</text>
  <rect x="252" y="114" width="34" height="58" rx="6" fill="#059669"/>
  <text x="269" y="148" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#ffffff">T</text>
  <rect x="293" y="114" width="34" height="58" rx="6" fill="#059669"/>
  <text x="310" y="148" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#ffffff">T</text>
  <rect x="334" y="114" width="34" height="58" rx="6" fill="#059669"/>
  <text x="351" y="148" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#ffffff">T</text>
  <rect x="375" y="114" width="34" height="58" rx="6" fill="#64748b" fill-opacity="0.10" stroke="#64748b" stroke-dasharray="3 3"/>

  <line x1="426" y1="116" x2="474" y2="104" stroke="#10b981" stroke-width="2" marker-end="url(#arr-c16-s2)"/>
  <line x1="426" y1="158" x2="474" y2="174" stroke="#10b981" stroke-width="2" marker-end="url(#arr-c16-s2)"/>

  <rect x="484" y="76" width="168" height="56" rx="8" fill="#10b981" fill-opacity="0.16" stroke="#10b981"/>
  <text x="568" y="100" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">tokens &gt;= 1: Allow</text>
  <text x="568" y="120" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">Consumes 1 token</text>

  <rect x="484" y="144" width="168" height="56" rx="8" fill="#f43f5e" fill-opacity="0.14" stroke="#f43f5e"/>
  <text x="568" y="168" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">tokens == 0: 429</text>
  <text x="568" y="188" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">Rejects excess spike</text>

  <text x="340" y="252" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Compute tokens lazily from (now - lastRefill) under a mutex—no background ticker needed.</text>
</svg>`
				},
				{
					label: "Circuit Breaker",
					caption: "Consecutive failures trip `CLOSED -> OPEN` (fail fast); after cooldown, `HALF-OPEN` probes once to recover.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Circuit breaker Closed Open Half-Open state machine">
  <defs>
    <marker id="arr-c16-s3" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#64748b"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">3. Circuit Breaker state machine protects failing dependencies</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Fail fast when OPEN instead of exhausting caller threads on timeouts</text>

  <rect x="28" y="92" width="168" height="96" rx="10" fill="#10b981" fill-opacity="0.14" stroke="#10b981" stroke-width="1.8"/>
  <rect x="44" y="104" width="84" height="22" rx="6" fill="#059669"/>
  <text x="86" y="119" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">CLOSED</text>
  <text x="44" y="150" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor">Normal traffic</text>
  <text x="44" y="172" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.75">fails &lt; threshold</text>

  <line x1="196" y1="140" x2="246" y2="140" stroke="#64748b" stroke-width="2" marker-end="url(#arr-c16-s3)"/>
  <text x="221" y="128" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" font-weight="700" fill="currentColor">trip</text>

  <rect x="256" y="92" width="168" height="96" rx="10" fill="#f43f5e" fill-opacity="0.14" stroke="#f43f5e" stroke-width="1.8"/>
  <rect x="272" y="104" width="76" height="22" rx="6" fill="#e11d48"/>
  <text x="310" y="119" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">OPEN</text>
  <text x="272" y="150" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="currentColor">Fail fast (0 calls)</text>
  <text x="272" y="172" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.75">Wait cooldown</text>

  <line x1="424" y1="140" x2="474" y2="140" stroke="#64748b" stroke-width="2" marker-end="url(#arr-c16-s3)"/>
  <text x="449" y="128" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" font-weight="700" fill="currentColor">timer</text>

  <rect x="484" y="92" width="168" height="96" rx="10" fill="#f59e0b" fill-opacity="0.14" stroke="#f59e0b" stroke-width="1.8"/>
  <rect x="500" y="104" width="102" height="22" rx="6" fill="#d97706"/>
  <text x="551" y="119" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">HALF-OPEN</text>
  <text x="500" y="150" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor">1 probe request</text>
  <text x="500" y="172" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.75">ok-&gt;CLOSED / err-&gt;OPEN</text>

  <path d="M568,188 C568,224 112,224 112,194" fill="none" stroke="#64748b" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#arr-c16-s3)"/>
  <text x="340" y="232" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" font-weight="600" fill="currentColor" opacity="0.75">Probe succeeds -&gt; reset to CLOSED</text>

  <text x="340" y="262" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Failing fast preserves your service's goroutines and memory during downstream brownouts.</text>
</svg>`
				},
				{
					label: "Layered Defense",
					caption: "Combining Rate Limiter -> Singleflight -> Circuit Breaker shields your backend from spikes, stamps, and outages.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Layered resilience pipeline before downstream dependency">
  <defs>
    <marker id="arr-c16-s4" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0ea5e9"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">4. Layered defense: Rate Limit -&gt; Singleflight -&gt; Circuit Breaker</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Each layer stops a different failure mode before touching the DB</text>

  <rect x="28" y="92" width="136" height="92" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
  <text x="96" y="124" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="700" fill="currentColor">1. Rate Limit</text>
  <text x="96" y="148" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">Shed excess load</text>
  <text x="96" y="168" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor">(429)</text>

  <line x1="164" y1="138" x2="196" y2="138" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c16-s4)"/>

  <rect x="206" y="92" width="144" height="92" rx="10" fill="#8b5cf6" fill-opacity="0.12" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="278" y="124" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="700" fill="currentColor">2. Singleflight</text>
  <text x="278" y="148" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">Dedup hot keys</text>
  <text x="278" y="168" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor">(N -&gt; 1)</text>

  <line x1="350" y1="138" x2="382" y2="138" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c16-s4)"/>

  <rect x="392" y="92" width="144" height="92" rx="10" fill="#f59e0b" fill-opacity="0.12" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="464" y="124" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="700" fill="currentColor">3. Breaker</text>
  <text x="464" y="148" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">Skip dead upstream</text>
  <text x="464" y="168" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor">(fail fast)</text>

  <line x1="536" y1="138" x2="566" y2="138" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c16-s4)"/>

  <rect x="576" y="92" width="76" height="92" rx="10" fill="#10b981" fill-opacity="0.14" stroke="#10b981" stroke-width="1.5"/>
  <text x="614" y="134" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="700" fill="currentColor">DB</text>
  <text x="614" y="156" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">Safe</text>

  <text x="340" y="246" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Pair with per-call context timeouts so even allowed calls cannot stall indefinitely.</text>
</svg>`
				}
			]
		},
		code: {
			filename: "resilience_patterns.go",
			source: `package main

import (
	"errors"
	"fmt"
	"sync"
	"time"
)

type flight struct {
	wg  sync.WaitGroup
	val string
	err error
}

type Singleflight struct {
	mu sync.Mutex
	m  map[string]*flight
}

func (g *Singleflight) Do(key string, fn func() (string, error)) (string, error) {
	g.mu.Lock()
	if g.m == nil {
		g.m = make(map[string]*flight)
	}
	if f, ok := g.m[key]; ok {
		g.mu.Unlock()
		f.wg.Wait()
		return f.val, f.err
	}
	f := &flight{}
	f.wg.Add(1)
	g.m[key] = f
	g.mu.Unlock()

	f.val, f.err = fn()
	f.wg.Done()

	g.mu.Lock()
	delete(g.m, key)
	g.mu.Unlock()
	return f.val, f.err
}

type Breaker struct {
	mu       sync.Mutex
	failures int
	openTill time.Time
}

func (b *Breaker) Call(fn func() error) error {
	b.mu.Lock()
	if time.Now().Before(b.openTill) {
		b.mu.Unlock()
		return errors.New("circuit open: failing fast")
	}
	b.mu.Unlock()

	err := fn()
	b.mu.Lock()
	defer b.mu.Unlock()
	if err != nil {
		b.failures++
		if b.failures >= 3 {
			b.openTill = time.Now().Add(2 * time.Second)
		}
		return err
	}
	b.failures = 0
	return nil
}

func main() {
	var sf Singleflight
	res, _ := sf.Do("user:42", func() (string, error) { return "Alice", nil })

	var cb Breaker
	_ = cb.Call(func() error { return errors.New("db down") })
	fmt.Println("singleflight:", res, "breaker failures:", cb.failures)
}`,
			walkthrough: [
				{ lines: "21-30", note: "Waiter path: if `key` is already in flight, release the map mutex and wait on `f.wg.Wait()` for the shared result." },
				{ lines: "31-42", note: "Leader path: registers `f`, executes `fn()` once, wakes all waiters via `f.wg.Done()`, and cleans up `g.m[key]`." },
				{ lines: "51-71", note: "`Breaker.Call` rejects immediately while `openTill` is in the future, and trips open after 3 consecutive errors." }
			]
		}
	}
];
