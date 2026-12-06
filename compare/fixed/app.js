"use strict";

const text = {
  en: {
    skip: "Skip to comparison",
    back: "All project comparisons",
    language: "Language",
    recorded: "Recorded fixed-footprint pilot",
    title: "Fixed-footprint layout comparison",
    intro: "Compare the baseline and AI-guided circulation layouts on the same building footprint.",
    copyLink: "Copy link",
    copied: "Link copied",
    selectLink: "Copy the selected URL",
    shareLink: "Share link",
    loading: "Loading the saved comparison…",
    loadError: "The saved comparison could not be loaded.",
    retry: "Retry",
    facts: "Project {id} · Shared footprint and parking targets",
    footprintArea: "Building footprint",
    bcr: "BCR",
    far: "FAR",
    carTarget: "Car spaces required",
    truckTarget: "Truck spaces required",
    plans: "Site plans",
    viewMode: "Plan view",
    standard: "Baseline",
    learned: "AI-guided",
    overlay: "Overlay",
    swipe: "Before / after",
    standardCaption: "The recorded plan from the baseline review order.",
    learnedCaption: "The recorded plan from the AI-guided review order.",
    overlayCaption: "The overlay aligns the longest measured car route from each plan on the same site geometry.",
    swipeCaption: "Baseline on the left. AI-guided on the right. Drag the divider or use the keyboard slider.",
    emptyCaption: "A plan image was unavailable for this view.",
    planAlt: "{view} plan for Project {id}",
    fullStandard: "Full baseline plan",
    fullLearned: "Full AI-guided plan",
    fullOverlay: "Full overlay",
    divider: "Plan divider",
    split: "{baseline}% baseline",
    imageLoading: "Loading plan…",
    imageMissing: "Plan image unavailable",
    legend: "Plan legend",
    overlayLegend: "Overlay legend",
    building: "Building",
    available: "Available site area",
    berth: "Loading berth",
    road: "Internal road",
    parking: "Parking",
    gate: "Gate",
    standardRoute: "Baseline route",
    learnedRoute: "AI-guided route",
    sharedRoute: "Shared route",
    metrics: "Measured results",
    deltaNote: "Change = AI-guided minus baseline.",
    metricCaption: "Layout measures for the same building footprint",
    measure: "Measure",
    change: "Change",
    cars: "Car spaces",
    trucks: "Truck spaces",
    routeM: "Longest measured car route (m)",
    turns: "Most turns on a measured car route",
    pavingM2: "Passenger paving (m²)",
    gates: "Gates",
    loopBays: "Spaces served by a loop",
    tied: "Measured results match across both review orders.",
    sameWinner: "Both review orders selected {id} and returned the same measured results.",
    method: "Pilot conditions",
    fixed: "What was held fixed",
    fixedBody: "Both review orders started with the same building footprint, berth, truck layout, and pool of previously generated gate and aisle options. Both had the same check limit. A candidate appearing in both orders used the same validation result.",
    orderDetail: "The baseline prioritizes a longer clear approach from the gate. The AI model uses geometry to estimate the longest car route relative to site size.",
    scopeDetail: "How to read the results",
    scopeBody: "Candidates had to meet the parking targets. The review ranked eligible layouts by longest measured car route, then turns, then passenger paving. The starting layout stayed eligible in both reviews.",
    model: "{model} · {rows} training rows",
    trainedOn: "Training used prior trial data from {projects}.",
    project: "Project {id}",
    trialsPerArm: "Checks per method",
    candidateCount: "Options in the pool",
    secondsPerTrial: "Limit per check",
    refinementSeconds: "Refinement limit",
    gateSeconds: "Gate review limit",
    seconds: "{time} s",
    trace: "Recorded candidate checks",
    traceIntro: "The lists follow the saved review order for each method.",
    candidate: "Candidate",
    result: "Check result",
    passed: "Passed checks",
    rejected: "Did not pass checks",
    statusUnknown: "Recorded",
    incumbent: "Starting layout",
    reference: "Full-pool reference",
    referenceBody: "Checking the entire candidate pool provides a reference for both budget-limited reviews.",
    referencePlan: "Open reference plan",
    traceRoute: "{distance} m longest car route",
  },
  ja: {
    skip: "比較結果へ移動",
    back: "全案件の比較",
    language: "表示言語",
    recorded: "建物形状固定の試行記録",
    title: "建物形状を固定した配置比較",
    intro: "同じ建物形状で、従来探索と AI 支援探索による車両動線を比較します。",
    copyLink: "リンクをコピー",
    copied: "リンクをコピーしました",
    selectLink: "選択中の URL をコピーしてください",
    shareLink: "共有リンク",
    loading: "保存済みの比較結果を読み込み中…",
    loadError: "保存済みの比較結果を読み込めませんでした。",
    retry: "再試行",
    facts: "案件 {id}・共通の建物形状と必要駐車台数",
    footprintArea: "建築面積",
    bcr: "建ぺい率（BCR）",
    far: "容積率（FAR）",
    carTarget: "必要な乗用車台数",
    truckTarget: "必要なトラック台数",
    plans: "配置図",
    viewMode: "配置図の表示切替",
    standard: "従来探索",
    learned: "AI 支援探索",
    overlay: "重ね合わせ",
    swipe: "左右比較",
    standardCaption: "従来の順序で検証して得られた記録済みの配置案です。",
    learnedCaption: "AI 支援の順序で検証して得られた記録済みの配置案です。",
    overlayCaption: "それぞれの配置案で計測した最長の乗用車経路を、同じ敷地位置に重ねて表示します。",
    swipeCaption: "左は従来探索、右は AI 支援探索です。境界線をドラッグするか、スライダーを操作してください。",
    emptyCaption: "この表示に必要な配置図がありません。",
    planAlt: "案件 {id} の{view}の配置図",
    fullStandard: "従来探索の図面を拡大",
    fullLearned: "AI 支援探索の図面を拡大",
    fullOverlay: "重ね合わせ図面を拡大",
    divider: "比較の境界線",
    split: "従来探索 {baseline}%",
    imageLoading: "配置図を読み込み中…",
    imageMissing: "配置図を表示できません",
    legend: "配置図の凡例",
    overlayLegend: "重ね合わせ図の凡例",
    building: "建物",
    available: "敷地内の未利用部分",
    berth: "荷さばきバース",
    road: "敷地内車路",
    parking: "駐車場",
    gate: "出入口",
    standardRoute: "従来探索の経路",
    learnedRoute: "AI 支援探索の経路",
    sharedRoute: "共通の経路",
    metrics: "計測結果",
    deltaNote: "差は AI 支援探索の値から従来探索の値を引いたものです。",
    metricCaption: "同じ建物形状での配置指標",
    measure: "指標",
    change: "差",
    cars: "乗用車駐車台数",
    trucks: "トラック駐車台数",
    routeM: "乗用車経路の最大計測距離（m）",
    turns: "乗用車経路の最大曲がり回数",
    pavingM2: "乗用車用の舗装面積（m²）",
    gates: "出入口数",
    loopBays: "周回車路を利用できる駐車台数",
    tied: "どちらの検証順序でも同じ計測結果でした。",
    sameWinner: "どちらの検証順序でも {id} が選ばれ、計測結果は同じでした。",
    method: "試行の条件",
    fixed: "共通条件",
    fixedBody: "どちらの方式も、建物形状、荷さばきバース、トラック配置を固定し、事前に生成した同じ出入口・車路の候補を同じ件数まで検証しました。両方式で確認した候補には同じ検証結果を使用しています。",
    orderDetail: "従来方式は、出入口からの直線進入距離を長く確保できる候補を優先します。AI は、形状データから敷地の大きさに対する乗用車経路の最大距離を推定します。",
    scopeDetail: "結果の見方",
    scopeBody: "必要駐車台数を満たした案のうち、乗用車経路の最大距離、曲がり回数、乗用車用の舗装面積の順に小さい案を選びました。開始時の配置案も両方式で選択対象に含めています。",
    model: "{model}・学習データ {rows} 件",
    trainedOn: "学習には {projects} の過去の試行結果を使用しました。",
    project: "案件 {id}",
    trialsPerArm: "各方式の確認件数",
    candidateCount: "候補の総数",
    secondsPerTrial: "1 件あたりの設定上限",
    refinementSeconds: "詳細探索の設定上限",
    gateSeconds: "出入口検証の設定上限",
    seconds: "{time} 秒",
    trace: "候補の検証記録",
    traceIntro: "各方式が実際に候補を確認した順序で表示しています。",
    candidate: "候補",
    result: "検証結果",
    passed: "検証通過",
    rejected: "検証未通過",
    statusUnknown: "記録済み",
    incumbent: "開始時の配置案",
    reference: "全候補を検証した参考結果",
    referenceBody: "全候補を検証した結果を、確認件数を制限した両方式の比較に用います。",
    referencePlan: "参考配置図を拡大",
    traceRoute: "乗用車の最大経路 {distance} m",
  },
};

