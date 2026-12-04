"use strict";
const chinese = {
skip:"跳转到正文",titleHome:"Cyber-JEV · 源代码漏洞初筛",titleMethod:"方法 · Cyber-JEV",titleResults:"实验结果 · Cyber-JEV",titlePaper:"论文 · Cyber-JEV",navMethod:"方法",navResults:"结果",navPaper:"论文",heroEyebrow:"机器学习 × 软件安全",heroSubtitle:"从<em>修复</em>中学习。<br>让审查更聚焦。",heroDescription:"面向源代码漏洞初筛的语言模型匹配对比微调方法。",readPaper:"阅读论文",seeResults:"查看结果",visualTitle:"微小的修改，有价值的信号。",fixCommit:"一次安全修复",beforeFix:"修复之前",
afterFix:"修复之后",vulnerable:"漏洞函数",patched:"修复版本",learnRank:"学习将漏洞版本排在修复版本之前。",singleInput:"推理时：一个函数 → 一个分数。",equalContribution:"* 共同第一作者",metric1:"测试集 AUROC",metric1Note:"五模型集成。",metric2:"漏检漏洞数",metric2Note:"相同预算：各 4,031 条告警。",metric3:"评测函数",metric3Note:"来自 57 个项目。",problemEyebrow:"研究问题",problemTitle:"模型学到的是漏洞，<br>还是项目风格？",problemLead:"安全漏洞档案积累了大量漏洞函数，却常常缺少与之匹配的修复后版本。",sourceTitle:"数据来源捷径",
sourceText:"当某个数据源只提供漏洞样本时，模型可能通过代码格式和命名习惯猜测标签，而没有识别漏洞。",patchTitle:"补丁敏感性不足",patchText:"模型的整体排序表现可以不错，却仍然把已经修复的函数评为比原始漏洞函数更危险。",exploreTitle:"继续阅读",exploreMethod:"修复提交与参考数据如何共同训练同一个模型。",exploreResults:"整体排序、固定审查预算与补丁敏感性。",explorePaper:"完整论文，包含评测协议、基线与局限。",methodTitle:"在组内比较，<br>对单个函数评分。",methodIntro:"修复提交提供匹配比较，参考数据支撑分类学习；两项任务共同更新同一个模型。",step1Figure:"个匹配组，文件快照经校验",step1Title:"构建匹配组",
step1Text:"从修复提交中重建漏洞函数、修复版本，以及同一文件中最多两个保持不变的函数。",context:"同文件上下文 × 2",step2Figure:"参数的 Qwen3.5 骨干模型，两项任务共享",step2Title:"联合训练两项任务",step2Text:"对参考池中的函数进行分类，同时在每个匹配组内学习将漏洞函数排在其他成员之前。",classification:"参考池分类",groupRanking:"组内排序",inference:"推理",step3Figure:"次前向计算（每个模型、每个函数）",step3Title:"安排审查优先级",step3Text:"为单个函数输出分数，再按分数排序，在审查预算内选择需要进一步分析的函数。",
methodNote:"修复版本与不变函数提供弱监督，并非经独立人工确认的无漏洞标签。外部匹配组只参与排序，分类项仅使用参考池。",nextResults:"下一页：实验结果",resultsTitle:"用审查决策衡量效果。",resultsIntro:"在 C/C++ 函数上开展离线评测。除特别注明外，Cyber-JEV 的结果来自五模型集成。",tabRanking:"整体排序",r1Text:"在 7,270 个测试函数上，各系统把漏洞函数排在其他函数之前的能力。",ap:"平均精确率",lengthAuc:"长度分层 AUROC",rankingNote:"仅用参考池微调的 AUROC 为 0.804。与 Cyber-JEV 的整体差距较小，不能据此断言 AUROC 显著优于该基线；补丁配对行为提供了另一项比较。这些结果只对应本文基准，不代表对所有工具的普遍排名。",
tabBudget:"固定审查预算",r2Text:"两个系统都恰好标记 4,031 个函数。在 322 个漏洞函数中，各自找到了多少？",missedWord:"个漏检",foundKey:"检出",missedKey:"漏检",budgetNote:"4,031 条告警即 Jev 1.13 在默认阈值下标记的函数数量。Cyber-JEV 仍漏检 16 个漏洞函数。",tabPatches:"补丁敏感性",r3Text:"漏洞–修复配对中，漏洞版本得分更高的比例；平分计半分。每行的阴影长度表示该百分比。",referenceOnly:"仅参考池训练",patchedOnly:"仅修复版本匹配组（三模型）",setMain:"主测试集",
patchNote:"A72 与 P309 为外部 TitanVul 配对集。仅使用修复版本匹配组训练在这些配对测试上更高，体现了整体排序与补丁敏感性之间的取舍。",evidenceNote:"训练与保护性评测划分按项目、CVE、修复提交和代码相似性隔离。论文报告按项目聚类的 bootstrap 区间及配对检验。数据集原始标签和提交衍生弱监督仍有各自的局限。",scopeEyebrow:"在软件审查中的角色",scopeTitle:"先筛选，<br>再深入判断。",scopeText:"预期用途是为发生变化的函数排序，再交由静态分析、规则或安全审查人员深入检查。",scopeNote:"当前实验针对历史函数和修复。尚未验证真实 Pull Request 部署、新漏洞发现或与其他工具的吞吐量比较。分数用于分配审查注意力，不能证明代码安全。",nextPaper:"下一页：阅读论文",
paperTitle:"方法、结果，<br>以及完整上下文。",factPages:"页",factFigures:"幅图",factDate:"11 月修订稿",downloadPaper:"打开论文 PDF",paperMeta:"英文撰写。结果基于离线历史基准。",citationTitle:"引用本稿件",copy:"复制 BibTeX",downloadBib:"下载 .bib 文件 ↓",availability:"本项目页不分发研究源码、模型权重或数据集。",pageRepo:"项目展示页仓库 ↗",rights:"保留所有权利。",hunkBench:"离线评测 · C/C++ 函数",ctxFunctions:"个测试函数",ctxVulnerable:"个漏洞函数",oneGroup:"一个匹配组",reviewBudget:"审查预算",
cellsHunk:"322 个漏洞函数 · 每格一个",budgetHunk:"相同的 4,031 条告警",foundTitle:"检出的漏洞函数",falseAlarms:"误报",pts:"个百分点",
exTitle:"一次修复，逐步拆解",exIntro:"以一个匹配组为例逐步说明。示例代码与第 3、4 页的分数仅作示意；数量、规则和耗时来自稿件，损失值按稿件公式 (2) 实时计算。",prevSlide:"上一页",nextSlide:"下一页",
exK1:"修复提交",exH1:"从一次有记录的修复开始",exP1:"漏洞记录指向修复它的提交。PMC 获取该提交前后的文件，用 Git blob SHA-1 与 SHA-256 双重校验，再用固定版本的 tree-sitter 语法提取完整函数。",exF1a:"个候选函数（过滤前）",exF1b:"个外部漏洞档案，如 MoreFixes、MegaVul",exS1:"来源：稿件第 II 节阶段 1–2。保留 150–24,000 字节的完整函数，从不截断。",
exK2:"匹配组",exH2:"用同一文件补全匹配组",exP2:"漏洞函数与其修复版本，以及最多两个在该提交前后字节完全相同的函数组成一组。所有成员共享该文件的头文件、宏和命名习惯，项目风格无法区分它们。",exF2a:"个匹配组，共 10,099 个成员",exF2b:"个成员（匹配组规模中位数）",exS2:"来源：第 II 节阶段 3–4。与任何已知漏洞函数匹配（SHA-256 或词元 Jaccard ≥ 0.8）的候选负例会被丢弃。",
gcVuln:"漏洞版本，修复之前",gcPatched:"修复版本，修复之后",gcSame:"未改动，同一文件",gcFoot:"四者共享：项目、文件、头文件、宏、命名。",
exK3:"排序项",exH3:"让漏洞成员排在第一",exP3:"模型为每个成员打分，组内 softmax 把分数换算成份额；漏洞版本占的份额越大，损失越低。拖动修复版本的分数：一旦超过漏洞版本，损失明显上升。",exS3:"稿件公式 (2)。此处分数仅作示意。",
dmMember:"成员",dmScore:"分数 s",dmShare:"组内份额",dmPatchedScore:"修复版本的分数",
exK4:"为什么匹配组只用于排序",exH4:"组内共享的风格偏移会相互抵消",exP4:"假设文件风格让所有成员的分数同时升高或降低同样的幅度。拖动偏移量：排序损失保持不变，因为偏移在分子与分母之间抵消；同样几行上的交叉熵却随之变化，这正是外部匹配组从不进入分类项的原因。",exS4:"第 III-B 节：公式 (2) 对组内共享的偏置具有平移不变性。此处交叉熵把漏洞行标为 1、其余标为 0。",
dmScoreOffset:"分数 s + 偏移",dmOffset:"共享的文件风格偏移",dmRankLoss:"排序损失",dmConstant:"保持不变",dmCeLoss:"同几行的交叉熵",
exH5:"审查时：输入一个函数，输出一个分数",exP5:"匹配组只在训练时存在。审查时模型读取单个函数，一次前向计算给出分数，再按团队的审查预算截断队列。未改动函数的分数可以跨版本复用。",exF5a:"单模型处理一个函数的中位耗时",exF5b:"批量：304 秒处理 7,270 个函数",exF5c:"五模型集成，每个函数",exS5:"来源：第 VII 节，单张 A800 GPU、bf16。未与其他工具比较速度。",
figTitle:"每个设计选择背后的数据",figIntro:"六幅图表，数据取自稿件中的表格与正文。每页注明来源，并可展开为数据表。",showNumbers:"显示数据表",
fgK1:"漏洞函数",fgH1:"多数正例没有对应的负例",fgP1:"与评测划分去重后，参考池只剩 197 个漏洞函数；外部记录另有 3,357 个，但没有其他标签。全部正例中 2,829 个构成经校验的匹配组；未成组的 725 个中有 660 个 MoreFixes 条目缺少修复后代码。",fgF1:"个不同的漏洞函数参与 Cyber-JEV 训练",fgS1:"来源：表 I 与第 II 节。",
inGroup:"在匹配组中",noGroup:"没有匹配组",refData:"参考数据",extData:"外部记录",thSource:"来源",thAdmitted:"纳入",thUsed:"使用",thTotal:"合计",
fgK2:"组成员",fgH2:"2,829 个匹配组由什么组成",fgP2:"每组含一个漏洞函数。其中 2,789 组还含其修复版本：2,637 个为新提取，152 个来自参考池配对；其余 40 组只与同文件函数配对。每组最多两个不变函数，共 4,481 个成员。",fgF2:"个成员（全部匹配组）",fgS2:"来源：第 II 节阶段 3。",
unchanged:"未改动的同文件函数",fgSplit:"按是否含修复版本划分匹配组",withPatched:"含修复版本",withoutPatched:"不含",thMember:"成员",thCount:"数量",thShare:"占比",
fgK3:"数据来源捷径",fgH3:"补全匹配组，隐藏数据来源",fgP3:"NMI 衡量数据来源泄露了多少标签信息。直接混合两类来源时达到 87.3%；加入修复版本降至 31.5%，再加两个不变函数降至 14.0%，同时仅凭函数长度排序仍接近随机。加入全部同文件函数虽能进一步降低 NMI，却让长度更有判别力，并在训练中稀释修复信号。",fgS3:"来源：表 II。NMI = I(S; Y) / H(Y)。长度 AUROC：只按函数长度排序，0.5 为随机水平。",
nmiHead:"来源 → 标签（NMI）",lenHead:"长度 AUROC",vNaive:"直接混合",vRef:"参考池",vPatched:"+ 修复版本",vTwo:"+ 修复版本 + 2 个同文件函数",vFour:"+ 修复版本 + 4 个同文件函数",vAll:"+ 修复版本 + 全部同文件函数",vTest:"测试集",pickNote:"Cyber-JEV 采用的设置（K = 2）",thVariant:"数据构造方式",thPos:"正例",thNeg:"负例",
fgK4:"陌生代码",fgH4:"在陌生项目上误报更少",fgP4:"从外部档案留出 1,924 个未参与训练的不变函数。它们按无漏洞处理，因此每次标记都计为由陌生风格引起的误报。用直接混合的数据训练时，模型标记了其中 94.0%；只加修复版本几乎没有改善；完整匹配组配合混合损失降至 41.5%。",fgF4:"直接混合后，线性探针解码数据来源的 AUROC",fgS4:"来源：第 V-B 节与图 3。",
fprTitle:"1,924 个留出函数中被标记的比例",fprNaive:"直接混合，仅分类",fprPatched:"+ 修复版本",fprFull:"完整匹配组 + HYB",thTraining:"训练方式",thFlagged:"留出函数被标记比例",
fgK5:"匹配组消融",fgH5:"修复信号来自修复版本",fgP5:"每个点表示在漏洞–修复配对中漏洞版本得分更高的比例。只用不变函数或打乱标签时，都低于抛硬币水平。仅用修复版本时配对表现最好，但在相同三个随机种子上整体排序更低：AUROC 0.804 对比完整匹配组的 0.814，AP 0.163 对比 0.193。",fgS5:"来源：表 V 与第 VI 节。平分计半分。A72 与 P309 为外部 TitanVul 配对集。",
aRef:"无匹配组，仅参考池",aRandom:"随机打乱组内标签",aUnchanged:"仅不变函数",aPatched:"仅修复版本",aFull:"完整匹配组（Cyber-JEV）",midNote:"50%：漏洞版本胜负各半",thVariantShort:"训练变体",thModels:"模型数",
fgK6:"排序权重 λ",fgH6:"一个权重，在初筛与修复敏感性之间取舍",fgP6:"λ 决定公式 (3) 中排序项相对分类项的权重。增大 λ 能让更多修复配对排对，但整体排序略有下降。默认 λ = 1 兼顾两者；若验证补丁比初筛更重要，稿件建议改用仅含修复版本的匹配组。",fgS6:"来源：第 VI 节。稿件未报告 λ = 0.5 时的 AUROC。",
lambdaTitle:"T271 配对中排序正确的比例",default:"默认",lamA72:"λ = 1 时为 62.5%",lamAuroc:"整体排序，相对 λ = 1",vsDefault:"−0.026（相对 λ = 1）"
};
const storageKey = "cyber-jev-language";
const elements = [...document.querySelectorAll("[data-i18n]")];
const english = new Map(elements.map(el => [el, el.innerHTML]));
const ariaElements = [...document.querySelectorAll("[data-i18n-aria]")];
const englishAria = new Map(ariaElements.map(el => [el, el.getAttribute("aria-label")]));
const languageHooks = [];
let language = "en";
const languageButton = document.getElementById("language");
function setLanguage(next) {
  language = next;
  document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
  elements.forEach(el => { el.innerHTML = language === "zh" ? chinese[el.dataset.i18n] : english.get(el); });
  ariaElements.forEach(el => el.setAttribute("aria-label", language === "zh" ? chinese[el.dataset.i18nAria] : englishAria.get(el)));
  languageButton.querySelector(".language-label").textContent = language === "zh" ? "EN" : "中文";
  languageButton.setAttribute("aria-label", language === "zh" ? "Switch to English" : "切换为中文");
  try { localStorage.setItem(storageKey, language); } catch (_) {}
  languageHooks.forEach(hook => hook());
}
languageButton.addEventListener("click", () => setLanguage(language === "en" ? "zh" : "en"));
try { if (localStorage.getItem(storageKey) === "zh") setLanguage("zh"); } catch (_) {}

