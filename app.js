const starterProducts = [
  {
    id: "LAP-001",
    name: "Acer Aspire 7",
    brand: "Acer",
    category: "Laptop",
    price: 54990,
    stock: 12,
    icon: "💻",
  },
  {
    id: "LAP-002",
    name: "HP Pavilion 15",
    brand: "HP",
    category: "Laptop",
    price: 62990,
    stock: 7,
    icon: "💻",
  },
  {
    id: "LAP-003",
    name: "Lenovo IdeaPad Slim 5",
    brand: "Lenovo",
    category: "Laptop",
    price: 69990,
    stock: 0,
    icon: "💻",
  },
  {
    id: "LAP-004",
    name: "ASUS Vivobook 16",
    brand: "ASUS",
    category: "Laptop",
    price: 58990,
    stock: 9,
    icon: "💻",
  },
  {
    id: "LAP-005",
    name: "Dell Inspiron 14",
    brand: "Dell",
    category: "Laptop",
    price: 74990,
    stock: 4,
    icon: "💻",
  },
  {
    id: "LAP-006",
    name: "Apple MacBook Air M2",
    brand: "Apple",
    category: "Laptop",
    price: 89990,
    stock: 5,
    icon: "💻",
  },
  {
    id: "LAP-007",
    name: "MSI Modern 14",
    brand: "MSI",
    category: "Laptop",
    price: 47990,
    stock: 0,
    icon: "💻",
  },
  {
    id: "LAP-008",
    name: "HP Victus Gaming",
    brand: "HP",
    category: "Laptop",
    price: 79990,
    stock: 3,
    icon: "💻",
  },
  {
    id: "LAP-009",
    name: "Lenovo LOQ 15",
    brand: "Lenovo",
    category: "Laptop",
    price: 84990,
    stock: 6,
    icon: "💻",
  },
  {
    id: "LAP-010",
    name: "Acer Nitro V",
    brand: "Acer",
    category: "Laptop",
    price: 72990,
    stock: 2,
    icon: "💻",
  },
  {
    id: "MON-011",
    name: "LG UltraGear 24",
    brand: "LG",
    category: "Monitor",
    price: 12999,
    stock: 15,
    icon: "🖥️",
  },
  {
    id: "MON-012",
    name: "Samsung Smart Monitor",
    brand: "Samsung",
    category: "Monitor",
    price: 18999,
    stock: 0,
    icon: "🖥️",
  },
  {
    id: "MON-013",
    name: "Dell 27 USB-C",
    brand: "Dell",
    category: "Monitor",
    price: 24999,
    stock: 8,
    icon: "🖥️",
  },
  {
    id: "MON-014",
    name: "Acer Nitro VG",
    brand: "Acer",
    category: "Monitor",
    price: 15999,
    stock: 11,
    icon: "🖥️",
  },
  {
    id: "PHN-015",
    name: "Samsung Galaxy A55",
    brand: "Samsung",
    category: "Phone",
    price: 26999,
    stock: 10,
    icon: "📱",
  },
  {
    id: "PHN-016",
    name: "OnePlus Nord CE",
    brand: "OnePlus",
    category: "Phone",
    price: 22999,
    stock: 0,
    icon: "📱",
  },
  {
    id: "PHN-017",
    name: "Apple iPhone 15",
    brand: "Apple",
    category: "Phone",
    price: 59900,
    stock: 3,
    icon: "📱",
  },
  {
    id: "PHN-018",
    name: "Google Pixel 8a",
    brand: "Google",
    category: "Phone",
    price: 39999,
    stock: 6,
    icon: "📱",
  },
  {
    id: "TAB-019",
    name: "Samsung Galaxy Tab S9",
    brand: "Samsung",
    category: "Tablet",
    price: 54999,
    stock: 4,
    icon: "▣",
  },
  {
    id: "TAB-020",
    name: "Lenovo Tab P12",
    brand: "Lenovo",
    category: "Tablet",
    price: 27999,
    stock: 0,
    icon: "▣",
  },
];
let products = structuredClone(starterProducts);
let lastRun = null,
  history = [],
  stockOnly = true;
const $ = (id) => document.getElementById(id);
const money = (n) => "₹" + Number(n).toLocaleString("en-IN");
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );

function showPage(name) {
  document
    .querySelectorAll(".page")
    .forEach((p) => p.classList.toggle("active", p.id === "page-" + name));
  document
    .querySelectorAll(".nav-link")
    .forEach((b) => b.classList.toggle("active", b.dataset.page === name));
  const titles = {
    overview: "Overview",
    catalogue: "Product catalogue",
    search: "Search lab",
    analytics: "Real-time analytics",
    models: "Computational cost models",
    repro: "Reproducibility",
    advanced: "Advanced data structures",
    probabilistic: "Probabilistic data structures · L13–L16",
  };
  $("page-title").textContent = titles[name] || "Overview";
  if (name === "analytics") renderAnalytics();
  if (name === "models") renderModels();
}
document
  .querySelectorAll(".nav-link")
  .forEach((b) => b.addEventListener("click", () => showPage(b.dataset.page)));
document
  .querySelectorAll("[data-go]")
  .forEach((b) => b.addEventListener("click", () => showPage(b.dataset.go)));

function renderCatalogue(filter = "") {
  const rows = products.filter((p) =>
    (p.name + " " + p.brand + " " + p.category + " " + p.id)
      .toLowerCase()
      .includes(filter.toLowerCase()),
  );
  $("catalogue-count").textContent = rows.length + " products";
  $("catalogue-body").innerHTML =
    rows
      .map(
        (p) =>
          `<tr><td><div class="product-name"><span class="product-thumb">${p.icon}</span>${esc(p.name)}</div></td><td>${p.id}</td><td>${p.category}</td><td><b>${money(p.price)}</b></td><td><span class="stock-badge ${p.stock > 0 ? "yes" : "no"}">${p.stock > 0 ? "In stock" : "Out of stock"}</span></td><td>${p.stock}</td></tr>`,
      )
      .join("") ||
    '<tr><td colspan="6" class="empty">No products match your search.</td></tr>';
}
$("catalogue-filter").addEventListener("input", (e) =>
  renderCatalogue(e.target.value),
);
$("reset-data").addEventListener("click", () => {
  products = structuredClone(starterProducts);
  lastRun = null;
  history = [];
  renderAll();
  runEngineeringExperiments();
});
$("price-limit").addEventListener(
  "input",
  (e) => ($("price-label").textContent = money(e.target.value)),
);
document.querySelectorAll("[data-stock]").forEach((b) =>
  b.addEventListener("click", () => {
    stockOnly = b.dataset.stock === "true";
    document
      .querySelectorAll("[data-stock]")
      .forEach((x) => x.classList.toggle("active", x === b));
  }),
);

