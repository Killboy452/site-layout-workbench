"use strict";

const strings = {
  en: {
    title: "Layout Lab — Site planning workbench",
    brand: "Layout Lab",
    brandNote: "Site planning workbench",
    language: "Language",
    heading: "Site layout generator",
    description: "Choose a project or paste site JSON, set the widths and search time, and generate site layouts.",
    inputs: "Inputs",
    projectsTitle: "Projects",
    customInput: "Custom input",
    downloadJson: "Download JSON",
    projectJsonLabel: "Download project {id} JSON",
    projectLoadError: "This project could not load. Select it again to retry.",
    openSiteJson: "Open site JSON",
    generatedTitle: "Generated layouts",
    generatedHelp: "Select a layout to inspect the full plan.",
    openingInput: "Loading site JSON",
    openingInputHelp: "Reading the project input.",
    siteFileError: "Choose a JSON file with the original site input.",
    projectLoaded: "Project JSON loaded. Set the widths and search time, then generate layouts.",
    project: "Project",
    rectangle: "Rectangle",
    lShape: "L-shape",
    siteJson: "Site JSON",
    jsonPlaceholder: "Paste the original site JSON here…",
    jsonHelp: "Paste the original site JSON or open a JSON file.",
    widths: "Road and aisle widths",
    carRoad: "Berth-connected car road / aisle",
    truckRoad: "Truck / shared road and aisle",
    widthHelp: "Minimum widths are 6 m for connected car routes and 9 m for truck and shared routes.",
    pocketWidthHelp: "New berth-end parking aisles and car-only extensions use 6 m. An extension to a verified shared gate uses the truck road width.",
    searchTime: "Search time",
    searchPresets: "Search time presets",
    searchPreset: "{seconds} s",
    defaultSearchPreset: "{seconds} s (default)",
    customSearchTime: "Custom time",
    secondsUnit: "s",
    searchTimeHelp: "Choose 15–300 seconds for the search. Startup and drawing the layouts can add time.",
    generate: "Generate layouts",
    localDemo: "Generate in the local demo",
    openLocalDemo: "Open the local demo to generate layouts.",
    generatingButton: "Generating…",
    privacy: "Your JSON is processed in this browser.",
    plan: "Layout plan",
    planAlt: "Generated site layout showing the building, roads, gates, and parking.",
    plotActions: "Plot actions",
    fit: "Fit plan",
    fullRoadContext: "Full road extent",
    savedRoadContext: "Site view",
    download: "Download plan as SVG",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    ready: "Ready",
    loading: "Starting",
    runningStatus: "Running",
    runningWithLayouts: "Searching · {count} found",
    searchElapsed: "{elapsed} / {budget} s",
    failed: "Check inputs",
    success: "Generation complete",
    dirty: "Inputs changed",
    searchFinished: "Search finished",
    emptyTitle: "Generated layouts will appear here",
    emptyHelp: "Open a project or paste site JSON to start.",
    inputReady: "Set the widths and search time, then choose Generate layouts.",
    preparingLayout: "Preparing the layout",
    loadingPackages: "Loading geometry tools",
    generatingTitle: "Searching for layouts",
    loadingHelp: "The first run loads the geometry tools into this browser.",
    generatingHelp: "Searching building footprints, roads, gates, and parking for these widths.",
    details: "Technical details",
    legend: "Plan legend",
    layerSite: "Site boundary",
    layerUnallocated: "Unallocated envelope land",
    layerBuilding: "Building",
    layerRoad: "Internal roads / aisles",
    layerExternalRoad: "External road",
    layerBerth: "Berth",
    layerParking: "Parking (C / T / T/C)",
    layerCar: "Car parking",
    layerTruck: "Truck parking",
    layerGate: "Entry / exit",
    sharedGate: "Shared",
    carGate: "Car-only",
    truckGate: "Truck-only",
    sharedGateTitle: "Shared car and truck gate",
    carGateTitle: "Car-only gate",
    truckGateTitle: "Truck-only gate",
    layerGreen: "Green reservation",
    layerRamp: "Ramp",
    layerInterference: "Geometric interference",
    cars: "Car spaces",
    separatePocket: "Standalone parking · {cars} spaces · {width} m road",
    selectedWidths: "Selected widths {values}",
    sharedBerthEnd: "{road} m extension to a second shared gate · {aisle} m parking aisles",
    carBerthEnd: "{road} m car-only berth extension · {aisle} m parking aisles",
    trucks: "Truck spaces",
    gates: "Gates",
    cardCars: "cars",
    cardTrucks: "trucks",
    cardGates: "gates",
    cardBerth: "Berth",
    buildingArea: "Building area",
    berthLength: "Berth length",
    bcr: "BCR",
    far: "FAR",
    permitted: "Permitted",
    inputText: "Open a project or paste a site JSON object.",
    jsonError: "The editor must contain valid JSON.",
    inputError: "Use the original SST site JSON for an SSIB project.",
    widthError: "Check that each entered width meets its minimum in metres.",
    searchTimeError: "Enter a whole number from 15 to 300 seconds.",
    sourceGateError: "No gate opening of the required width was found on the supplied road frontage.",
    berthDepthRequired: "The site JSON needs a valid berthDepthInner value.",
    savedLayoutSiteRequired: "A layout file needs the original site JSON in site_input.",
    buildingTypeError: "This demo accepts SSIB sites with buildingType 0.",
    noLayoutTitle: "No layout passed the checks",
    noLayout: "No layout met these inputs within the search time. Try a longer search or different widths.",
    runtimeError: "Could not generate a layout. Try again.",
    missing: "—",
  },
  ja: {
    title: "Layout Lab — 敷地計画ツール",
    brand: "Layout Lab",
    brandNote: "敷地計画ツール",
    language: "表示言語",
    heading: "敷地レイアウト生成",
    description: "案件を選ぶか敷地 JSON を貼り付け、幅員と探索時間を設定して配置案を生成します。",
    inputs: "入力条件",
    projectsTitle: "案件一覧",
    customInput: "カスタム入力",
    downloadJson: "JSON を保存",
    projectJsonLabel: "案件 {id} の JSON を保存",
    projectLoadError: "案件を読み込めませんでした。もう一度選択してください。",
    openSiteJson: "敷地 JSON を開く",
    generatedTitle: "生成した配置案",
    generatedHelp: "配置案を選ぶと図面の詳細を確認できます。",
    openingInput: "敷地 JSON を読み込み中",
    openingInputHelp: "案件の入力データを読み込んでいます。",
    siteFileError: "元の敷地データを含む JSON ファイルを選択してください。",
    projectLoaded: "案件の JSON を読み込みました。幅員と探索時間を設定して配置案を生成してください。",
    project: "案件",
    rectangle: "長方形",
    lShape: "L 字形",
    siteJson: "敷地 JSON",
    jsonPlaceholder: "元の敷地 JSON を貼り付けてください…",
    jsonHelp: "元の敷地 JSON を貼り付けるか、JSON ファイルを開いてください。",
    widths: "車路・通路の幅員",
    carRoad: "バース車路につながる乗用車用車路・駐車通路",
    truckRoad: "トラック・共用車路と通路",
    widthHelp: "最小幅員はバース側に接続する乗用車用車路が 6 m、トラック・共用車路が 9 m です。",
    pocketWidthHelp: "バース端部に新設する乗用車用の駐車通路・延長車路は 6 m とします。共用出入口への接続を確認できた延長車路には、トラック用の幅員を適用します。",
    searchTime: "探索時間",
    searchPresets: "探索時間のプリセット",
    searchPreset: "{seconds} 秒",
    defaultSearchPreset: "{seconds} 秒（初期値）",
    customSearchTime: "時間を指定",
    secondsUnit: "秒",
    searchTimeHelp: "探索時間は 15～300 秒で指定できます。初期化と図面表示には別途時間がかかる場合があります。",
    generate: "配置案を生成",
    localDemo: "ローカルデモで生成",
    openLocalDemo: "配置案を生成するには、ローカルデモを開いてください。",
    generatingButton: "生成中…",
    privacy: "JSON はこのブラウザ内で処理されます。",
    plan: "配置図",
    planAlt: "建物、車路、ゲート、駐車場を示す生成結果の配置図です。",
    plotActions: "配置図の操作",
    fit: "図面全体を表示",
    fullRoadContext: "敷地外道路全体",
    savedRoadContext: "敷地中心に表示",
    download: "配置図を SVG で保存",
    zoomIn: "拡大",
    zoomOut: "縮小",
    ready: "入力待ち",
    loading: "準備中",
    runningStatus: "検索中",
    runningWithLayouts: "検索中（{count} 案）",
    searchElapsed: "{elapsed} / {budget} 秒",
    failed: "入力を確認",
    success: "生成完了",
    dirty: "入力変更あり",
    searchFinished: "検索終了",
    emptyTitle: "生成した配置案がここに表示されます",
    emptyHelp: "案件を選ぶか、敷地 JSON を貼り付けてください。",
    inputReady: "幅員と探索時間を設定し、「配置案を生成」を選択してください。",
    preparingLayout: "レイアウトの準備中",
    loadingPackages: "図形処理ツールを読み込み中",
    generatingTitle: "配置案を探索中",
    loadingHelp: "初回は図形処理ツールをブラウザに読み込みます。",
    generatingHelp: "指定の幅員に合わせて、建物の形状・配置、車路、出入口、駐車場を探索しています。",
    details: "技術情報",
    legend: "配置図の凡例",
    layerSite: "敷地境界",
    layerUnallocated: "建築可能範囲内の未利用部分",
    layerBuilding: "建物",
    layerRoad: "敷地内車路・通路",
    layerExternalRoad: "敷地外道路",
    layerBerth: "荷さばきバース",
    layerParking: "駐車（C / T / T/C）",
    layerCar: "乗用車駐車",
    layerTruck: "トラック駐車",
    layerGate: "出入口",
    sharedGate: "共用",
    carGate: "乗用車専用",
    truckGate: "トラック専用",
    sharedGateTitle: "乗用車・トラック共用出入口",
    carGateTitle: "乗用車専用出入口",
    truckGateTitle: "トラック専用出入口",
    layerGreen: "確保緑地",
    layerRamp: "スロープ",
    layerInterference: "形状の重なり",
    cars: "乗用車台数",
    separatePocket: "独立駐車場 · {cars} 台 · 車路 {width} m",
    selectedWidths: "指定幅員 {values}",
    sharedBerthEnd: "第2共用出入口への延長車路 {road} m · 駐車通路 {aisle} m",
    carBerthEnd: "バース端部の乗用車専用延長車路 {road} m · 駐車通路 {aisle} m",
    trucks: "トラック台数",
    gates: "ゲート数",
    cardCars: "台（乗用車）",
    cardTrucks: "台（トラック）",
    cardGates: "か所（ゲート）",
    cardBerth: "バース",
    buildingArea: "建築面積",
    berthLength: "バース長",
    bcr: "建ぺい率（BCR）",
    far: "容積率（FAR）",
    permitted: "上限",
    inputText: "案件を選ぶか、敷地 JSON を貼り付けてください。",
    jsonError: "入力欄に有効な JSON を入力してください。",
    inputError: "SSIB 案件の元の SST 敷地 JSON を使用してください。",
    widthError: "各幅員が最小値以上になっているか確認してください。",
    searchTimeError: "15～300 秒の整数を入力してください。",
    sourceGateError: "接道部分に、必要な開口幅を確保できる出入口が見つかりませんでした。",
    berthDepthRequired: "敷地 JSON に有効な berthDepthInner の値が必要です。",
    savedLayoutSiteRequired: "配置ファイルには、元の敷地 JSON を site_input に含めてください。",
    buildingTypeError: "このデモは buildingType が 0 の SSIB 案件に対応しています。",
    noLayoutTitle: "検証を通過した配置案がありません",
    noLayout: "探索時間内に、入力条件を満たす案が見つかりませんでした。探索時間を延ばすか、幅員を変更してください。",
    runtimeError: "レイアウト生成を完了できませんでした。もう一度お試しください。",
    missing: "—",
  },
};

