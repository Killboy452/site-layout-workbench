"use strict";

const copy = {
  en: {
    skip: "Skip to comparison",
    back: "All project comparisons",
    language: "Language",
    recorded: "Recorded worked example · Project {id}",
    title: "AI-assisted plan refinement",
    intro: "See how the car-only access and parking aisles in one pocket were reconsidered on an existing layout.",
    loading: "Loading the saved comparison…",
    loadError: "The saved comparison could not be loaded.",
    retry: "Retry",
    plans: "Plans before and after refinement",
    original: "Existing plan",
    standard: "Matched standard",
    refined: "AI-assisted result",
    fullPlan: "Full plan",
    imageLoading: "Loading plan…",
    imageMissing: "Plan image unavailable",
    planAlt: "{view} for Project {id}",
    planSummary: "{cars} cars",
    pocketSummary: "{cars} cars · {pocket} in the parking pocket",
    legend: "Plan legend",
    building: "Building",
    berth: "Loading berth",
    road: "Internal road",
    parking: "Parking",
    gate: "Gate",
    available: "Available site area",
    pocketOutline: "Parking pocket considered",
    metrics: "Recorded scorecard",
    tableCaption: "Existing plan, matched standard result, and AI-assisted result",
    measure: "Measure",
    checkSummary: "{checks} checks per method · {pool} archived candidates",
    checkBudget: "{checks} checks per method",
    tie: "The matched standard and AI-assisted results have the same recorded measures.",
    orderResult: "The same layout first appeared at check {learned} in the AI-assisted replay and check {standard} in the extended standard queue.",
    cars: "Total car spaces",
    pocketCars: "Car spaces in the pocket",
    trucks: "Truck spaces",
    buildingM2: "Building footprint (m²)",
    bcrPercent: "BCR",
    farPercent: "FAR",
    routeM: "Longest car route in the pocket (m)",
    turns: "Most turns on a car route in the pocket",
    pavingM2: "Pocket paving (m²)",
    pocketPavingM2: "Pocket paving (m²)",
    gates: "Gates",
    loopBays: "Pocket spaces served by the loop",
    checked: "Candidates checked",
    method: "How the example was tested",
    fixedTitle: "Fixed geometry",
    fixedBody: "The building, loading berth, truck layout, and parking outside the pocket were held fixed. The car-only lot kept a closed loop while its gate and aisles could change.",
    checkTitle: "Matched check budget",
    checkBody: "Both methods replayed the same number of archived gate checks. Bayesian optimization used results revealed so far to choose the next opening to check. The selected layout then underwent fresh geometry verification.",
  },
  ja: {
    skip: "比較結果へ移動",
    back: "全案件の比較",
    language: "表示言語",
    recorded: "記録済みの適用例・案件 {id}",
    title: "既存配置の AI 支援による改善検討",
    intro: "既存配置をもとに、一つの区画で乗用車専用の出入口と駐車通路を見直した適用例です。",
    loading: "保存済みの比較結果を読み込み中…",
    loadError: "保存済みの比較結果を読み込めませんでした。",
    retry: "再試行",
    plans: "見直し前後の配置図",
    original: "既存配置",
    standard: "従来方式（同じ検証件数）",
    refined: "AI 支援の結果",
    fullPlan: "図面を拡大",
    imageLoading: "配置図を読み込み中…",
    imageMissing: "配置図を表示できません",
    planAlt: "案件 {id} の{view}",
    planSummary: "乗用車 {cars} 台",
    pocketSummary: "乗用車 {cars} 台・対象区画内 {pocket} 台",
    legend: "配置図の凡例",
    building: "建物",
    berth: "荷さばきバース",
    road: "敷地内車路",
    parking: "駐車場",
    gate: "出入口",
    available: "敷地内の未利用部分",
    pocketOutline: "検討対象の駐車区画",
    metrics: "記録した結果",
    tableCaption: "既存配置、同じ検証件数での従来方式と AI 支援の結果",
    measure: "指標",
    checkSummary: "各方式 {checks} 件の検証・保存済み候補 {pool} 件",
    checkBudget: "各方式 {checks} 件の検証",
    tie: "同じ検証件数では、従来方式と AI 支援の計測結果は同じでした。",
    orderResult: "同じ配置案が最初に見つかったのは、AI 支援の再生で {learned} 件目、従来方式の順序を続けた場合は {standard} 件目でした。",
    cars: "乗用車駐車台数（全体）",
    pocketCars: "対象区画の乗用車台数",
    trucks: "トラック駐車台数",
    buildingM2: "建築面積（m²）",
    bcrPercent: "建ぺい率（BCR）",
    farPercent: "容積率（FAR）",
    routeM: "対象区画内の最長乗用車経路（m）",
    turns: "対象区画内の乗用車経路の最大曲がり回数",
    pavingM2: "対象区画の舗装面積（m²）",
    pocketPavingM2: "対象区画の舗装面積（m²）",
    gates: "出入口数",
    loopBays: "対象区画内で周回車路を利用できる台数",
    checked: "検証した候補数",
    method: "検証方法",
    fixedTitle: "固定した条件",
    fixedBody: "建物、荷さばきバース、トラック配置、対象区画外の駐車場を固定しました。対象の乗用車専用駐車場では、周回できる構成を維持しながら出入口や駐車通路を見直しました。",
    checkTitle: "同じ検証件数で比較",
    checkBody: "両方式とも、保存済みの出入口候補を同じ件数だけ再検証しました。ベイズ最適化は、それまでに確認した結果を使って次の候補を選びます。採用案の形状は改めて検証しました。",
  },
};

