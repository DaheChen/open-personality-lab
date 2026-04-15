const traits = [
  {
    id: "extraversion",
    name: "外向性",
    description: "你在人际互动、表达欲和活跃度上的总体倾向。",
    low: "偏内敛、偏保留、偏低刺激",
    high: "主动表达、活跃、易进入社交状态"
  },
  {
    id: "agreeableness",
    name: "宜人性",
    description: "你在合作、体谅、信任和关系维护上的总体倾向。",
    low: "更直接、独立、批判性更强",
    high: "体谅、合作、重关系气氛"
  },
  {
    id: "conscientiousness",
    name: "尽责性",
    description: "你在计划、自律、负责和执行上的总体倾向。",
    low: "更随性、更灵活、节奏不固定",
    high: "更有条理、更可靠、推进力更强"
  },
  {
    id: "neuroticism",
    name: "情绪敏感性",
    description: "你在压力、波动和负面情绪敏感度上的总体倾向。",
    low: "更稳、更不易被情绪冲击",
    high: "更敏感、更容易被压力影响"
  },
  {
    id: "openness",
    name: "开放性",
    description: "你对新观点、新体验、抽象问题和审美感受的开放程度。",
    low: "偏熟悉路径、重实用、偏稳定框架",
    high: "好奇、爱探索、偏抽象与想象"
  }
];

const facets = [
  {
    id: "social_initiative",
    trait: "extraversion",
    name: "社交主动",
    prompt: "你是否会主动开启互动、靠近人群、打破冷场。",
    tags: ["主动接近", "先开口", "组织气氛"]
  },
  {
    id: "expressive_presence",
    trait: "extraversion",
    name: "表达存在感",
    prompt: "你是否愿意表达观点、展现态度，让自己在群体中被看见。",
    tags: ["表达欲", "存在感", "主导交流"]
  },
  {
    id: "stimulation_drive",
    trait: "extraversion",
    name: "刺激寻求",
    prompt: "你是否偏爱热闹、变化、快节奏和较强刺激。",
    tags: ["热闹偏好", "变化感", "节奏感"]
  },
  {
    id: "empathic_attunement",
    trait: "agreeableness",
    name: "共情体察",
    prompt: "你是否会敏锐注意他人的感受和氛围变化。",
    tags: ["换位思考", "情绪察觉", "关系感受"]
  },
  {
    id: "cooperative_style",
    trait: "agreeableness",
    name: "合作风格",
    prompt: "你是否愿意协调冲突、维持合作、照顾共同推进。",
    tags: ["协调", "配合", "共同推进"]
  },
  {
    id: "interpersonal_trust",
    trait: "agreeableness",
    name: "人际信任",
    prompt: "你在人际关系中默认更防备，还是更容易先给予信任。",
    tags: ["信任倾向", "防备度", "善意预设"]
  },
  {
    id: "planning_clarity",
    trait: "conscientiousness",
    name: "计划清晰度",
    prompt: "你在行动前是否倾向先整理步骤、节奏和优先级。",
    tags: ["先规划", "结构感", "优先级"]
  },
  {
    id: "self_discipline",
    trait: "conscientiousness",
    name: "自我约束",
    prompt: "你是否能在没有人监督时持续要求自己。",
    tags: ["自律", "延迟满足", "稳定投入"]
  },
  {
    id: "follow_through",
    trait: "conscientiousness",
    name: "执行收尾",
    prompt: "你是否更擅长把事情真正推进到完成，而不是只开头。",
    tags: ["执行力", "收尾", "完成度"]
  },
  {
    id: "worry_proneness",
    trait: "neuroticism",
    name: "担忧倾向",
    prompt: "你是否容易预想风险、担心出错或被外界牵动。",
    tags: ["预警感", "风险敏感", "担心"]
  },
  {
    id: "emotional_volatility",
    trait: "neuroticism",
    name: "情绪波动",
    prompt: "你情绪受到触动时，起伏的幅度和恢复速度如何。",
    tags: ["波动度", "恢复速度", "情绪幅度"]
  },
  {
    id: "stress_reactivity",
    trait: "neuroticism",
    name: "压力反应",
    prompt: "面对压力时，你是否容易紧绷、耗竭或持续被影响。",
    tags: ["压力敏感", "紧绷感", "消耗度"]
  },
  {
    id: "intellectual_curiosity",
    trait: "openness",
    name: "认知好奇",
    prompt: "你是否会被新知识、新观点和复杂问题持续吸引。",
    tags: ["好奇心", "求知欲", "复杂问题"]
  },
  {
    id: "imaginative_range",
    trait: "openness",
    name: "想象跨度",
    prompt: "你是否容易联想、想象、从具体事物延伸出更多可能。",
    tags: ["联想力", "想象", "抽象延展"]
  },
  {
    id: "aesthetic_depth",
    trait: "openness",
    name: "审美深度",
    prompt: "你是否容易被语言、画面、音乐或氛围打动。",
    tags: ["审美感受", "氛围敏感", "感知细腻"]
  }
];

