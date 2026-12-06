"use strict";

const copy = {
  en: {
    skip: "Skip to comparison",
    generator: "Site layout generator",
    language: "Language",
    recorded: "Recorded pilot",
    title: "Baseline vs AI-guided layouts",
    intro: "Compare building coverage, floor area, and circulation with and without AI on three sites under the same search settings.",
    fixedPilot: "View the fixed-footprint test for Project 2768",
    refinePilot: "View the parking refinement example for Project 2830",
    projects: "Projects",
    project: "Project {id}",
    loading: "Loading the saved comparison…",
    loadError: "The saved comparison could not be loaded.",
    retry: "Retry",
    plans: "Site plans",
    standard: "Baseline",
    learned: "AI-guided",
    fullPlan: "Full plan",
    planAlt: "{method} site plan for Project {id}",
    fullPlanLabel: "Open the full {method} plan for Project {id} in a new tab",
    planRatios: "BCR {bcr} · FAR {far}",
    planCounts: "{cars} car spaces · {trucks} truck spaces",
    imageUnavailable: "Plan image unavailable",
    legend: "Plan legend",
    building: "Building",
    available: "Available site area",
    berth: "Loading berth",
    road: "Internal road",
    parking: "Parking",
    gate: "Gate",
    external: "External road",
    metrics: "Measured results",
    deltaNote: "Change = AI-guided minus baseline.",
    metricCaption: "Comparison of recorded layout measures",
    metric: "Measure",
    change: "Change",
    bcrPercent: "Building coverage (BCR)",
    farPercent: "Floor area ratio (FAR)",
    floorAreaM2: "Estimated counted floor area (m²)",
    ratioLimits: "Configured limits · BCR {bcr} · FAR {far}",
    percentagePoints: "{value} pp",
    ratioBasis: "FAR uses the pilot’s estimated counted floor area. Formal compliance requires an area review.",
    cars: "Car spaces",
    trucks: "Truck spaces",
    buildingM2: "Building footprint (m²)",
    routeM: "Longest measured car route (m)",
    gates: "Gates",
    loopBays: "Spaces served by a loop",
    pavingM2: "Paved area (m²)",
    passCount: "Shortlisted trials",
    replay: "Recorded trial replay",
    replayIntro: "Reveal the saved attempts in their original order. The plans above show the selected layouts after refinement.",
    reveal: "Trials to show",
    trialRange: "{shown} of {total}",
    passed: "Shortlisted",
    rejected: "Not shortlisted",
    trialCars: "{count} car spaces",
    trialArea: "{area} m² footprint",
    method: "How the searches were compared",
    trialsPerArm: "Trials per method",
    secondsPerTrial: "Budget per trial",
    refinementSeconds: "Refinement budget",
    gateSeconds: "Gate review budget",
    candidateCount: "Candidate footprints",
    seconds: "{value} s",
    searchOrder: "Search order",
    searchOrderBody: "The baseline uses the existing footprint order. The AI model changes only which footprints are tried first. Both use the same engine to generate and check loading, roads, gates, and parking.",
    model: "{model} · {count} training rows",
    training: "Training used previous engine trials from {projects}.",
    ordering: "AI tested the selected footprint on trial {test}. The same footprint was number {rank} in the baseline queue.",
    orderingOutside: "AI tested the selected footprint on trial {test}. The same footprint was number {rank} in the baseline queue, beyond its {budget}-trial limit.",
    tradeoffs: "Tradeoffs and scope",
    tradeoffsBody: "Read parking counts alongside building area, paving, and circulation. This small controlled pilot uses a narrower search than the live generator. Designer approval and truck swept-path validation were outside its scope.",
  },
  ja: {
    skip: "比較結果へ移動",
    generator: "敷地レイアウト生成ツール",
    language: "表示言語",
    recorded: "記録済みのパイロット比較",
    title: "従来探索と AI 支援探索の配置比較",
    intro: "同じ探索条件のもと、3 案件で AI の有無による建ぺい率、床面積、車両動線の違いを比較します。",
    fixedPilot: "案件2768の建物形状を固定した比較を見る",
    refinePilot: "案件2830の駐車場改善例を見る",
    projects: "案件",
    project: "案件 {id}",
    loading: "保存済みの比較結果を読み込み中…",
    loadError: "保存済みの比較結果を読み込めませんでした。",
    retry: "再試行",
    plans: "配置図",
    standard: "従来探索",
    learned: "AI 支援探索",
    fullPlan: "図面を拡大",
    planAlt: "案件 {id} の{method}による配置図",
    fullPlanLabel: "案件 {id} の{method}による配置図を新しいタブで表示",
    planRatios: "建ぺい率 {bcr}・容積率 {far}",
    planCounts: "乗用車 {cars} 台・トラック {trucks} 台",
    imageUnavailable: "配置図を表示できません",
    legend: "配置図の凡例",
    building: "建物",
    available: "敷地内の未利用部分",
    berth: "荷さばきバース",
    road: "敷地内車路",
    parking: "駐車場",
    gate: "出入口",
    external: "敷地外道路",
    metrics: "計測結果",
    deltaNote: "差は AI 支援探索の値から従来探索の値を引いたものです。",
    metricCaption: "保存済みの配置指標の比較",
    metric: "指標",
    change: "差",
    bcrPercent: "建ぺい率（BCR）",
    farPercent: "容積率（FAR）",
    floorAreaM2: "容積率算定用の延べ面積（概算、m²）",
    ratioLimits: "設定上限・建ぺい率 {bcr}・容積率 {far}",
    percentagePoints: "{value} ポイント",
    ratioBasis: "容積率はパイロットの概算床面積に基づきます。法規適合の確認には床面積の審査が必要です。",
    cars: "乗用車駐車台数",
    trucks: "トラック駐車台数",
    buildingM2: "建築面積（m²）",
    routeM: "乗用車経路の最大計測距離（m）",
    gates: "出入口数",
    loopBays: "周回車路を利用できる駐車台数",
    pavingM2: "舗装面積（m²）",
    passCount: "候補に残った試行数",
    replay: "試行記録の再生",
    replayIntro: "保存された試行を実際の順序で確認できます。上の図面は絞り込み後に選ばれた配置案です。",
    reveal: "表示する試行数",
    trialRange: "{total} 件中 {shown} 件",
    passed: "候補に採用",
    rejected: "候補外",
    trialCars: "乗用車 {count} 台",
    trialArea: "建築面積 {area} m²",
    method: "比較方法",
    trialsPerArm: "各方式の試行数",
    secondsPerTrial: "1 回あたりの探索時間",
    refinementSeconds: "詳細探索の設定時間",
    gateSeconds: "出入口検証の設定時間",
    candidateCount: "建物形状の候補数",
    seconds: "{value} 秒",
    searchOrder: "探索順序",
    searchOrderBody: "従来探索では既存の候補順を使います。AI モデルが変更するのは、どの建物形状を先に試すかだけです。荷さばき、車路、出入口、駐車場の生成と検証には、どちらも同じエンジンを使います。",
    model: "{model}・学習データ {count} 件",
    training: "学習には {projects} の過去の試行結果を使用しました。",
    ordering: "AI が選んだ建物形状は {test} 回目の試行で検証されました。同じ形状は従来探索の候補順では {rank} 番目でした。",
    orderingOutside: "AI が選んだ建物形状は {test} 回目の試行で検証されました。同じ形状は従来探索では {rank} 番目で、上限の {budget} 回以内には試されませんでした。",
    tradeoffs: "比較の見方と対象範囲",
    tradeoffsBody: "駐車台数は、建築面積、舗装面積、車両動線とあわせて確認してください。この試行は公開中の配置生成ツールより探索範囲を絞っています。設計者による承認とトラックの走行軌跡の検証は対象外です。",
  },
};