function linearSearch(data, query) {
  const found = [];
  let checks = 0;
  for (const p of data) {
    checks++;
    if (
      (query.category === "All" || p.category === query.category) &&
      p.price < query.maxPrice &&
      (!query.inStock || p.stock > 0)
    )
      found.push(p);
  }
  return { found, checks };
}
function correctnessOracle(data, query) {
  return data
    .filter(
      (p) =>
        (query.category === "All" || p.category === query.category) &&
        p.price < query.maxPrice &&
        (!query.inStock || p.stock > 0),
    )
    .map((p) => p.id)
    .sort();
}
function runSearch() {
  const query = {
    category: $("category").value,
    maxPrice: Number($("price-limit").value),
    inStock: stockOnly,
  };
  const start = performance.now(),
    result = linearSearch(products, query),
    elapsed = performance.now() - start;
  const expected = correctnessOracle(products, query);
  const observed = result.found.map((p) => p.id).sort();
  const passed = JSON.stringify(expected) === JSON.stringify(observed);
  const blockSize = Math.max(1, Number($("block-size")?.value) || 4);
  const blocks = Math.ceil(result.checks / blockSize);
  lastRun = {
    query,
    matchIds: observed,
    checks: result.checks,
    blocks,
    elapsed: Number(elapsed.toFixed(4)),
    passed,
    time: new Date().toISOString(),
    datasetSize: products.length,
  };
  $("match-count").textContent = result.found.length;
  $("match-subtitle").textContent =
    `${query.category === "All" ? "All categories" : query.category + "s"} below ${money(query.maxPrice)}${query.inStock ? ", in stock" : ""}`;
  $("metric-examined").textContent = result.checks;
  $("metric-blocks").textContent = blocks;
  $("metric-time").textContent = elapsed.toFixed(3) + " ms";
  $("scan-percent").textContent = products.length ? "100%" : "0%";
  $("oracle-status").textContent = passed
    ? "✓ ORACLE PASSED"
    : "✕ ORACLE FAILED";
  $("oracle-status").className = "oracle-status " + (passed ? "pass" : "");
  $("result-caption").textContent =
    `${result.found.length} result(s) · ${result.checks} record checks · ${blocks} simulated block reads`;
  $("results-body").innerHTML =
    result.found
      .map(
        (p) =>
          `<tr><td><div class="product-name"><span class="product-thumb">${p.icon}</span>${esc(p.name)}</div></td><td>${p.id}</td><td><b>${money(p.price)}</b></td><td><span class="stock-badge yes">${p.stock} available</span></td></tr>`,
      )
      .join("") ||
    '<tr><td colspan="4" class="empty">No products satisfy this query.</td></tr>';
  history.unshift({
    time: new Date().toLocaleTimeString(),
    label: `${query.category} below ${money(query.maxPrice)}`,
    matches: result.found.length,
    checks: result.checks,
    passed,
  });
  $("record-run").textContent = new Date().toLocaleString();
  $("record-validation").textContent = passed ? "Passed" : "Failed";
  $("record-block").textContent = blockSize + " records";
  renderAnalytics();
}
$("run-search").addEventListener("click", runSearch);