const questions = [
  { id: 1, trait: "extraversion", facet: "social_initiative", reverse: false, text: "我通常会主动向别人开启一段对话。" },
  { id: 2, trait: "extraversion", facet: "social_initiative", reverse: true, text: "如果现场没有人先说话，我大多愿意一直保持沉默。" },
  { id: 3, trait: "extraversion", facet: "expressive_presence", reverse: false, text: "在小组讨论里，我很容易自然地表达自己的观点。" },
  { id: 4, trait: "extraversion", facet: "expressive_presence", reverse: true, text: "即使我有明确看法，我也常常不太愿意让别人注意到我。" },
  { id: 5, trait: "extraversion", facet: "stimulation_drive", reverse: false, text: "热闹、变化快的环境通常会让我更有精神。" },
  { id: 6, trait: "extraversion", facet: "stimulation_drive", reverse: true, text: "我会本能地回避节奏快、刺激强的场合。" },
  { id: 7, trait: "agreeableness", facet: "empathic_attunement", reverse: false, text: "我很容易注意到别人语气或表情里细微的情绪变化。" },
  { id: 8, trait: "agreeableness", facet: "empathic_attunement", reverse: true, text: "别人情绪有没有波动，通常不会太影响我理解他们。" },
  { id: 9, trait: "agreeableness", facet: "cooperative_style", reverse: false, text: "如果团队意见不同，我会优先想办法让大家继续合作。" },
  { id: 10, trait: "agreeableness", facet: "cooperative_style", reverse: true, text: "只要我认为自己是对的，关系紧张也无所谓。" },
  { id: 11, trait: "agreeableness", facet: "interpersonal_trust", reverse: false, text: "大多数情况下，我愿意先假设别人是善意的。" },
  { id: 12, trait: "agreeableness", facet: "interpersonal_trust", reverse: true, text: "在人际互动里，我通常默认别人先别太可信。" },
  { id: 13, trait: "conscientiousness", facet: "planning_clarity", reverse: false, text: "面对模糊目标时，我会先把步骤和优先级整理清楚。" },
  { id: 14, trait: "conscientiousness", facet: "planning_clarity", reverse: true, text: "我更常是一边做一边想，很少提前规划太多。" },
  { id: 15, trait: "conscientiousness", facet: "self_discipline", reverse: false, text: "即使没有外部监督，我也能按计划持续推进事情。" },
  { id: 16, trait: "conscientiousness", facet: "self_discipline", reverse: true, text: "如果没人催，我很容易把该做的事一再往后放。" },
  { id: 17, trait: "conscientiousness", facet: "follow_through", reverse: false, text: "我通常能把已经开始的任务收尾到一个让我满意的程度。" },
  { id: 18, trait: "conscientiousness", facet: "follow_through", reverse: true, text: "比起完成，我更常停在“开了个头”这个阶段。" },
  { id: 19, trait: "neuroticism", facet: "worry_proneness", reverse: false, text: "在事情正式发生前，我常会先想到可能出问题的地方。" },
  { id: 20, trait: "neuroticism", facet: "worry_proneness", reverse: true, text: "即使风险并不明朗，我也很少为未来结果感到担心。" },
  { id: 21, trait: "neuroticism", facet: "emotional_volatility", reverse: false, text: "我情绪受到触动时，起伏通常会比较明显。" },
  { id: 22, trait: "neuroticism", facet: "emotional_volatility", reverse: true, text: "大多数时候，我的情绪节奏都相当稳定，不容易被打乱。" },
  { id: 23, trait: "neuroticism", facet: "stress_reactivity", reverse: false, text: "压力一大时，我很容易出现紧绷、耗竭或反复想事情。" },
  { id: 24, trait: "neuroticism", facet: "stress_reactivity", reverse: true, text: "再忙再乱的时候，我通常也能很快稳住自己的状态。" },
  { id: 25, trait: "openness", facet: "intellectual_curiosity", reverse: false, text: "新知识、新概念或复杂观点会让我忍不住继续追下去。" },
  { id: 26, trait: "openness", facet: "intellectual_curiosity", reverse: true, text: "如果一个话题太抽象、太复杂，我一般不会想深入了解。" },
  { id: 27, trait: "openness", facet: "imaginative_range", reverse: false, text: "我很容易从一个点联想到很多可能性和延伸画面。" },
  { id: 28, trait: "openness", facet: "imaginative_range", reverse: true, text: "我更习惯只看眼前明确的事实，不太会发散想象。" },
  { id: 29, trait: "openness", facet: "aesthetic_depth", reverse: false, text: "我会被文字、音乐、画面或空间氛围强烈打动。" },
  { id: 30, trait: "openness", facet: "aesthetic_depth", reverse: true, text: "审美、氛围或艺术表达通常不会太影响我。" }
];