const images = ["standard", "learned", "overlay"];
const modes = [...images, "swipe"];
const measures = [
  ["cars", 0], ["trucks", 0], ["routeM", 2], ["turns", 0], ["pavingM2", 1], ["gates", 0], ["loopBays", 0],
];
const byId = (id) => document.getElementById(id);
const languageLinks = [...document.querySelectorAll("[data-lang]")];
const modeButtons = [...document.querySelectorAll("[data-mode]")];
const viewCanvas = byId("view-canvas");
const split = byId("split");
const projectId = () => comparison?.projectId || "2768";
let locale, requestedView, currentView, comparison;
let loadMessage = "loading";
const assets = {};
const t = (key, values = {}) => Object.entries(values).reduce(
  (sentence, [name, value]) => sentence.replace("{" + name + "}", value), text[locale][key],
);

function node(tag, contents, className) {
  const element = document.createElement(tag);
  if (contents !== undefined) element.textContent = contents;
  if (className) element.className = className;
  return element;
}

function format(value, digits = 0, useSign = false) {
  return Number.isFinite(value)
    ? new Intl.NumberFormat(locale, { maximumFractionDigits: digits, signDisplay: useSign ? "exceptZero" : "auto" }).format(value)
    : "—";
}

function percent(value) {
  return Number.isFinite(value) ? format(value, 2) + "%" : "—";
}