const byId = (id) => document.getElementById(id);
const svgNamespace = "http://www.w3.org/2000/svg";
const form = byId("controls");
const editor = byId("site-json");
const drawing = byId("drawing");
const plan = byId("plan-svg");
const projectLinks = new Map([...document.querySelectorAll("[data-project]")].map((link) => [link.dataset.project, link]));
const defaultProject = "2830";
const customProject = "custom";
const fromFile = new URL(location.href).protocol === "file:";
const localDemoLink = byId("local-demo-link");
const generateButton = byId("generate-button");
const siteFileButton = byId("site-file-button");
const siteFile = byId("site-file");
const contextButton = byId("road-context");
const searchTime = byId("search-seconds");
const searchPresets = document.querySelectorAll("[data-search-preset]");
const widthFields = {
  "car-width": ["car_aisle_width_m", "car_road_width_m"],
  "truck-width": ["truck_aisle_width_m", "truck_road_width_m"],
};
const gateRoleLabels = {
  shared: "sharedGate",
  car: "carGate",
  truck: "truckGate",
};
const statusView = {
  ready: { title: "emptyTitle", message: "emptyHelp", badge: "ready" },
  "loading-engine": { title: "preparingLayout", message: "loadingHelp", badge: "loading" },
  "loading-packages": { title: "loadingPackages", message: "loadingHelp", badge: "loading" },
  generating: { title: "generatingTitle", message: "generatingHelp", badge: "runningStatus" },
  opening: { title: "openingInput", message: "openingInputHelp", badge: "loading" },
  local: { title: "localDemo", message: "openLocalDemo", badge: "localDemo" },
  success: { badge: "success" },
  dirty: { badge: "dirty" },
};
const errors = {
  EMPTY_INPUT: { message: "inputText" },
  INVALID_JSON: { message: "jsonError" },
  INVALID_INPUT: { message: "inputError" },
  INVALID_WIDTH: { message: "widthError" },
  INVALID_SEARCH_SECONDS: { message: "searchTimeError" },
  UNSUPPORTED_BUILDING_TYPE: { message: "buildingTypeError" },
  NO_SOURCE_GATE: { message: "sourceGateError", badge: "searchFinished" },
  BERTH_DEPTH_REQUIRED: { message: "berthDepthRequired" },
  SAVED_LAYOUT_SITE_REQUIRED: { message: "savedLayoutSiteRequired" },
  NO_FEASIBLE_LAYOUT: { title: "noLayoutTitle", message: "noLayout", badge: "searchFinished" },
  NO_LAYOUT: { title: "noLayoutTitle", message: "noLayout", badge: "searchFinished" },
  RUNTIME_ERROR: { message: "runtimeError", badge: "searchFinished" },
  PROJECT_ERROR: { message: "projectLoadError" },
  SITE_FILE: { message: "siteFileError" },
};