const metrics = [
  ["cars", 0], ["pocketCars", 0], ["trucks", 0], ["gates", 0], ["loopBays", 0],
  ["buildingM2", 2], ["bcrPercent", 2, "%"], ["farPercent", 2, "%"],
  ["routeM", 2], ["turns", 0], ["pavingM2", 2], ["pocketPavingM2", 2], ["checked", 0],
];
const views = ["original", "refined"];
const byId = (id) => document.getElementById(id);
const links = [...document.querySelectorAll("[data-lang]")];
const imageState = {};
let language, result;
let loadState = "loading";
const project = () => result?.projectId || "2830";
const t = (key, values = {}) => Object.entries(values).reduce(
  (sentence, [name, value]) => sentence.replace("{" + name + "}", value), copy[language][key],
);

function display(value, digits = 0) {
  return Number.isFinite(value) ? new Intl.NumberFormat(language, { maximumFractionDigits: digits }).format(value) : "—";
}

function element(tag, value) {
  const node = document.createElement(tag);
  if (value !== undefined) node.textContent = value;
  return node;
}

function readLanguage() {
  language = new URLSearchParams(location.search).get("lang") === "ja" ? "ja" : "en";
}

function localize() {
  document.documentElement.lang = language;
  document.title = t("title");
  for (const item of document.querySelectorAll("[data-t]")) item.textContent = t(item.dataset.t);
  for (const item of document.querySelectorAll("[data-label]")) item.setAttribute("aria-label", t(item.dataset.label));
  for (const link of links) {
    if (link.dataset.lang === language) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  byId("back-link").href = "../?" + new URLSearchParams({ lang: language, project: project() });
  byId("scope-label").textContent = t("recorded", { id: project() });
}

function plan(key) {
  if (key === "original") return result.original || result.before;
  if (key === "refined") return result.refined || result.learned || result.after;
  return result.standard || result.baseline;
}

function markImages() {
  const paths = {
    original: result.images?.before || result.images?.original || plan("original")?.image,
    refined: result.images?.after || result.images?.refined || plan("refined")?.image,
  };
  for (const key of views) {
    if (typeof paths[key] !== "string" || !paths[key]) continue;
    const url = new URL(paths[key], location.href);
    if (url.origin !== location.origin) continue;
    imageState[key] = "imageLoading";
    byId(key + "-plan").src = url.href;
    byId(key + "-link").href = url.href;
  }
}

function pocketCars(arm) {
  return arm?.pocketCars ?? arm?.standaloneCars ?? arm?.separateCars;
}

function paintPlan(key) {
  const value = plan(key);
  const summary = byId(key + "-summary");
  const image = byId(key + "-plan");
  const link = byId(key + "-link");
  const status = byId(key + "-status");
  summary.hidden = !Number.isFinite(value?.cars);
  if (!summary.hidden) {
    const pocket = pocketCars(value);
    summary.textContent = t(Number.isFinite(pocket) ? "pocketSummary" : "planSummary", {
      cars: display(value.cars), pocket: display(pocket),
    });
  }
  image.alt = t("planAlt", { view: t(key), id: project() });
  const ready = imageState[key] === "ready";
  image.hidden = link.hidden = !ready;
  status.hidden = ready;
  status.textContent = ready ? "" : t(imageState[key] || "imageMissing");
}

function metricValue(arm, name) {
  let value = arm?.[name];
  if (name === "pocketCars") value = pocketCars(arm);
  if (name === "checked") value ??= arm?.checks;
  if (Number.isFinite(value)) return value;
  if (["buildingM2", "bcrPercent", "farPercent", "trucks"].includes(name)) return result.fixed?.[name] ?? result.footprint?.[name];
  return null;
}

function localized(value) {
  if (typeof value === "string") return value;
  return value?.[language] || "";
}

function paintScorecard() {
  const arms = [plan("original"), plan("standard"), plan("refined")];
  const results = metrics.map(([key, digits, unit]) => [key, digits, unit, arms.map((arm) => metricValue(arm, key))])
    .filter(([, , , values]) => values.some(Number.isFinite));
  const rows = results.map(([key, digits, unit, values]) => {
    const row = element("tr");
    const label = element("th", t(key));
    label.scope = "row";
    row.append(label, ...values.map((value) => element("td", display(value, digits) + (unit && Number.isFinite(value) ? unit : ""))));
    return row;
  });
  byId("metric-rows").replaceChildren(...rows);

  const budget = result.budget || {};
  const checks = budget.checksPerArm ?? budget.trialsPerArm;
  const summary = byId("check-summary");
  summary.hidden = !Number.isFinite(checks);
  summary.textContent = summary.hidden ? "" : t(Number.isFinite(budget.candidateCount) ? "checkSummary" : "checkBudget", {
    checks: display(checks), pool: display(budget.candidateCount),
  });

  const compared = results.filter(([key, , , values]) => key !== "checked" && Number.isFinite(values[1]) && Number.isFinite(values[2]));
  const hasOutcome = compared.some(([key]) => key === "cars" || key === "pocketCars" || key === "routeM");
  const coversOutcomes = results.filter(([key]) => ["cars", "pocketCars", "routeM", "gates", "pavingM2"].includes(key))
    .every(([, , , values]) => Number.isFinite(values[1]) && Number.isFinite(values[2]));
  byId("tie-note").hidden = !(hasOutcome && coversOutcomes && compared.every(([, , , values]) => values[1] === values[2]));

  const outcome = byId("order-result");
  const order = result.method?.checkFirstImprovement;
  const learned = order?.learned ?? order?.refined;
  outcome.hidden = !Number.isFinite(learned) || !Number.isFinite(order?.standard);
  outcome.textContent = outcome.hidden ? "" : t("orderResult", { learned: display(learned), standard: display(order.standard) });
  const note = byId("project-note");
  note.textContent = localized(result.note);
  note.hidden = !note.textContent;
}

function paintMethod() {
  const method = result.method || {};
  byId("fixed-detail").textContent = localized(method.fixed) || t("fixedBody");
  byId("method-detail").textContent = localized(method.summary) || t("checkBody");
  const extra = byId("extra-detail");
  extra.textContent = localized(method.note);
  extra.hidden = !extra.textContent;
  const day = byId("trial-date");
  const source = method.trialDate;
  const date = /^\d{4}-\d{2}-\d{2}$/.test(source) ? new Date(source + "T00:00:00Z") : null;
  day.hidden = !date || !Number.isFinite(date.valueOf());
  if (!day.hidden) {
    day.dateTime = source;
    day.textContent = new Intl.DateTimeFormat(language, { dateStyle: "medium", timeZone: "UTC" }).format(date);
  }
}

function render() {
  localize();
  byId("comparison").hidden = !result;
  byId("data-status").hidden = Boolean(result);
  byId("retry").hidden = Boolean(result) || loadState === "loading";
  if (!result) {
    byId("data-status").textContent = t(loadState);
    return;
  }
  for (const key of views) paintPlan(key);
  paintScorecard();
  paintMethod();
}

async function load() {
  loadState = "loading";
  render();
  try {
    const response = await fetch("./results.json");
    if (!response.ok) throw new Error("Could not load the worked example");
    const data = await response.json();
    if (!data || !(data.original || data.before) || !(data.standard || data.baseline) || !(data.refined || data.learned || data.after)) {
      throw new Error("Worked example is missing results");
    }
    result = data;
    markImages();
  } catch {
    result = null;
    loadState = "loadError";
  }
  render();
}

for (const key of views) {
  const image = byId(key + "-plan");
  image.addEventListener("load", () => {
    imageState[key] = "ready";
    if (result) paintPlan(key);
  });
  image.addEventListener("error", () => {
    imageState[key] = "imageMissing";
    if (result) paintPlan(key);
  });
}
for (const link of links) {
  link.addEventListener("click", (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    if (link.dataset.lang === language) return;
    history.pushState({}, "", link.href);
    readLanguage();
    render();
  });
}
addEventListener("popstate", () => {
  readLanguage();
  render();
});
byId("retry").addEventListener("click", load);
readLanguage();
load();