function query(lang, view) {
  const params = new URLSearchParams({ lang });
  if (view && view !== "overlay") params.set("view", view);
  return "?" + params;
}

function readUrl() {
  const params = new URLSearchParams(location.search);
  const mode = params.get("view");
  locale = params.get("lang") === "ja" ? "ja" : "en";
  requestedView = modes.includes(mode) ? mode : "overlay";
}

function localize() {
  document.documentElement.lang = locale;
  document.title = t("title");
  for (const element of document.querySelectorAll("[data-t]")) element.textContent = t(element.dataset.t);
  for (const element of document.querySelectorAll("[data-label]")) element.setAttribute("aria-label", t(element.dataset.label));
  byId("back-link").href = "../?" + new URLSearchParams({ lang: locale });
  for (const link of languageLinks) {
    link.href = query(link.dataset.lang, requestedView);
    if (link.dataset.lang === locale) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
}

function paintDate() {
  const label = byId("trial-date");
  const source = comparison?.method?.trialDate;
  const date = /^\d{4}-\d{2}-\d{2}$/.test(source) ? new Date(source + "T00:00:00Z") : null;
  label.hidden = !date || !Number.isFinite(date.valueOf());
  if (label.hidden) return;
  label.dateTime = source;
  label.textContent = new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeZone: "UTC" }).format(date);
}