let language = languageFromUrl();
let status = "ready";
let technicalDetail = "";
let errorCode = "";
let activeRun = null;
let runTimer = null;
let worker = null;
let displayedResult = null;
let selectedProject = null;
let customDraft = "";
let projectRequest = null;
let baseView = null;
let view = null;
let drag = null;
let generated = null;
let fullRoadContext = false;
let nextRunId = 0;
let fileRequest = null;

function translate(key) {
  return strings[language][key] ?? strings.en[key] ?? "";
}

function routeParameters(url = new URL(location.href)) {
  const route = new URLSearchParams(url.search);
  if (fromFile) {
    for (const [key, value] of new URLSearchParams(url.hash.slice(1))) route.set(key, value);
  }
  return route;
}

function pageUrl(parameters) {
  const url = new URL(location.href);
  const route = routeParameters(url);
  for (const [key, value] of Object.entries(parameters)) route.set(key, value);
  if (fromFile) url.hash = route;
  else url.search = route;
  return url;
}

function pushRoute(parameters) {
  const url = pageUrl(parameters);
  if (url.href === location.href) return;
  // A file URL can navigate to a different fragment of the same file.
  if (fromFile) location.hash = url.hash;
  else history.pushState({}, "", url);
}

function languageFromUrl() {
  return routeParameters().get("lang") === "ja" ? "ja" : "en";
}

function projectFromUrl() {
  const project = routeParameters().get("project");
  return projectLinks.has(project) ? project : defaultProject;
}