const copyButton = document.getElementById("copy-citation");
if (copyButton) copyButton.addEventListener("click", async () => {
  const citation = document.getElementById("citation-text");
  const status = document.getElementById("copy-status");
  try {
    await navigator.clipboard.writeText(citation.textContent);
    copyButton.textContent = language === "zh" ? "已复制 ✓" : "Copied ✓";
    status.textContent = language === "zh" ? "引用已复制到剪贴板。" : "Citation copied to clipboard.";
  } catch (_) {
    const range = document.createRange(); range.selectNodeContents(citation);
    const selection = window.getSelection(); selection.removeAllRanges(); selection.addRange(range);
    copyButton.textContent = language === "zh" ? "请复制所选文本" : "Copy selected text";
    status.textContent = language === "zh" ? "已选中引用文本，请手动复制或下载文件。" : "Citation selected. Copy the selected text or download the BibTeX file.";
  }
});

document.querySelectorAll(".cells").forEach(grid => {
  const found = Number(grid.dataset.found), missed = Number(grid.dataset.missed);
  grid.innerHTML = "<i></i>".repeat(found) + '<i class="missed"></i>'.repeat(missed);
});

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if ("IntersectionObserver" in window && !reduceMotion) {
  const revealer = new IntersectionObserver(entries => {
    entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("in"); revealer.unobserve(entry.target); } });
  }, { rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".diff-panel, .problem > div, .findings li, .tree-row, .commit, .chapter-title, .cells-block, .doc-comment, .scope-section > div, .next-file, .slideshow").forEach(el => {
    if (el.getBoundingClientRect().top > window.innerHeight) { el.classList.add("reveal"); revealer.observe(el); }
  });
}
// ---------- Method page: slideshows, live loss demos, chart tooltips ----------
const zh = () => language === "zh";
const signed = (x, digits) => { const v = Math.abs(x) < 0.5 * 10 ** -digits ? 0 : x; return (v < 0 ? "−" : "") + Math.abs(v).toFixed(digits); };

