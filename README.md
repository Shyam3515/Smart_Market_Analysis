# MarketLens — Smart Marketplace Search & Algorithm Performance

A responsive, browser-based marketplace project for comparing exact search strategies, memory-access patterns, dynamic-array growth, fingerprint-based duplicate candidates and computational cost models.

## Run the project
1. Extract the ZIP file.
2. Open the `smart-marketplace-search` folder in VS Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension.
4. Use the left navigation to explore the catalogue, search lab, analytics and cost models.

No backend, package installation or API key is required. The project uses a fixed local demo catalogue and runs fully in the browser.

## Algorithms and experiments
- **Linear scan:** exact baseline that checks every record.
- **Indirect-reference scan:** traverses an index list and dereferences records.
- **Category hash index:** builds a `Map` keyed by category, then filters the matching candidate set. Index construction and query time are reported separately.
- **Contiguous vs indirect layout:** measures sequential object-array traversal against index-based reference traversal using the same records.
- **Doubling buffer:** simulates append operations, resize events and copied elements to demonstrate amortised constant append cost.
- **Fingerprint duplicate candidates:** uses a deliberately small fingerprint space to create collisions; exact string verification prevents unequal records from being treated as duplicates.

## Dashboard interpretation
The algorithm comparison uses the same active query and catalogue fixture. Every search strategy is checked against an independent correctness oracle. Browser timings are local measurements and are sensitive to JIT compilation, warm-up, background tasks and runtime implementation. Treat small timing differences cautiously.

The layout experiment does not expose hardware cache counters. Cache misses, branch-prediction events, SIMD execution, NUMA locality and GPU host/device transfer costs are not directly measured by this browser-only project. These topics should be interpreted from supplied profiling traces or external C++ profiling tools when available.

The scale-up table reports analytical estimates:
- RAM scan work: `n` record checks.
- External-memory full scan: `ceil(n / B)` block transfers.
- Balanced parallel illustration: work `W = n`, ideal span approximately `ceil(n / P)`, excluding scheduling, communication and contention.

The doubling-buffer experiment reports total copied elements across a sequence of appends. The fingerprint experiment deliberately uses a tiny fingerprint space and always performs exact verification before confirming equality.

## Reproducibility
Use **Run comparison** to collect a fresh set of algorithm measurements. Use **Run experiments** to refresh the buffer and fingerprint experiments. Export the experiment JSON to preserve the catalogue fixture, active query, activity history, notes and evidence checklist.

## Files
- `index.html` — dashboard and experiment interface.
- `styles.css` — responsive visual design.
- `app.js` — fixture, algorithms, correctness oracle, benchmarks and cost estimates.