function paintProjectLinks() {
  for (const [id, link] of projectLinks) {
    link.href = pageUrl({ lang: language, project: id }).href;
    if (id === selectedProject) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  for (const link of document.querySelectorAll("[data-download-project]")) {
    link.setAttribute("aria-label", translate("projectJsonLabel").replace("{id}", link.dataset.downloadProject));
  }
  for (const locale of ["en", "ja"]) {
    byId("lang-" + locale).href = pageUrl({ lang: locale, project: selectedProject || projectFromUrl() }).href;
  }
  if (fromFile) {
    const url = new URL("http://127.0.0.1:8767/");
    url.searchParams.set("lang", language);
    url.searchParams.set("project", selectedProject || projectFromUrl());
    localDemoLink.href = url.href;
  }
}

function localize() {
  document.documentElement.lang = language;
  document.title = translate("title");
  for (const node of document.querySelectorAll("[data-t]")) {
    node.textContent = translate(node.dataset.t);
  }
  for (const node of document.querySelectorAll("[data-placeholder]")) {
    node.placeholder = translate(node.dataset.placeholder);
  }
  for (const node of document.querySelectorAll("[data-label]")) {
    node.setAttribute("aria-label", translate(node.dataset.label));
  }
  for (const node of document.querySelectorAll("[data-title]")) {
    node.title = translate(node.dataset.title);
    node.setAttribute("aria-label", node.title);
  }
  for (const preset of searchPresets) {
    const label = preset.dataset.searchPreset === searchTime.defaultValue ? "defaultSearchPreset" : "searchPreset";
    preset.textContent = translate(label).replace("{seconds}", formatNumber(Number(preset.dataset.searchPreset)));
  }
  for (const locale of ["en", "ja"]) {
    const anchor = byId("lang-" + locale);
    if (locale === language) {
      anchor.setAttribute("aria-current", "page");
    } else {
      anchor.removeAttribute("aria-current");
    }
  }
  paintProjectLinks();
  paintStatus();
  paintMetrics();
  paintGeneratedGallery();
}

function setStatus(next, details = "", code = "") {
  status = next;
  technicalDetail = details;
  errorCode = code;
  paintStatus();
}

function paintStatus() {
  const failure = errors[errorCode] || errors.RUNTIME_ERROR;
  const display = status === "error"
    ? { title: "failed", badge: "failed", ...failure }
    : statusView[status] || statusView.generating;
  const busy = Boolean(activeRun || projectRequest || fileRequest);
  const statusLabel = byId("run-status");
  statusLabel.dataset.state = busy ? "running" : status;
  const count = generated?.portfolio.layouts.length;
  byId("run-status-text").textContent = activeRun && count
    ? translate("runningWithLayouts").replace("{count}", formatNumber(count))
    : translate(display.badge);
  paintElapsed();
  drawing.dataset.state = status;
  drawing.setAttribute("aria-busy", String(busy));
  byId("generate-label").textContent = translate(activeRun ? "generatingButton" : "generate");
  generateButton.disabled = busy;
  siteFileButton.disabled = busy;
  editor.readOnly = Boolean(activeRun);
  for (const id of Object.keys(widthFields)) byId(id).disabled = busy;
  searchTime.disabled = busy;
  const selectedSeconds = searchTime.valueAsNumber;
  for (const preset of searchPresets) {
    preset.disabled = busy;
    preset.setAttribute("aria-pressed", String(Number(preset.dataset.searchPreset) === selectedSeconds));
  }
  if (display.title) byId("plot-message").textContent = translate(display.title);
  const message = status === "ready" && editor.value.trim() ? "inputReady" : display.message;
  if (message) byId("plot-description").textContent = translate(message);
  const details = byId("error-details");
  details.hidden = status !== "error" || !technicalDetail;
  if (details.hidden) details.open = false;
  byId("error-detail").textContent = technicalDetail;
  const projectLoaded = selectedProject && selectedProject !== customProject && editor.value.trim();
  byId("json-help").textContent = translate(projectLoaded ? "projectLoaded" : "jsonHelp");
}

function paintElapsed() {
  const label = byId("run-elapsed");
  const startedAt = activeRun?.searchStartedAt;
  label.hidden = startedAt == null;
  if (label.hidden) return;
  label.textContent = translate("searchElapsed")
    .replace("{elapsed}", formatNumber(Math.floor((performance.now() - startedAt) / 1000)))
    .replace("{budget}", formatNumber(activeRun.searchSeconds));
}

function cancelInputRequests() {
  projectRequest?.abort();
  projectRequest = null;
  fileRequest = null;
}

function setCustomInput() {
  cancelInputRequests();
  if (selectedProject === customProject) return;
  selectedProject = customProject;
  pushRoute({ lang: language, project: customProject });
  paintProjectLinks();
}

function cancelRun() {
  if (!activeRun) return;
  worker?.terminate();
  worker = null;
  finishRun();
}

function finishRun() {
  clearInterval(runTimer);
  runTimer = null;
  activeRun = null;
}

function sourceSite(input) {
  const source = input?.site_input ?? input;
  return source && typeof source === "object" && !Array.isArray(source) && source.siteInfo ? source : null;
}

function loadSiteInput(source) {
  editor.value = JSON.stringify(source, null, 2);
  if (selectedProject === customProject) customDraft = editor.value;
  editor.removeAttribute("aria-invalid");
  resetGenerated();
  clearPlot();
  setStatus("ready");
}

async function loadProject(id) {
  if (id === selectedProject && (id === customProject || projectRequest || editor.value.trim())) return;
  cancelInputRequests();
  cancelRun();
  selectedProject = id;
  paintProjectLinks();
  editor.value = id === customProject ? customDraft : "";
  editor.removeAttribute("aria-invalid");
  resetGenerated();
  clearPlot();
  resetWidths();
  if (id === customProject) {
    setStatus("ready");
    return;
  }

  const bundled = sourceSite(globalThis.layoutWorkBenchProjects?.[id]);
  if (bundled) {
    loadSiteInput(bundled);
    return;
  }

  const request = new AbortController();
  projectRequest = request;
  setStatus("opening");
  try {
    const url = document.querySelector(`[data-download-project="${id}"]`).href;
    const response = await fetch(url, { signal: request.signal });
    if (!response.ok) throw new Error("Project request returned HTTP " + response.status);
    const source = sourceSite(await response.json());
    if (projectRequest !== request) return;
    projectRequest = null;
    if (source) loadSiteInput(source);
    else showError("PROJECT_ERROR");
  } catch (error) {
    if (projectRequest !== request) return;
    projectRequest = null;
    showError("PROJECT_ERROR", error.message);
  }
}

function onChange(event) {
  event.target.removeAttribute("aria-invalid");
  if (event.target === editor) {
    setCustomInput();
    customDraft = editor.value;
    resetGenerated();
    clearPlot();
  }
  setStatus(displayedResult ? "dirty" : "ready");
}

function showError(code, detail = "", element = null) {
  finishRun();
  resetGenerated();
  clearPlot();
  if (element) {
    element.setAttribute("aria-invalid", "true");
    element.focus();
  }
  setStatus("error", String(detail || "").slice(0, 500), code);
}

function readInput() {
  const text = editor.value.trim();
  if (text === "") {
    showError("EMPTY_INPUT", "", editor);
    return null;
  }
  let input;
  try {
    input = JSON.parse(text);
  } catch (error) {
    showError("INVALID_JSON", error.message, editor);
    return null;
  }
  const source = sourceSite(input);
  if (!source) {
    const layoutOnly = input?.format === "sst-approved-layouts-v1" || input?.layout || input?.gross_building;
    showError(layoutOnly ? "SAVED_LAYOUT_SITE_REQUIRED" : "INVALID_INPUT", "", editor);
  }
  return source;
}

function readWidths() {
  const widths = {};
  for (const [id, keys] of Object.entries(widthFields)) {
    const control = byId(id);
    const value = control.valueAsNumber;
    if (!Number.isFinite(value) || value < Number(control.min)) {
      showError("INVALID_WIDTH", "", control);
      return null;
    }
    for (const key of keys) widths[key] = value;
  }
  return widths;
}

function readSearchSeconds() {
  const seconds = searchTime.valueAsNumber;
  if (!Number.isInteger(seconds) || seconds < Number(searchTime.min) || seconds > Number(searchTime.max)) {
    showError("INVALID_SEARCH_SECONDS", "", searchTime);
    return null;
  }
  return seconds;
}

function resetGenerated() {
  if (!generated) return;
  generated = null;
  paintGeneratedGallery();
}

function resetWidths() {
  for (const id of Object.keys(widthFields)) {
    const input = byId(id);
    input.value = input.defaultValue;
    input.removeAttribute("aria-invalid");
  }
}

function startRun(input, settings) {
  resetGenerated();
  clearPlot();
  activeRun = { id: ++nextRunId, searchSeconds: settings.search_seconds, searchStartedAt: null };
  setStatus("loading-engine");
  try {
    ensureWorker().postMessage({ id: activeRun.id, input, settings });
  } catch (error) {
    showError("RUNTIME_ERROR", error.message);
  }
}

function ensureWorker() {
  if (!worker) {
    worker = new Worker("./engine-worker.js?v=11");
    worker.addEventListener("message", handleWorker);
    worker.addEventListener("error", (event) => {
      event.preventDefault();
      worker?.terminate();
      worker = null;
      if (activeRun) showError("RUNTIME_ERROR", event.message);
    });
    worker.addEventListener("messageerror", () => {
      worker?.terminate();
      worker = null;
      if (activeRun) showError("RUNTIME_ERROR");
    });
  }
  return worker;
}

function showWorkerError(code, detail) {
  if (code === "RUNTIME_ERROR") {
    worker?.terminate();
    worker = null;
  }
  if (code === "INVALID_SEARCH_SECONDS") {
    showError(code, "", searchTime);
    return;
  }
  const editJson = code === "BERTH_DEPTH_REQUIRED" || code === "SAVED_LAYOUT_SITE_REQUIRED";
  showError(code, editJson || code === "RUNTIME_ERROR" ? "" : detail, editJson ? editor : null);
}

function updatePortfolio(portfolio) {
  const layouts = portfolio?.layouts;
  if (!Array.isArray(layouts) || !layouts.length) throw new Error("No generated layouts were returned.");

  const previous = generated?.portfolio.layouts || [];
  const existing = new Map(previous.map(({ name, result }) => [name, result]));
  const selectedName = generated ? previous[generated.selected].name : null;
  const selected = Math.max(0, layouts.findIndex(({ name }) => name === selectedName));
  const appendOnly = previous.every(({ name }, index) => layouts[index]?.name === name);
  generated = {
    portfolio: { ...portfolio, layouts: layouts.map(({ name, result }) => ({ name, result: existing.get(name) || result })) },
    selected,
  };
  selectGenerated(selected);
  paintGeneratedGallery(appendOnly);
}

function handleWorker(event) {
  const reply = event.data || {};
  if (!activeRun || reply.id !== activeRun.id) return;
  if (reply.type === "status") {
    const stage = reply.stage || "generating";
    if (stage === "generating" && activeRun.searchStartedAt === null) {
      activeRun.searchStartedAt = performance.now();
      runTimer = setInterval(paintElapsed, 1000);
    }
    setStatus(stage);
    return;
  }
  if (reply.type === "error" || reply.result?.error) {
    const error = reply.result?.error || reply;
    showWorkerError(error.code || "RUNTIME_ERROR", error.message);
    return;
  }
  if (reply.type !== "result" && reply.type !== "progress") return;
  try {
    if (reply.type === "progress") {
      updatePortfolio(reply.portfolio);
      paintStatus();
      return;
    }
    updatePortfolio(reply.result?.portfolio);
    finishRun();
    setStatus("success");
  } catch (error) {
    showError("RUNTIME_ERROR", error.message);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (activeRun || projectRequest || fileRequest) return;
  if (fromFile) {
    setStatus("local");
    localDemoLink.focus();
    return;
  }
  const widths = readWidths();
  if (!widths) return;
  const searchSeconds = readSearchSeconds();
  if (searchSeconds === null) return;
  const input = readInput();
  if (input) startRun(input, { ...widths, search_seconds: searchSeconds });
});

editor.addEventListener("input", onChange);
for (const id of Object.keys(widthFields)) byId(id).addEventListener("input", onChange);
searchTime.addEventListener("input", onChange);
for (const preset of searchPresets) {
  preset.addEventListener("click", () => {
    const seconds = preset.dataset.searchPreset;
    if (preset.disabled || (searchTime.valueAsNumber === Number(seconds) && !searchTime.hasAttribute("aria-invalid"))) return;
    searchTime.value = seconds;
    searchTime.dispatchEvent(new Event("input", { bubbles: true }));
  });
}
siteFileButton.addEventListener("click", () => siteFile.click());
siteFile.addEventListener("change", async () => {
  const file = siteFile.files?.[0];
  siteFile.value = "";
  if (!file || activeRun || projectRequest || fileRequest) return;
  const request = file.text();
  fileRequest = request;
  setStatus("opening");
  try {
    const input = sourceSite(JSON.parse(await request));
    if (fileRequest !== request) return;
    if (!input) {
      fileRequest = null;
      showError("SITE_FILE");
      return;
    }
    setCustomInput();
    loadSiteInput(input);
  } catch (error) {
    if (fileRequest !== request) return;
    fileRequest = null;
    showError("SITE_FILE", error.message);
  }
});

function plainClick(event) {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}

for (const [id, link] of projectLinks) {
  link.addEventListener("click", (event) => {
    if (!plainClick(event)) return;
    event.preventDefault();
    if (id !== projectFromUrl()) pushRoute({ lang: language, project: id });
    loadProject(id);
    if (id === customProject) editor.focus();
  });
}

for (const locale of ["en", "ja"]) {
  byId("lang-" + locale).addEventListener("click", (event) => {
    if (!plainClick(event)) return;
    event.preventDefault();
    if (locale === language) return;
    language = locale;
    pushRoute({ lang: locale, project: selectedProject || projectFromUrl() });
    localize();
  });
}
function syncRoute() {
  const locale = languageFromUrl();
  if (locale !== language) {
    language = locale;
    localize();
  }
  const id = projectFromUrl();
  if (id !== selectedProject) loadProject(id);
}
addEventListener("popstate", syncRoute);
if (fromFile) addEventListener("hashchange", syncRoute);

const layerStyle = {
  external_road: ["#808080", "#000000", 0.8],
  site: ["#f2f2f2", "#000000", 0.8],
  unallocated: ["#f6b94b", "#000000", 0.8],
  parking: ["#00d9ff", "#000000", 0.8],
  building: ["#ffffff", "#000000", 0.8],
  berth: ["#1f4fff", "#000000", 0.8],
  road: ["#ff1a1a", "#000000", 0.8],
  loading_lane: ["#ff1a1a", "#000000", 0.8],
  car_aisle: ["#ff1a1a", "#000000", 0.8],
  truck_aisle: ["#ff1a1a", "#000000", 0.8],
  gate_approach: ["#00ff00", "#000000", 0.8],
  ramp: ["#ff00ff", "#000000", 0.8],
  green: ["url(#green-reservation-pattern)", "#000000", 0.8],
  car_stall: ["#00d9ff", "#000000", 0.55],
  truck_stall: ["#00d9ff", "#000000", 0.55],
  gate: ["#00ff00", "#00ff00", 3.3],
  site_outline: ["none", "#ffffff", 1.1, "3 3"],
  interference: ["url(#interference-pattern)", "#000000", 0.8],
  building_outline: ["none", "#000000", 1.3, "4 3"],
};
const drawOrder = [
  "external_road", "site", "unallocated", "parking", "building", "berth", "road", "loading_lane",
  "car_aisle", "truck_aisle", "gate_approach", "ramp", "green", "car_stall", "truck_stall", "gate",
  "site_outline", "annotation", "interference", "building_outline",
];
const layerAlias = { "parking-car": "car_stall", "parking-truck": "truck_stall", "car": "car_stall", "truck": "truck_stall" };
const layerLabel = {
  site: "layerSite", site_outline: "layerSite", unallocated: "layerUnallocated",
  external_road: "layerExternalRoad", parking: "layerParking",
  green: "layerGreen", building: "layerBuilding", building_outline: "layerBuilding", berth: "layerBerth",
  loading_lane: "layerRoad", road: "layerRoad", car_aisle: "layerRoad", truck_aisle: "layerRoad",
  car_stall: "layerCar", truck_stall: "layerTruck", gate: "layerGate", gate_approach: "layerGate",
  ramp: "layerRamp", interference: "layerInterference",
};

function element(tag, attributes = {}) {
  const node = document.createElementNS(svgNamespace, tag);
  for (const [key, value] of Object.entries(attributes)) {
    if (value !== undefined && value !== null) node.setAttribute(key, value);
  }
  return node;
}

function validPair(coordinates) {
  return Array.isArray(coordinates) && Number.isFinite(coordinates[0]) && Number.isFinite(coordinates[1]);
}

function visitCoordinates(coordinates, action) {
  if (validPair(coordinates)) action(coordinates);
  else if (Array.isArray(coordinates)) {
    for (const child of coordinates) visitCoordinates(child, action);
  }
}

function visitGeometry(geometry, action) {
  if (!geometry) return;
  if (geometry.type === "GeometryCollection") {
    for (const child of geometry.geometries || []) visitGeometry(child, action);
  } else {
    visitCoordinates(geometry.coordinates, action);
  }
}

function geometryPath(geometry, xy) {
  function trace(points, close) {
    const list = points.filter(validPair);
    if (list.length < 2) return "";
    return "M" + list.map((point) => xy(point).join(",")).join("L") + (close ? "Z" : "");
  }
  switch (geometry.type) {
    case "Polygon": return geometry.coordinates.map((ring) => trace(ring, true)).join("");
    case "MultiPolygon": return geometry.coordinates.flatMap((polygon) => polygon.map((ring) => trace(ring, true))).join("");
    case "LineString": return trace(geometry.coordinates, false);
    case "MultiLineString": return geometry.coordinates.map((line) => trace(line, false)).join("");
    default: return "";
  }
}

function drawFeature(parent, geometry, layer, feature, xy, { outlineStall, prefix, preview }) {
  if (!geometry) return;
  if (layer === "annotation") {
    if (geometry.type !== "Point" || !validPair(geometry.coordinates) || typeof feature.label !== "string") return;
    const [x, y] = xy(geometry.coordinates);
    const node = element("text", {
      x, y, fill: "#000000", "font-family": "sans-serif", "font-size": preview ? 5.8 : 10.5,
      "text-anchor": "middle", "dominant-baseline": "central", "pointer-events": "none",
    });
    node.textContent = feature.label;
    parent.append(node);
    return;
  }
  const style = layerStyle[layer];
  if (!style) return;
  if (geometry.type === "GeometryCollection") {
    for (const item of geometry.geometries || []) drawFeature(parent, item, layer, feature, xy, { outlineStall, prefix, preview });
    return;
  }
  let node;
  if (geometry.type === "Point" && validPair(geometry.coordinates)) {
    const [cx, cy] = xy(geometry.coordinates);
    node = element("circle", { cx, cy, r: layer === "gate" ? 4 : 2.5 });
  } else if (geometry.type === "MultiPoint") {
    for (const point of geometry.coordinates) {
      drawFeature(parent, { type: "Point", coordinates: point }, layer, feature, xy, { outlineStall, prefix, preview });
    }
    return;
  } else {
    const d = geometryPath(geometry, xy);
    if (!d) return;
    node = element("path", { d });
  }
  const isLine = geometry.type.includes("LineString");
  node.setAttribute("fill", isLine || outlineStall ? "none" : style[0].replace("url(#", "url(#" + prefix + "-"));
  node.setAttribute("stroke", style[1]);
  node.setAttribute("stroke-width", preview ? style[2] * 0.65 : style[2]);
  node.setAttribute("stroke-linejoin", "round");
  node.setAttribute("stroke-linecap", "round");
  node.setAttribute("fill-rule", "evenodd");
  if (style[3]) node.setAttribute("stroke-dasharray", style[3]);
  if (!preview && layer !== "site_outline") {
    const gateRole = layer === "gate" && gateRoleLabels[feature.gate_role];
    const key = gateRole ? gateRole + "Title" : layerLabel[layer];
    const label = element("title", { "data-t": key });
    label.textContent = translate(key) || String(feature.label || feature.properties?.label || layer);
    if (gateRole) node.setAttribute("data-gate-role", feature.gate_role);
    node.append(label);
  }
  parent.append(node);
}

function plotPatterns(prefix) {
  const defs = element("defs");
  const green = element("pattern", { id: prefix + "-green-reservation-pattern", patternUnits: "userSpaceOnUse", width: 5, height: 5 });
  green.append(element("rect", { width: 5, height: 5, fill: "#f2f2f2" }),
    element("circle", { cx: 1.25, cy: 1.25, r: 0.55, fill: "#000000" }),
    element("circle", { cx: 3.75, cy: 3.75, r: 0.55, fill: "#000000" }));
  const interference = element("pattern", {
    id: prefix + "-interference-pattern", patternUnits: "userSpaceOnUse", width: 5, height: 5, patternTransform: "rotate(45)",
  });
  interference.append(element("path", { d: "M0,0v5", stroke: "#000000", "stroke-width": 1.5 }));
  defs.append(green, interference);
  return defs;
}

function extent(features) {
  const box = [Infinity, Infinity, -Infinity, -Infinity];
  for (const feature of features) {
    visitGeometry(feature.geometry, ([x, y]) => {
      box[0] = Math.min(x, box[0]); box[1] = Math.min(y, box[1]);
      box[2] = Math.max(x, box[2]); box[3] = Math.max(y, box[3]);
    });
  }
  return box;
}

function setView(newView) {
  if (!newView) return;
  view = newView;
  plan.setAttribute("viewBox", view.join(" "));
}

function scaleBar(scale) {
  const guide = 92 / scale;
  const power = 10 ** Math.floor(Math.log10(guide));
  const units = ([5, 2, 1].find((value) => value * power <= guide) || 1) * power;
  const length = units * scale;
  const x = 26;
  const y = 512;
  const group = element("g", { "aria-hidden": "true", "pointer-events": "none" });
  group.append(element("path", {
    d: "M" + x + "," + (y - 4) + "v4h" + length + "v-4",
    fill: "none", stroke: "#f2f2f2", "stroke-width": 1.15,
  }));
  const label = element("text", { x, y: y - 8, fill: "#f2f2f2", "font-size": 12, "font-family": "sans-serif" });
  label.textContent = Number(units.toPrecision(2)) + " m";
  group.append(label);
  return group;
}

function drawLayout(result, { width, height, prefix, preview = false, showFullRoads = false }) {
  if (!result || !Array.isArray(result.features) || !result.features.length) {
    throw new Error("No plot features were returned.");
  }
  function mapLayer(feature) {
    const layerNames = feature.layer || feature.properties?.layer || "road";
    const layer = layerAlias[layerNames] || layerNames;
    return { ...feature, layer };
  }
  let features = result.features.map(mapLayer);
  if (showFullRoads && result.context_features?.length) {
    features = [...features.filter((feature) => feature.layer !== "external_road"), ...result.context_features.map(mapLayer)];
  }
  const siteFeatures = features.filter((feature) => feature.layer === "site");
  const focus = features.filter((feature) => feature.layer !== "annotation");
  const [xMin, yMin, xMax, yMax] = extent(focus.length ? focus : features);
  if (![xMin, yMin, xMax, yMax].every(Number.isFinite) || (xMin === xMax && yMin === yMax)) {
    throw new Error("The plot coordinates are invalid.");
  }
  const margin = Math.max(xMax - xMin, yMax - yMin) * 0.045;
  const scale = Math.min(width / (xMax - xMin + 2 * margin), height / (yMax - yMin + 2 * margin));
  const centerX = xMin + (xMax - xMin) / 2;
  const centerY = yMin + (yMax - yMin) / 2;
  const xy = ([x, y]) => [(width / 2 + (x - centerX) * scale).toFixed(2), (height / 2 - (y - centerY) * scale).toFixed(2)];
  const featuresByLayer = new Map();
  for (const feature of features) {
    if (!featuresByLayer.has(feature.layer)) featuresByLayer.set(feature.layer, []);
    featuresByLayer.get(feature.layer).push(feature);
  }
  const hasParking = featuresByLayer.has("parking");
  if (!featuresByLayer.has("site_outline") && siteFeatures.length) featuresByLayer.set("site_outline", siteFeatures);
  const group = element("g");
  for (const layer of drawOrder) {
    const layerFeatures = featuresByLayer.get(layer);
    if (!layerFeatures) continue;
    const layerGroup = element("g", { "data-layer": layer });
    const outlineStall = hasParking && (layer === "car_stall" || layer === "truck_stall");
    for (const feature of layerFeatures) {
      drawFeature(layerGroup, feature.geometry, layer, feature, xy, { outlineStall, prefix, preview });
    }
    group.append(layerGroup);
  }
  return { defs: plotPatterns(prefix), group, scale, featuresByLayer };
}

function renderPlan(result) {
  const layout = drawLayout(result, { width: 900, height: 540, prefix: "plan", showFullRoads: fullRoadContext });
  const title = byId("plan-title");
  plan.replaceChildren(title, layout.defs, layout.group, scaleBar(layout.scale));
  baseView = [0, 0, 900, 540];
  setView([...baseView]);
  displayedResult = result;
  paintGeneratedSelection();
  paintMetrics();
  byId("landscape-legend").hidden = !layout.featuresByLayer.has("green");
  byId("ramp-legend").hidden = !layout.featuresByLayer.has("ramp");
  drawing.classList.add("has-plot");
  plan.removeAttribute("hidden");
  byId("plot-empty").hidden = true;
  byId("zoom-tools").hidden = false;
  byId("fit").disabled = false;
  byId("download").disabled = false;
}

function clearPlot() {
  displayedResult = null;
  fullRoadContext = false;
  baseView = null;
  view = null;
  plan.setAttribute("hidden", "");
  drawing.classList.remove("has-plot");
  plan.replaceChildren(byId("plan-title"));
  byId("plot-empty").hidden = false;
  byId("zoom-tools").hidden = true;
  byId("landscape-legend").hidden = true;
  byId("ramp-legend").hidden = true;
  byId("fit").disabled = true;
  byId("download").disabled = true;
  paintGeneratedSelection();
  paintMetrics();
}

function paintGateCounts() {
  const breakdown = byId("gate-breakdown");
  const counts = displayedResult?.search?.mode === "full-site-search" ? displayedResult.metrics.gate_roles : null;
  const labels = Object.entries(gateRoleLabels)
    .filter(([role]) => counts?.[role] > 0)
    .map(([role, key]) => translate(key) + " " + formatNumber(counts[role]));
  breakdown.textContent = labels.join(" · ");
  breakdown.hidden = labels.length === 0;
}

function paintMetrics() {
  const metrics = displayedResult?.metrics || {};
  for (const [field, metric] of Object.entries({
    cars: "cars", trucks: "trucks", gates: "gates", building: "building_m2",
    berth: "berth_m", bcr: "bcr_percent", far: "far_percent",
  })) {
    const node = byId("metric-" + field);
    const value = metrics[metric];
    const ratio = field === "bcr" || field === "far";
    const unit = { building: " m²", berth: " m" }[field];
    node.textContent = ratio ? formatPercent(value) : formatNumber(value, field === "berth" ? 1 : 0);
    if (unit && Number.isFinite(value)) {
      const units = document.createElement("small");
      units.textContent = unit;
      node.append(units);
    }
  }
  for (const name of ["bcr", "far"]) {
    const limit = byId("limit-" + name);
    const value = metrics[name + "_limit_percent"];
    limit.hidden = !Number.isFinite(value);
    limit.textContent = limit.hidden ? "" : translate("permitted") + " " + formatPercent(value, 0);
  }
  const pocket = metrics.separate_car_pocket;
  const pocketBreakdown = byId("pocket-breakdown");
  pocketBreakdown.hidden = !(pocket?.cars > 0 && Number.isFinite(pocket.road_m));
  pocketBreakdown.textContent = pocketBreakdown.hidden ? "" : translate("separatePocket")
    .replace("{cars}", formatNumber(pocket.cars))
    .replace("{width}", formatNumber(pocket.road_m, 2));
  paintGateCounts();
  const project = displayedResult?.project_id;
  const selected = generated?.portfolio.layouts[generated.selected];
  const name = selected && selected.result === displayedResult ? layoutName(selected.name) : "";
  const details = [
    project ? translate("project") + " " + project : "", name, shapeLabel(displayedResult?.shape),
    berthEndSummary(displayedResult) || widthSummary(displayedResult?.widths),
  ].filter(Boolean);
  const description = byId("layout-description");
  description.hidden = !displayedResult || !details.length;
  description.textContent = description.hidden ? "" : details.join(" · ");
  contextButton.hidden = !displayedResult?.context_features?.length;
  contextButton.textContent = translate(fullRoadContext ? "savedRoadContext" : "fullRoadContext");
  contextButton.setAttribute("aria-pressed", String(fullRoadContext));
}

function widthSummary(widths) {
  const car = widths?.car_road_width_m;
  const truck = widths?.truck_road_width_m;
  return Number.isFinite(car) && Number.isFinite(truck)
    ? translate("selectedWidths").replace("{values}", formatNumber(car, 2) + " m / " + formatNumber(truck, 2) + " m")
    : "";
}

function berthEndSummary(result) {
  const proof = result?.berth_end_search;
  if (!proof) return "";
  return translate(proof.connection === "shared_gate" ? "sharedBerthEnd" : "carBerthEnd")
    .replace("{road}", formatNumber(proof.road_width_m, 2))
    .replace("{aisle}", formatNumber(proof.car_aisle_width_m, 2));
}

function formatNumber(value, digits = 0) {
  return Number.isFinite(value)
    ? new Intl.NumberFormat(language, { maximumFractionDigits: digits }).format(value)
    : translate("missing");
}

function formatPercent(value, digits = 2) {
  return Number.isFinite(value)
    ? new Intl.NumberFormat(language, { style: "percent", minimumFractionDigits: digits,
      maximumFractionDigits: Math.max(digits, 2) }).format(value / 100)
    : translate("missing");
}

function shapeLabel(shape) {
  if (typeof shape !== "string" || !shape) return "";
  if (/^rect/i.test(shape)) return translate("rectangle");
  if (/^l(?:$|[-_\s]|shape)/i.test(shape)) return translate("lShape");
  return shape;
}

function layoutName(name) {
  const match = /^Layout (\d+)$/i.exec(name);
  return match && language === "ja" ? "配置 " + match[1] : name;
}

function metricWithLabel(value, label) {
  return formatNumber(value) + " " + translate(label);
}

function selectGenerated(index, { focus = false } = {}) {
  const result = generated?.portfolio.layouts[index]?.result;
  if (!result) return;
  generated.selected = index;
  if (result !== displayedResult) {
    fullRoadContext = false;
    renderPlan(result);
  }
  if (focus) {
    const title = byId("output-title");
    title.scrollIntoView({ block: "start" });
    title.focus({ preventScroll: true });
  }
}

function paintGeneratedSelection() {
  const cards = byId("generated-grid").children;
  for (const [index, card] of [...cards].entries()) {
    card.setAttribute("aria-pressed", String(generated?.selected === index && Boolean(displayedResult)));
  }
}

function paintGeneratedGallery(appendOnly = false) {
  const section = byId("generated-results");
  const grid = byId("generated-grid");
  section.hidden = !generated;
  if (!generated) {
    grid.replaceChildren();
    return;
  }
  const { portfolio } = generated;
  const project = portfolio.project_id;
  byId("generated-title").textContent = project ? translate("project") + " " + project + " · " + translate("generatedTitle") : translate("generatedTitle");
  const { metrics, widths } = portfolio.layouts[0].result;
  byId("generated-conditions").textContent = [
    widthSummary(widths),
    translate("permitted") + " BCR " + formatPercent(metrics.bcr_limit_percent, 0) + " · FAR " + formatPercent(metrics.far_limit_percent, 0),
  ].filter(Boolean).join("  |  ");
  const firstIndex = appendOnly ? grid.children.length : 0;
  const cards = portfolio.layouts.slice(firstIndex).map(({ name, result }, offset) => {
    const index = firstIndex + offset;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "generated-layout";
    button.setAttribute("aria-pressed", String(index === generated.selected));
    const title = document.createElement("strong");
    title.textContent = [layoutName(name), shapeLabel(result.shape), formatNumber(result.metrics.building_m2) + " m²"].filter(Boolean).join("  |  ");
    const ratios = document.createElement("span");
    ratios.textContent = "BCR " + formatPercent(result.metrics.bcr_percent) + "  |  FAR " + formatPercent(result.metrics.far_percent);
    const quantities = document.createElement("span");
    quantities.textContent = [
      metricWithLabel(result.metrics.cars, "cardCars"), metricWithLabel(result.metrics.trucks, "cardTrucks"),
      metricWithLabel(result.metrics.gates, "cardGates"), translate("cardBerth") + " " + formatNumber(result.metrics.berth_m, 1) + " m",
    ].join(" · ");
    const preview = element("svg", { viewBox: "0 0 360 245", "aria-hidden": "true", focusable: "false" });
    const drawing = drawLayout(result, { width: 360, height: 245, prefix: "generated-" + index, preview: true });
    preview.append(drawing.defs, drawing.group);
    button.append(title, ratios, quantities, preview);
    button.addEventListener("click", () => selectGenerated(index, { focus: true }));
    return button;
  });
  if (appendOnly) grid.append(...cards);
  else grid.replaceChildren(...cards);
  paintGeneratedSelection();
}

contextButton.addEventListener("click", () => {
  if (!displayedResult?.context_features?.length) return;
  fullRoadContext = !fullRoadContext;
  renderPlan(displayedResult);
});

function zoom(factor) {
  if (!view) return;
  const [x, y, width, height] = view;
  const next = Math.max(baseView[2] / 10, Math.min(baseView[2] * 1.8, width * factor)) / width;
  setView([x + width * (1 - next) / 2, y + height * (1 - next) / 2, width * next, height * next]);
}

plan.addEventListener("pointerdown", (event) => {
  if (!view || event.button !== 0 || event.pointerType === "touch") return;
  const matrix = plan.getScreenCTM();
  if (!matrix) return;
  drag = { id: event.pointerId, x: event.clientX, y: event.clientY, scale: matrix.a, view: [...view] };
  plan.setPointerCapture(event.pointerId);
  drawing.classList.add("is-dragging");
});
plan.addEventListener("pointermove", (event) => {
  if (!drag || event.pointerId !== drag.id) return;
  const [x, y, width, height] = drag.view;
  setView([x - (event.clientX - drag.x) / drag.scale, y - (event.clientY - drag.y) / drag.scale, width, height]);
});
for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
  plan.addEventListener(type, () => {
    drag = null;
    drawing.classList.remove("is-dragging");
  });
}

byId("zoom-in").addEventListener("click", () => zoom(0.8));
byId("zoom-out").addEventListener("click", () => zoom(1.25));
byId("fit").addEventListener("click", () => setView([...baseView]));
byId("download").addEventListener("click", () => {
  if (!displayedResult || !baseView) return;
  const copy = plan.cloneNode(true);
  copy.id = "site-layout";
  copy.setAttribute("viewBox", baseView.join(" "));
  copy.setAttribute("width", "900");
  copy.setAttribute("height", "540");
  copy.insertBefore(element("rect", { width: 900, height: 540, fill: "#000000" }), copy.children[1]);
  const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(copy)], { type: "image/svg+xml" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "site-layout.svg";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

if (fromFile) {
  byId("local-generation").hidden = false;
  generateButton.setAttribute("aria-describedby", "local-generation");
}
localize();
loadProject(projectFromUrl());