function activeQuery() {
  return {
    category: $("category").value,
    maxPrice: Number($("price-limit").value),
    inStock: stockOnly,
  };
}
function matchesQuery(p, q) {
  return (
    (q.category === "All" || p.category === q.category) &&
    p.price < q.maxPrice &&
    (!q.inStock || p.stock > 0)
  );
}
function timedAverage(fn, repeats = 1200) {
  fn(); // warm-up
  const t0 = performance.now();
  for (let i = 0; i < repeats; i++) fn();
  return (performance.now() - t0) / repeats;
}
function runAlgorithmComparison() {
  const q = activeQuery(),
    expected = correctnessOracle(products, q),
    n = products.length;
  const direct = () =>
    products
      .filter((p) => matchesQuery(p, q))
      .map((p) => p.id)
      .sort();
  const indirectOrder = products.map((_, i) => i);
  const indirect = () => {
    const out = [];
    for (const ix of indirectOrder) {
      const p = products[ix];
      if (matchesQuery(p, q)) out.push(p.id);
    }
    return out.sort();
  };
  const indexStart = performance.now(),
    byCategory = new Map();
  for (const p of products) {
    if (!byCategory.has(p.category)) byCategory.set(p.category, []);
    byCategory.get(p.category).push(p);
  }
  const indexBuild = performance.now() - indexStart;
  const indexed = () => {
    const pool =
      q.category === "All" ? products : byCategory.get(q.category) || [];
    return pool
      .filter((p) => p.price < q.maxPrice && (!q.inStock || p.stock > 0))
      .map((p) => p.id)
      .sort();
  };
  const fingerprint = () => {
    const buckets = new Map();
    for (const p of products) {
      const fp = (p.name.length % 5).toString();
      if (!buckets.has(fp)) buckets.set(fp, []);
      buckets.get(fp).push(p.name);
    }
    let checks = 0;
    for (const names of buckets.values())
      for (let i = 0; i < names.length; i++)
        for (let j = i + 1; j < names.length; j++) {
          checks++;
          if (names[i] === names[j]) {
          }
        }
    return checks;
  };
  const algs = [
    {
      name: "Linear scan",
      work: `${n} records`,
      time: timedAverage(direct),
      build: "0 ms",
      ids: direct(),
    },
    {
      name: "Indirect-reference scan",
      work: `${n} dereferences`,
      time: timedAverage(indirect),
      build: "Reference list ready",
      ids: indirect(),
    },
    {
      name: "Category hash index",
      work: `${q.category === "All" ? n : (byCategory.get(q.category) || []).length} candidates`,
      time: timedAverage(indexed),
      build: indexBuild,
      ids: indexed(),
    },
  ];
  const fmt = (x) =>
    x < 0.001 ? (x * 1000).toFixed(3) + " µs" : x.toFixed(4) + " ms";
  $("algorithm-comparison-body").innerHTML = algs
    .map((a) => {
      const ok = JSON.stringify(a.ids) === JSON.stringify(expected);
      return `<tr><td><b>${a.name}</b></td><td>${a.work}</td><td>${fmt(a.time)}</td><td>${typeof a.build === "number" ? fmt(a.build) : a.build}</td><td><span class="stock-badge ${ok ? "yes" : "no"}">${ok ? "PASS" : "FAIL"}</span></td></tr>`;
    })
    .join("");
  const repeats = 3500,
    layoutDirect = timedAverage(() => {
      let sum = 0;
      for (const p of products) sum += p.price;
      return sum;
    }, repeats);
  const layoutIndirect = timedAverage(() => {
    let sum = 0;
    for (const ix of indirectOrder) sum += products[ix].price;
    return sum;
  }, repeats);
  $("layout-comparison-body").innerHTML = [
    [
      "Contiguous object array",
      n,
      fmt(layoutDirect),
      "Sequential traversal; likely better locality in low-level layouts.",
    ],
    [
      "Indirect references",
      n,
      fmt(layoutIndirect),
      "Extra reference chasing; browser runtime does not expose cache-miss counters.",
    ],
  ]
    .map(
      (r) =>
        `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`,
    )
    .join("");
  runEngineeringExperiments();
  history.unshift({
    time: new Date().toLocaleTimeString(),
    label: "Algorithm comparison",
    matches: expected.length,
    checks: n,
    passed: algs.every(
      (a) => JSON.stringify(a.ids) === JSON.stringify(expected),
    ),
  });
  renderAnalytics();
}
function runEngineeringExperiments() {
  const count = 1000;
  let capacity = 1,
    copies = 0,
    resizes = 0;
  for (let i = 0; i < count; i++) {
    if (i === capacity) {
      copies += capacity;
      capacity *= 2;
      resizes++;
    }
  }
  $("engineering-metrics").innerHTML =
    `<div><span>Dynamic buffer</span><b>${copies.toLocaleString()} copies · ${resizes} resizes</b></div><div><span>Fingerprint check</span><b>Exact verification enabled</b></div>`;
  if ($("buffer-result"))
    $("buffer-result").textContent =
      `${count} appends · ${copies} copied elements · ${(copies / count).toFixed(2)} copies/append amortised`;
  const names = products.map((p) => p.name).concat(products[0]?.name || []);
  const groups = new Map();
  names.forEach((name) => {
    const fp = String(name.length % 5);
    if (!groups.has(fp)) groups.set(fp, []);
    groups.get(fp).push(name);
  });
  let candidateChecks = 0,
    collisions = 0,
    duplicates = 0;
  for (const group of groups.values())
    for (let i = 0; i < group.length; i++)
      for (let j = i + 1; j < group.length; j++) {
        candidateChecks++;
        if (group[i] !== group[j]) collisions++;
        else duplicates++;
      }
  if ($("fingerprint-result"))
    $("fingerprint-result").textContent =
      `${candidateChecks} candidate checks · ${collisions} unequal collisions rejected · ${duplicates} exact duplicate confirmed`;
}
$("run-comparison")?.addEventListener("click", runAlgorithmComparison);
$("run-engineering")?.addEventListener("click", runEngineeringExperiments);

function renderAnalytics() {
  const total = products.length,
    available = products.filter((p) => p.stock > 0).length,
    out = total - available;
  const avg = total ? products.reduce((s, p) => s + p.price, 0) / total : 0;
  $("a-total").textContent = total;
  $("a-available").textContent = available;
  $("a-average").textContent = money(Math.round(avg));
  $("a-matches").textContent = lastRun ? lastRun.matchIds.length : "—";
  const cats = {};
  products.forEach((p) => (cats[p.category] = (cats[p.category] || 0) + 1));
  const max = Math.max(1, ...Object.values(cats));
  $("category-chart").innerHTML = Object.entries(cats)
    .map(
      ([k, v]) =>
        `<div class="bar-row"><span>${k}</span><div class="bar-track"><div class="bar-fill" style="width:${(v / max) * 100}%"></div></div><b>${v}</b></div>`,
    )
    .join("");
  const rate = total ? Math.round((available / total) * 100) : 0;
  $("stock-donut").style.background =
    `conic-gradient(#20aa7d 0deg ${rate * 3.6}deg,#edf0f5 ${rate * 3.6}deg 360deg)`;
  $("stock-rate").textContent = rate + "%";
  $("stock-yes").textContent = available;
  $("stock-no").textContent = out;
  $("activity-list").innerHTML = history.length
    ? history
        .slice(0, 6)
        .map(
          (h) =>
            `<div class="activity-item"><span><b>${esc(h.label)}</b> · ${h.matches} matches · ${h.checks} checks</span><small>${h.time} ${h.passed ? "· Oracle passed" : "· Oracle failed"}</small></div>`,
        )
        .join("")
    : '<div class="empty">No experiment activity yet. Run a search to create your first entry.</div>';
}
function renderModels() {
  const B = Math.max(1, Number($("block-size").value) || 4),
    P = Math.max(1, Number($("workers").value) || 4);
  $("model-table").innerHTML = [20, 200, 2000]
    .map(
      (n) =>
        `<tr><td><b>${n.toLocaleString("en-IN")}</b></td><td>${n.toLocaleString("en-IN")}</td><td>${Math.ceil(n / B).toLocaleString("en-IN")}</td><td>${n.toLocaleString("en-IN")}</td><td>${Math.ceil(n / P).toLocaleString("en-IN")}</td></tr>`,
    )
    .join("");
}
$("update-sim").addEventListener("click", renderModels);
$("export-report").addEventListener("click", () => {
  const report = {
    artifact: "L01_T01",
    project: "Smart Marketplace Search and Real-Time Analytics System",
    fixture: products,
    algorithms: [
      "Linear scan",
      "Indirect-reference scan",
      "Category hash index",
      "Doubling buffer",
      "Fingerprint with exact verification",
    ],
    lastRun,
    activity: history,
    notes: $("student-notes").value,
    checklist: ["c1", "c2", "c3", "c4", "c5"].map((id) => ({
      item: id,
      completed: $(id).checked,
    })),
    assumptions: {
      blockCapacity: Number($("block-size").value) || 4,
      parallelWorkers: Number($("workers").value) || 4,
      fullScan: true,
    },
  };
  const blob = new Blob([JSON.stringify(report, null, 2)], {
      type: "application/json",
    }),
    url = URL.createObjectURL(blob),
    a = document.createElement("a");
  a.href = url;
  a.download = "L01_T01_experiment_report.json";
  a.click();
  URL.revokeObjectURL(url);
});
$("save-notes").addEventListener("click", () => {
  $("save-status").textContent = "Saved in this page session.";
});
document.querySelectorAll(".checklist input").forEach((c) =>
  c.addEventListener("change", () => {
    const checks = [...document.querySelectorAll(".checklist input")],
      done = checks.filter((x) => x.checked).length;
    $("check-progress").style.width = (done / checks.length) * 100 + "%";
    $("check-count").textContent = `${done} of ${checks.length} completed`;
  }),
);
function renderAll() {
  renderCatalogue();
  renderAnalytics();
  renderModels();
  $("stat-products").textContent = products.length;
  $("stat-stock").textContent = products.filter(
    (p) => p.category === "Laptop" && p.stock > 0,
  ).length;
}
renderAll();
runEngineeringExperiments();