function paintFacts() {
  const { footprint, targets } = comparison;
  byId("facts-heading").textContent = t("facts", { id: projectId() });
  byId("footprint-area").textContent = Number.isFinite(footprint.buildingM2) ? format(footprint.buildingM2, 2) + " m²" : "—";
  byId("footprint-bcr").textContent = percent(footprint.bcrPercent);
  byId("footprint-far").textContent = percent(footprint.farPercent);
  byId("target-cars").textContent = format(targets.cars);
  byId("target-trucks").textContent = format(targets.trucks);
}

function getImagePaths(data) {
  return {
    standard: data.images?.standard || data.standard?.image,
    learned: data.images?.learned || data.learned?.image,
    overlay: data.images?.overlay || data.overlayImage,
  };
}

function imageUrl(path) {
  if (typeof path !== "string" || !path) return null;
  const url = new URL(path, location.href);
  return url.origin === location.origin ? url.href : null;
}

function setImages() {
  const paths = getImagePaths(comparison);
  for (const arm of images) {
    const img = byId(arm + "-img");
    const url = imageUrl(paths[arm]);
    if (!url) continue;
    assets[arm] = "loading";
    img.src = url;
    byId(arm + "-link").href = url;
  }
}

function paintSplit() {
  const value = split.valueAsNumber;
  viewCanvas.style.setProperty("--split", value + "%");
  const label = t("split", { baseline: format(value) });
  byId("split-value").textContent = label;
  split.setAttribute("aria-valuetext", label);
}

function paintView() {
  const available = images.filter((arm) => assets[arm] === "ready" || assets[arm] === "loading");
  if (available.includes("standard") && available.includes("learned")) available.push("swipe");
  currentView = available.includes(requestedView) ? requestedView : ["swipe", ...images].find((arm) => available.includes(arm));
  const selected = currentView === "swipe" ? ["standard", "learned"] : currentView ? [currentView] : [];
  const ready = selected.length > 0 && selected.every((arm) => assets[arm] === "ready");
  const swiping = ready && currentView === "swipe";
  for (const button of modeButtons) {
    const { mode } = button.dataset;
    button.disabled = !available.includes(mode);
    button.setAttribute("aria-pressed", String(mode === currentView));
  }
  viewCanvas.dataset.view = currentView || "";
  viewCanvas.classList.toggle("is-interactive", swiping);
  for (const arm of images) {
    const img = byId(arm + "-img");
    img.hidden = !ready || !selected.includes(arm);
    img.alt = t("planAlt", { id: projectId(), view: t(arm) });
    byId(arm + "-link").hidden = img.hidden;
  }
  const message = byId("canvas-status");
  message.hidden = ready;
  message.textContent = t(selected.length ? "imageLoading" : "imageMissing");
  byId("view-description").textContent = t(currentView ? currentView + "Caption" : "emptyCaption");
  byId("swipe-control").hidden = !swiping;
  byId("swipe-line").hidden = !swiping;
  byId("swipe-labels").hidden = !swiping;
  byId("plan-legend").hidden = !ready || currentView === "overlay";
  paintOverlayLegend(ready && currentView === "overlay");
  paintSplit();
}

function paintOverlayLegend(show) {
  const legend = byId("overlay-legend");
  const colors = comparison.overlayLegend || {};
  const entries = ["standard", "learned", "shared"].map((key) => [key, colors[key + "Color"] || colors[key]]);
  const items = entries.filter(([, color]) => typeof color === "string" && /^#[\da-f]{3,8}$/i.test(color)).map(([key, color]) => {
    const item = node("li");
    const swatch = node("span", "", "swatch");
    swatch.style.setProperty("--overlay-color", color);
    item.append(swatch, node("span", t(key + "Route")));
    return item;
  });
  legend.replaceChildren(...items);
  legend.hidden = !show || !items.length;
}

