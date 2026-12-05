window.GO_CONCEPTS = (window.GO_CONCEPTS || []).concat([
	{
		id: "proj-concurrent-rest-api",
		level: "Project",
		category: "Web & Concurrency",
		number: "28",
		title: "Concurrent REST API & Worker Pool Service",
		tagline: "Decouple HTTP request latency from background work using a bounded worker pool, RWMutex store, and graceful drain.",
		explanation: [
			{
				heading: "Package Architecture & Why Each Package Exists",
				body: "Production Go services separate transport, state, and background execution into small `internal/` packages so nothing leaks across boundaries. `internal/store` owns the `Job` model and `sync.RWMutex` map; `internal/worker` owns the bounded buffered channel and goroutine pool; `internal/handler` translates HTTP queries into `202 Accepted` or `404 Not Found`; and `cmd/api/main.go` wires everything together with `signal.NotifyContext`."
			},
			{
				heading: "Concurrency & Data Flow",
				body: "When `POST /jobs` arrives, `JobHandler.submit` saves the initial `queued` record under `store.Save` (`Lock`) and attempts a non-blocking `pool.Enqueue(id)`—returning `503 Service Unavailable` immediately if the queue is full instead of exhausting memory. Background workers pull IDs from `p.queue`, update status to `done`, and allow concurrent `GET /jobs/{id}` readers to inspect state via `RLock`. On shutdown, `pool.CloseAndWait()` closes the channel and blocks on `sync.WaitGroup` until every accepted job finishes."
			}
		],
		keyTakeaways: [
			"Separate `cmd/<app>/main.go` wiring from `internal/` packages so business logic never depends on `os.Exit` or global state.",
			"Return `202 Accepted` for async jobs and shed load (`503`) with a non-blocking `select` when the worker queue is full.",
			"Protect shared in-memory state with `sync.RWMutex` so concurrent status reads don't block each other.",
			"Drain in-flight work cleanly by closing the job channel and calling `wg.Wait()` before exiting."
		],
		visual: {
			type: "stepper",
			steps: [
				{
					label: "Package Layout",
					caption: "`cmd/api` wires `internal/handler`, `internal/worker`, and `internal/store` with clean one-way dependencies.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Package architecture for concurrent REST API project">
  <defs>
    <marker id="arr-c28-s1" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0ea5e9"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">1. Clean internal/ package boundaries prevent circular coupling</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">cmd/api wires dependencies; internal/ packages stay small &amp; focused</text>

  <rect x="28" y="96" width="154" height="92" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
  <rect x="44" y="108" width="94" height="22" rx="6" fill="#0284c7"/>
  <text x="91" y="123" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">cmd/api</text>
  <text x="44" y="152" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor">main.go</text>
  <text x="44" y="172" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">Signal + DI wiring</text>

  <line x1="182" y1="142" x2="230" y2="112" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c28-s1)"/>
  <line x1="182" y1="142" x2="230" y2="172" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c28-s1)"/>

  <rect x="240" y="74" width="194" height="64" rx="10" fill="#8b5cf6" fill-opacity="0.12" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="256" y="98" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">internal/handler</text>
  <text x="256" y="120" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.78">HTTP routes -> 202 / 404</text>

  <rect x="240" y="150" width="194" height="64" rx="10" fill="#f59e0b" fill-opacity="0.12" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="256" y="174" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">internal/worker</text>
  <text x="256" y="196" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.78">Bounded chan + Pool</text>

  <line x1="434" y1="106" x2="480" y2="132" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c28-s1)"/>
  <line x1="434" y1="182" x2="480" y2="156" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c28-s1)"/>

  <rect x="490" y="96" width="162" height="92" rx="10" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <rect x="506" y="108" width="124" height="22" rx="6" fill="#059669"/>
  <text x="568" y="123" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">internal/store</text>
  <text x="506" y="152" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor">MemoryStore</text>
  <text x="506" y="172" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">sync.RWMutex map</text>

  <text x="340" y="254" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Go's internal/ directory rule prevents external modules from importing private packages.</text>
</svg>`
				},
				{
					label: "Async Enqueue",
					caption: "`POST /jobs` saves `queued`, pushes the ID into `p.queue` with backpressure, and returns `202 Accepted`.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="POST /jobs saves queued state and enqueues to bounded channel">
  <defs>
    <marker id="arr-c28-s2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#10b981"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">2. Submit path: save state, enqueue with backpressure, return 202</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">POST /jobs?id=j1&amp;task=resize -&gt; 202 accepted id=j1</text>

  <rect x="28" y="88" width="164" height="96" rx="10" fill="#8b5cf6" fill-opacity="0.12" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="110" y="122" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">JobHandler</text>
  <text x="110" y="146" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.78">Save(queued)</text>
  <text x="110" y="166" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.78">Enqueue("j1")</text>

  <line x1="192" y1="136" x2="246" y2="136" stroke="#10b981" stroke-width="2" marker-end="url(#arr-c28-s2)"/>

  <rect x="256" y="88" width="184" height="96" rx="10" fill="#f59e0b" fill-opacity="0.12" stroke="#f59e0b" stroke-width="1.5"/>
  <rect x="272" y="100" width="136" height="22" rx="6" fill="#d97706"/>
  <text x="340" y="115" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="#ffffff">chan string (cap 8)</text>
  <text x="348" y="148" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="600" fill="currentColor">[ "j1" | "j2" | ... ]</text>
  <text x="348" y="168" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">Full queue -&gt; HTTP 503</text>

  <line x1="440" y1="136" x2="494" y2="136" stroke="#10b981" stroke-width="2" marker-end="url(#arr-c28-s2)"/>

  <rect x="504" y="88" width="148" height="96" rx="10" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <rect x="520" y="100" width="106" height="22" rx="6" fill="#059669"/>
  <text x="573" y="115" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">202 Accepted</text>
  <text x="578" y="148" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">Fast response</text>
  <text x="578" y="168" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">Caller polls GET</text>

  <text x="340" y="246" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Non-blocking select on p.queue protects your API from unbounded goroutine or memory growth.</text>
</svg>`
				},
				{
					label: "Workers & RWMutex",
					caption: "Worker goroutines mark jobs `done` under `Lock()`, while `GET /jobs/{id}` readers share `RLock()`.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Worker pool updates store under Lock while HTTP GET uses RLock">
  <defs>
    <marker id="arr-c28-s3" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0ea5e9"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">3. Background workers write (Lock) while HTTP GETs read (RLock)</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">sync.RWMutex lets multiple status queries run concurrently</text>

  <rect x="28" y="76" width="218" height="62" rx="10" fill="#f59e0b" fill-opacity="0.12" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="44" y="102" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">Worker 1 &amp; Worker 2</text>
  <text x="44" y="122" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.8">UpdateStatus(id, "done")</text>

  <rect x="28" y="152" width="218" height="62" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
  <text x="44" y="178" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">GET /jobs/{id} (xN)</text>
  <text x="44" y="198" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.8">store.Get(id) via RLock()</text>

  <line x1="246" y1="107" x2="328" y2="132" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c28-s3)"/>
  <line x1="246" y1="183" x2="328" y2="158" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c28-s3)"/>

  <rect x="338" y="84" width="314" height="118" rx="10" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <rect x="356" y="98" width="166" height="22" rx="6" fill="#059669"/>
  <text x="439" y="113" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">MemoryStore (RWMutex)</text>
  <text x="356" y="146" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">j1 -&gt; {task: "resize", status: "done"}</text>
  <text x="356" y="170" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">j2 -&gt; {task: "index",  status: "done"}</text>

  <text x="340" y="252" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Always return a value copy Job (not *Job) from Get so callers cannot race on fields.</text>
