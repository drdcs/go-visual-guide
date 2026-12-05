window.GO_CONCEPTS = (window.GO_CONCEPTS || []).concat([
	{
		id: "pro-functional-options",
		level: "Pro",
		category: "Pro Idioms",
		number: "17",
		title: "Functional Options Pattern (WithTimeout, WithRetries, WithLogger)",
		tagline: "Build extensible, self-validating constructors with safe defaults and zero breaking signature changes.",
		explanation: [
			{
				heading: "The Real-World Problem: Config Structs & Telescoping Constructors",
				body: "Imagine building an API client. Version 1 only needs `baseURL`. Version 2 adds a timeout, retries, and a logger. Adding parameters to `NewClient(url, timeout, retries, logger)` breaks every caller, while passing a `Config{Retries: 0}` struct makes it ambiguous whether the caller wanted zero retries or simply left the field unset."
			},
			{
				heading: "How Pro Go Devs Structure It: `Option func(*Client) error`",
				body: "Define `type Option func(*Client) error` and accept `opts ...Option` after the required `baseURL`. Inside `NewClient`, construct the client with safe, production-ready defaults (such as `2 * time.Second` timeout and an `io.Discard` logger), then loop through `opts`—ignoring `nil` entries and returning immediately if an option fails validation."
			},
			{
				heading: "Why Returning `error` from `Option` Pays Off",
				body: "Validating inputs inside `WithTimeout` or `WithRetries` keeps invariants enforced at construction time rather than failing mid-request in production. Because `Client` fields stay unexported, callers cannot accidentally mutate shared configuration after `NewClient` succeeds."
			}
		],
		keyTakeaways: [
			"Keep required parameters (`baseURL`) positional and optional settings in `opts ...Option`.",
			"Always initialize safe defaults before running the `opts` loop so zero-arg calls work out of the box.",
			"Make `Option` return `error` (`func(*Client) error`) to reject negative timeouts or out-of-range retries at startup.",
			"Skip `nil` options defensively so callers can conditionally build `[]Option` slices cleanly."
		],
		visual: {
			type: "stepper",
			steps: [
				{
					label: "Config Pain",
					caption: "Positional parameters break callers on every new field, and raw `Config{}` structs blur unset vs explicit `0`.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Telescoping constructor vs ambiguous Config zero values">
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">1. Why positional args and raw Config structs break down</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Adding one field shouldn't break 40 call sites</text>

  <rect x="28" y="76" width="298" height="142" rx="10" fill="#f43f5e" fill-opacity="0.10" stroke="#f43f5e" stroke-width="1.5"/>
  <rect x="44" y="90" width="152" height="22" rx="6" fill="#e11d48"/>
  <text x="120" y="105" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">Telescoping Args</text>
  <text x="44" y="138" font-family="ui-monospace, monospace" font-size="12" font-weight="600" fill="currentColor">NewClient(url, 2*time.Second,</text>
  <text x="44" y="158" font-family="ui-monospace, monospace" font-size="12" font-weight="600" fill="currentColor">  2, nil, true, "v2")</text>
  <text x="44" y="192" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.78">Every new option breaks old callers</text>

  <rect x="354" y="76" width="298" height="142" rx="10" fill="#f59e0b" fill-opacity="0.10" stroke="#f59e0b" stroke-width="1.5"/>
  <rect x="370" y="90" width="166" height="22" rx="6" fill="#d97706"/>
  <text x="453" y="105" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">Ambiguous Zero Value</text>
  <text x="370" y="138" font-family="ui-monospace, monospace" font-size="12" font-weight="600" fill="currentColor">Config{Retries: 0}</text>
  <text x="370" y="164" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.82">Did caller omit Retries,</text>
  <text x="370" y="184" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.82">or explicitly ask for 0 retries?</text>

  <text x="340" y="254" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Functional options separate required args from explicit, self-documenting overrides.</text>
</svg>`
				},
				{
					label: "Safe Defaults",
					caption: "`NewClient(baseURL)` starts with deterministic production defaults before running any optional closures.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="NewClient initializes safe default values">
  <defs>
    <marker id="arr-c17-s2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0ea5e9"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">2. Initialize safe defaults inside NewClient first</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">NewClient("https://api.example.com") works with 0 options</text>

  <rect x="28" y="84" width="228" height="122" rx="10" fill="#64748b" fill-opacity="0.10" stroke="#64748b" stroke-opacity="0.4"/>
  <rect x="44" y="98" width="112" height="22" rx="6" fill="#475569"/>
  <text x="100" y="113" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">Caller Input</text>
  <text x="44" y="148" font-family="ui-monospace, monospace" font-size="12.5" font-weight="600" fill="currentColor">baseURL: "https://..."</text>
  <text x="44" y="174" font-family="ui-monospace, monospace" font-size="12.5" fill="currentColor" opacity="0.75">opts:    []Option{}</text>

  <line x1="256" y1="145" x2="328" y2="145" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c17-s2)"/>
  <text x="292" y="133" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" font-weight="600" fill="currentColor" opacity="0.8">defaults</text>

  <rect x="340" y="76" width="312" height="140" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
  <rect x="356" y="90" width="136" height="22" rx="6" fill="#0284c7"/>
  <text x="424" y="105" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">*Client (Ready)</text>
  <text x="356" y="136" font-family="ui-monospace, monospace" font-size="12.5" fill="currentColor">timeout: 2 * time.Second</text>
  <text x="356" y="160" font-family="ui-monospace, monospace" font-size="12.5" fill="currentColor">retries: 2</text>
  <text x="356" y="184" font-family="ui-monospace, monospace" font-size="12.5" fill="currentColor">logger:  io.Discard handler</text>

  <text x="340" y="254" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Safe non-nil defaults prevent nil-pointer panics even when callers pass zero options.</text>
</svg>`
				},
				{
					label: "Apply Options",
					caption: "Each `With*` helper returns an `Option` closure that mutates `*Client` sequentially in `NewClient`.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Applying functional option closures in order">
  <defs>
    <marker id="arr-c17-s3" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#10b981"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">3. Apply variadic opts ...Option in order onto *Client</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">for _, opt := range opts { err := opt(c) }</text>

  <rect x="28" y="88" width="136" height="96" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
  <text x="96" y="116" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">Defaults</text>
  <text x="96" y="140" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.8">timeout: 2s</text>
  <text x="96" y="160" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.8">retries: 2</text>

  <line x1="164" y1="136" x2="196" y2="136" stroke="#10b981" stroke-width="2" marker-end="url(#arr-c17-s3)"/>

  <rect x="206" y="88" width="136" height="96" rx="10" fill="#8b5cf6" fill-opacity="0.12" stroke="#8b5cf6" stroke-width="1.5"/>
  <rect x="220" y="100" width="108" height="22" rx="6" fill="#7c3aed"/>
  <text x="274" y="115" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="#ffffff">WithTimeout</text>
  <text x="274" y="148" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="600" fill="currentColor">timeout = 5s</text>
  <text x="274" y="168" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.72">returns nil</text>

  <line x1="342" y1="136" x2="374" y2="136" stroke="#10b981" stroke-width="2" marker-end="url(#arr-c17-s3)"/>

  <rect x="384" y="88" width="136" height="96" rx="10" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <rect x="398" y="100" width="108" height="22" rx="6" fill="#059669"/>
  <text x="452" y="115" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="#ffffff">WithRetries</text>
  <text x="452" y="148" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="600" fill="currentColor">retries = 4</text>
  <text x="452" y="168" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.72">returns nil</text>

  <line x1="520" y1="136" x2="552" y2="136" stroke="#10b981" stroke-width="2" marker-end="url(#arr-c17-s3)"/>

  <rect x="562" y="88" width="90" height="96" rx="10" fill="#10b981" fill-opacity="0.16" stroke="#10b981" stroke-width="1.8"/>
  <text x="607" y="130" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">*Client</text>
  <text x="607" y="152" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.8">Validated</text>

  <text x="340" y="246" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Adding WithUserAgent later is 100% backwards-compatible with every existing caller.</text>
</svg>`
				},
				{
					label: "Fail-Fast Check",
					caption: "Invalid options like `WithRetries(-1)` fail inside `NewClient`, returning a wrapped error and `nil` client.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Option validation rejects invalid retries at construction">
  <defs>
    <marker id="arr-c17-s4" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#f43f5e"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">4. Validate invariants inside Option closures before use</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Catch bad config at startup, never mid-request</text>

  <rect x="28" y="88" width="206" height="96" rx="10" fill="#64748b" fill-opacity="0.10" stroke="#64748b" stroke-opacity="0.4"/>
  <text x="131" y="122" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">WithRetries(-1)</text>
  <text x="131" y="148" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.75">n &lt; 0 || n &gt; 10</text>
  <text x="131" y="168" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.72">fails range check</text>

  <line x1="234" y1="136" x2="288" y2="136" stroke="#f43f5e" stroke-width="2" marker-end="url(#arr-c17-s4)"/>
  <text x="261" y="124" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" font-weight="700" fill="currentColor">err</text>

  <rect x="298" y="88" width="354" height="96" rx="10" fill="#f43f5e" fill-opacity="0.12" stroke="#f43f5e" stroke-width="1.6"/>
  <rect x="316" y="102" width="144" height="22" rx="6" fill="#e11d48"/>
  <text x="388" y="117" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">NewClient Aborts</text>
  <text x="316" y="148" font-family="ui-monospace, monospace" font-size="12" font-weight="600" fill="currentColor">return nil, fmt.Errorf("apply option: %w", err)</text>
  <text x="316" y="170" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">Callers never receive a half-configured *Client</text>

  <text x="340" y="246" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Unexported struct fields guarantee invariants hold for the entire lifetime of *Client.</text>
</svg>`
				}
			]
		},
		code: {
			filename: "functional_options.go",
			source: `package main

import (
	"errors"
	"fmt"
	"io"
	"log/slog"
	"os"
	"time"
)

type Client struct {
	baseURL string
	timeout time.Duration
	retries int
	logger  *slog.Logger
}

type Option func(*Client) error

func WithTimeout(d time.Duration) Option {
	return func(c *Client) error {
		if d <= 0 {
			return errors.New("timeout must be positive")
		}
		c.timeout = d
		return nil
	}
}

func WithRetries(n int) Option {
	return func(c *Client) error {
		if n < 0 || n > 10 {
			return fmt.Errorf("retries %d out of range [0..10]", n)
		}
		c.retries = n
		return nil
	}
}

func WithLogger(l *slog.Logger) Option {
	return func(c *Client) error {
		if l == nil {
			return errors.New("logger cannot be nil")
		}
		c.logger = l
		return nil
	}
}

func NewClient(baseURL string, opts ...Option) (*Client, error) {
	if baseURL == "" {
		return nil, errors.New("baseURL is required")
	}
	c := &Client{
		baseURL: baseURL,
		timeout: 2 * time.Second,
		retries: 2,
		logger:  slog.New(slog.NewTextHandler(io.Discard, nil)),
	}
	for _, opt := range opts {
		if opt == nil {
			continue
		}
		if err := opt(c); err != nil {
			return nil, fmt.Errorf("apply option: %w", err)
		}
	}
	return c, nil
}

func main() {
	def, err := NewClient("https://api.example.com")
	if err != nil {
		fmt.Println("unexpected:", err)
		return
	}
	fmt.Printf("default: url=%s timeout=%s retries=%d\\n", def.baseURL, def.timeout, def.retries)

	noTime := func(_ []string, a slog.Attr) slog.Attr {
		if a.Key == slog.TimeKey {
			return slog.Attr{}
		}
		return a
	}
	logger := slog.New(slog.NewTextHandler(os.Stdout, &slog.HandlerOptions{ReplaceAttr: noTime}))

	prod, err := NewClient(
		"https://api.example.com",
		WithTimeout(5*time.Second),
		WithRetries(4),
		WithLogger(logger),
	)
	if err != nil {
		fmt.Println("unexpected:", err)
		return
	}
	prod.logger.Info("client configured", "timeout", prod.timeout, "retries", prod.retries)

	if _, err := NewClient("https://api.example.com", WithRetries(-1)); err != nil {
		fmt.Println("rejected:", err)
	}
}`,
			expectedOutput: `default: url=https://api.example.com timeout=2s retries=2
level=INFO msg="client configured" timeout=5s retries=4
rejected: apply option: retries -1 out of range [0..10]
`,
			walkthrough: [
				{ lines: "12-19", note: "`Client` keeps fields unexported so invariants hold after construction; `Option` returns `error` for validation." },
				{ lines: "21-49", note: "`WithTimeout`, `WithRetries`, and `WithLogger` validate inputs inside their closures before mutating `c`." },
				{ lines: "51-70", note: "`NewClient` sets safe defaults (`2s`, `2` retries, `io.Discard` logger), skips `nil` options, and wraps any option error." },
				{ lines: "72-103", note: "`main` verifies zero-option defaults, customized `slog` wiring, and rejection of `WithRetries(-1)`." }
			]
		}
	},
	{
		id: "pro-io-streaming",
		level: "Pro",
		category: "Pro Idioms",
		number: "18",
		title: "Composable io.Reader / io.Pipe / bufio.Scanner Streaming Pipeline",
		tagline: "Process arbitrarily large payloads in constant memory by composing streaming readers with backpressure.",
		explanation: [
			{
				heading: "The Real-World Problem: `io.ReadAll` Causes OOM Spikes",
				body: "Calling `io.ReadAll` on a 2 GB log dump or HTTP upload allocates the entire payload on the heap at once. Under concurrent traffic, a handful of large streams will exhaust container memory and trigger an OOM kill."
			},
			{
				heading: "How Pro Go Devs Structure It: Pull-Based `io.Reader` Pipelines",
				body: "Instead of passing `[]byte` slices between functions, wrap an `io.Reader` inside another `io.Reader` (such as `upperReader` and `io.LimitReader`). When a producer generates data dynamically, connect it to the consumer with `io.Pipe()`: writes to `PipeWriter` block until `PipeReader` consumes them, providing automatic backpressure with zero intermediate buffering."
			},
			{
				heading: "Line-by-Line Scanning & Error Discipline",
				body: "Feed the final composed reader into `bufio.NewScanner(pipeline)`. Each `scanner.Scan()` pulls just enough bytes to emit one line, and checking `scanner.Err()` after the loop catches upstream I/O or pipe errors cleanly—while `pw.CloseWithError(writeErr)` propagates producer failures to the reader."
			}
		],
		keyTakeaways: [
			"Avoid `io.ReadAll` on unbounded inputs; stream chunk-by-chunk with `io.Reader` and `bufio.Scanner`.",
			"`io.Pipe()` connects a writer goroutine and reader with synchronous backpressure and zero queue bloat.",
			"Wrap `io.LimitReader(r, maxBytes)` around untrusted streams to cap total bytes read.",
			"Always check `scanner.Err()` after `for scanner.Scan()` and close `PipeWriter` with `CloseWithError`."
		],
		visual: {
			type: "stepper",
			steps: [
				{
					label: "OOM vs Stream",
					caption: "`io.ReadAll` buffers the entire payload in heap RAM, while `io.Reader` reuses a tiny fixed buffer.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="io.ReadAll OOM vs constant-memory io.Reader streaming">
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">1. Avoid buffering gigabytes on the heap with io.ReadAll</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Streaming keeps memory O(chunk) regardless of payload size</text>

  <rect x="28" y="76" width="298" height="142" rx="10" fill="#f43f5e" fill-opacity="0.10" stroke="#f43f5e" stroke-width="1.5"/>
  <rect x="44" y="90" width="146" height="22" rx="6" fill="#e11d48"/>
  <text x="117" y="105" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">io.ReadAll(body)</text>
  <rect x="44" y="128" width="266" height="44" rx="8" fill="#f43f5e" fill-opacity="0.18" stroke="#f43f5e" stroke-dasharray="4 3"/>
  <text x="177" y="155" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">2 GB []byte in Heap -> OOM!</text>
  <text x="44" y="198" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.78">Allocates and copies entire stream</text>

  <rect x="354" y="76" width="298" height="142" rx="10" fill="#10b981" fill-opacity="0.10" stroke="#10b981" stroke-width="1.5"/>
  <rect x="370" y="90" width="154" height="22" rx="6" fill="#059669"/>
  <text x="447" y="105" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">io.Reader Stream</text>
  <rect x="370" y="128" width="124" height="44" rx="8" fill="#10b981" fill-opacity="0.18" stroke="#10b981"/>
  <text x="432" y="155" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">4 KB buf</text>
  <text x="510" y="148" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="600" fill="currentColor">Reused every</text>
  <text x="510" y="166" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.8">Read(p)</text>
  <text x="370" y="198" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.78">Constant O(1) memory footprint</text>

  <text x="340" y="254" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Every stage pulls only the bytes it can process right now.</text>
</svg>`
				},
				{
					label: "io.Pipe Link",
					caption: "Producer writes to `pw` and blocks until the consumer reads from `pr`, enforcing automatic backpressure.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="io.Pipe synchronous handoff between producer and consumer">
  <defs>
    <marker id="arr-c18-s2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0ea5e9"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">2. io.Pipe() couples producer &amp; consumer with backpressure</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">pr, pw := io.Pipe()  // synchronous, zero internal buffer</text>

  <rect x="28" y="84" width="188" height="108" rx="10" fill="#8b5cf6" fill-opacity="0.12" stroke="#8b5cf6" stroke-width="1.5"/>
  <rect x="44" y="98" width="124" height="22" rx="6" fill="#7c3aed"/>
  <text x="106" y="113" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">Goroutine (pw)</text>
  <text x="44" y="144" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">fmt.Fprintln(pw, ...)</text>
  <text x="44" y="168" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.75">pw.CloseWithError(err)</text>

  <line x1="216" y1="138" x2="278" y2="138" stroke="#0ea5e9" stroke-width="2.2" marker-end="url(#arr-c18-s2)"/>
  <text x="247" y="126" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" font-weight="600" fill="currentColor">blocks</text>

  <rect x="288" y="96" width="114" height="84" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
  <text x="345" y="132" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">io.Pipe</text>
  <text x="345" y="156" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.78">Direct copy</text>

  <line x1="402" y1="138" x2="464" y2="138" stroke="#0ea5e9" stroke-width="2.2" marker-end="url(#arr-c18-s2)"/>
  <text x="433" y="126" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" font-weight="600" fill="currentColor">Read(p)</text>

  <rect x="474" y="84" width="178" height="108" rx="10" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <rect x="490" y="98" width="120" height="22" rx="6" fill="#059669"/>
  <text x="550" y="113" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">Consumer (pr)</text>
  <text x="490" y="144" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">Reads chunks</text>
  <text x="490" y="168" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">Receives io.EOF at end</text>

  <text x="340" y="246" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Fast producers automatically slow down to match the consumer—no OOM queues.</text>
</svg>`
				},
				{
					label: "Wrap Readers",
					caption: "Custom `upperReader` and `io.LimitReader` decorate `pr` without allocating extra copies of the stream.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Composable io.Reader wrappers PipeReader upperReader LimitReader">
  <defs>
    <marker id="arr-c18-s3" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#10b981"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">3. Decorate streams by wrapping io.Reader inside io.Reader</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">pipeline := io.LimitReader(&amp;upperReader{src: pr}, 4096)</text>

  <rect x="28" y="88" width="168" height="96" rx="10" fill="#64748b" fill-opacity="0.10" stroke="#64748b" stroke-opacity="0.4"/>
  <text x="112" y="122" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">PipeReader (pr)</text>
  <text x="112" y="148" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.75">"error: db timeout"</text>
  <text x="112" y="168" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.7">raw bytes</text>

  <line x1="196" y1="136" x2="236" y2="136" stroke="#10b981" stroke-width="2" marker-end="url(#arr-c18-s3)"/>

  <rect x="246" y="88" width="186" height="96" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
  <rect x="262" y="100" width="118" height="22" rx="6" fill="#0284c7"/>
  <text x="321" y="115" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="#ffffff">upperReader</text>
  <text x="339" y="146" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" font-weight="600" fill="currentColor">"ERROR: DB TIMEOUT"</text>
  <text x="339" y="168" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">in-place byte transform</text>

  <line x1="432" y1="136" x2="472" y2="136" stroke="#10b981" stroke-width="2" marker-end="url(#arr-c18-s3)"/>

  <rect x="482" y="88" width="170" height="96" rx="10" fill="#f59e0b" fill-opacity="0.12" stroke="#f59e0b" stroke-width="1.5"/>
  <rect x="498" y="100" width="134" height="22" rx="6" fill="#d97706"/>
  <text x="565" y="115" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="#ffffff">io.LimitReader</text>
  <text x="567" y="146" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" font-weight="600" fill="currentColor">max 4096 bytes</text>
  <text x="567" y="168" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">caps untrusted input</text>

  <text x="340" y="246" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Every wrapper satisfies io.Reader, so you can plug in gzip, hashing, or encryption anywhere.</text>
</svg>`
				},
				{
					label: "Scan & Check Err",
					caption: "`bufio.Scanner` emits one line per `Scan()` call; checking `scanner.Err()` catches mid-stream failures.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="bufio.Scanner filtering lines and checking Err">
  <defs>
    <marker id="arr-c18-s4" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0ea5e9"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">4. Stream lines with bufio.Scanner and check scanner.Err()</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">for scanner.Scan() { ... }  if err := scanner.Err(); err != nil { ... }</text>

  <rect x="28" y="84" width="210" height="114" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
  <rect x="44" y="98" width="136" height="22" rx="6" fill="#0284c7"/>
  <text x="112" y="113" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">bufio.Scanner</text>
  <text x="44" y="146" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">Scan() -&gt; line 1..4</text>
  <text x="44" y="170" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">Splits on '\\n' lazily</text>

  <line x1="238" y1="141" x2="290" y2="141" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c18-s4)"/>

  <rect x="300" y="76" width="352" height="58" rx="10" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <text x="318" y="101" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">ERROR: lines -&gt; alert (2 matched)</text>
  <text x="318" y="121" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">INFO: lines discarded immediately without retaining</text>

  <rect x="300" y="148" width="352" height="58" rx="10" fill="#8b5cf6" fill-opacity="0.12" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="318" y="173" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">After loop: check scanner.Err()</text>
  <text x="318" y="193" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">Distinguishes clean EOF from pipe/read errors</text>

  <text x="340" y="252" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">scanner.Scan() returns false on both EOF and errors—never skip scanner.Err().</text>
</svg>`
				}
			]
		},
		code: {
			filename: "io_streaming.go",
			source: `package main

import (
	"bufio"
	"fmt"
	"io"
	"strings"
)

// upperReader wraps an upstream io.Reader and uppercases ASCII bytes on the fly
// without loading the full stream into memory.
type upperReader struct {
	src io.Reader
}

func (u *upperReader) Read(p []byte) (int, error) {
	n, err := u.src.Read(p)
	for i := 0; i < n; i++ {
		if p[i] >= 'a' && p[i] <= 'z' {
			p[i] -= 'a' - 'A'
		}
	}
	return n, err
}

func main() {
	rawLogs := []string{
		"info: boot complete",
		"error: db timeout on shard-2",
		"info: healthcheck ok",
		"error: cache miss spike",
	}

	pr, pw := io.Pipe()

	// Producer goroutine streams records into the pipe with backpressure.
	go func() {
		var writeErr error
		for _, line := range rawLogs {
			if _, err := fmt.Fprintln(pw, line); err != nil {
				writeErr = err
				break
			}
		}
		_ = pw.CloseWithError(writeErr)
	}()

	// Compose a bounded, transforming Reader pipeline: PipeReader -> upperReader -> LimitReader.
	pipeline := io.LimitReader(&upperReader{src: pr}, 4096)

	scanner := bufio.NewScanner(pipeline)
	totalLines, errorLines := 0, 0
	for scanner.Scan() {
		totalLines++
		line := scanner.Text()
		if strings.HasPrefix(line, "ERROR:") {
			errorLines++
			fmt.Println("alert ->", line)
		}
	}
	if err := scanner.Err(); err != nil {
		fmt.Println("scan error:", err)
		return
	}
	fmt.Printf("streamed=%d errors=%d\\n", totalLines, errorLines)
}`,
			expectedOutput: `alert -> ERROR: DB TIMEOUT ON SHARD-2
alert -> ERROR: CACHE MISS SPIKE
streamed=4 errors=2
`,
			walkthrough: [
				{ lines: "12-24", note: "`upperReader` implements `io.Reader`, transforming bytes in-place inside `p` during each `Read` call." },
				{ lines: "34-46", note: "`io.Pipe()` links the producer goroutine to `pr`; `pw.CloseWithError` signals clean EOF or write failure." },
				{ lines: "48-50", note: "Composing `&upperReader{src: pr}` inside `io.LimitReader(..., 4096)` transforms and caps the stream with zero extra buffers." },
				{ lines: "51-65", note: "`bufio.Scanner` filters `ERROR:` lines in O(line) memory and verifies `scanner.Err()` after the loop." }
			]
		}
	},
	{
		id: "pro-http-client-retries",
		level: "Pro",
		category: "Pro Services",
		number: "19",
		title: "Resilient HTTP Client with Retries, Backoff & Context",
		tagline: "Never use http.DefaultClient in production—bound timeouts, classify status codes, and respect ctx.Done() during backoff.",
		explanation: [
			{
				heading: "The Real-World Problem: `http.Get` Hangs & Naive Retries",
				body: "Using `http.Get` relies on `http.DefaultClient`, which has zero timeout by default—one hung upstream socket can exhaust all your goroutines. Worse, retrying `400 Bad Request` wastes load, and sleeping with `time.Sleep` ignores request cancellation."
			},
			{
				heading: "How Pro Go Devs Structure It: Dedicated Client, Drain & Classify",
				body: "Create a dedicated `*http.Client{Timeout: ...}` and build every attempt with `http.NewRequestWithContext`. Always drain (`io.Copy(io.Discard, resp.Body)`) and close `resp.Body` so Go's HTTP transport can reuse keep-alive TCP connections. Retry only transient transport errors, `429`, and `5xx`; fail fast on non-429 `4xx`."
			},
			{
				heading: "Context-Aware Exponential Backoff",
				body: "Before retrying, compute exponential backoff (`baseDelay << (attempt - 1)` in real services paired with random jitter) and wait inside a `select` on `timer.C` and `ctx.Done()`. If the caller cancels or hits its deadline, stop the timer immediately and return `ctx.Err()`."
			}
		],
		keyTakeaways: [
			"Always configure an explicit `http.Client{Timeout: ...}` instead of `http.DefaultClient`.",
			"Drain and close `resp.Body` on every attempt so keep-alive connections return to the pool.",
			"Retry `429` and `5xx` (transient), but fail immediately on `400`/`401`/`404` (permanent client errors).",
			"Use `time.NewTimer` + `select { case <-ctx.Done(): ... case <-timer.C: }` instead of `time.Sleep`."
		],
		visual: {
			type: "stepper",
			steps: [
				{
					label: "Timeout & Context",
					caption: "Dedicated `http.Client{Timeout: 500ms}` and `http.NewRequestWithContext` bound every network attempt.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Dedicated http.Client with timeout and request context">
  <defs>
    <marker id="arr-c19-s1" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0ea5e9"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">1. Bound every call with http.Client.Timeout &amp; Request Context</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">http.DefaultClient has Timeout: 0 (waits forever)</text>

  <rect x="28" y="82" width="278" height="118" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
  <rect x="44" y="96" width="166" height="22" rx="6" fill="#0284c7"/>
  <text x="127" y="111" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">ResilientClient</text>
  <text x="44" y="142" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">http.Client{Timeout: 500ms}</text>
  <text x="44" y="166" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">maxRetries: 3, baseDelay: 5ms</text>
  <text x="44" y="186" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.72">Per-attempt + overall ctx cap</text>

  <line x1="306" y1="141" x2="366" y2="141" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c19-s1)"/>

  <rect x="376" y="82" width="276" height="118" rx="10" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <rect x="392" y="96" width="194" height="22" rx="6" fill="#059669"/>
  <text x="489" y="111" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="#ffffff">NewRequestWithContext</text>
  <text x="392" y="142" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">ctx: 1s overall deadline</text>
  <text x="392" y="166" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.8">Cancels in-flight socket</text>
  <text x="392" y="186" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.8">if caller disconnects</text>

  <text x="340" y="248" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Never ship http.Get() in a server—always own a configured *http.Client.</text>
</svg>`
				},
				{
					label: "Drain & Classify",
					caption: "Every response drains and closes `resp.Body`, then routes `2xx`, `429`/`5xx`, and `4xx` differently.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Drain resp.Body and classify HTTP status codes">
  <defs>
    <marker id="arr-c19-s2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#64748b"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">2. Drain &amp; close resp.Body, then classify response status</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Draining keeps TCP keep-alive connections reusable across retries</text>

  <rect x="28" y="84" width="174" height="114" rx="10" fill="#64748b" fill-opacity="0.10" stroke="#64748b" stroke-opacity="0.4"/>
  <text x="115" y="114" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">resp, err := Do()</text>
  <text x="115" y="140" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.8">io.Copy(Discard, Body)</text>
  <text x="115" y="162" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.8">resp.Body.Close()</text>

  <line x1="202" y1="106" x2="256" y2="92" stroke="#64748b" stroke-width="1.8" marker-end="url(#arr-c19-s2)"/>
  <line x1="202" y1="141" x2="256" y2="141" stroke="#64748b" stroke-width="1.8" marker-end="url(#arr-c19-s2)"/>
  <line x1="202" y1="176" x2="256" y2="190" stroke="#64748b" stroke-width="1.8" marker-end="url(#arr-c19-s2)"/>

  <rect x="266" y="70" width="386" height="44" rx="8" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <rect x="280" y="81" width="66" height="22" rx="6" fill="#059669"/>
  <text x="313" y="96" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">200-299</text>
  <text x="360" y="96" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="currentColor">Success: return body immediately</text>

  <rect x="266" y="122" width="386" height="44" rx="8" fill="#f59e0b" fill-opacity="0.12" stroke="#f59e0b" stroke-width="1.5"/>
  <rect x="280" y="133" width="84" height="22" rx="6" fill="#d97706"/>
  <text x="322" y="148" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">429 / 5xx</text>
  <text x="378" y="148" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="currentColor">Transient: continue with backoff</text>

  <rect x="266" y="174" width="386" height="44" rx="8" fill="#f43f5e" fill-opacity="0.12" stroke="#f43f5e" stroke-width="1.5"/>
  <rect x="280" y="185" width="76" height="22" rx="6" fill="#e11d48"/>
  <text x="318" y="200" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">Other 4xx</text>
  <text x="370" y="200" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="currentColor">Permanent error: fail fast (0 retries)</text>

  <text x="340" y="254" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Retrying 400 Bad Request wastes upstream capacity and delays the error response.</text>
</svg>`
				},
				{
					label: "Backoff Schedule",
					caption: "Transient `503` responses double the delay (`5ms -> 10ms`) before succeeding on attempt 3.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Exponential backoff across 503 retries to 200 OK">
  <defs>
    <marker id="arr-c19-s3" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0ea5e9"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">3. Exponential backoff gives overloaded upstreams room to recover</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">backoff := c.baseDelay &lt;&lt; (attempt - 1)</text>

  <rect x="28" y="88" width="154" height="96" rx="10" fill="#f43f5e" fill-opacity="0.12" stroke="#f43f5e" stroke-width="1.5"/>
  <rect x="44" y="100" width="90" height="22" rx="6" fill="#e11d48"/>
  <text x="89" y="115" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">Attempt 1</text>
  <text x="105" y="148" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">503 Busy</text>
  <text x="105" y="168" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">wait 5ms</text>

  <line x1="182" y1="136" x2="236" y2="136" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c19-s3)"/>
  <text x="209" y="124" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="currentColor">5ms</text>

  <rect x="246" y="88" width="154" height="96" rx="10" fill="#f59e0b" fill-opacity="0.12" stroke="#f59e0b" stroke-width="1.5"/>
  <rect x="262" y="100" width="90" height="22" rx="6" fill="#d97706"/>
  <text x="307" y="115" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">Attempt 2</text>
  <text x="323" y="148" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">503 Busy</text>
  <text x="323" y="168" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">wait 10ms</text>

  <line x1="400" y1="136" x2="454" y2="136" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c19-s3)"/>
  <text x="427" y="124" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="currentColor">10ms</text>

  <rect x="464" y="88" width="188" height="96" rx="10" fill="#10b981" fill-opacity="0.14" stroke="#10b981" stroke-width="1.8"/>
  <rect x="480" y="100" width="90" height="22" rx="6" fill="#059669"/>
  <text x="525" y="115" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">Attempt 3</text>
  <text x="558" y="148" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">200 OK</text>
  <text x="558" y="168" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.75">{"status":"ok"}</text>

  <text x="340" y="246" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">In multi-tenant fleets, add random jitter to backoff so clients don't retry in lockstep.</text>
</svg>`
				},
				{
					label: "Context Abort",
					caption: "`select` on `timer.C` and `ctx.Done()` exits immediately if the caller's deadline expires during backoff.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Context cancellation interrupts backoff timer immediately">
  <defs>
    <marker id="arr-c19-s4-ok" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#10b981"/>
    </marker>
    <marker id="arr-c19-s4-stop" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#f43f5e"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">4. Select on ctx.Done() so retries never outlive the caller</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Never use time.Sleep(backoff) inside a context-aware call</text>

  <rect x="28" y="84" width="214" height="114" rx="10" fill="#8b5cf6" fill-opacity="0.12" stroke="#8b5cf6" stroke-width="1.5"/>
  <rect x="44" y="98" width="112" height="22" rx="6" fill="#7c3aed"/>
  <text x="100" y="113" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">select { ... }</text>
  <text x="44" y="144" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">timer := time.NewTimer</text>
  <text x="44" y="168" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.75">Races backoff vs ctx</text>

  <line x1="242" y1="118" x2="310" y2="104" stroke="#10b981" stroke-width="2" marker-end="url(#arr-c19-s4-ok)"/>
  <line x1="242" y1="164" x2="310" y2="178" stroke="#f43f5e" stroke-width="2" marker-end="url(#arr-c19-s4-stop)"/>

  <rect x="320" y="76" width="332" height="58" rx="10" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <text x="338" y="101" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">case &lt;-timer.C:</text>
  <text x="338" y="121" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.78">Backoff finished; run next HTTP attempt</text>

  <rect x="320" y="148" width="332" height="58" rx="10" fill="#f43f5e" fill-opacity="0.12" stroke="#f43f5e" stroke-width="1.5"/>
  <text x="338" y="173" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">case &lt;-ctx.Done():</text>
  <text x="338" y="193" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.78">timer.Stop() &amp; return ctx.Err() immediately</text>

  <text x="340" y="252" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Calling timer.Stop() on cancellation avoids leaking a pending timer until it fires.</text>
</svg>`
				}
			]
		},
		code: {
			filename: "http_retries.go",
			source: `package main

import (
	"context"
	"fmt"
	"io"
	"net/http"
	"net/http/httptest"
	"sync/atomic"
	"time"
)

type roundTripFunc func(*http.Request) (*http.Response, error)

func (f roundTripFunc) RoundTrip(r *http.Request) (*http.Response, error) {
	return f(r)
}

type ResilientClient struct {
	http       *http.Client
	maxRetries int
	baseDelay  time.Duration
}

func (c *ResilientClient) GetWithRetry(ctx context.Context, url string) (string, error) {
	var lastErr error
	for attempt := 0; attempt <= c.maxRetries; attempt++ {
		if attempt > 0 {
			backoff := c.baseDelay << (attempt - 1)
			fmt.Printf("attempt %d failed (%v), backing off %s\\n", attempt, lastErr, backoff)
			timer := time.NewTimer(backoff)
			select {
			case <-ctx.Done():
				timer.Stop()
				return "", fmt.Errorf("retry aborted: %w", ctx.Err())
			case <-timer.C:
			}
		}

		req, err := http.NewRequestWithContext(ctx, http.MethodGet, url, nil)
		if err != nil {
			return "", err
		}
		resp, err := c.http.Do(req)
		if err != nil {
			lastErr = err
			continue
		}

		body, readErr := io.ReadAll(io.LimitReader(resp.Body, 1<<20))
		_, _ = io.Copy(io.Discard, resp.Body)
		_ = resp.Body.Close()
		if readErr != nil {
			lastErr = readErr
			continue
		}

		if resp.StatusCode >= 200 && resp.StatusCode < 300 {
			return string(body), nil
		}
		if resp.StatusCode == http.StatusTooManyRequests || resp.StatusCode >= 500 {
			lastErr = fmt.Errorf("status %d", resp.StatusCode)
			continue
		}
		// Non-429 4xx responses are permanent client errors: fail fast.
		return "", fmt.Errorf("non-retryable status %d", resp.StatusCode)
	}
	return "", fmt.Errorf("exhausted %d retries: %w", c.maxRetries, lastErr)
}

func main() {
	var hits atomic.Int32
	handler := http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.URL.Path == "/bad" {
			http.Error(w, "invalid query", http.StatusBadRequest)
			return
		}
		if hits.Add(1) <= 2 {
			http.Error(w, "upstream busy", http.StatusServiceUnavailable)
			return
		}
		fmt.Fprint(w, \`{"status":"ok","attempt":3}\`)
	})

	client := &ResilientClient{
		http: &http.Client{
			Timeout: 500 * time.Millisecond,
			Transport: roundTripFunc(func(r *http.Request) (*http.Response, error) {
				if err := r.Context().Err(); err != nil {
					return nil, err
				}
				rec := httptest.NewRecorder()
				handler.ServeHTTP(rec, r)
				return rec.Result(), nil
			}),
		},
		maxRetries: 3,
		baseDelay:  5 * time.Millisecond,
	}

	ctx, cancel := context.WithTimeout(context.Background(), time.Second)
	defer cancel()

	body, err := client.GetWithRetry(ctx, "https://api.example.com/orders")
	fmt.Println("orders:", body, "err:", err)

	_, err = client.GetWithRetry(ctx, "https://api.example.com/bad")
	fmt.Println("bad:", err)
}`,
			expectedOutput: `attempt 1 failed (status 503), backing off 5ms
attempt 2 failed (status 503), backing off 10ms
orders: {"status":"ok","attempt":3} err: <nil>
bad: non-retryable status 400
`,
			walkthrough: [
				{ lines: "28-38", note: "Exponential backoff waits via `time.NewTimer` inside a `select` so `ctx.Done()` aborts immediately." },
				{ lines: "40-56", note: "Builds a context-bound request, limits body reads to 1 MiB, drains remaining bytes, and closes `resp.Body`." },
				{ lines: "58-67", note: "Returns `2xx`, retries `429`/`5xx`, and fails fast on non-429 `4xx` responses." },
				{ lines: "85-99", note: "Configures an explicit `http.Client` timeout and an in-process `httptest.NewRecorder` transport for deterministic testing." }
			]
		}
	},
	{
		id: "pro-testing-di",
		level: "Pro",
		category: "Pro Services",
		number: "20",
		title: "Small Interfaces & Table-Driven Subtests (httptest / Fake Store)",
		tagline: "Depend on tiny consumer-side interfaces so handlers run in microseconds with httptest and in-memory fakes.",
		explanation: [
			{
				heading: "The Real-World Problem: Handlers Coupled to `*sql.DB`",
				body: "When an HTTP handler accepts `*sql.DB` or reads package globals, testing a single `404` or `500` branch forces you to spin up Postgres in Docker. Tests become slow, brittle, and hard to run in parallel."
			},
			{
				heading: "How Pro Go Devs Structure It: Consumer-Defined Interfaces",
				body: "Define a minimal 1-method `UserStore` interface right next to the handler (`GetUser(ctx, id) (User, error)`). Production injects the real Postgres store, while tests pass a tiny `fakeStore` struct that holds an in-memory map and an optional `err` field—no mocking framework needed."
			},
			{
				heading: "In-Memory `httptest` & Table-Driven Cases",
				body: "Combine `httptest.NewRequest` and `httptest.NewRecorder` with a slice of test cases (`[]struct{ name, path, store, wantStatus, wantBody }`). In `*_test.go` files, wrap each loop iteration in `t.Run(tc.name, func(t *testing.T) { ... })` so every scenario runs as an isolated subtest."
			}
		],
		keyTakeaways: [
			"Define small interfaces on the consumer side (`NewUserHandler(store UserStore)`), not huge interfaces on the database package.",
			"Prefer lightweight hand-written fakes (`fakeStore`) over heavy reflection/code-gen mocking libraries.",
			"`httptest.NewRequest` + `httptest.NewRecorder` test full HTTP status codes and headers with zero sockets.",
			"Table-driven cases (`cases := []struct{...}`) keep `200`, `400`, `404`, and `500` assertions concise and uniform."
		],
		visual: {
			type: "stepper",
			steps: [
				{
					label: "Small Interface",
					caption: "`NewUserHandler` depends only on a 1-method `UserStore` interface, decoupling HTTP logic from SQL.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Handler depends on small UserStore interface">
  <defs>
    <marker id="arr-c20-s1" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0ea5e9"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">1. Accept a tiny consumer-side interface in NewUserHandler</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Bigger the interface, weaker the abstraction</text>

  <rect x="28" y="84" width="248" height="114" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
  <rect x="44" y="98" width="152" height="22" rx="6" fill="#0284c7"/>
  <text x="120" y="113" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">NewUserHandler</text>
  <text x="44" y="146" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">store.GetUser(ctx, id)</text>
  <text x="44" y="170" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.75">Maps errors -&gt; HTTP codes</text>

  <line x1="276" y1="141" x2="348" y2="141" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c20-s1)"/>
  <text x="312" y="129" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" font-weight="600" fill="currentColor">uses</text>

  <rect x="358" y="84" width="294" height="114" rx="10" fill="#8b5cf6" fill-opacity="0.12" stroke="#8b5cf6" stroke-width="1.5"/>
  <rect x="374" y="98" width="188" height="22" rx="6" fill="#7c3aed"/>
  <text x="468" y="113" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">type UserStore interface</text>
  <text x="374" y="146" font-family="ui-monospace, monospace" font-size="12" font-weight="600" fill="currentColor">GetUser(ctx, id) (User, error)</text>
  <text x="374" y="170" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.75">1 method — satisfied implicitly</text>

  <text x="340" y="248" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Go interfaces are satisfied implicitly, so concrete DB packages stay unaware of UserStore.</text>
</svg>`
				},
				{
					label: "Inject Fake",
					caption: "Production injects `*PostgresStore`; unit tests inject `fakeStore{users, err}` with zero external setup.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Swapping PostgresStore and fakeStore behind UserStore">
  <defs>
    <marker id="arr-c20-s2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#10b981"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">2. Swap Postgres in prod for an in-memory fakeStore in tests</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Zero Docker, zero network flakiness, sub-millisecond execution</text>

  <rect x="28" y="76" width="272" height="62" rx="10" fill="#64748b" fill-opacity="0.10" stroke="#64748b" stroke-opacity="0.4"/>
  <rect x="44" y="88" width="124" height="20" rx="5" fill="#475569"/>
  <text x="106" y="102" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="#ffffff">Prod: PostgresStore</text>
  <text x="44" y="126" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.8">SELECT id, role FROM users...</text>

  <rect x="28" y="154" width="272" height="62" rx="10" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <rect x="44" y="166" width="114" height="20" rx="5" fill="#059669"/>
  <text x="101" y="180" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="#ffffff">Test: fakeStore</text>
  <text x="44" y="204" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor">map[string]User + injected err</text>

  <line x1="300" y1="107" x2="366" y2="132" stroke="#10b981" stroke-width="1.8" marker-end="url(#arr-c20-s2)"/>
  <line x1="300" y1="185" x2="366" y2="158" stroke="#10b981" stroke-width="2" marker-end="url(#arr-c20-s2)"/>

  <rect x="376" y="96" width="276" height="96" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
  <text x="514" y="130" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="currentColor">NewUserHandler(store)</text>
  <text x="514" y="156" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.78">Identical handler code executes</text>
  <text x="514" y="176" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.78">against both implementations</text>

  <text x="340" y="254" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Injecting err: errors.New("connection refused") exercises 500 error paths effortlessly.</text>
</svg>`
				},
				{
					label: "httptest Recorder",
					caption: "`httptest.NewRequest` and `httptest.NewRecorder` invoke the `http.HandlerFunc` directly in memory.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="httptest.NewRequest through handler into httptest.NewRecorder">
  <defs>
    <marker id="arr-c20-s3" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0ea5e9"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">3. Execute handlers in-memory with httptest.NewRecorder</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">handler(rec, req)  // zero TCP sockets or ephemeral ports</text>

  <rect x="28" y="88" width="182" height="96" rx="10" fill="#8b5cf6" fill-opacity="0.12" stroke="#8b5cf6" stroke-width="1.5"/>
  <rect x="44" y="100" width="144" height="22" rx="6" fill="#7c3aed"/>
  <text x="116" y="115" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="#ffffff">httptest.NewRequest</text>
  <text x="119" y="148" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="600" fill="currentColor">GET /users/42</text>
  <text x="119" y="168" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.72">*http.Request</text>

  <line x1="210" y1="136" x2="246" y2="136" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c20-s3)"/>

  <rect x="256" y="88" width="168" height="96" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
  <text x="340" y="126" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">handler(rec, req)</text>
  <text x="340" y="150" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.78">reads tc.store</text>
  <text x="340" y="168" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.78">writes status+body</text>

  <line x1="424" y1="136" x2="460" y2="136" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c20-s3)"/>

  <rect x="470" y="88" width="182" height="96" rx="10" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <rect x="486" y="100" width="150" height="22" rx="6" fill="#059669"/>
  <text x="561" y="115" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="#ffffff">httptest.NewRecorder</text>
  <text x="561" y="148" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="600" fill="currentColor">rec.Code == 200</text>
  <text x="561" y="168" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.78">"id=42 role=admin"</text>

  <text x="340" y="246" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">ResponseRecorder implements http.ResponseWriter and captures Code, Header(), and Body.</text>
</svg>`
				},
				{
					label: "Table Cases",
					caption: "A table of `{name, path, store, wantStatus, wantBody}` covers happy and failure paths cleanly.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Table-driven subtest cases for 200, 400, 404, and 500">
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">4. Drive all status branches from one table of test cases</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">In *_test.go files, run each row via t.Run(tc.name, ...)</text>

  <rect x="28" y="72" width="624" height="34" rx="8" fill="#10b981" fill-opacity="0.12" stroke="#10b981"/>
  <text x="46" y="94" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">found      | GET /users/42 | users["42"]        -&gt; 200 "id=42 role=admin"</text>

  <rect x="28" y="112" width="624" height="34" rx="8" fill="#f59e0b" fill-opacity="0.12" stroke="#f59e0b"/>
  <text x="46" y="134" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">missing_id | GET /users/   | empty path         -&gt; 400 "missing id"</text>

  <rect x="28" y="152" width="624" height="34" rx="8" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9"/>
  <text x="46" y="174" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">not_found  | GET /users/99 | ErrNotFound        -&gt; 404 "not found"</text>

  <rect x="28" y="192" width="624" height="34" rx="8" fill="#f43f5e" fill-opacity="0.12" stroke="#f43f5e"/>
  <text x="46" y="214" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">db_error   | GET /users/42 | connection refused -&gt; 500 "internal error"</text>

  <text x="340" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Adding a new edge case means adding 1 struct literal—zero duplicated test boilerplate.</text>
</svg>`
				}
			]
		},
		code: {
			filename: "testing_di.go",
			source: `package main

import (
	"context"
	"errors"
	"fmt"
	"net/http"
	"net/http/httptest"
	"strings"
)

var ErrNotFound = errors.New("user not found")

type User struct {
	ID   string
	Role string
}

// Small consumer-defined interface: easy to fake without a real database.
type UserStore interface {
	GetUser(ctx context.Context, id string) (User, error)
}

func NewUserHandler(store UserStore) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		id := strings.TrimPrefix(r.URL.Path, "/users/")
		if id == "" {
			http.Error(w, "missing id", http.StatusBadRequest)
			return
		}
		u, err := store.GetUser(r.Context(), id)
		if errors.Is(err, ErrNotFound) {
			http.Error(w, "not found", http.StatusNotFound)
			return
		}
		if err != nil {
			http.Error(w, "internal error", http.StatusInternalServerError)
			return
		}
		fmt.Fprintf(w, "id=%s role=%s", u.ID, u.Role)
	}
}

type fakeStore struct {
	users map[string]User
	err   error
}

func (f *fakeStore) GetUser(_ context.Context, id string) (User, error) {
	if f.err != nil {
		return User{}, f.err
	}
	u, ok := f.users[id]
	if !ok {
		return User{}, ErrNotFound
	}
	return u, nil
}

func main() {
	cases := []struct {
		name       string
		path       string
		store      *fakeStore
		wantStatus int
		wantBody   string
	}{
		{
			name:       "found",
			path:       "/users/42",
			store:      &fakeStore{users: map[string]User{"42": {ID: "42", Role: "admin"}}},
			wantStatus: http.StatusOK,
			wantBody:   "id=42 role=admin",
		},
		{
			name:       "missing_id",
			path:       "/users/",
			store:      &fakeStore{},
			wantStatus: http.StatusBadRequest,
			wantBody:   "missing id",
		},
		{
			name:       "not_found",
			path:       "/users/99",
			store:      &fakeStore{users: map[string]User{}},
			wantStatus: http.StatusNotFound,
			wantBody:   "not found",
		},
		{
			name:       "db_error",
			path:       "/users/42",
			store:      &fakeStore{err: errors.New("connection refused")},
			wantStatus: http.StatusInternalServerError,
			wantBody:   "internal error",
		},
	}

	for _, tc := range cases {
		handler := NewUserHandler(tc.store)
		req := httptest.NewRequest(http.MethodGet, tc.path, nil)
		rec := httptest.NewRecorder()
		handler(rec, req)

		gotBody := strings.TrimSpace(rec.Body.String())
		pass := rec.Code == tc.wantStatus && gotBody == tc.wantBody
		fmt.Printf("case=%-10s status=%d body=%q pass=%v\\n", tc.name, rec.Code, gotBody, pass)
	}
}`,
			expectedOutput: `case=found      status=200 body="id=42 role=admin" pass=true
case=missing_id status=400 body="missing id" pass=true
case=not_found  status=404 body="not found" pass=true
case=db_error   status=500 body="internal error" pass=true
`,
			walkthrough: [
				{ lines: "19-22", note: "`UserStore` defines only the single method the HTTP layer actually calls." },
				{ lines: "24-42", note: "`NewUserHandler` translates domain errors (`ErrNotFound` vs unexpected DB errors) into proper HTTP status codes." },
				{ lines: "44-58", note: "`fakeStore` satisfies `UserStore` in 15 lines—no mocking framework required." },
				{ lines: "98-107", note: "Table-driven loop invokes `handler(rec, req)` with `httptest` and verifies status + body for all 4 scenarios." }
			]
		}
	},
	{
		id: "pro-cli-subcommands",
		level: "Pro",
		category: "Pro Services",
		number: "21",
		title: "Clean CLI Subcommand Router with flag.NewFlagSet & log/slog",
		tagline: "Build testable multi-command CLIs without external frameworks by isolating flag sets and returning errors from run().",
		explanation: [
			{
				heading: "The Real-World Problem: Global `flag.Parse()` & `os.Exit` Everywhere",
				body: "Package-level `flag.String` and `flag.Parse()` register flags into a single global `CommandLine` set, breaking as soon as your tool needs subcommands like `tool serve --port 9090` and `tool migrate --dry-run`. Calling `os.Exit(1)` or writing directly to `os.Stdout` inside helpers also makes your CLI impossible to unit-test."
			},
			{
				heading: "How Pro Go Devs Structure It: `run(args, stdout) error` + `flag.NewFlagSet`",
				body: "Keep `main()` to three lines that pass `os.Args[1:]` and `os.Stdout` into `run(args, stdout) error`. Dispatch on `args[0]` to per-subcommand functions, each creating its own `flag.NewFlagSet(name, flag.ContinueOnError)` with `fs.Parse(args)`."
			},
			{
				heading: "Structured Output with `log/slog`",
				body: "Pass an `io.Writer` into `slog.NewTextHandler(stdout, ...)` (or `NewJSONHandler` in production) so logs stay structured (`key=value`) and testable. Using `ReplaceAttr` to strip timestamps makes golden-output assertions deterministic."
			}
		],
		keyTakeaways: [
			"Separate `main()` (process exit) from `run(args []string, stdout io.Writer) error` for effortless unit testing.",
			"Use `flag.NewFlagSet(name, flag.ContinueOnError)` per subcommand instead of global `flag.Parse()`.",
			"Return wrapped errors from subcommands (`fmt.Errorf(\"serve flags: %w\", err)`) instead of calling `log.Fatal`.",
			"Inject `io.Writer` into `log/slog` handlers for structured, deterministic CLI logging."
		],
		visual: {
			type: "stepper",
			steps: [
				{
					label: "Global Trap",
					caption: "Global `flag.CommandLine` mixes flags across subcommands and terminates the process on parse failure.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Global flag.Parse limitations vs isolated FlagSets">
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">1. Why global flag.Parse() fails for multi-command CLIs</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Global state collides across subcommands and breaks tests</text>

  <rect x="28" y="76" width="298" height="142" rx="10" fill="#f43f5e" fill-opacity="0.10" stroke="#f43f5e" stroke-width="1.5"/>
  <rect x="44" y="90" width="142" height="22" rx="6" fill="#e11d48"/>
  <text x="115" y="105" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">Global flag.Parse</text>
  <text x="44" y="138" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">flag.CommandLine (shared)</text>
  <text x="44" y="164" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.8">• Stops at first non-flag ("serve")</text>
  <text x="44" y="186" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.8">• Default ExitOnError kills tests</text>

  <rect x="354" y="76" width="298" height="142" rx="10" fill="#10b981" fill-opacity="0.10" stroke="#10b981" stroke-width="1.5"/>
  <rect x="370" y="90" width="154" height="22" rx="6" fill="#059669"/>
  <text x="447" y="105" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">flag.NewFlagSet</text>
  <text x="370" y="138" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">Isolated per subcommand</text>
  <text x="370" y="164" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.8">• Parses args[1:] cleanly</text>
  <text x="370" y="186" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.8">• ContinueOnError returns err</text>

  <text x="340" y="254" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Isolating FlagSets gives you Cobra-like subcommands using 100% standard library.</text>
</svg>`
				},
				{
					label: "Command Router",
					caption: "`run(args, stdout)` inspects `args[0]` and routes `args[1:]` to `runServe` or `runMigrate`.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="run() dispatches args[0] to subcommand handlers">
  <defs>
    <marker id="arr-c21-s2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0ea5e9"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">2. Testable run(args, stdout) router dispatches on args[0]</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">main() simply calls os.Exit(1) if run(os.Args[1:], os.Stdout) != nil</text>

  <rect x="28" y="88" width="224" height="104" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
  <rect x="44" y="100" width="144" height="22" rx="6" fill="#0284c7"/>
  <text x="116" y="115" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">run(args, stdout)</text>
  <text x="44" y="146" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">switch args[0]</text>
  <text x="44" y="170" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.75">passes args[1:] + log</text>

  <line x1="252" y1="112" x2="322" y2="94" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c21-s2)"/>
  <line x1="252" y1="140" x2="322" y2="140" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c21-s2)"/>
  <line x1="252" y1="168" x2="322" y2="186" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c21-s2)"/>

  <rect x="332" y="70" width="320" height="44" rx="8" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <text x="350" y="97" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">"serve"   -&gt; runServe(args[1:], log)</text>

  <rect x="332" y="120" width="320" height="44" rx="8" fill="#8b5cf6" fill-opacity="0.12" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="350" y="147" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">"migrate" -&gt; runMigrate(args[1:], log)</text>

  <rect x="332" y="170" width="320" height="44" rx="8" fill="#f43f5e" fill-opacity="0.12" stroke="#f43f5e" stroke-width="1.5"/>
  <text x="350" y="197" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">default   -&gt; fmt.Errorf("unknown...")</text>

  <text x="340" y="252" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Passing stdout as an io.Writer lets unit tests capture output with bytes.Buffer.</text>
</svg>`
				},
				{
					label: "Isolated Flags",
					caption: "`runServe` parses `--port` and `--env` inside its own `FlagSet` and validates port range `[1..65535]`.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Isolated FlagSet parsing and validation">
  <defs>
    <marker id="arr-c21-s3" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#10b981"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">3. Parse and validate flags inside each subcommand</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">fs := flag.NewFlagSet("serve", flag.ContinueOnError)</text>

  <rect x="28" y="84" width="212" height="114" rx="10" fill="#64748b" fill-opacity="0.10" stroke="#64748b" stroke-opacity="0.4"/>
  <text x="134" y="114" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">args[1:]</text>
  <text x="134" y="142" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor">--port 9090 --env prod</text>
  <text x="134" y="168" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.75">or --port 99999 (bad)</text>

  <line x1="240" y1="141" x2="288" y2="141" stroke="#10b981" stroke-width="2" marker-end="url(#arr-c21-s3)"/>

  <rect x="298" y="84" width="354" height="114" rx="10" fill="#8b5cf6" fill-opacity="0.12" stroke="#8b5cf6" stroke-width="1.5"/>
  <rect x="314" y="98" width="144" height="22" rx="6" fill="#7c3aed"/>
  <text x="386" y="113" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">FlagSet + Validate</text>
  <text x="314" y="144" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">port=9090, env="prod" -&gt; OK</text>
  <text x="314" y="170" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">port=99999 -&gt; err: invalid port</text>

  <text x="340" y="248" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">fs.SetOutput(io.Discard) suppresses noisy usage dumps when returning errors.</text>
</svg>`
				},
				{
					label: "Structured slog",
					caption: "`log/slog` writes structured `key=value` records to the injected writer with deterministic formatting.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Structured log/slog output into bytes.Buffer">
  <defs>
    <marker id="arr-c21-s4" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#10b981"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">4. Emit machine-parseable structured logs with log/slog</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">log.Info("server starting", "port", *port, "env", *env)</text>

  <rect x="28" y="84" width="224" height="110" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
  <rect x="44" y="98" width="136" height="22" rx="6" fill="#0284c7"/>
  <text x="112" y="113" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">slog.TextHandler</text>
  <text x="44" y="146" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">writes to io.Writer</text>
  <text x="44" y="170" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">ReplaceAttr strips time</text>

  <line x1="252" y1="139" x2="298" y2="139" stroke="#10b981" stroke-width="2" marker-end="url(#arr-c21-s4)"/>

  <rect x="308" y="84" width="344" height="110" rx="10" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <text x="324" y="118" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="currentColor">level=INFO msg="server starting"</text>
  <text x="324" y="140" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor">  port=9090 env=prod</text>
  <text x="324" y="168" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="currentColor">level=INFO msg="migrations applied"</text>

  <text x="340" y="246" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Swap NewTextHandler for NewJSONHandler in prod without touching any log.Info calls.</text>
</svg>`
				}
			]
		},
		code: {
			filename: "cli_subcommands.go",
			source: `package main

import (
	"bytes"
	"errors"
	"flag"
	"fmt"
	"io"
	"log/slog"
	"os"
)

func newLogger(w io.Writer) *slog.Logger {
	noTime := func(_ []string, a slog.Attr) slog.Attr {
		if a.Key == slog.TimeKey {
			return slog.Attr{}
		}
		return a
	}
	return slog.New(slog.NewTextHandler(w, &slog.HandlerOptions{ReplaceAttr: noTime}))
}

func runServe(args []string, log *slog.Logger) error {
	fs := flag.NewFlagSet("serve", flag.ContinueOnError)
	fs.SetOutput(io.Discard)
	port := fs.Int("port", 8080, "listen port")
	env := fs.String("env", "dev", "environment")
	if err := fs.Parse(args); err != nil {
		return fmt.Errorf("serve flags: %w", err)
	}
	if *port < 1 || *port > 65535 {
		return fmt.Errorf("invalid port: %d", *port)
	}
	log.Info("server starting", "port", *port, "env", *env)
	return nil
}

func runMigrate(args []string, log *slog.Logger) error {
	fs := flag.NewFlagSet("migrate", flag.ContinueOnError)
	fs.SetOutput(io.Discard)
	dryRun := fs.Bool("dry-run", false, "preview pending migrations")
	steps := fs.Int("steps", 1, "number of migrations")
	if err := fs.Parse(args); err != nil {
		return fmt.Errorf("migrate flags: %w", err)
	}
	log.Info("migrations applied", "dry_run", *dryRun, "steps", *steps)
	return nil
}

func run(args []string, stdout io.Writer) error {
	if len(args) == 0 {
		return errors.New("usage: tool <serve|migrate> [flags]")
	}
	log := newLogger(stdout)
	switch args[0] {
	case "serve":
		return runServe(args[1:], log)
	case "migrate":
		return runMigrate(args[1:], log)
	default:
		return fmt.Errorf("unknown subcommand %q", args[0])
	}
}

func main() {
	invocations := [][]string{
		{"serve", "--port", "9090", "--env", "prod"},
		{"migrate", "--dry-run", "--steps", "3"},
		{"serve", "--port", "99999"},
		{"unknown"},
	}

	var out bytes.Buffer
	for _, argv := range invocations {
		if err := run(argv, &out); err != nil {
			fmt.Fprintf(&out, "err: %v\\n", err)
		}
	}
	_, _ = io.Copy(os.Stdout, &out)
}`,
			expectedOutput: `level=INFO msg="server starting" port=9090 env=prod
level=INFO msg="migrations applied" dry_run=true steps=3
err: invalid port: 99999
err: unknown subcommand "unknown"
`,
			walkthrough: [
				{ lines: "13-21", note: "`newLogger` injects an `io.Writer` into `slog.TextHandler` and strips timestamps for deterministic output." },
				{ lines: "23-36", note: "`runServe` creates an isolated `flag.NewFlagSet(\"serve\", flag.ContinueOnError)` and validates `--port`." },
				{ lines: "50-63", note: "`run(args, stdout)` routes on `args[0]` and returns explicit errors instead of calling `os.Exit`." },
				{ lines: "65-80", note: "`main` exercises valid `serve` and `migrate` runs plus invalid port and unknown subcommand errors." }
			]
		}
	}
]);