function paintMeasures() {
  const rows = measures.filter(([key]) => key !== "loopBays" || Number.isFinite(comparison.standard?.[key]) || Number.isFinite(comparison.learned?.[key])).map(([key, digits]) => {
    const baseline = comparison.standard?.[key];
    const learned = comparison.learned?.[key];
    const change = Number.isFinite(baseline) && Number.isFinite(learned)
      ? Number((Number(learned.toFixed(digits)) - Number(baseline.toFixed(digits))).toFixed(digits))
      : null;
    const row = node("tr");
    const label = node("th", t(key));
    label.scope = "row";
    const emphasized = Number.isFinite(change) && change !== 0 ? "delta changed" : "delta";
    row.append(label, node("td", format(baseline, digits)), node("td", format(learned, digits)), node("td", format(change, digits, true), emphasized));
    return row;
  });
  byId("metric-rows").replaceChildren(...rows);
  const required = ["cars", "trucks", "routeM", "pavingM2", "gates"];
  const same = required.every((key) => Number.isFinite(comparison.standard?.[key]) && Number.isFinite(comparison.learned?.[key]))
    && measures.every(([key]) => comparison.standard?.[key] === comparison.learned?.[key]);
  const tie = byId("tie-note");
  const sameId = comparison.standard?.id && comparison.standard.id === comparison.learned?.id ? comparison.standard.id : null;
  tie.hidden = !same;
  tie.textContent = sameId ? t("sameWinner", { id: sameId }) : t("tied");
  const note = byId("project-note");
  note.textContent = comparison.note?.[locale] || "";
  note.hidden = !note.textContent;
}

function paintMethod() {
  const budget = comparison.budget || {};
  const method = comparison.method || {};
  const values = [
    ["trialsPerArm", budget.trialsPerArm], ["candidateCount", budget.candidateCount],
    ["secondsPerTrial", budget.secondsPerTrial, "seconds"],
    ["refinementSeconds", budget.refinementSeconds, "seconds"],
    ["gateSeconds", budget.gateSeconds, "seconds"],
  ];
  const rows = values.filter(([, value]) => Number.isFinite(value)).map(([key, value, unit]) => {
    const row = node("div");
    row.append(node("dt", t(key)), node("dd", unit ? t(unit, { time: format(value, 1) }) : format(value)));
    return row;
  });
  const list = byId("budgets");
  list.replaceChildren(...rows);
  list.hidden = !rows.length;
  byId("fixed-detail").textContent = method.fixed?.[locale] || t("fixedBody");
  byId("scope-detail").textContent = method.scope?.[locale] || t("scopeBody");
  const model = byId("model-detail");
  model.textContent = method.model
    ? Number.isFinite(method.trainingRows) ? t("model", { model: method.model, rows: format(method.trainingRows) }) : method.model
    : "";
  const projects = Array.isArray(method.trainingProjects) ? method.trainingProjects.filter((id) => /^\d+$/.test(id)) : [];
  const training = byId("training-detail");
  training.textContent = projects.length
    ? t("trainedOn", { projects: new Intl.ListFormat(locale).format(projects.map((id) => t("project", { id }))) })
    : "";
  model.hidden = !model.textContent;
  training.hidden = !training.textContent;
  paintContextMeasures("incumbent", comparison.incumbent);
  paintContextMeasures("reference", comparison.reference);
  byId("reference-description").textContent = comparison.reference?.note?.[locale] || t("referenceBody");
  const reference = byId("reference-link");
  const path = imageUrl(comparison.images?.reference || comparison.reference?.image);
  reference.hidden = !path;
  if (path) reference.href = path;
}

function paintContextMeasures(name, metrics) {
  const panel = byId(name);
  const types = measures.filter(([key]) => Number.isFinite(metrics?.[key]));
  panel.hidden = !types.length;
  if (panel.hidden) return;
  byId(name + "-measures").replaceChildren(...types.map(([key, digits]) => {
    const row = node("div");
    row.append(node("dt", t(key)), node("dd", format(metrics[key], digits)));
    return row;
  }));
}