// MODULE 02: L7–L11 labs, keeping the existing dashboard and UI conventions.
const salesFixture = [5, 2, 7, 3, 6, 1, 4, 8, 2, 9];
let salesCurrent = salesFixture.slice(),
  versionRoots = [salesFixture.slice()];
function validRange(l, r, n) {
  return (
    Number.isInteger(l) && Number.isInteger(r) && l >= 0 && r < n && l <= r
  );
}
function fenwickBuild(a) {
  const t = Array(a.length + 1).fill(0);
  a.forEach((v, i) => {
    for (let x = i + 1; x < t.length; x += x & -x) t[x] += v;
  });
  return t;
}
function fenwickPrefix(t, i) {
  let s = 0;
  for (let x = i + 1; x > 0; x -= x & -x) s += t[x];
  return s;
}
function fenwickRange(t, l, r) {
  return fenwickPrefix(t, r) - (l ? fenwickPrefix(t, l - 1) : 0);
}
function lazyBuild(a) {
  const n = a.length,
    sum = Array(4 * n).fill(0),
    lazy = Array(4 * n).fill(0);
  function build(v, l, r) {
    if (l === r) {
      sum[v] = a[l];
      return;
    }
    let m = (l + r) >> 1;
    build(v * 2, l, m);
    build(v * 2 + 1, m + 1, r);
    sum[v] = sum[v * 2] + sum[v * 2 + 1];
  }
  build(1, 0, n - 1);
  return { sum, lazy, n };
}
function lazyAdd(t, v, l, r, ql, qr, d) {
  if (ql <= l && r <= qr) {
    t.sum[v] += (r - l + 1) * d;
    t.lazy[v] += d;
    return;
  }
  let m = (l + r) >> 1;
  if (t.lazy[v]) {
    lazyAdd(t, v * 2, l, m, l, m, t.lazy[v]);
    lazyAdd(t, v * 2 + 1, m + 1, r, m + 1, r, t.lazy[v]);
    t.lazy[v] = 0;
  }
  if (ql <= m) lazyAdd(t, v * 2, l, m, ql, qr, d);
  if (qr > m) lazyAdd(t, v * 2 + 1, m + 1, r, ql, qr, d);
  t.sum[v] = t.sum[v * 2] + t.sum[v * 2 + 1];
}
function lazySum(t, v, l, r, ql, qr) {
  if (ql <= l && r <= qr) return t.sum[v];
  let m = (l + r) >> 1,
    total = 0;
  if (t.lazy[v]) {
    const d = t.lazy[v];
    t.sum[v * 2] += (m - l + 1) * d;
    t.lazy[v * 2] += d;
    t.sum[v * 2 + 1] += (r - m) * d;
    t.lazy[v * 2 + 1] += d;
    t.lazy[v] = 0;
  }
  if (ql <= m) total += lazySum(t, v * 2, l, m, ql, qr);
  if (qr > m) total += lazySum(t, v * 2 + 1, m + 1, r, ql, qr);
  return total;
}
function persistentBuild(a, l = 0, r = a.length - 1) {
  if (l === r) return { sum: a[l], l, r, left: null, right: null };
  let m = (l + r) >> 1,
    L = persistentBuild(a, l, m),
    R = persistentBuild(a, m + 1, r);
  return { sum: L.sum + R.sum, l, r, left: L, right: R };
}
function persistentSet(node, index, value) {
  if (node.l === node.r)
    return { sum: value, l: node.l, r: node.r, left: null, right: null };
  let L = node.left,
    R = node.right;
  if (index <= L.r) L = persistentSet(L, index, value);
  else R = persistentSet(R, index, value);
  return { sum: L.sum + R.sum, l: node.l, r: node.r, left: L, right: R };
}
function persistentGet(node, index) {
  if (node.l === node.r) return node.sum;
  return index <= node.left.r
    ? persistentGet(node.left, index)
    : persistentGet(node.right, index);
}
let pRoots = [persistentBuild([5, 2, 7, 3, 6, 1, 4, 8, 2, 9])];
function suffixArray(s) {
  return [...Array(s.length).keys()].sort((a, b) =>
    s.slice(a).localeCompare(s.slice(b)),
  );
}
function lcpArray(s, sa) {
  const out = [];
  for (let i = 1; i < sa.length; i++) {
    let a = sa[i - 1],
      b = sa[i],
      k = 0;
    while (a + k < s.length && b + k < s.length && s[a + k] === s[b + k]) k++;
    out.push(k);
  }
  return out;
}
function buildSAM(s) {
  const st = [{ len: 0, link: -1, next: {} }];
  let last = 0;
  for (const ch of s) {
    let cur = st.length;
    st.push({ len: st[last].len + 1, link: 0, next: {} });
    let p = last;
    while (p !== -1 && !st[p].next[ch]) {
      st[p].next[ch] = cur;
      p = st[p].link;
    }
    if (p === -1) st[cur].link = 0;
    else {
      let q = st[p].next[ch];
      if (st[p].len + 1 === st[q].len) st[cur].link = q;
      else {
        let clone = st.length;
        st.push({
          len: st[p].len + 1,
          link: st[q].link,
          next: { ...st[q].next },
        });
        while (p !== -1 && st[p].next[ch] === q) {
          st[p].next[ch] = clone;
          p = st[p].link;
        }
        st[q].link = st[cur].link = clone;
      }
    }
    last = cur;
  }
  return st;
}
const textFixture = "acer aspire 7#hp pavilion 15#lenovo ideapad#";
function samHas(st, q) {
  let v = 0;
  for (const ch of q) {
    if (st[v].next[ch] === undefined) return false;
    v = st[v].next[ch];
  }
  return true;
}
$("fenwick-query")?.addEventListener("click", () => {
  let l = +$("range-left").value,
    r = +$("range-right").value;
  if (!validRange(l, r, salesCurrent.length)) {
    $("range-result").textContent =
      "Invalid/empty range; use 0 ≤ left ≤ right < 10.";
    return;
  }
  let t = fenwickBuild(salesCurrent),
    got = fenwickRange(t, l, r),
    oracle = salesCurrent.slice(l, r + 1).reduce((a, b) => a + b, 0);
  $("range-result").textContent =
    `Fenwick sum [${l}, ${r}] = ${got}; naive oracle = ${oracle}; ${got === oracle ? "PASS" : "FAIL"}. Point updates are supported by the Fenwick representation.`;
});
$("lazy-update")?.addEventListener("click", () => {
  let l = +$("range-left").value,
    r = +$("range-right").value,
    d = +$("range-add").value;
  if (!validRange(l, r, salesCurrent.length)) {
    $("range-result").textContent =
      "Invalid/empty range; use 0 ≤ left ≤ right < 10.";
    return;
  }
  let tree = lazyBuild(salesCurrent);
  lazyAdd(tree, 1, 0, tree.n - 1, l, r, d);
  let oracle = salesCurrent.slice();
  for (let i = l; i <= r; i++) oracle[i] += d;
  let got = lazySum(tree, 1, 0, tree.n - 1, l, r),
    expected = oracle.slice(l, r + 1).reduce((a, b) => a + b, 0);
  salesCurrent = oracle;
  $("range-fixture").textContent = "Sales: [" + salesCurrent.join(", ") + "]";
  $("range-result").textContent =
    `Applied +${d} on [${l}, ${r}]; updated range sum=${got}, naive range sum=${expected}; ${got === expected ? "PASS" : "FAIL"}. Overlap by repeating updates.`;
});
function renderVersions() {
  $("version-list").innerHTML = pRoots
    .map(
      (root, i) =>
        `<div><span>V${i} · aggregate sum</span><b>${root.sum}</b></div>`,
    )
    .join("");
}
$("create-version")?.addEventListener("click", () => {
  let i = +$("version-index").value,
    v = +$("version-value").value;
  if (i < 0 || i >= 10 || !Number.isFinite(v)) {
    $("version-result").textContent = "Index must be 0–9 and value numeric.";
    return;
  }
  pRoots.push(persistentSet(pRoots[pRoots.length - 1], i, v));
  $("version-result").textContent =
    `Created V${pRoots.length - 1} by path copying at index ${i}; prior versions remain unchanged.`;
  renderVersions();
});
$("query-version")?.addEventListener("click", () => {
  let i = +$("version-index").value,
    version = +$("version-select").value;
  if (i < 0 || i >= 10 || version < 0 || version >= pRoots.length) {
    $("version-result").textContent =
      `Enter index 0–9 and version id 0–${pRoots.length - 1}.`;
    return;
  }
  let val = persistentGet(pRoots[version], i);
  $("version-result").textContent =
    `V${version}[${i}] = ${val}. Historical root preserved.`;
});
renderVersions();
$("suffix-query")?.addEventListener("click", () => {
  let q = $("substring-query").value,
    s = textFixture;
  if (!q || q.includes("#")) {
    $("suffix-result").textContent =
      "Enter a non-empty query without the document separator (#).";
    return;
  }
  let sa = suffixArray(s),
    lcp = lcpArray(s, sa),
    positions = sa.filter((i) => s.slice(i, i + q.length) === q),
    oracle = s.split("#").some((doc) => doc.includes(q));
  $("suffix-result").textContent =
    `${positions.length ? `Positions ${positions.join(", ")}` : "No positions"}; direct document oracle=${oracle}; ${Boolean(positions.length) === oracle ? "PASS" : "FAIL"}. SA length=${sa.length}; LCP entries=${lcp.length}.`;
});
const sam = buildSAM(textFixture);
$("sam-query-btn")?.addEventListener("click", () => {
  let q = $("sam-query").value,
    got = q.length > 0 && !q.includes("#") && samHas(sam, q),
    oracle = textFixture.split("#").some((doc) => doc.includes(q));
  $("sam-result").textContent =
    `Suffix automaton: ${got ? "MEMBER" : "NOT MEMBER"}; direct oracle=${oracle}; ${got === oracle ? "PASS" : "FAIL"}. States=${sam.length}.`;
});
const treeNames = [
    "Electronics",
    "Computers",
    "Laptops",
    "Phones",
    "Accessories",
  ],
  treeWeight = [10, 5, 7, 4, 3],
  treeParent = [-1, 0, 1, 1, 0];