const choiceOptions = [
  { value: 1, title: "非常不像我", subtitle: "几乎与我相反" },
  { value: 2, title: "有点不像我", subtitle: "不太符合我" },
  { value: 3, title: "中立", subtitle: "不好判断或一半一半" },
  { value: 4, title: "有点像我", subtitle: "多数情况下符合我" },
  { value: 5, title: "非常像我", subtitle: "几乎就是我" }
];

const STORAGE_KEY = "mbti-plus-progress-v1";
const facetLookup = Object.fromEntries(facets.map((facet) => [facet.id, facet]));
const traitLookup = Object.fromEntries(traits.map((trait) => [trait.id, trait]));

let currentIndex = 0;
let answers = Array(questions.length).fill(null);
let lastSavedAt = null;

const facetGrid = document.getElementById("facet-grid");
const choiceGrid = document.getElementById("choice-grid");
const liveTraits = document.getElementById("live-traits");
const domainList = document.getElementById("domain-list");
const facetResultsGrid = document.getElementById("facet-results-grid");

const questionDomainEl = document.getElementById("question-domain");
const questionFacetEl = document.getElementById("question-facet");
const questionTextEl = document.getElementById("question-text");
const progressCountEl = document.getElementById("progress-count");
const progressBarEl = document.getElementById("progress-bar");
const summaryTitleEl = document.getElementById("summary-title");
const summaryCopyEl = document.getElementById("summary-copy");
const summaryTagsEl = document.getElementById("summary-tags");
const estimatedTimeEl = document.getElementById("estimated-time");
const answeredProgressEl = document.getElementById("answered-progress");
const saveStatusEl = document.getElementById("save-status");
const assessmentStatusTitleEl = document.getElementById("assessment-status-title");
const assessmentStatusCopyEl = document.getElementById("assessment-status-copy");
const scenarioGridEl = document.getElementById("scenario-grid");

const prevButton = document.getElementById("prev-question");
const skipButton = document.getElementById("skip-question");
const nextButton = document.getElementById("next-question");
const restartButton = document.getElementById("restart-assessment");
const startAssessmentButton = document.getElementById("start-assessment");
const resumeAssessmentButton = document.getElementById("resume-assessment");
const copySummaryButton = document.getElementById("copy-summary");
const downloadReportButton = document.getElementById("download-report");

function getAnsweredCount() {
  return answers.filter((answer) => answer !== null).length;
}

function saveProgress() {
  const payload = {
    currentIndex,
    answers,
    lastSavedAt: new Date().toISOString()
  };

  lastSavedAt = payload.lastSavedAt;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
}

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return;
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.answers) || parsed.answers.length !== questions.length) {
      return;
    }

    answers = parsed.answers.map((value) => (choiceOptions.some((option) => option.value === value) ? value : null));
    currentIndex = typeof parsed.currentIndex === "number" ? Math.min(Math.max(parsed.currentIndex, 0), questions.length - 1) : 0;
    lastSavedAt = typeof parsed.lastSavedAt === "string" ? parsed.lastSavedAt : null;
  } catch (error) {
    console.error("Failed to load saved progress", error);
  }
}

function toPercent(rawAverage) {
  if (rawAverage === null || Number.isNaN(rawAverage)) {
    return null;
  }

  return Math.round(((rawAverage - 1) / 4) * 100);
}