const slideshows = [...document.querySelectorAll("[data-slideshow]")];
if (slideshows.length) document.documentElement.classList.add("js-sl");
slideshows.forEach(show => {
  const track = show.querySelector(".sl-track");
  const slides = [...track.children];
  const counter = show.querySelector(".sl-count b");
  show.querySelector(".sl-count span").textContent = slides.length;
  const [prev, next] = show.querySelectorAll(".sl-btn");
  const dotsBox = show.querySelector(".sl-dots");
  let index = 0, seen = false;
  const dots = slides.map((_, i) => {
    const dot = document.createElement("button");
    dot.type = "button"; dot.className = "sl-dot";
    dot.addEventListener("click", () => go(i));
    dotsBox.appendChild(dot);
    return dot;
  });
  const label = () => {
    slides.forEach((slide, i) => slide.setAttribute("aria-label", `${i + 1} / ${slides.length}`));
    dots.forEach((dot, i) => dot.setAttribute("aria-label", zh() ? `第 ${i + 1} 页` : `Slide ${i + 1}`));
  };
  const setActive = i => {
    index = i;
    slides.forEach((slide, j) => { slide.classList.toggle("on", j === i && seen); slide.inert = j !== i; });
    dots.forEach((dot, j) => dot.setAttribute("aria-current", String(j === i)));
    counter.textContent = i + 1;
    prev.disabled = i === 0;
    next.disabled = i === slides.length - 1;
  };
  // While a button-driven scroll is under way, scroll positions on the way are ignored.
  let target = -1, release = 0, settle = 0;
  const go = i => {
    i = Math.max(0, Math.min(slides.length - 1, i));
    target = i;
    clearTimeout(release);
    release = setTimeout(() => {
      if (target >= 0 && Math.round(track.scrollLeft / track.clientWidth) !== target) track.scrollTo({ left: target * track.clientWidth, behavior: "instant" });
      target = -1;
    }, 1000);
    track.scrollTo({ left: i * track.clientWidth, behavior: reduceMotion ? "instant" : "smooth" });
    setActive(i);
  };
  const sync = () => {
    const i = Math.round(track.scrollLeft / track.clientWidth);
    if (target >= 0) { if (i === target) target = -1; return; }
    if (i !== index) setActive(i);
  };
  prev.addEventListener("click", () => go(index - 1));
  next.addEventListener("click", () => go(index + 1));
  show.addEventListener("keydown", event => {
    if (event.target.matches("input, summary")) return;
    if (event.key === "ArrowLeft") { event.preventDefault(); go(index - 1); }
    if (event.key === "ArrowRight") { event.preventDefault(); go(index + 1); }
  });
  track.addEventListener("scroll", () => { clearTimeout(settle); settle = setTimeout(sync, 80); }, { passive: true });
  track.addEventListener("scrollend", () => { clearTimeout(settle); sync(); });
  window.addEventListener("resize", () => { track.scrollTo({ left: index * track.clientWidth, behavior: "instant" }); });
  const reveal = () => { seen = true; setActive(index); };
  if ("IntersectionObserver" in window && !reduceMotion) {
    const watcher = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { reveal(); watcher.disconnect(); }
    }, { threshold: 0.3 });
    watcher.observe(show);
  } else seen = true;
  label();
  setActive(0);
  languageHooks.push(label);
});