const projectIds = ["2768", "2830", "2836"];
const arms = ["standard", "learned"];
const measures = [
  ["bcrPercent", 2, "%"], ["farPercent", 2, "%"], ["buildingM2", 0], ["floorAreaM2", 0],
  ["cars", 0], ["trucks", 0], ["routeM", 1],
  ["gates", 0], ["loopBays", 0], ["pavingM2", 0], ["passCount", 0],
];
const byId = (id) => document.getElementById(id);
const navigation = [...document.querySelectorAll("[data-lang], [data-project]")];
const replayStep = byId("replay-step");
let locale, projectId, pilot, renderedProject;
let loadStatus = "loading";
const t = (key, values = {}) => Object.entries(values).reduce(
  (text, [name, value]) => text.replace("{" + name + "}", value), copy[locale][key],
);

function format(value, digits = 0, signed = false) {
  return Number.isFinite(value)
    ? new Intl.NumberFormat(locale, { maximumFractionDigits: digits, signDisplay: signed ? "exceptZero" : "auto" }).format(value)
    : "—";
}

function percent(value, digits = 2) {
  return Number.isFinite(value) ? `${format(value, digits)}%` : format(value);
}

function node(tag, text, className) {
  const element = document.createElement(tag);
  if (text !== undefined) element.textContent = text;
  if (className) element.className = className;
  return element;
}