function paintTrace() {
  const trace = byId("checks");
  const traces = ["standard", "learned"].map((arm) => [
    arm, comparison.traces?.[arm] || comparison.trials?.[arm] || comparison[arm]?.trace || comparison[arm]?.sequence,
  ]);
  trace.hidden = !traces.every(([, rows]) => Array.isArray(rows) && rows.length);
  if (trace.hidden) return;
  for (const [arm, rows] of traces) {
    const output = rows.map((check) => {
      const label = check?.candidate || check?.candidateId || check?.id || "";
      const status = check?.status === "passed" || check?.passed === true ? "passed"
        : check?.status === "rejected" || check?.passed === false ? "rejected" : "statusUnknown";
      const route = check?.routeM ?? check?.metrics?.routeM;
      const items = [label, t(status)];
      if (Number.isFinite(route)) items.push(t("traceRoute", { distance: format(route, 2) }));
      return node("li", items.filter(Boolean).join(" · "));
    });
    byId(arm + "-checks").replaceChildren(...output);
  }
}

function render() {
  localize();
  paintDate();
  byId("comparison").hidden = !comparison;
  byId("data-status").hidden = Boolean(comparison);
  byId("retry").hidden = Boolean(comparison) || loadMessage === "loading";
  if (!comparison) {
    byId("data-status").textContent = t(loadMessage);
    return;
  }
  paintFacts();
  paintView();
  paintMeasures();
  paintMethod();
  paintTrace();
}

async function load() {
  loadMessage = "loading";
  render();
  try {
    const response = await fetch("./results.json");
    if (!response.ok) throw new Error("Could not read fixed-footprint results");
    const data = await response.json();
    if (!data?.footprint || !data?.targets || !(data.standard || data.learned)) throw new Error("Fixed-footprint comparison is incomplete");
    comparison = data;
    setImages();
  } catch {
    comparison = undefined;
    loadMessage = "loadError";
  }
  render();
}

function onNavigate(language, view) {
  history.pushState({}, "", query(language, view));
  readUrl();
  const fallbackShare = byId("share-value");
  if (!fallbackShare.hidden) fallbackShare.value = location.href;
  byId("share-status").textContent = "";
  render();
}

for (const arm of images) {
  const img = byId(arm + "-img");
  img.addEventListener("load", () => {
    assets[arm] = "ready";
    if (comparison) paintView();
  });
  img.addEventListener("error", () => {
    assets[arm] = "error";
    if (comparison) paintView();
  });
}
for (const button of modeButtons) {
  button.addEventListener("click", () => {
    if (!button.disabled && button.dataset.mode !== currentView) onNavigate(locale, button.dataset.mode);
  });
}
for (const link of languageLinks) {
  link.addEventListener("click", (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    if (link.dataset.lang !== locale) onNavigate(link.dataset.lang, currentView || requestedView);
  });
}
addEventListener("popstate", () => {
  readUrl();
  render();
});
split.addEventListener("input", paintSplit);
function moveDivider(event) {
  const bounds = viewCanvas.getBoundingClientRect();
  split.value = Math.max(0, Math.min(100, Math.round(100 * (event.clientX - bounds.left) / bounds.width)));
  paintSplit();
}
viewCanvas.addEventListener("pointerdown", (event) => {
  if (event.button !== 0 || byId("swipe-control").hidden) return;
  viewCanvas.setPointerCapture(event.pointerId);
  moveDivider(event);
});
viewCanvas.addEventListener("pointermove", (event) => {
  if (viewCanvas.hasPointerCapture(event.pointerId)) moveDivider(event);
});
byId("copy-link").addEventListener("click", async () => {
  const fallback = byId("share-value");
  const status = byId("share-status");
  const address = new URL(query(locale, currentView || requestedView), location.href).href;
  try {
    await navigator.clipboard.writeText(address);
    fallback.hidden = true;
    status.textContent = t("copied");
  } catch {
    fallback.value = address;
    fallback.hidden = false;
    fallback.focus();
    fallback.select();
    status.textContent = t("selectLink");
  }
});
byId("retry").addEventListener("click", load);
readUrl();
load();