function getScoredValue(question, answer) {
  if (answer === null) {
    return null;
  }

  return question.reverse ? 6 - answer : answer;
}

function average(values) {
  const filtered = values.filter((value) => value !== null);
  if (!filtered.length) {
    return null;
  }

  const sum = filtered.reduce((total, value) => total + value, 0);
  return sum / filtered.length;
}

function getBand(score) {
  if (score === null) {
    return "待完成";
  }

  if (score < 35) {
    return "偏低";
  }

  if (score < 65) {
    return "中等";
  }

  return "偏高";
}

function getDomainNarrative(traitId, score) {
  if (score === null) {
    return "回答更多题目后，这里的解释会逐步稳定。";
  }

  const narratives = {
    extraversion: {
      low: "你更偏向低刺激和保留表达，通常不会主动把自己推到人群中心。",
      mid: "你能根据场景切换社交状态，不会长期躲开互动，也不会总在高能输出。",
      high: "你更可能主动表达、拉动氛围，并从互动中获得明显能量。"
    },
    agreeableness: {
      low: "你更强调判断和边界，合作时可能显得更直接、也更不轻易妥协。",
      mid: "你通常会在关系与原则之间找平衡，不会一味迎合，也不至于太强硬。",
      high: "你更愿意体谅、协调和维护合作氛围，关系感受对你比较重要。"
    },
    conscientiousness: {
      low: "你更偏灵活随性，可能擅长应变，但容易受节奏与执行收尾影响。",
      mid: "你对计划和执行有一定稳定性，但不会把自己压得太紧。",
      high: "你通常很有结构感、责任感和推进力，能把事情从开始带到完成。"
    },
    neuroticism: {
      low: "你整体上更稳，不太容易因为波动或压力而长期被拖住。",
      mid: "你会有正常的压力和情绪反应，但多数时候能慢慢调回来。",
      high: "你对风险、压力和情绪变化更敏感，这可能带来细致感，也更容易被消耗。"
    },
    openness: {
      low: "你更偏向熟悉路径、明确框架和实用导向，不一定主动追新。",
      mid: "你对新东西有一定兴趣，但通常会先判断它是否有意义再投入。",
      high: "你很可能对新观点、新体验和想象空间保持较高开放度。"
    }
  };

  const set = narratives[traitId];
  if (score < 35) {
    return set.low;
  }

  if (score < 65) {
    return set.mid;
  }

  return set.high;
}

function getFacetNarrative(facetName, score) {
  if (score === null) {
    return "继续作答后，这个细分面向会逐步显现。";
  }

  if (score < 35) {
    return `${facetName} 当前偏低，说明这一倾向通常不是你最稳定的默认模式。`;
  }

  if (score < 65) {
    return `${facetName} 当前居中，说明你会根据情境切换，而不是固定落在一端。`;
  }

  return `${facetName} 当前偏高，说明这一模式很可能是你日常行为里比较突出的部分。`;
}

function getEstimatedTimeText(answeredCount) {
  const unanswered = questions.length - answeredCount;
  const estimatedMinutes = Math.max(1, Math.ceil((unanswered * 12) / 60));
  return unanswered === 0 ? "已完成" : `约 ${estimatedMinutes} 分钟`;
}

function renderJourneyState() {
  const answeredCount = getAnsweredCount();
  const percent = Math.round((answeredCount / questions.length) * 100);
  const hasSavedProgress = answeredCount > 0;

  answeredProgressEl.textContent = `${answeredCount} / ${questions.length}`;
  estimatedTimeEl.textContent = getEstimatedTimeText(answeredCount);
  saveStatusEl.textContent = hasSavedProgress
    ? `已自动保存本地进度，当前完成 ${percent}%。${lastSavedAt ? ` 最近保存于 ${new Date(lastSavedAt).toLocaleString("zh-CN")}` : ""}`
    : "尚未开始，本地不会上传任何结果。";

  resumeAssessmentButton.disabled = !hasSavedProgress;
  resumeAssessmentButton.setAttribute("aria-disabled", String(!hasSavedProgress));

  if (!hasSavedProgress) {
    assessmentStatusTitleEl.textContent = "你还没有开始作答。";
    assessmentStatusCopyEl.textContent = "开始后系统会自动保存你的答题进度，并实时更新当前完成度。";
    return;
  }

  if (answeredCount === questions.length) {
    assessmentStatusTitleEl.textContent = "你已经完成这轮测评。";
    assessmentStatusCopyEl.textContent = "你可以继续查看结果、复制摘要，或者重新开始一轮新的测试。";
    return;
  }

  assessmentStatusTitleEl.textContent = `你已经完成了 ${answeredCount} / ${questions.length} 题。`;
  assessmentStatusCopyEl.textContent = `当前停留在第 ${currentIndex + 1} 题附近，你可以随时继续，不会丢失之前的选择。`;
}