function query(lang, project) {
  return "?" + new URLSearchParams({ lang, project });
}

function readUrl() {
  const params = new URLSearchParams(location.search);
  locale = params.get("lang") === "ja" ? "ja" : "en";
  const requested = params.get("project");
  projectId = projectIds.includes(requested) ? requested : "2768";
}

function paintNavigation() {
  document.documentElement.lang = locale;
  document.title = t("title");
  for (const element of document.querySelectorAll("[data-t]")) element.textContent = t(element.dataset.t);
  for (const element of document.querySelectorAll("[data-label]")) element.setAttribute("aria-label", t(element.dataset.label));
  document.querySelector("[data-home]").href = "../" + query(locale, projectId);
  const fixedLink = document.querySelector("[data-fixed-link]");
  if (fixedLink) fixedLink.href = "./fixed/?lang=" + locale;
  const refineLink = document.querySelector("[data-refine-link]");
  if (refineLink) refineLink.href = "./refine/?lang=" + locale;
  for (const link of navigation) {
    const { lang, project } = link.dataset;
    link.href = query(lang || locale, project || projectId);
    if (project) link.textContent = t("project", { id: project });
    if (lang === locale || project === projectId) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
}

function paintPlan(arm, result) {
  const image = byId(arm + "-plan");
  const link = byId(arm + "-link");
  const message = byId(arm + "-error");
  const name = t(arm);
  byId(arm + "-ratios").textContent = t("planRatios", { bcr: percent(result.bcrPercent), far: percent(result.farPercent) });
  byId(arm + "-counts").textContent = t("planCounts", { cars: format(result.cars), trucks: format(result.trucks) });
  image.alt = t("planAlt", { method: name, id: projectId });
  link.setAttribute("aria-label", t("fullPlanLabel", { method: name, id: projectId }));
  if (typeof result.image !== "string" || !result.image) {
    image.removeAttribute("src");
    image.hidden = link.hidden = true;
    message.hidden = false;
    return;
  }
  const url = new URL(result.image, location.href);
  if (url.origin !== location.origin) {
    image.removeAttribute("src");
    image.hidden = link.hidden = true;
    message.hidden = false;
    return;
  }
  if (image.src === url.href) return;
  message.hidden = true;
  image.hidden = link.hidden = true;
  image.src = link.href = url.href;
}

function paintMeasures(project) {
  byId("ratio-limits").textContent = t("ratioLimits", {
    bcr: percent(project.limits?.bcrPercent), far: percent(project.limits?.farPercent),
  });
  const rows = measures.map(([key, digits, unit]) => {
    const row = node("tr");
    const label = node("th", t(key));
    label.scope = "row";
    const standard = project.standard[key];
    const learned = project.learned[key];
    const difference = Number.isFinite(standard) && Number.isFinite(learned)
      ? Number((Number(learned.toFixed(digits)) - Number(standard.toFixed(digits))).toFixed(digits))
      : null;
    const deltaText = format(difference, digits, true);
    const delta = node("td", unit && difference !== null ? t("percentagePoints", { value: deltaText }) : deltaText,
      Number.isFinite(difference) && difference !== 0 ? "delta changed" : "delta");
    const display = (value) => unit ? percent(value, digits) : format(value, digits);
    row.append(label, node("td", display(standard)), node("td", display(learned)), delta);
    return row;
  });
  byId("metric-rows").replaceChildren(...rows);
  const note = byId("project-note");
  note.textContent = project.note?.[locale] || "";
  note.hidden = !note.textContent;
}

function paintMethod(project) {
  const budget = pilot.budget || {};
  const { winningAiDefaultRank: rank, winningAiTestOrder: test } = project;
  const ordering = byId("ordering-detail");
  ordering.hidden = !Number.isFinite(rank) || !Number.isFinite(test);
  if (!ordering.hidden) {
    const key = Number.isFinite(budget.trialsPerArm) && rank > budget.trialsPerArm ? "orderingOutside" : "ordering";
    ordering.textContent = t(key, { rank: format(rank), test: format(test), budget: format(budget.trialsPerArm) });
  }
  const values = [
    ["trialsPerArm", budget.trialsPerArm],
    ["secondsPerTrial", budget.secondsPerTrial, "seconds"],
    ["refinementSeconds", budget.refinementSeconds, "seconds"],
    ["gateSeconds", budget.gateSeconds, "seconds"],
    ["candidateCount", project.candidateCount],
  ];
  const rows = values.filter(([, value]) => Number.isFinite(value)).map(([key, value, unit]) => {
    const row = node("div");
    row.append(node("dt", t(key)), node("dd", unit ? t(unit, { value: format(value, 1) }) : format(value)));
    return row;
  });
  const budgetList = byId("budgets");
  budgetList.replaceChildren(...rows);
  budgetList.hidden = rows.length === 0;
  const model = byId("model-detail");
  model.textContent = pilot.method?.model
    ? Number.isFinite(pilot.method.trainingRows)
      ? t("model", { model: pilot.method.model, count: format(pilot.method.trainingRows) })
      : pilot.method.model
    : "";
  model.hidden = !model.textContent;
  const training = byId("training-detail");
  const sites = Array.isArray(project.trainingProjects) ? project.trainingProjects.filter((id) => projectIds.includes(String(id))) : [];
  training.textContent = sites.length
    ? t("training", { projects: new Intl.ListFormat(locale).format(sites.map((id) => t("project", { id }))) })
    : "";
  training.hidden = !training.textContent;
}

function paintDate() {
  const label = byId("trial-date");
  const source = pilot?.method?.trialDate;
  const date = /^\d{4}-\d{2}-\d{2}$/.test(source) ? new Date(source + "T00:00:00Z") : null;
  label.hidden = !date || !Number.isFinite(date.valueOf());
  if (label.hidden) return;
  label.dateTime = source;
  label.textContent = new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeZone: "UTC" }).format(date);
}