// Equation (2): L_rank = log Σ exp(s_j) − s_0, with τ = 1.
const logSumExp = scores => { const top = Math.max(...scores); return top + Math.log(scores.reduce((sum, s) => sum + Math.exp(s - top), 0)); };
const softplus = x => x > 30 ? x : Math.log1p(Math.exp(x));

function rankDemo(demo) {
  const rows = [...demo.querySelectorAll(".dm-row")];
  const input = demo.querySelector("input");
  const sliderLabel = demo.querySelector(".dm-slider span");
  const lossOut = demo.querySelector(".dm-loss");
  const verdict = demo.querySelector(".dm-verdict");
  const render = () => {
    const scores = rows.map(row => row.hasAttribute("data-var") ? Number(input.value) : Number(row.dataset.s));
    const z = logSumExp(scores);
    rows.forEach((row, i) => {
      const share = Math.exp(scores[i] - z);
      row.querySelector(".dm-s").textContent = signed(scores[i], 1);
      row.querySelector(".dm-bar i").style.setProperty("--w", (share * 100).toFixed(1) + "%");
      row.querySelector("output").textContent = Math.round(share * 100) + "%";
    });
    sliderLabel.dataset.value = signed(scores[1], 1);
    lossOut.textContent = (z - scores[0]).toFixed(2);
    const inverted = scores[1] > scores[0];
    verdict.classList.toggle("bad", inverted);
    verdict.textContent = inverted
      ? (zh() ? "修复版本得分更高，损失上升" : "the patched version now scores higher, so the loss rises")
      : (zh() ? "漏洞版本排在第一" : "the vulnerable version ranks first");
  };
  input.addEventListener("input", render);
  languageHooks.push(render);
  render();
}