function getScenarioNarratives(domainScores) {
  const scoreMap = Object.fromEntries(domainScores.map((item) => [item.id, item.score ?? 50]));
  const extraversion = scoreMap.extraversion;
  const agreeableness = scoreMap.agreeableness;
  const conscientiousness = scoreMap.conscientiousness;
  const neuroticism = scoreMap.neuroticism;
  const openness = scoreMap.openness;

  return [
    {
      title: "工作方式",
      copy:
        conscientiousness >= 65
          ? "你通常更适合有结构、有节奏、能看到推进结果的工作模式，容易在清晰目标下持续输出。"
          : "你可能更适合弹性更高、允许快速试错和即时调整的工作环境，不一定喜欢被刚性流程束缚。"
    },
    {
      title: "人际互动",
      copy:
        extraversion >= 60
          ? "你更容易通过表达和互动建立存在感，但如果宜人性不高，也可能显得更直接、更强势。"
          : "你在人际里可能更重质量而非数量，建立连接前会先观察氛围和安全感。"
    },
    {
      title: "做决定时",
      copy:
        openness >= 60
          ? "你通常愿意考虑更多可能性和新路径，但如果尽责性较低，也可能在收敛选择时拉长决策过程。"
          : "你更偏向现实、可执行和明确边界的选项，通常不会为了新鲜感而牺牲稳定性。"
    },
    {
      title: "压力之下",
      copy:
        neuroticism >= 60
          ? "你对压力和风险更敏感，提前预警可能是优势，但也需要更刻意地照顾恢复和边界。"
          : "你通常能较快稳住状态，不容易被单次波动拖住，但也可能低估某些长期积累的情绪消耗。"
    },
    {
      title: "合作风格",
      copy:
        agreeableness >= 60
          ? "你更重视关系气氛和合作推进，适合做团队里的润滑与协调角色。"
          : "你在合作中更强调原则、效率和清晰判断，适合在需要推动决策的场景里发力。"
    },
    {
      title: "成长提醒",
      copy:
        conscientiousness >= 60 && neuroticism >= 60
          ? "你可能既高要求又高敏感，容易把自己推得很满。成长重点不是更努力，而是更会分配消耗。"
          : "你的成长空间更可能来自补足相对弱的一端，而不是把已经强的特质继续拉满。"
    }
  ];
}

function createReportSnapshot() {
  const { domainScores, facetScores } = computeScores();
  const summary = buildSummary(domainScores);

  return {
    meta: {
      product: "MBTI Plus",
      version: "mvp-0.2",
      generatedAt: new Date().toISOString(),
      answeredCount: getAnsweredCount(),
      totalQuestions: questions.length,
      currentIndex,
      savedAt: lastSavedAt
    },
    summary,
    domains: domainScores.map((trait) => ({
      id: trait.id,
      name: trait.name,
      score: trait.score,
      band: getBand(trait.score),
      description: trait.description
    })),
    facets: facetScores.map((facet) => ({
      id: facet.id,
      trait: facet.trait,
      name: facet.name,
      score: facet.score,
      band: getBand(facet.score),
      prompt: facet.prompt,
      tags: facet.tags
    })),
    answers: questions.map((question, index) => ({
      id: question.id,
      trait: question.trait,
      facet: question.facet,
      reverse: question.reverse,
      text: question.text,
      answer: answers[index],
      scoredValue: getScoredValue(question, answers[index])
    }))
  };
}

function buildFacetBlueprint() {
  facetGrid.innerHTML = facets
    .map((facet) => {
      const family = traitLookup[facet.trait].name;

      return `
        <article class="facet-card">
          <div class="facet-card-top">
            <span class="facet-family">${family}</span>
            <span class="card-index">${facet.name.slice(0, 1)}</span>
          </div>
          <div>
            <h4>${facet.name}</h4>
            <p>${facet.prompt}</p>
          </div>
          <div class="facet-chip-list">
            ${facet.tags.map((tag) => `<span class="facet-chip">${tag}</span>`).join("")}
          </div>
        </article>
      `;
    })
    .join("");
}