function getPath(a, b) {
  let aa = [],
    bb = [],
    x = a,
    y = b;
  while (x !== -1) {
    aa.push(x);
    x = treeParent[x];
  }
  while (y !== -1) {
    bb.push(y);
    y = treeParent[y];
  }
  while (aa.length && bb.length && aa[aa.length - 1] === bb[bb.length - 1]) {
    var common = aa.pop();
    bb.pop();
  }
  return aa.concat([common], bb.reverse());
}
$("tree-query")?.addEventListener("click", () => {
  let a = +$("tree-start").value,
    b = +$("tree-end").value,
    path = getPath(a, b),
    sum = path.reduce((s, i) => s + treeWeight[i], 0);
  $("tree-result").textContent =
    `Naive path ${path.map((i) => treeNames[i]).join(" → ")}; aggregate=${sum}. HLD would decompose this path into indexed ranges; validated by naive traversal.`;
});
$("tree-move")?.addEventListener("click", () => {
  $("tree-result").textContent =
    "Move trace Computers → Laptops: rejected because Laptops is currently a descendant of Computers; this link would create a cycle. A legal move (for example Accessories → Phones) requires cut/link validation. Static HLD must be rebuilt after an accepted topology change.";
});
$("export-advanced")?.addEventListener("click", () => {
  const report = {
    artifacts: ["L07_T07", "L08_T08", "L09_T09", "L10_T10", "L11_T11"],
    fixture: {
      sales: salesCurrent,
      text: textFixture,
      categories: treeNames,
      weights: treeWeight,
      parent: treeParent,
    },
    versions: pRoots.map((root, i) => ({ version: "V" + i, total: root.sum })),
    notes: $("advanced-notes").value,
    evidence: {
      rangeOracle: "naive array",
      persistentSemantics: "path-copying immutable roots",
      substringOracle: "direct per-document scan",
      treeOracle: "naive parent traversal",
    },
  };
  let blob = new Blob([JSON.stringify(report, null, 2)], {
      type: "application/json",
    }),
    url = URL.createObjectURL(blob),
    a = document.createElement("a");
  a.href = url;
  a.download = "L07_L11_advanced_structures_evidence.json";
  a.click();
  URL.revokeObjectURL(url);
  $("advanced-export-status").textContent = "Evidence JSON exported.";
});