function shiftDemo(demo) {
  const rows = [...demo.querySelectorAll(".dm-row")];
  const base = rows.map(row => Number(row.dataset.s));
  const input = demo.querySelector("input");
  const sliderLabel = demo.querySelector(".dm-slider span");
  const lossOut = demo.querySelector(".dm-loss");
  const ceOut = demo.querySelector(".dm-ce");
  const ceNote = demo.querySelector(".dm-ce-note");
  // Mean binary cross-entropy with label 1 for the vulnerable row and 0 for the rest.
  const crossEntropy = scores => scores.reduce((sum, s, i) => sum + (i === 0 ? softplus(-s) : softplus(s)), 0) / scores.length;
  const ceAtZero = crossEntropy(base);
  const render = () => {
    const offset = Number(input.value);
    const scores = base.map(s => s + offset);
    const z = logSumExp(scores);
    rows.forEach((row, i) => {
      const value = Math.max(-5, Math.min(5, scores[i]));
      const bar = row.querySelector(".dm-axis i");
      bar.style.setProperty("--l", (50 + Math.min(0, value) * 10) + "%");
      bar.style.setProperty("--w", (Math.abs(value) * 10) + "%");
      const share = Math.exp(scores[i] - z);
      row.querySelector(".dm-bar i").style.setProperty("--w", (share * 100).toFixed(1) + "%");
      row.querySelector("output").textContent = Math.round(share * 100) + "%";
    });
    sliderLabel.dataset.value = (offset > 0.04 ? "+" : "") + signed(offset, 1);
    lossOut.textContent = (z - scores[0]).toFixed(2);
    const ce = crossEntropy(scores);
    ceOut.textContent = ce.toFixed(2);
    const change = ce - ceAtZero;
    ceNote.textContent = Math.abs(offset) < 0.05
      ? (zh() ? "无偏移时" : "with no offset")
      : (zh() ? `较无偏移 ${change > 0 ? "+" : ""}${signed(change, 2)}` : `${change > 0 ? "+" : ""}${signed(change, 2)} against no offset`);
  };
  input.addEventListener("input", render);
  languageHooks.push(render);
  render();
}
document.querySelectorAll('[data-demo="rank"]').forEach(rankDemo);
document.querySelectorAll('[data-demo="shift"]').forEach(shiftDemo);

const tip = document.querySelector(".tip");
if (tip && window.matchMedia("(hover: hover)").matches) {
  let current = null;
  const place = event => {
    const box = current.getBoundingClientRect();
    const half = tip.offsetWidth / 2 + 8;
    const x = Math.max(half, Math.min(window.innerWidth - half, event.clientX));
    tip.style.left = x + "px";
    tip.style.top = Math.max(tip.offsetHeight + 14, box.top) + "px";
  };
  document.querySelectorAll("[data-tip]").forEach(el => {
    el.addEventListener("pointerenter", event => {
      current = el;
      tip.textContent = zh() && el.dataset.tipZh ? el.dataset.tipZh : el.dataset.tip;
      tip.classList.add("show");
      place(event);
    });
    el.addEventListener("pointermove", event => { if (current === el) place(event); });
    el.addEventListener("pointerleave", () => { current = null; tip.classList.remove("show"); });
  });
  window.addEventListener("scroll", () => { current = null; tip.classList.remove("show"); }, { passive: true });
}