function buildChoices() {
  choiceGrid.innerHTML = choiceOptions
    .map(
      (option) => `
        <button class="choice" type="button" data-value="${option.value}">
          <span class="choice-title">${option.title}</span>
          <span class="choice-subtitle">${option.subtitle}</span>
        </button>
      `
    )
    .join("");

  choiceGrid.querySelectorAll(".choice").forEach((button) => {
    button.addEventListener("click", () => {
      const value = Number(button.dataset.value);
      answers[currentIndex] = value;
      saveProgress();
      renderQuestion();
      renderComputedSections();
    });
  });
}

function computeScores() {
  const facetScores = facets.map((facet) => {
    const relatedQuestions = questions.filter((question) => question.facet === facet.id);
    const values = relatedQuestions.map((question) => {
      const answer = answers[questions.findIndex((item) => item.id === question.id)];
      return getScoredValue(question, answer);
    });

    return {
      ...facet,
      score: toPercent(average(values)),
      answeredCount: values.filter((value) => value !== null).length
    };
  });

  const domainScores = traits.map((trait) => {
    const relatedQuestions = questions.filter((question) => question.trait === trait.id);
    const values = relatedQuestions.map((question) => {
      const answer = answers[questions.findIndex((item) => item.id === question.id)];
      return getScoredValue(question, answer);
    });

    return {
      ...trait,
      score: toPercent(average(values)),
      answeredCount: values.filter((value) => value !== null).length
    };
  });

  return { facetScores, domainScores };
}

function buildSummary(domainScores) {
  const completedScores = domainScores.filter((trait) => trait.score !== null);

  if (!completedScores.length) {
    return {
      title: "完成测评后，你的连续人格摘要会显示在这里。",
      copy: "当前页面是一个可交互的 MVP。你完成全部题目后，系统会根据你的选择自动生成摘要、5 个维度分数和 15 个 facets 结果。",
      tags: ["连续分数", "facet 画像", "情境解释"]
    };
  }

  const sortedHigh = [...completedScores].sort((a, b) => b.score - a.score);
  const sortedLow = [...completedScores].sort((a, b) => a.score - b.score);
  const strongest = sortedHigh[0];
  const secondary = sortedHigh[1];
  const lowest = sortedLow[0];

  return {
    title: secondary
      ? `你目前最突出的轮廓，是「${strongest.name}」与「${secondary.name}」。`
      : `你目前最突出的轮廓，是「${strongest.name}」。`,
    copy: `从当前回答看，你在 ${strongest.name} 上更突出，通常意味着 ${strongest.high}。相对而言，${lowest.name} 更接近 ${lowest.low}。这不是“好坏”对比，而是说明你在面对人、任务、压力和新体验时，更自然会偏向某些做法。`,
    tags: [strongest.name, getBand(strongest.score), lowest.name]
  };
}

function renderQuestion() {
  const current = questions[currentIndex];
  const currentFacet = facetLookup[current.facet];
  const currentTrait = traitLookup[current.trait];
  const activeAnswer = answers[currentIndex];

  questionDomainEl.textContent = currentTrait.name;
  questionFacetEl.textContent = currentFacet.name;
  questionTextEl.textContent = current.text;
  progressCountEl.textContent = `${currentIndex + 1} / ${questions.length}`;
  progressBarEl.style.width = `${((currentIndex + 1) / questions.length) * 100}%`;

  nextButton.textContent = currentIndex === questions.length - 1 ? "查看结果" : "下一题";
  skipButton.textContent = activeAnswer === null ? "跳过" : "清除本题";

  choiceGrid.querySelectorAll(".choice").forEach((button) => {
    const isActive = Number(button.dataset.value) === activeAnswer;
    button.classList.toggle("active", isActive);
  });
}

function renderLiveTraits(domainScores) {
  liveTraits.innerHTML = domainScores
    .map((trait) => {
      const scoreLabel = trait.score === null ? "--" : trait.score;
      const width = trait.score === null ? 8 : trait.score;
      const status = trait.score === null ? "等待更多题目" : `${getBand(trait.score)} · 已答 ${trait.answeredCount}/6`;

      return `
        <div class="domain-row">
          <div class="domain-name-row">
            <strong>${trait.name}</strong>
            <span>${scoreLabel}</span>
          </div>
          <div class="bar"><span style="width: ${width}%"></span></div>
          <p class="domain-description">${status}</p>
        </div>
      `;
    })
    .join("");
}