</svg>`
				},
				{
					label: "Graceful Drain",
					caption: "`CloseAndWait()` closes `p.queue` so workers finish remaining buffered items before `wg.Wait()` returns.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Graceful shutdown drains worker queue with WaitGroup">
  <defs>
    <marker id="arr-c28-s4" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#10b981"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">4. Drain all accepted jobs cleanly with CloseAndWait()</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">close(p.queue) -&gt; workers finish buffered IDs -&gt; p.wg.Wait()</text>

  <rect x="28" y="88" width="182" height="96" rx="10" fill="#8b5cf6" fill-opacity="0.12" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="119" y="122" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">1. close(p.queue)</text>
  <text x="119" y="148" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.78">Signals no more jobs</text>
  <text x="119" y="168" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="currentColor" opacity="0.78">will be enqueued</text>

  <line x1="210" y1="136" x2="246" y2="136" stroke="#10b981" stroke-width="2" marker-end="url(#arr-c28-s4)"/>

  <rect x="256" y="88" width="194" height="96" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
  <text x="353" y="122" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">2. Workers Drain</text>
  <text x="353" y="148" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.8">id, ok := &lt;-p.queue</text>
  <text x="353" y="168" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">!ok -&gt; wg.Done()</text>

  <line x1="450" y1="136" x2="486" y2="136" stroke="#10b981" stroke-width="2" marker-end="url(#arr-c28-s4)"/>

  <rect x="496" y="88" width="156" height="96" rx="10" fill="#10b981" fill-opacity="0.14" stroke="#10b981" stroke-width="1.8"/>
  <rect x="512" y="100" width="124" height="22" rx="6" fill="#059669"/>
  <text x="574" y="115" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">3. wg.Wait() OK</text>
  <text x="574" y="148" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="600" fill="currentColor">0 jobs lost</text>
  <text x="574" y="168" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">Clean process exit</text>

  <text x="340" y="246" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">In HTTP servers, stop accepting new requests via srv.Shutdown() before CloseAndWait().</text>
</svg>`
				}
			]
		},
		code: {
			filename: "cmd/api/main.go",
			runCommand: "go run ./cmd/api",
			source: `package main

import (
	"context"
	"fmt"
	"net/http"
	"net/http/httptest"
	"os"
	"os/signal"
	"strings"
	"syscall"

	"example.com/jobapi/internal/handler"
	"example.com/jobapi/internal/store"
	"example.com/jobapi/internal/worker"
)

func main() {
	ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
	defer stop()

	memStore := store.NewMemoryStore()
	pool := worker.NewPool(memStore, 8)
	pool.Start(ctx, 2)

	mux := handler.NewMux(memStore, pool)

	// Simulate HTTP submissions via httptest against the real ServeMux.
	for _, target := range []string{"/jobs?id=j1&task=resize", "/jobs?id=j2&task=index"} {
		req := httptest.NewRequest(http.MethodPost, target, nil)
		rec := httptest.NewRecorder()
		mux.ServeHTTP(rec, req)
		fmt.Printf("POST %s -> %d %s\\n", target, rec.Code, strings.TrimSpace(rec.Body.String()))
	}

	// Drain queued jobs cleanly before querying final status.
	pool.CloseAndWait()

	for _, id := range []string{"j1", "j2", "j99"} {
		req := httptest.NewRequest(http.MethodGet, "/jobs/"+id, nil)
		rec := httptest.NewRecorder()
		mux.ServeHTTP(rec, req)
		fmt.Printf("GET  /jobs/%s -> %d %s\\n", id, rec.Code, strings.TrimSpace(rec.Body.String()))
	}
}`,
			expectedOutput: `POST /jobs?id=j1&task=resize -> 202 accepted id=j1
POST /jobs?id=j2&task=index -> 202 accepted id=j2
GET  /jobs/j1 -> 200 id=j1 task=resize status=done
GET  /jobs/j2 -> 200 id=j2 task=index status=done
GET  /jobs/j99 -> 404 not found
`,
			walkthrough: [
				{ lines: "19-20", note: "`signal.NotifyContext` cancels `ctx` on `SIGINT`/`SIGTERM` so workers stop promptly on abort." },
				{ lines: "22-26", note: "Constructs `MemoryStore`, starts 2 worker goroutines on `Pool`, and mounts `handler.NewMux`." },
				{ lines: "29-34", note: "Submits two `POST /jobs` requests through the real `http.ServeMux` and prints `202` responses." },
				{ lines: "37-44", note: "Drains the worker pool cleanly, then verifies `200 done` for `j1`/`j2` and `404` for unknown `j99`." }
			]
		},
		projectFiles: [
			{
				path: "go.mod",
				packageName: "module",
				role: "Go module path and language version",
				source: `module example.com/jobapi

go 1.22`,
				walkthrough: [
					{ lines: "1", note: "Module path `example.com/jobapi` anchors imports for `internal/store`, `internal/worker`, and `internal/handler`." },
					{ lines: "3", note: "Targets Go 1.22+ (required for method-based routing like `\"POST /jobs\"` in `http.ServeMux`)." }
				]
			},
			{
				path: "cmd/api/main.go",
				packageName: "main",
				role: "Binary entrypoint wiring signal context, pool, store, and router",
				source: `package main

import (
	"context"
	"fmt"
	"net/http"
	"net/http/httptest"
	"os"
	"os/signal"
	"strings"
	"syscall"

	"example.com/jobapi/internal/handler"
	"example.com/jobapi/internal/store"
	"example.com/jobapi/internal/worker"
)

func main() {
	ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
	defer stop()

	memStore := store.NewMemoryStore()
	pool := worker.NewPool(memStore, 8)
	pool.Start(ctx, 2)

	mux := handler.NewMux(memStore, pool)

	// Simulate HTTP submissions via httptest against the real ServeMux.
	for _, target := range []string{"/jobs?id=j1&task=resize", "/jobs?id=j2&task=index"} {
		req := httptest.NewRequest(http.MethodPost, target, nil)
		rec := httptest.NewRecorder()
		mux.ServeHTTP(rec, req)
		fmt.Printf("POST %s -> %d %s\\n", target, rec.Code, strings.TrimSpace(rec.Body.String()))
	}

	// Drain queued jobs cleanly before querying final status.
	pool.CloseAndWait()

	for _, id := range []string{"j1", "j2", "j99"} {
		req := httptest.NewRequest(http.MethodGet, "/jobs/"+id, nil)
		rec := httptest.NewRecorder()
		mux.ServeHTTP(rec, req)
		fmt.Printf("GET  /jobs/%s -> %d %s\\n", id, rec.Code, strings.TrimSpace(rec.Body.String()))
	}
}`,
				walkthrough: [
					{ lines: "19-20", note: "`signal.NotifyContext` cancels `ctx` on `SIGINT`/`SIGTERM` so workers stop promptly on abort." },
					{ lines: "22-26", note: "Constructs `MemoryStore`, starts 2 worker goroutines on `Pool`, and mounts `handler.NewMux`." },
					{ lines: "29-34", note: "Submits two `POST /jobs` requests through the real `http.ServeMux` and prints `202` responses." },
					{ lines: "37-44", note: "Drains the worker pool cleanly, then verifies `200 done` for `j1`/`j2` and `404` for unknown `j99`." }
				]
			},
			{
				path: "internal/store/memory.go",
				packageName: "store",
				role: "Thread-safe RWMutex-backed job repository",
				source: `package store

import (
	"errors"
	"sync"
)

var ErrNotFound = errors.New("job not found")

type Job struct {
	ID      string
	Payload string
	Status  string
}

// MemoryStore protects job state with an RWMutex so concurrent HTTP reads
// do not block each other while worker updates remain atomic.
type MemoryStore struct {
	mu   sync.RWMutex
	jobs map[string]Job
}

func NewMemoryStore() *MemoryStore {
	return &MemoryStore{jobs: make(map[string]Job)}
}

func (s *MemoryStore) Save(j Job) {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.jobs[j.ID] = j
}

func (s *MemoryStore) UpdateStatus(id, status string) {
	s.mu.Lock()
	defer s.mu.Unlock()
	if j, ok := s.jobs[id]; ok {
		j.Status = status
		s.jobs[id] = j
	}
}

func (s *MemoryStore) Get(id string) (Job, error) {
	s.mu.RLock()
	defer s.mu.RUnlock()
	j, ok := s.jobs[id]
	if !ok {
		return Job{}, ErrNotFound
	}
	return j, nil
}`,
				walkthrough: [
					{ lines: "18-25", note: "`MemoryStore` encapsulates a `sync.RWMutex` and map initialized via `NewMemoryStore()`." },
					{ lines: "27-40", note: "`Save` and `UpdateStatus` acquire an exclusive write `Lock()`." },
					{ lines: "42-50", note: "`Get` acquires a shared `RLock()` and returns a value copy `Job` or `ErrNotFound`." }
				]
			},
			{
				path: "internal/worker/pool.go",
				packageName: "worker",
				role: "Bounded goroutine worker pool with graceful drain",
				source: `package worker

import (
	"context"
	"sync"

	"example.com/jobapi/internal/store"
)

// Pool processes queued job IDs using a bounded number of worker goroutines.
type Pool struct {
	queue chan string
	store *store.MemoryStore
	wg    sync.WaitGroup
}

func NewPool(st *store.MemoryStore, queueSize int) *Pool {
	return &Pool{
		queue: make(chan string, queueSize),
		store: st,
	}
}

func (p *Pool) Start(ctx context.Context, workers int) {
	for i := 0; i < workers; i++ {
		p.wg.Add(1)
		go func() {
			defer p.wg.Done()
			for {
				select {
				case <-ctx.Done():
					return
				case id, ok := <-p.queue:
					if !ok {
						return
					}
					p.store.UpdateStatus(id, "done")
				}
			}
		}()
	}
}

func (p *Pool) Enqueue(id string) bool {
	select {
	case p.queue <- id:
		return true
	default:
		return false
	}
}

func (p *Pool) CloseAndWait() {
	close(p.queue)
	p.wg.Wait()
}`,
				walkthrough: [
					{ lines: "17-22", note: "Buffered `queue` channel caps pending job IDs to enforce backpressure." },
					{ lines: "24-42", note: "`Start` calls `wg.Add(1)` before spawning each worker and watches both `ctx.Done()` and `p.queue`." },
					{ lines: "44-51", note: "Non-blocking `select` in `Enqueue` returns `false` immediately when the queue is full." },
					{ lines: "53-56", note: "`CloseAndWait` closes the channel and waits for all workers to drain remaining items." }
				]
			},
			{
				path: "internal/handler/job.go",
				packageName: "handler",
				role: "HTTP router and job submit/status handlers",
				source: `package handler

import (
	"errors"
	"fmt"
	"net/http"
	"strings"

	"example.com/jobapi/internal/store"
	"example.com/jobapi/internal/worker"
)

type JobHandler struct {
	store *store.MemoryStore
	pool  *worker.Pool
}

func NewMux(st *store.MemoryStore, p *worker.Pool) *http.ServeMux {
	h := &JobHandler{store: st, pool: p}
	mux := http.NewServeMux()
	mux.HandleFunc("POST /jobs", h.submit)
	mux.HandleFunc("GET /jobs/", h.status)
	return mux
}

func (h *JobHandler) submit(w http.ResponseWriter, r *http.Request) {
	id := r.URL.Query().Get("id")
	payload := r.URL.Query().Get("task")
	if id == "" || payload == "" {
		http.Error(w, "missing id or task", http.StatusBadRequest)
		return
	}
	h.store.Save(store.Job{ID: id, Payload: payload, Status: "queued"})
	if !h.pool.Enqueue(id) {
		http.Error(w, "queue full", http.StatusServiceUnavailable)
		return
	}
	w.WriteHeader(http.StatusAccepted)
	fmt.Fprintf(w, "accepted id=%s", id)
}

func (h *JobHandler) status(w http.ResponseWriter, r *http.Request) {
	id := strings.TrimPrefix(r.URL.Path, "/jobs/")
	j, err := h.store.Get(id)
	if errors.Is(err, store.ErrNotFound) {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	fmt.Fprintf(w, "id=%s task=%s status=%s", j.ID, j.Payload, j.Status)
}`,
				walkthrough: [
					{ lines: "18-24", note: "Go 1.22 `http.ServeMux` matches HTTP verbs directly (`POST /jobs` and `GET /jobs/`)." },
					{ lines: "26-40", note: "`submit` validates parameters, persists `queued`, handles queue saturation (`503`), and replies `202 Accepted`." },
					{ lines: "42-50", note: "`status` translates `store.ErrNotFound` into `404` and formats the job snapshot." }
				]
			}
		]
	},
	{
		id: "proj-cli-tool",
		level: "Project",
		category: "CLI Architecture",
		number: "29",
		title: "Production Go CLI Tool (opsctl)",
		tagline: "Structure a multi-subcommand CLI with isolated FlagSets, validated Config, bounded WaitGroup probes, and slog.",
		explanation: [
			{
				heading: "Package Architecture & Why Each Package Exists",
				body: "A maintainable CLI keeps `cmd/opsctl/main.go` minimal and pushes command routing, configuration, and concurrency into `internal/`. `internal/config` defines typed `Config` defaults and `Validate()`; `internal/probe` executes bounded concurrent checks using `sync.WaitGroup` + `context.WithTimeout`; and `internal/cli` routes subcommands with `flag.NewFlagSet` and writes structured `log/slog` output to an injected `io.Writer`."
			},
			{
				heading: "Concurrency & Data Flow",
				body: "`cli.Run(args, stdout)` inspects `args[0]` (`version` vs `check`), parses subcommand flags into `config.Config`, validates bounds (`Workers` in `[1..32]`), and derives a timeout context. `probe.CheckAll` fans out target checks across a buffered semaphore channel (`chan struct{}`) so concurrency never exceeds `maxWorkers`, writes each result into its pre-allocated slice slot (`results[idx]`) with zero mutex contention, and sorts by target name for deterministic output."
			}
		],
		keyTakeaways: [
			"Keep `cmd/<cli>/main.go` thin and inject `io.Writer` into `cli.Run(args, stdout)` so every subcommand is unit-testable.",
			"Centralize defaults and invariants (`Config.Validate()`) in `internal/config` instead of scattering checks inside flag handlers.",
			"Use a buffered semaphore channel (`sem := make(chan struct{}, maxWorkers)`) + `sync.WaitGroup` to bound fan-out concurrency.",
			"Write results into pre-allocated `results[idx]` slots (disjoint indices) to avoid needing a mutex during concurrent probes."
		],
		visual: {
			type: "stepper",
			steps: [
				{
					label: "CLI Packages",
					caption: "`cmd/opsctl` delegates to `internal/cli`, which coordinates `internal/config` and `internal/probe`.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Package layout for opsctl CLI tool">
  <defs>
    <marker id="arr-c29-s1" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0ea5e9"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">1. Modular CLI architecture: thin main, testable internal/ packages</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">cmd/opsctl -&gt; internal/cli -&gt; {internal/config, internal/probe}</text>

  <rect x="28" y="96" width="144" height="92" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
  <rect x="44" y="108" width="106" height="22" rx="6" fill="#0284c7"/>
  <text x="97" y="123" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">cmd/opsctl</text>
  <text x="44" y="152" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor">main.go</text>
  <text x="44" y="172" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">Passes args + out</text>

  <line x1="172" y1="142" x2="218" y2="142" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c29-s1)"/>

  <rect x="228" y="96" width="174" height="92" rx="10" fill="#8b5cf6" fill-opacity="0.12" stroke="#8b5cf6" stroke-width="1.5"/>
  <rect x="244" y="108" width="116" height="22" rx="6" fill="#7c3aed"/>
  <text x="302" y="123" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">internal/cli</text>
  <text x="244" y="152" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor">root.go (FlagSet)</text>
  <text x="244" y="172" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">Router + slog</text>

  <line x1="402" y1="124" x2="452" y2="104" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c29-s1)"/>
  <line x1="402" y1="160" x2="452" y2="180" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c29-s1)"/>

  <rect x="462" y="72" width="190" height="64" rx="10" fill="#f59e0b" fill-opacity="0.12" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="478" y="96" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">internal/config</text>
  <text x="478" y="118" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.78">Default() &amp; Validate()</text>

  <rect x="462" y="150" width="190" height="64" rx="10" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <text x="478" y="174" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">internal/probe</text>
  <text x="478" y="196" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.78">Bounded WaitGroup check</text>

  <text x="340" y="254" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Each package has a single reason to change: flags, validation, or concurrent probing.</text>
</svg>`
				},
				{
					label: "FlagSet & Config",
					caption: "`runCheck` binds `flag.NewFlagSet(\"check\")` into `config.Default()` and validates before launching goroutines.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="FlagSet parsing into Config and Validate check">
  <defs>
    <marker id="arr-c29-s2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#10b981"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">2. Parse subcommand flags into Config and Validate() early</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">opsctl check --workers 2 --targets api.internal,db.internal,...</text>

  <rect x="28" y="88" width="188" height="96" rx="10" fill="#64748b" fill-opacity="0.10" stroke="#64748b" stroke-opacity="0.4"/>
  <text x="122" y="120" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">config.Default()</text>
  <text x="122" y="144" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.8">Timeout: 200ms</text>
  <text x="122" y="164" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.8">Workers: 2</text>

  <line x1="216" y1="136" x2="256" y2="136" stroke="#10b981" stroke-width="2" marker-end="url(#arr-c29-s2)"/>

  <rect x="266" y="88" width="186" height="96" rx="10" fill="#8b5cf6" fill-opacity="0.12" stroke="#8b5cf6" stroke-width="1.5"/>
  <rect x="282" y="100" width="154" height="22" rx="6" fill="#7c3aed"/>
  <text x="359" y="115" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="#ffffff">FlagSet("check")</text>
  <text x="359" y="148" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor">fs.Parse(args)</text>
  <text x="359" y="168" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">Overrides defaults</text>

  <line x1="452" y1="136" x2="492" y2="136" stroke="#10b981" stroke-width="2" marker-end="url(#arr-c29-s2)"/>

  <rect x="502" y="88" width="150" height="96" rx="10" fill="#f59e0b" fill-opacity="0.12" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="577" y="122" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">cfg.Validate()</text>
  <text x="577" y="146" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.8">--workers 0 -&gt;</text>
  <text x="577" y="166" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.8">err out of range</text>

  <text x="340" y="246" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Invalid flags return clean domain errors before any context or goroutine is allocated.</text>
</svg>`
				},
				{
					label: "Bounded Probes",
					caption: "`probe.CheckAll` limits active goroutines with a `maxWorkers` semaphore and writes to disjoint `results[idx]` slots.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bounded semaphore WaitGroup writing disjoint slice slots">
  <defs>
    <marker id="arr-c29-s3" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0ea5e9"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">3. Bounded semaphore + disjoint slice slots (lock-free writes)</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">sem := make(chan struct{}, maxWorkers)  // max 2 active probes</text>

  <rect x="28" y="84" width="166" height="114" rx="10" fill="#f59e0b" fill-opacity="0.12" stroke="#f59e0b" stroke-width="1.5"/>
  <rect x="44" y="98" width="128" height="22" rx="6" fill="#d97706"/>
  <text x="108" y="113" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="#ffffff">Semaphore (2)</text>
  <text x="44" y="144" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor">sem &lt;- struct{}{}</text>
  <text x="44" y="166" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor">defer &lt;-sem</text>

  <line x1="194" y1="141" x2="242" y2="141" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c29-s3)"/>

  <rect x="252" y="74" width="192" height="134" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
  <text x="348" y="100" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">3 Worker Goroutines</text>
  <text x="268" y="128" font-family="ui-monospace, monospace" font-size="11" fill="currentColor">[0] api.internal    -&gt; 200</text>
  <text x="268" y="152" font-family="ui-monospace, monospace" font-size="11" fill="currentColor">[1] db.internal     -&gt; 200</text>
  <text x="268" y="176" font-family="ui-monospace, monospace" font-size="11" fill="currentColor">[2] legacy.internal -&gt; 503</text>

  <line x1="444" y1="141" x2="492" y2="141" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c29-s3)"/>

  <rect x="502" y="84" width="150" height="114" rx="10" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <text x="577" y="120" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">wg.Wait()</text>
  <text x="577" y="146" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.8">results[idx]</text>
  <text x="577" y="166" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">Zero data races</text>

  <text x="340" y="248" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Writing to distinct slice indices after wg.Wait() is race-free under go test -race.</text>
</svg>`
				},
				{
					label: "Sorted slog Output",
					caption: "Results are sorted alphabetically and logged as structured `key=value` lines via `log/slog`.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sorted probe results emitted via log/slog">
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">4. Sort results &amp; emit structured slog records to stdout</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">Deterministic ordering regardless of which goroutine finished first</text>

  <rect x="28" y="76" width="624" height="36" rx="8" fill="#10b981" fill-opacity="0.12" stroke="#10b981"/>
  <text x="46" y="99" font-family="ui-monospace, monospace" font-size="11.5" font-weight="600" fill="currentColor">level=INFO msg=probe target=api.internal healthy=true detail="200 ok"</text>

  <rect x="28" y="120" width="624" height="36" rx="8" fill="#10b981" fill-opacity="0.12" stroke="#10b981"/>
  <text x="46" y="143" font-family="ui-monospace, monospace" font-size="11.5" font-weight="600" fill="currentColor">level=INFO msg=probe target=db.internal healthy=true detail="200 ok"</text>

  <rect x="28" y="164" width="624" height="36" rx="8" fill="#f43f5e" fill-opacity="0.12" stroke="#f43f5e"/>
  <text x="46" y="187" font-family="ui-monospace, monospace" font-size="11.5" font-weight="600" fill="currentColor">level=INFO msg=probe target=legacy.internal healthy=false detail="503 degraded"</text>

  <text x="340" y="246" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Sorting before printing keeps CLI output diffable in CI and shell pipelines.</text>
</svg>`
				}
			]
		},
		code: {
			filename: "cmd/opsctl/main.go",
			runCommand: "go run ./cmd/opsctl",
			source: `package main

import (
	"bytes"
	"fmt"
	"io"
	"os"

	"example.com/opsctl/internal/cli"
)

func main() {
	invocations := [][]string{
		{"version"},
		{"check", "--workers", "2", "--targets", "api.internal,db.internal,legacy.internal"},
		{"check", "--workers", "0"},
	}

	var out bytes.Buffer
	for _, argv := range invocations {
		if err := cli.Run(argv, &out); err != nil {
			fmt.Fprintf(&out, "err: %v\\n", err)
		}
	}
	_, _ = io.Copy(os.Stdout, &out)
}`,
			expectedOutput: `level=INFO msg=opsctl version=v1.4.0
level=INFO msg=probe target=api.internal healthy=true detail="200 ok"
level=INFO msg=probe target=db.internal healthy=true detail="200 ok"
level=INFO msg=probe target=legacy.internal healthy=false detail="503 degraded"
err: workers 0 out of range [1..32]
`,
			walkthrough: [
				{ lines: "12-17", note: "`main` stays minimal, running `version`, a valid `check`, and an invalid `--workers 0` invocation." },
				{ lines: "19-25", note: "`cli.Run` writes structured `slog` records into `out` and returns errors cleanly without calling `os.Exit`." }
			]
		},
		projectFiles: [
			{
				path: "go.mod",
				packageName: "module",
				role: "Go module definition for opsctl",
				source: `module example.com/opsctl

go 1.22`,
				walkthrough: [
					{ lines: "1", note: "Declares `example.com/opsctl` so `cmd/opsctl` can import `internal/cli`, `config`, and `probe`." },
					{ lines: "3", note: "Targets Go 1.22+ standard library (`log/slog`, `flag`, `sync`)." }
				]
			},
			{
				path: "cmd/opsctl/main.go",
				packageName: "main",
				role: "Thin CLI entrypoint invoking internal/cli.Run",
				source: `package main

import (
	"bytes"
	"fmt"
	"io"
	"os"

	"example.com/opsctl/internal/cli"
)

func main() {
	invocations := [][]string{
		{"version"},
		{"check", "--workers", "2", "--targets", "api.internal,db.internal,legacy.internal"},
		{"check", "--workers", "0"},
	}

	var out bytes.Buffer
	for _, argv := range invocations {
		if err := cli.Run(argv, &out); err != nil {
			fmt.Fprintf(&out, "err: %v\\n", err)
		}
	}
	_, _ = io.Copy(os.Stdout, &out)
}`,
				walkthrough: [
					{ lines: "12-17", note: "`main` stays minimal, running `version`, a valid `check`, and an invalid `--workers 0` invocation." },
					{ lines: "19-25", note: "`cli.Run` writes structured `slog` records into `out` and returns errors cleanly without calling `os.Exit`." }
				]
			},
			{
				path: "internal/cli/root.go",
				packageName: "cli",
				role: "Subcommand router, isolated FlagSet, and slog wiring",
				source: `package cli

import (
	"context"
	"errors"
	"flag"
	"fmt"
	"io"
	"log/slog"
	"strings"

	"example.com/opsctl/internal/config"
	"example.com/opsctl/internal/probe"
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

func Run(args []string, stdout io.Writer) error {
	if len(args) == 0 {
		return errors.New("usage: opsctl <check|version> [flags]")
	}
	log := newLogger(stdout)
	switch args[0] {
	case "check":
		return runCheck(args[1:], log)
	case "version":
		log.Info("opsctl", "version", "v1.4.0")
		return nil
	default:
		return fmt.Errorf("unknown subcommand %q", args[0])
	}
}

func runCheck(args []string, log *slog.Logger) error {
	cfg := config.Default()
	fs := flag.NewFlagSet("check", flag.ContinueOnError)
	fs.SetOutput(io.Discard)
	workers := fs.Int("workers", cfg.Workers, "max concurrent probes")
	rawTargets := fs.String("targets", strings.Join(cfg.Targets, ","), "comma-separated targets")
	if err := fs.Parse(args); err != nil {
		return fmt.Errorf("check flags: %w", err)
	}

	cfg.Workers = *workers
	cfg.Targets = strings.Split(*rawTargets, ",")
	if err := cfg.Validate(); err != nil {
		return err
	}

	ctx, cancel := context.WithTimeout(context.Background(), cfg.Timeout)
	defer cancel()

	for _, res := range probe.CheckAll(ctx, cfg.Targets, cfg.Workers) {
		log.Info("probe", "target", res.Target, "healthy", res.Healthy, "detail", res.Detail)
	}
	return nil
}`,
				walkthrough: [
					{ lines: "16-24", note: "`newLogger` builds a deterministic `slog.TextHandler` writing to the injected `io.Writer`." },
					{ lines: "26-40", note: "`Run` dispatches `check` and `version` subcommands without touching global state." },
					{ lines: "42-56", note: "`runCheck` parses flags into `config.Default()` via `flag.NewFlagSet` and calls `cfg.Validate()`." },
					{ lines: "58-64", note: "Applies `context.WithTimeout` and logs sorted `probe.CheckAll` results." }
				]
			},
			{
				path: "internal/config/config.go",
				packageName: "config",
				role: "Typed configuration defaults and input validation",
				source: `package config

import (
	"errors"
	"fmt"
	"time"
)

type Config struct {
	Timeout time.Duration
	Workers int
	Targets []string
}

func Default() Config {
	return Config{
		Timeout: 200 * time.Millisecond,
		Workers: 2,
		Targets: []string{"api.internal", "db.internal", "legacy.internal"},
	}
}

func (c Config) Validate() error {
	if c.Timeout <= 0 {
		return errors.New("timeout must be positive")
	}
	if c.Workers < 1 || c.Workers > 32 {
		return fmt.Errorf("workers %d out of range [1..32]", c.Workers)
	}
	if len(c.Targets) == 0 {
		return errors.New("at least one target is required")
	}
	return nil
}`,
				walkthrough: [
					{ lines: "9-21", note: "`Config` and `Default()` keep CLI defaults explicit and inspectable." },
					{ lines: "23-34", note: "`Validate()` enforces positive timeout, bounded `Workers [1..32]`, and non-empty targets." }
				]
			},
			{
				path: "internal/probe/checker.go",
				packageName: "probe",
				role: "Bounded WaitGroup + semaphore concurrent target checker",
				source: `package probe

import (
	"context"
	"sort"
	"strings"
	"sync"
)

type Result struct {
	Target  string
	Healthy bool
	Detail  string
}

// CheckAll fans out target health probes up to maxWorkers concurrency
// and respects ctx cancellation, returning results sorted by Target.
func CheckAll(ctx context.Context, targets []string, maxWorkers int) []Result {
	sem := make(chan struct{}, maxWorkers)
	results := make([]Result, len(targets))
	var wg sync.WaitGroup

	for i, t := range targets {
		wg.Add(1)
		go func(idx int, target string) {
			defer wg.Done()
			select {
			case sem <- struct{}{}:
				defer func() { <-sem }()
			case <-ctx.Done():
				results[idx] = Result{Target: target, Healthy: false, Detail: ctx.Err().Error()}
				return
			}
			results[idx] = probeTarget(ctx, target)
		}(i, t)
	}

	wg.Wait()
	sort.Slice(results, func(i, j int) bool {
		return results[i].Target < results[j].Target
	})
	return results
}

func probeTarget(ctx context.Context, target string) Result {
	if err := ctx.Err(); err != nil {
		return Result{Target: target, Healthy: false, Detail: err.Error()}
	}
	if strings.HasPrefix(target, "legacy") {
		return Result{Target: target, Healthy: false, Detail: "503 degraded"}
	}
	return Result{Target: target, Healthy: true, Detail: "200 ok"}
}`,
				walkthrough: [
					{ lines: "18-36", note: "Buffered `sem` channel caps active probes at `maxWorkers`; `select` honors `ctx.Done()` before blocking." },
					{ lines: "38-42", note: "Waits on `wg.Wait()` and sorts `results` by `Target` for deterministic output." }
				]
			}
		]
	},
	{
		id: "proj-data-pipeline",
		level: "Project",
		category: "Data Processing",
		number: "30",
		title: "Concurrent Data Processing Pipeline",
		tagline: "Compose a streaming ingest -> bounded fan-out -> fan-in aggregator pipeline over typed Go channels.",
		explanation: [
			{
				heading: "Package Architecture & Why Each Package Exists",
				body: "Data pipelines stay clear when each stage is its own package communicating exclusively via typed read-only channels (`<-chan`). `internal/ingest` reads lines lazily with `bufio.Scanner` and emits `Event` values; `internal/transform` fans work across N bounded worker goroutines; `internal/sink` reduces the merged `Metric` stream into sorted `ServiceStats`; and `cmd/pipeline/main.go` connects the three stages."
			},
			{
				heading: "Concurrency & Data Flow",
				body: "Channel ownership follows Go's golden rule: the stage that creates a channel is responsible for closing it. `ingest.Stream` closes `out` and sends any `scanner.Err()` on `errCh`. `transform.FanOut` launches `workers` goroutines reading from `events`, plus one coordinator goroutine that runs `wg.Wait()` and then closes the merged `metrics` channel—allowing `sink.Aggregate` to simply `for m := range in` until completion."
			}
		],
		keyTakeaways: [
			"Follow channel ownership: only the producer creates and closes its output channel (`defer close(out)`).",
			"Return `<-chan T` (receive-only) from pipeline stages so downstream code cannot accidentally send or close upstream channels.",
			"Use a dedicated `go func() { wg.Wait(); close(out) }()` coordinator to close a fan-in channel cleanly after all workers exit.",
			"Sort aggregated map keys at the sink boundary so pipeline summaries are deterministic."
		],
		visual: {
			type: "stepper",
			steps: [
				{
					label: "Stage Packages",
					caption: "`cmd/pipeline` composes three typed channel stages: `internal/ingest` -> `internal/transform` -> `internal/sink`.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three-stage pipeline package architecture">
  <defs>
    <marker id="arr-c30-s1" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0ea5e9"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">1. Three-stage pipeline connected by typed receive-only channels</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">ingest.Stream -&gt; transform.FanOut -&gt; sink.Aggregate</text>

  <rect x="28" y="88" width="174" height="96" rx="10" fill="#8b5cf6" fill-opacity="0.12" stroke="#8b5cf6" stroke-width="1.5"/>
  <rect x="44" y="100" width="136" height="22" rx="6" fill="#7c3aed"/>
  <text x="112" y="115" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="#ffffff">internal/ingest</text>
  <text x="115" y="148" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">bufio.Scanner</text>
  <text x="115" y="168" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.78">&lt;-chan Event</text>

  <line x1="202" y1="136" x2="244" y2="136" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c30-s1)"/>

  <rect x="254" y="88" width="184" height="96" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
  <rect x="270" y="100" width="152" height="22" rx="6" fill="#0284c7"/>
  <text x="346" y="115" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="#ffffff">internal/transform</text>
  <text x="346" y="148" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">3 Fan-Out Workers</text>
  <text x="346" y="168" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.78">&lt;-chan Metric</text>

  <line x1="438" y1="136" x2="480" y2="136" stroke="#0ea5e9" stroke-width="2" marker-end="url(#arr-c30-s1)"/>

  <rect x="490" y="88" width="162" height="96" rx="10" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <rect x="506" y="100" width="124" height="22" rx="6" fill="#059669"/>
  <text x="568" y="115" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="#ffffff">internal/sink</text>
  <text x="571" y="148" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">Aggregate</text>
  <text x="571" y="168" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="currentColor" opacity="0.78">[]ServiceStats</text>

  <text x="340" y="246" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Each stage runs concurrently and passes typed structs without sharing mutable memory.</text>
</svg>`
				},
				{
					label: "Streaming Ingest",
					caption: "`ingest.Stream` scans CSV lines from `io.Reader` and emits parsed `Event` structs onto `out`.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Streaming ingest from io.Reader into Event channel">
  <defs>
    <marker id="arr-c30-s2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#10b981"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">2. Stream parses lines lazily and owns closing out + errCh</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">defer close(out); defer close(errCh)</text>

  <rect x="28" y="84" width="208" height="114" rx="10" fill="#64748b" fill-opacity="0.10" stroke="#64748b" stroke-opacity="0.4"/>
  <text x="44" y="114" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">io.Reader (CSV)</text>
  <text x="44" y="140" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor">"auth,12,200"</text>
  <text x="44" y="162" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor">"billing,85,503"</text>
  <text x="44" y="184" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.75">"search,110,500"</text>

  <line x1="236" y1="141" x2="294" y2="141" stroke="#10b981" stroke-width="2" marker-end="url(#arr-c30-s2)"/>

  <rect x="304" y="84" width="348" height="114" rx="10" fill="#8b5cf6" fill-opacity="0.12" stroke="#8b5cf6" stroke-width="1.5"/>
  <rect x="320" y="98" width="150" height="22" rx="6" fill="#7c3aed"/>
  <text x="395" y="113" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#ffffff">ingest.Stream</text>
  <text x="320" y="144" font-family="ui-monospace, monospace" font-size="12" fill="currentColor">out &lt;- Event{Service, Latency, Status}</text>
  <text x="320" y="170" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.8">errCh &lt;- scanner.Err() on EOF</text>

  <text x="340" y="248" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Returning (&lt;-chan Event, &lt;-chan error) separates data flow from terminal I/O errors.</text>
</svg>`
				},
				{
					label: "Fan-Out / Fan-In",
					caption: "3 workers pull from `events`, transform `Status >= 500` into `IsError`, and fan into one `metrics` channel.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bounded 3-worker fan-out and WaitGroup-closed fan-in">
  <defs>
    <marker id="arr-c30-s3" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0ea5e9"/>
    </marker>
  </defs>
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">3. Bounded Fan-Out workers + WaitGroup-guarded Fan-In close</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">go func() { wg.Wait(); close(out) }()</text>

  <rect x="28" y="96" width="136" height="92" rx="10" fill="#8b5cf6" fill-opacity="0.12" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="96" y="136" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">&lt;-chan Event</text>
  <text x="96" y="158" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.75">6 events</text>

  <line x1="164" y1="142" x2="218" y2="92" stroke="#0ea5e9" stroke-width="1.8" marker-end="url(#arr-c30-s3)"/>
  <line x1="164" y1="142" x2="218" y2="142" stroke="#0ea5e9" stroke-width="1.8" marker-end="url(#arr-c30-s3)"/>
  <line x1="164" y1="142" x2="218" y2="192" stroke="#0ea5e9" stroke-width="1.8" marker-end="url(#arr-c30-s3)"/>

  <rect x="228" y="72" width="184" height="38" rx="8" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9"/>
  <text x="320" y="96" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" font-weight="600" fill="currentColor">Worker 1: IsError = Status&gt;=500</text>

  <rect x="228" y="123" width="184" height="38" rx="8" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9"/>
  <text x="320" y="147" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" font-weight="600" fill="currentColor">Worker 2: IsError = Status&gt;=500</text>

  <rect x="228" y="174" width="184" height="38" rx="8" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9"/>
  <text x="320" y="198" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" font-weight="600" fill="currentColor">Worker 3: IsError = Status&gt;=500</text>

  <line x1="412" y1="92" x2="466" y2="132" stroke="#0ea5e9" stroke-width="1.8" marker-end="url(#arr-c30-s3)"/>
  <line x1="412" y1="142" x2="466" y2="142" stroke="#0ea5e9" stroke-width="1.8" marker-end="url(#arr-c30-s3)"/>
  <line x1="412" y1="192" x2="466" y2="152" stroke="#0ea5e9" stroke-width="1.8" marker-end="url(#arr-c30-s3)"/>

  <rect x="476" y="96" width="176" height="92" rx="10" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <text x="564" y="132" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="currentColor">&lt;-chan Metric</text>
  <text x="564" y="156" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="currentColor" opacity="0.78">Closed after wg.Wait()</text>

  <text x="340" y="252" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Closing out only after wg.Wait() prevents "send on closed channel" panics.</text>
</svg>`
				},
				{
					label: "Sorted Aggregation",
					caption: "`sink.Aggregate` reduces the merged channel in a single goroutine (no mutex needed) and sorts by `Service`.",
					svg: `<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Single-goroutine sink aggregator producing sorted ServiceStats">
  <text x="28" y="32" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="currentColor">4. Single-goroutine sink aggregates lock-free &amp; sorts keys</text>
  <text x="28" y="50" font-family="ui-monospace, monospace" font-size="11.5" fill="currentColor" opacity="0.68">for m := range in { ... }  // safe map ownership in 1 goroutine</text>

  <rect x="28" y="78" width="624" height="36" rx="8" fill="#10b981" fill-opacity="0.12" stroke="#10b981"/>
  <text x="46" y="101" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">service=auth     count=2  errors=0  max_ms=19</text>

  <rect x="28" y="122" width="624" height="36" rx="8" fill="#f59e0b" fill-opacity="0.12" stroke="#f59e0b"/>
  <text x="46" y="145" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">service=billing  count=2  errors=1  max_ms=85</text>

  <rect x="28" y="166" width="624" height="36" rx="8" fill="#f59e0b" fill-opacity="0.12" stroke="#f59e0b"/>
  <text x="46" y="189" font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" fill="currentColor">service=search   count=2  errors=1  max_ms=110</text>

  <text x="340" y="248" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="currentColor" opacity="0.72">Fan-in moves synchronization into the channel so sink.Aggregate needs zero locks.</text>
</svg>`
				}
			]
		},
		code: {
			filename: "cmd/pipeline/main.go",
			runCommand: "go run ./cmd/pipeline",
			source: `package main

import (
	"context"
	"fmt"
	"strings"

	"example.com/datapipeline/internal/ingest"
	"example.com/datapipeline/internal/sink"
	"example.com/datapipeline/internal/transform"
)

func main() {
	rawCSV := strings.Join([]string{
		"auth,12,200",
		"billing,85,503",
		"auth,19,200",
		"search,44,200",
		"billing,32,200",
		"search,110,500",
	}, "\\n")

	ctx := context.Background()
	events, errCh := ingest.Stream(ctx, strings.NewReader(rawCSV))
	metrics := transform.FanOut(ctx, events, 3)
	stats := sink.Aggregate(metrics)

	if err := <-errCh; err != nil {
		fmt.Println("ingest error:", err)
		return
	}

	for _, st := range stats {
		fmt.Printf("service=%-8s count=%d errors=%d max_ms=%d\\n", st.Service, st.Count, st.Errors, st.MaxLatMs)
	}
}`,
			expectedOutput: `service=auth     count=2 errors=0 max_ms=19
service=billing  count=2 errors=1 max_ms=85
service=search   count=2 errors=1 max_ms=110
`,
			walkthrough: [
				{ lines: "23-26", note: "Composes the 3 concurrent stages: `ingest.Stream` -> 3 `transform.FanOut` workers -> `sink.Aggregate`." },
				{ lines: "28-31", note: "Drains `errCh` after `Aggregate` finishes so upstream `bufio.Scanner` errors are never ignored." },
				{ lines: "33-35", note: "Prints deterministic per-service counts, error totals, and peak latency." }
			]
		},
		projectFiles: [
			{
				path: "go.mod",
				packageName: "module",
				role: "Go module definition for datapipeline",
				source: `module example.com/datapipeline

go 1.22`,
				walkthrough: [
					{ lines: "1", note: "Defines `example.com/datapipeline` for clean `internal/ingest`, `transform`, and `sink` imports." },
					{ lines: "3", note: "Targets Go 1.22+." }
				]
			},
			{
				path: "cmd/pipeline/main.go",
				packageName: "main",
				role: "Pipeline entrypoint connecting ingest, transform, and sink",
				source: `package main

import (
	"context"
	"fmt"
	"strings"

	"example.com/datapipeline/internal/ingest"
	"example.com/datapipeline/internal/sink"
	"example.com/datapipeline/internal/transform"
)

func main() {
	rawCSV := strings.Join([]string{
		"auth,12,200",
		"billing,85,503",
		"auth,19,200",
		"search,44,200",
		"billing,32,200",
		"search,110,500",
	}, "\\n")

	ctx := context.Background()
	events, errCh := ingest.Stream(ctx, strings.NewReader(rawCSV))
	metrics := transform.FanOut(ctx, events, 3)
	stats := sink.Aggregate(metrics)

	if err := <-errCh; err != nil {
		fmt.Println("ingest error:", err)
		return
	}

	for _, st := range stats {
		fmt.Printf("service=%-8s count=%d errors=%d max_ms=%d\\n", st.Service, st.Count, st.Errors, st.MaxLatMs)
	}
}`,
				walkthrough: [
					{ lines: "23-26", note: "Composes the 3 concurrent stages: `ingest.Stream` -> 3 `transform.FanOut` workers -> `sink.Aggregate`." },
					{ lines: "28-31", note: "Drains `errCh` after `Aggregate` finishes so upstream `bufio.Scanner` errors are never ignored." },
					{ lines: "33-35", note: "Prints deterministic per-service counts, error totals, and peak latency." }
				]
			},
			{
				path: "internal/ingest/reader.go",
				packageName: "ingest",
				role: "Streaming bufio.Scanner CSV reader emitting <-chan Event",
				source: `package ingest

import (
	"bufio"
	"context"
	"io"
	"strconv"
	"strings"
)

type Event struct {
	Service   string
	LatencyMs int
	Status    int
}

// Stream parses CSV lines ("service,latency_ms,status") from r using bufio.Scanner
// and emits Events until EOF or ctx cancellation.
func Stream(ctx context.Context, r io.Reader) (<-chan Event, <-chan error) {
	out := make(chan Event, 4)
	errCh := make(chan error, 1)

	go func() {
		defer close(out)
		defer close(errCh)

		scanner := bufio.NewScanner(r)
		for scanner.Scan() {
			parts := strings.Split(strings.TrimSpace(scanner.Text()), ",")
			if len(parts) != 3 {
				continue
			}
			lat, err1 := strconv.Atoi(parts[1])
			code, err2 := strconv.Atoi(parts[2])
			if err1 != nil || err2 != nil {
				continue
			}
			select {
			case out <- Event{Service: parts[0], LatencyMs: lat, Status: code}:
			case <-ctx.Done():
				errCh <- ctx.Err()
				return
			}
		}
		errCh <- scanner.Err()
	}()

	return out, errCh
}`,
				walkthrough: [
					{ lines: "19-26", note: "Producer owns `out` and `errCh` and closes both via `defer`." },
					{ lines: "27-45", note: "Parses lines lazily with `bufio.Scanner`, respects `ctx.Done()` on send, and forwards `scanner.Err()`." }
				]
			},
			{
				path: "internal/transform/worker.go",
				packageName: "transform",
				role: "Bounded fan-out worker pool and fan-in channel closer",
				source: `package transform

import (
	"context"
	"sync"

	"example.com/datapipeline/internal/ingest"
)

type Metric struct {
	Service   string
	LatencyMs int
	IsError   bool
}

// FanOut launches a bounded pool of worker goroutines that transform Events
// into Metrics and fan them into a single output channel closed on completion.
func FanOut(ctx context.Context, in <-chan ingest.Event, workers int) <-chan Metric {
	out := make(chan Metric, 4)
	var wg sync.WaitGroup

	for i := 0; i < workers; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			for ev := range in {
				m := Metric{
					Service:   ev.Service,
					LatencyMs: ev.LatencyMs,
					IsError:   ev.Status >= 500,
				}
				select {
				case out <- m:
				case <-ctx.Done():
					return
				}
			}
		}()
	}

	go func() {
		wg.Wait()
		close(out)
	}()

	return out
}`,
				walkthrough: [
					{ lines: "22-39", note: "Spawns `workers` goroutines reading concurrently from `in` until `in` closes." },
					{ lines: "41-44", note: "Coordinator goroutine waits for all workers via `wg.Wait()` before closing the merged `out` channel." }
				]
			},
			{
				path: "internal/sink/aggregator.go",
				packageName: "sink",
				role: "Single-goroutine fan-in aggregator returning sorted stats",
				source: `package sink

import (
	"sort"

	"example.com/datapipeline/internal/transform"
)

type ServiceStats struct {
	Service  string
	Count    int
	Errors   int
	MaxLatMs int
}

// Aggregate fans in Metrics from the single merged channel and returns
// per-service statistics sorted alphabetically for deterministic reporting.
func Aggregate(in <-chan transform.Metric) []ServiceStats {
	bySvc := make(map[string]*ServiceStats)
	for m := range in {
		st, ok := bySvc[m.Service]
		if !ok {
			st = &ServiceStats{Service: m.Service}
			bySvc[m.Service] = st
		}
		st.Count++
		if m.IsError {
			st.Errors++
		}
		if m.LatencyMs > st.MaxLatMs {
			st.MaxLatMs = m.LatencyMs
		}
	}

	out := make([]ServiceStats, 0, len(bySvc))
	for _, st := range bySvc {
		out = append(out, *st)
	}
	sort.Slice(out, func(i, j int) bool {
		return out[i].Service < out[j].Service
	})
	return out
}`,
				walkthrough: [
					{ lines: "18-33", note: "Consumes the merged `in` channel in a single goroutine so map updates require zero locks." },
					{ lines: "35-42", note: "Sorts `ServiceStats` alphabetically by `Service` for deterministic reporting." }
				]
			}
		]
	}
]);