function paintReplay(project, reset = false) {
  const replay = byId("replay");
  replay.hidden = !arms.every((arm) => Array.isArray(project[arm].sequence) && project[arm].sequence.length
    && project[arm].sequence.every((trial) => trial?.status === "passed" || trial?.status === "rejected"));
  if (replay.hidden) return;
  const total = Math.max(...arms.map((arm) => project[arm].sequence.length));
  replayStep.max = total;
  if (reset) replayStep.value = 1;
  const shown = replayStep.valueAsNumber;
  byId("replay-count").textContent = t("trialRange", { shown: format(shown), total: format(total) });
  for (const arm of arms) {
    const attempts = project[arm].sequence.slice(0, shown).map((trial) => {
      const entry = node("li");
      const details = [];
      if (Number.isFinite(trial.cars)) details.push(t("trialCars", { count: format(trial.cars) }));
      if (Number.isFinite(trial.buildingM2)) details.push(t("trialArea", { area: format(trial.buildingM2) }));
      entry.append(node("span", t(trial.status), "trial-status " + trial.status));
      if (details.length) entry.append(node("span", " · " + details.join(" · "), "trial-detail"));
      return entry;
    });
    byId(arm + "-trials").replaceChildren(...attempts);
  }
}

function currentProject() {
  return pilot?.projects.find(({ id }) => id === projectId);
}

function render() {
  paintNavigation();
  paintDate();
  const project = currentProject();
  byId("comparison").hidden = !project;
  byId("data-status").hidden = Boolean(project);
  byId("retry").hidden = Boolean(project) || loadStatus === "loading";
  if (!project) {
    byId("data-status").textContent = t(loadStatus);
    return;
  }
  for (const arm of arms) paintPlan(arm, project[arm]);
  paintMeasures(project);
  paintMethod(project);
  paintReplay(project, renderedProject !== project.id);
  renderedProject = project.id;
}

async function load() {
  loadStatus = "loading";
  render();
  try {
    const response = await fetch("./results.json?v=2");
    if (!response.ok) throw new Error("Could not read comparison results");
    const data = await response.json();
    if (!Array.isArray(data.projects) || !projectIds.every((id) => data.projects.some(
      (project) => project?.id === id && project.standard && project.learned,
    ))) throw new Error("Comparison results are incomplete");
    pilot = data;
  } catch {
    loadStatus = "loadError";
  }
  render();
}

for (const arm of arms) {
  const image = byId(arm + "-plan");
  const link = byId(arm + "-link");
  const message = byId(arm + "-error");
  image.addEventListener("load", () => {
    image.hidden = link.hidden = false;
    message.hidden = true;
  });
  image.addEventListener("error", () => {
    image.hidden = link.hidden = true;
    message.hidden = false;
  });
}
for (const link of navigation) {
  link.addEventListener("click", (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    if (link.hasAttribute("aria-current")) return;
    history.pushState({}, "", link.href);
    readUrl();
    render();
  });
}
addEventListener("popstate", () => {
  readUrl();
  render();
});
replayStep.addEventListener("input", () => {
  const project = currentProject();
  if (project) paintReplay(project);
});
byId("retry").addEventListener("click", load);
readUrl();
load();