function renderResults(domainScores, facetScores) {
  const summary = buildSummary(domainScores);
  const scenarios = getScenarioNarratives(domainScores);

  summaryTitleEl.textContent = summary.title;
  summaryCopyEl.textContent = summary.copy;
  summaryTagsEl.innerHTML = summary.tags.map((tag) => `<span>${tag}</span>`).join("");

  domainList.innerHTML = domainScores
    .map((trait) => {
      const scoreLabel = trait.score === null ? "--" : trait.score;
      const width = trait.score === null ? 8 : trait.score;

      return `
        <article class="domain-row">
          <div class="domain-name-row">
            <strong>${trait.name}</strong>
            <span>${scoreLabel}</span>
          </div>
          <div class="bar"><span style="width: ${width}%"></span></div>
          <p class="domain-description">${getDomainNarrative(trait.id, trait.score)}</p>
        </article>
      `;
    })
    .join("");

  facetResultsGrid.innerHTML = facetScores
    .map((facet) => `
      <article class="facet-result-card">
        <span class="facet-family">${traitLookup[facet.trait].name}</span>
        <strong>${facet.name}</strong>
        <p>${facet.prompt}</p>
        <span class="facet-score">${facet.score === null ? "--" : facet.score} · ${getBand(facet.score)}</span>
        <p class="domain-description">${getFacetNarrative(facet.name, facet.score)}</p>
      </article>
    `)
    .join("");

  scenarioGridEl.innerHTML = scenarios
    .map(
      (scenario) => `
        <article class="scenario-item">
          <h5>${scenario.title}</h5>
          <p>${scenario.copy}</p>
        </article>
      `
    )
    .join("");
}

function renderComputedSections() {
  const { domainScores, facetScores } = computeScores();
  renderJourneyState();
  renderLiveTraits(domainScores);
  renderResults(domainScores, facetScores);
}

function moveQuestion(step) {
  currentIndex = Math.min(Math.max(currentIndex + step, 0), questions.length - 1);
  renderQuestion();
}

prevButton.addEventListener("click", () => {
  moveQuestion(-1);
  saveProgress();
  renderJourneyState();
});

skipButton.addEventListener("click", () => {
  if (answers[currentIndex] !== null) {
    answers[currentIndex] = null;
  } else {
    moveQuestion(1);
  }

  renderQuestion();
  renderComputedSections();
  saveProgress();
});

nextButton.addEventListener("click", () => {
  if (currentIndex === questions.length - 1) {
    document.getElementById("results").scrollIntoView({ behavior: "smooth", block: "start" });
    saveProgress();
    return;
  }

  moveQuestion(1);
  saveProgress();
  renderJourneyState();
});

restartButton.addEventListener("click", () => {
  answers = Array(questions.length).fill(null);
  currentIndex = 0;
  renderQuestion();
  renderComputedSections();
  saveProgress();
  document.getElementById("assessment").scrollIntoView({ behavior: "smooth", block: "start" });
});

startAssessmentButton.addEventListener("click", () => {
  answers = Array(questions.length).fill(null);
  currentIndex = 0;
  renderQuestion();
  renderComputedSections();
  saveProgress();
  document.getElementById("assessment").scrollIntoView({ behavior: "smooth", block: "start" });
});

resumeAssessmentButton.addEventListener("click", () => {
  document.getElementById("assessment").scrollIntoView({ behavior: "smooth", block: "start" });
});

copySummaryButton.addEventListener("click", async () => {
  const text = `${summaryTitleEl.textContent}\n\n${summaryCopyEl.textContent}`;

  try {
    await navigator.clipboard.writeText(text);
    copySummaryButton.textContent = "已复制";
    setTimeout(() => {
      copySummaryButton.textContent = "复制摘要";
    }, 1400);
  } catch (error) {
    copySummaryButton.textContent = "复制失败";
    setTimeout(() => {
      copySummaryButton.textContent = "复制摘要";
    }, 1400);
  }
});

downloadReportButton.addEventListener("click", () => {
  const report = createReportSnapshot();
  const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const timestamp = new Date().toISOString().replace(/[:.]/g, "-");

  link.href = url;
  link.download = `mbti-plus-report-${timestamp}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
});

loadProgress();
buildFacetBlueprint();
buildChoices();
renderQuestion();
renderComputedSections();