/* MODULE 03 · L13–L16 — deterministic, dependency-free teaching experiments */
(() => {
  const byId = (id) => document.getElementById(id);
  const setText = (id, value) => {
    const el = byId(id);
    if (el) el.textContent = value;
  };
  const fmt = (n, digits = 3) =>
    Number(n).toLocaleString("en-IN", { maximumFractionDigits: digits });
  const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
  const hash32 = (value, seed = 0) => {
    let h = (2166136261 ^ seed) >>> 0;
    for (let i = 0; i < String(value).length; i++) {
      h ^= String(value).charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    h ^= h >>> 16;
    h = Math.imul(h, 0x7feb352d) >>> 0;
    h ^= h >>> 15;
    h = Math.imul(h, 0x846ca68b) >>> 0;
    h ^= h >>> 16;
    return h >>> 0;
  };
  const downloadJSON = (filename, data) => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };
  const evidence = {
    artifacts: ["L13_T13", "L14_T14", "L15_T15", "L16_T16"],
    fixtures: {},
    results: {},
    notes: "",
  };

  // L13 — Standard Bloom filter: double hashing, exact oracle and measured FPR.
  function bloomExperiment() {
    const n = clamp(parseInt(byId("bloom-n").value, 10) || 1000, 10, 100000);
    const target = clamp(
      (parseFloat(byId("bloom-fpr").value) || 1) / 100,
      0.001,
      0.2,
    );
    const tests = clamp(
      parseInt(byId("bloom-tests").value, 10) || 1000,
      100,
      10000,
    );
    const m = Math.max(
      8,
      Math.ceil((-n * Math.log(target)) / Math.log(2) ** 2),
    );
    const k = Math.max(1, Math.round((m / n) * Math.log(2)));
    const bits = new Uint8Array(m);
    const inserted = Array.from(
      { length: n },
      (_, i) => `SKU-${String(i + 1).padStart(6, "0")}`,
    );
    const positions = (key) => {
      const h1 = hash32(key, 17),
        h2 = hash32(key, 97) | 1;
      return Array.from(
        { length: k },
        (_, i) => (h1 + Math.imul(i, h2)) >>> 0,
      ).map((x) => x % m);
    };
    inserted.forEach((key) => positions(key).forEach((p) => (bits[p] = 1)));
    const falsePositives = Array.from(
      { length: tests },
      (_, i) => `NEW-${String(i + 1).padStart(7, "0")}`,
    ).filter((key) => positions(key).every((p) => bits[p])).length;
    const falseNegatives = inserted.filter(
      (key) => !positions(key).every((p) => bits[p]),
    ).length;
    const observed = falsePositives / tests;
    const expected = (1 - Math.exp((-k * n) / m)) ** k;
    const result = {
      n,
      targetFpr: target,
      bitCount: m,
      hashCount: k,
      memoryBytes: Math.ceil(m / 8),
      tests,
      falsePositives,
      observedFpr: observed,
      expectedFpr: expected,
      falseNegatives,
    };
    evidence.fixtures.bloom = {
      inserted: inserted.slice(0, 5),
      absentPattern: "NEW-0000001 ...",
      tests,
      seed: [17, 97],
    };
    evidence.results.bloom = result;
    setText(
      "bloom-result",
      `m = ${m.toLocaleString()} bits · k = ${k} hashes · memory ≈ ${fmt(m / 8, 1)} bytes. Expected FPR ${(expected * 100).toFixed(2)}%; observed ${(observed * 100).toFixed(2)}% (${falsePositives}/${tests}). False negatives: ${falseNegatives}. ${falseNegatives === 0 ? "PASS" : "CHECK"}. A “maybe present” result must go to exact lookup.`,
    );
    return result;
  }
  function traceBloomVariants() {
    // Scalable: append a larger sub-filter when the current capacity is reached.
    const capacities = [4, 8, 16];
    const scalable = [];
    let inserted = 0;
    capacities.forEach((capacity, i) => {
      const count = Math.min(capacity, 20 - inserted);
      if (count > 0) {
        inserted += count;
        scalable.push(`layer ${i + 1}: ${count}/${capacity}`);
      }
    });
    // Counting filter: use counters, so deleting one key decrements its positions only.
    const counters = new Uint8Array(8);
    const hashPositions = (key) => [hash32(key, 1) % 8, hash32(key, 2) % 8];
    ["A", "B"].forEach((key) =>
      hashPositions(key).forEach((p) => counters[p]++),
    );
    hashPositions("A").forEach((p) => counters[p]--);
    const countingSafe = hashPositions("B").every((p) => counters[p] > 0);
    // Cuckoo trace: a small two-bucket teaching example with one relocation.
    const buckets = [["A"], ["B"]];
    const trace =
      "insert C → bucket 1 full → relocate A to bucket 2 → place C in bucket 1 → delete B by fingerprint";
    setText(
      "scalable-result",
      `${scalable.join("; ")}. New layers are added as capacity fills; older layers remain queryable.`,
    );
    setText(
      "counting-result",
      `Insert A and B, then delete A by decrementing its counters. B still tests present: ${countingSafe ? "PASS" : "FAIL"}. Counter overflow must be handled.`,
    );
    setText(
      "cuckoo-result",
      `${trace}. Fingerprint collisions and relocation limits can cause insertion failure; deletion removes a matching fingerprint.`,
    );
    evidence.results.bloomVariants = {
      scalableLayers: scalable,
      countingDeletionPreservedB: countingSafe,
      cuckooTrace: trace,
      ordinaryBloomDeletion:
        "unsafe: clearing shared bits can create false negatives",
    };
  }
  byId("run-bloom")?.addEventListener("click", bloomExperiment);
  byId("run-bloom-variants")?.addEventListener("click", traceBloomVariants);

  // L14 — HyperLogLog with deterministic hashing and linear-counting small-range correction.
  const visitors = [
    "visitor-A",
    "visitor-B",
    "visitor-C",
    "visitor-A",
    "visitor-D",
    "visitor-B",
    "visitor-E",
    "visitor-F",
    "visitor-G",
    "visitor-H",
    "visitor-C",
    "visitor-I",
    "visitor-J",
    "visitor-A",
  ];
  function hllEstimate(seed, p) {
    const m = 2 ** p,
      regs = new Uint8Array(m);
    visitors.forEach((value) => {
      const h = hash32(value, seed);
      const index = h >>> (32 - p);
      const remainder = (h << p) >>> 0;
      const rank = remainder === 0 ? 32 - p + 1 : Math.clz32(remainder) + 1;
      regs[index] = Math.max(regs[index], rank);
    });
    const alpha =
      m === 16
        ? 0.673
        : m === 32
          ? 0.697
          : m === 64
            ? 0.709
            : 0.7213 / (1 + 1.079 / m);
    const raw = (alpha * m * m) / regs.reduce((sum, r) => sum + 2 ** -r, 0);
    const zeros = regs.filter((r) => r === 0).length;
    const estimate =
      raw <= 2.5 * m && zeros > 0 ? m * Math.log(m / zeros) : raw;
    return { estimate, registers: m, memoryBytes: m, regs: Array.from(regs) };
  }
  function runHLL() {
    const p = clamp(parseInt(byId("hll-p").value, 10) || 8, 4, 14),
      seed = parseInt(byId("hll-seed").value, 10) || 13;
    const exact = new Set(visitors).size,
      run = hllEstimate(seed, p),
      error = Math.abs(run.estimate - exact) / exact;
    const result = {
      exact,
      estimate: run.estimate,
      relativeError: error,
      p,
      registers: run.registers,
      memoryBytes: run.memoryBytes,
      seed,
      theoreticalRse: 1.04 / Math.sqrt(run.registers),
    };
    evidence.fixtures.hll = { visitors, uniqueExact: exact };
    evidence.results.hll = result;
    setText(
      "hll-result",
      `Exact unique visitors: ${exact} · HLL estimate: ${fmt(run.estimate, 2)} · relative error: ${(error * 100).toFixed(2)}% · registers: ${run.registers} · register memory: ${run.memoryBytes} bytes · typical RSE: ${(result.theoreticalRse * 100).toFixed(2)}%.`,
    );
    return result;
  }
  byId("run-hll")?.addEventListener("click", runHLL);
  byId("run-hll-seeds")?.addEventListener("click", () => {
    const p = clamp(parseInt(byId("hll-p").value, 10) || 8, 4, 14),
      exact = new Set(visitors).size;
    const rows = [11, 23, 37, 51, 73, 101].map((seed) => {
      const r = hllEstimate(seed, p);
      return {
        seed,
        exact,
        estimate: r.estimate,
        error: Math.abs(r.estimate - exact) / exact,
        registers: r.registers,
      };
    });
    byId("hll-seed-body").innerHTML = rows
      .map(
        (r) =>
          `<tr><td>${r.seed}</td><td>${r.exact}</td><td>${fmt(r.estimate, 2)}</td><td>${(r.error * 100).toFixed(2)}%</td><td>${r.registers}</td></tr>`,
      )
      .join("");
    evidence.results.hllSeeds = rows;
  });

  // L15 — Count-Min Sketch; width/depth derive from epsilon and delta.
  const queryStream = [
    ...Array(30).fill("laptop"),
    ...Array(18).fill("phone"),
    ...Array(8).fill("tablet"),
    ...Array(4).fill("camera"),
    "rare-query",
  ];
  function cmsRun(query) {
    const epsilon = clamp(
        parseFloat(byId("cms-epsilon").value) || 0.05,
        0.01,
        0.5,
      ),
      delta = clamp(parseFloat(byId("cms-delta").value) || 0.01, 0.001, 0.5);
    const width = Math.ceil(Math.E / epsilon),
      depth = Math.ceil(Math.log(1 / delta)),
      table = Array.from({ length: depth }, () => new Uint32Array(width));
    queryStream.forEach((item) => {
      for (let row = 0; row < depth; row++)
        table[row][hash32(item, row + 100) % width]++;
    });
    const estimate = Math.min(
      ...table.map((row, i) => row[hash32(query, i + 100) % width]),
    );
    const exact = queryStream.filter((x) => x === query).length,
      total = queryStream.length;
    return {
      query,
      exact,
      estimate,
      overcount: estimate - exact,
      epsilon,
      delta,
      width,
      depth,
      additiveError: epsilon * total,
      probability: 1 - delta,
      memoryCounters: width * depth,
    };
  }
  function renderCMS(queries) {
    const rows = queries.map(cmsRun);
    byId("cms-body").innerHTML = rows
      .map(
        (r) =>
          `<tr><td>${esc(r.query)}</td><td>${r.exact}</td><td>${r.estimate}</td><td>${r.overcount}</td></tr>`,
      )
      .join("");
    const r = rows[0];
    setText(
      "cms-result",
      `width = ceil(e/ε) = ${r.width} · depth = ceil(ln(1/δ)) = ${r.depth} · total updates N = ${queryStream.length} · additive error εN = ${fmt(r.additiveError, 2)} · guarantee ≥ ${(r.probability * 100).toFixed(1)}% (for any fixed queried item, under nonnegative updates). Counters: ${r.memoryCounters}.`,
    );
    evidence.fixtures.cms = {
      streamCounts: {
        laptop: 30,
        phone: 18,
        tablet: 8,
        camera: 4,
        "rare-query": 1,
      },
      total: queryStream.length,
    };
    evidence.results.cms = {
      parameters: {
        epsilon: r.epsilon,
        delta: r.delta,
        width: r.width,
        depth: r.depth,
      },
      rows,
    };
  }
  byId("run-cms")?.addEventListener("click", () =>
    renderCMS([byId("cms-query").value.trim() || "rare-query"]),
  );
  byId("run-cms-all")?.addEventListener("click", () =>
    renderCMS(["laptop", "phone", "tablet", "camera", "rare-query"]),
  );

  // L16 — compact centroid digest. Explicitly a teaching approximation, not a production t-digest package.
  function seededRandom(seed) {
    let x = seed >>> 0;
    return () => {
      x = (Math.imul(1664525, x) + 1013904223) >>> 0;
      return x / 4294967296;
    };
  }
  function latencyFixture(count, seed) {
    const rand = seededRandom(seed);
    return Array.from({ length: count }, () => {
      const u = Math.max(1e-9, rand());
      const base = 35 + -Math.log(u) * 18;
      return Math.round(rand() < 0.025 ? base + 300 + rand() * 900 : base);
    });
  }
  const exactQuantile = (sorted, q) =>
    sorted[Math.max(0, Math.ceil(q * sorted.length) - 1)];
  function digestQuantile(values, compression, q) {
    const sorted = values.slice().sort((a, b) => a - b),
      target = Math.max(10, compression * 10),
      centroids = [];
    const chunk = Math.max(1, Math.ceil(sorted.length / target));
    for (let i = 0; i < sorted.length; i += chunk) {
      const part = sorted.slice(i, i + chunk);
      centroids.push({
        mean: part.reduce((a, b) => a + b, 0) / part.length,
        weight: part.length,
      });
    }
    const rank = q * (sorted.length - 1);
    let cumulative = 0;
    for (let i = 0; i < centroids.length; i++) {
      const c = centroids[i];
      if (rank < cumulative + c.weight) return c.mean;
      cumulative += c.weight;
    }
    return centroids[centroids.length - 1]?.mean || 0;
  }
  function runTDigest(compressionOverride) {
    const compression = clamp(
      compressionOverride || parseInt(byId("td-compression").value, 10) || 100,
      10,
      500,
    );
    const count = clamp(
        parseInt(byId("td-count").value, 10) || 2000,
        100,
        20000,
      ),
      seed = parseInt(byId("td-seed").value, 10) || 16;
    const values = latencyFixture(count, seed),
      sorted = values.slice().sort((a, b) => a - b);
    const rows = [0.5, 0.95, 0.99].map((q) => {
      const exact = exactQuantile(sorted, q),
        estimated = digestQuantile(values, compression, q);
      return {
        quantile: `p${q * 100}`,
        exact,
        estimated,
        valueError: Math.abs(estimated - exact),
      };
    });
    byId("tdigest-body").innerHTML = rows
      .map(
        (r) =>
          `<tr><td>${r.quantile}</td><td>${fmt(r.exact, 1)}</td><td>${fmt(r.estimated, 1)}</td><td>${fmt(r.valueError, 1)} ms</td></tr>`,
      )
      .join("");
    setText(
      "tdigest-result",
      `${count.toLocaleString()} requests · compression ${compression} · approximate centroid count ${Math.min(count, Math.max(10, compression * 10))} · approximate centroid memory ${Math.min(count, Math.max(10, compression * 10)) * 16} bytes (illustrative). Exact quantiles use nearest-rank. Compare value error; no universal strict t-digest error bound is claimed.`,
    );
    evidence.fixtures.tdigest = {
      count,
      seed,
      generation: "exponential-like baseline with 2.5% long-tail requests",
    };
    evidence.results.tdigest = {
      compression,
      rows,
      approximateCentroids: Math.min(count, Math.max(10, compression * 10)),
    };
    return evidence.results.tdigest;
  }
  byId("run-tdigest")?.addEventListener("click", () => runTDigest());
  byId("run-tdigest-settings")?.addEventListener("click", () => {
    const rows = [20, 50, 100, 200, 400].map((c) => {
      const r = runTDigest(c);
      return {
        compression: c,
        p50Error: r.rows[0].valueError,
        p95Error: r.rows[1].valueError,
        p99Error: r.rows[2].valueError,
        centroids: r.approximateCentroids,
      };
    });
    setText(
      "tdigest-result",
      "Compression comparison (same fixture and seed): " +
        rows
          .map(
            (r) =>
              `${r.compression}: p95 error ${fmt(r.p95Error, 1)} ms / ${r.centroids} centroids`,
          )
          .join(" · "),
    );
    evidence.results.tdigestCompression = rows;
  });

  // Artifact checklist and export.
  document.querySelectorAll(".prob-check").forEach((box) =>
    box.addEventListener("change", () => {
      const checks = [...document.querySelectorAll(".prob-check")],
        done = checks.filter((x) => x.checked).length;
      byId("prob-progress").style.width = `${(done / checks.length) * 100}%`;
      setText("prob-check-count", `${done} of ${checks.length} completed`);
    }),
  );
  byId("export-prob")?.addEventListener("click", () => {
    evidence.notes = byId("prob-notes").value;
    evidence.checklist = [...document.querySelectorAll(".prob-check")].map(
      (x, i) => ({ item: i + 1, completed: x.checked }),
    );
    evidence.exportedAt = new Date().toISOString();
    downloadJSON("L13_L16_probabilistic_structures_evidence.json", evidence);
    setText("prob-export-status", "Evidence JSON exported.");
  });
})();
