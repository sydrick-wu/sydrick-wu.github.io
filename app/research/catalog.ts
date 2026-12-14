export const studies = [
  {
    id: "geopolitical-risk",
    format: "paper",
    year: "2026",
    pages: 19,
    en: {
      school: "University of Mannheim",
      type: "Independent project · Macroeconometrics",
      title: "Geopolitical risk in Germany and the euro area",
      abstract: "Does it matter whether we measure geopolitical risk with keywords or a language model? I replicated a benchmark study of the United States using vector autoregression, then estimated local projections for Germany and the euro area with quarterly data from 2000 to 2025. Monte Carlo simulations tested how well the method worked in short samples. Both indices pointed to higher unemployment and lower share prices in Germany after a shock. Responses were weaker across the euro area. The language model suggested a larger medium-term decline in German industrial production, though the estimate was imprecise.",
    },
    zh: {
      school: "曼海姆大学",
      type: "个人研究项目 · 宏观计量经济学",
      title: "地缘政治风险如何影响德国与欧元区？",
      abstract: "衡量地缘政治风险的方法会如何影响我们对经济冲击的判断？我比较了基于关键词和语言模型构建的两种风险指数。我先用向量自回归模型复现美国的基准研究，再用局部投影法估计德国和欧元区在 2000 至 2025 年间的季度动态响应，并通过蒙特卡洛模拟检验短样本下估计的可靠性。两种指数都显示，风险冲击后德国失业率上升、股价下跌，欧元区整体反应较弱。语言模型指数对应的德国工业生产中期降幅更大，但这项估计的不确定性也较高。",
    },
  },
  {
    id: "adolescent-wellbeing",
    format: "paper",
    year: "2025",
    pages: 30,
    en: {
      school: "University of Nottingham Ningbo China",
      type: "Undergraduate dissertation · Economics",
      title: "Sleep, schoolwork and adolescent mental health",
      abstract: "I matched survey responses from 2,415 secondary school students in Ningbo in 2022 and 2023 to study how daily routines and mental health changed as pandemic restrictions eased. Students reported less sleep and more homework. The share screening positive for depressive symptoms rose from 19.34% to 25.18%. I used fixed-effects logistic regression to compare each student’s responses across the two years, accounting for stable individual differences. Longer sleep was associated with lower odds of screening positive, while more time spent on homework was associated with higher odds.",
    },
    zh: {
      school: "宁波诺丁汉大学",
      type: "本科毕业论文 · 经济学",
      title: "睡眠、课业与青少年心理健康",
      abstract: "我匹配了宁波同一批 2,415 名中学生在 2022 和 2023 年的两轮问卷，考察防疫限制放宽前后，学生的日常生活与心理健康如何变化。学生自报的睡眠时间缩短、作业时间增加，抑郁症状筛查阳性比例从 19.34% 升至 25.18%。我采用个体固定效应逻辑回归，比较同一名学生两年间的变化，以控制不随时间变化的个体差异。睡眠时间越长，筛查阳性的几率越低，作业时间越长则相反。",
    },
  },
  {
    id: "salience-of-scarcity",
    format: "slides",
    year: "2026",
    pages: 24,
    en: {
      school: "University of Zurich",
      type: "Research proposal · Development economics",
      title: "The Salience of Scarcity",
      abstract: "When money is tight before harvest, which bills do households remember? I propose two experiments in rural Zambia. The first would randomly assign participants to receive the same payment early or on schedule. I would test whether early payment changes the gap in recall between bills with high and low late fees, holding due dates constant. The second would vary both payment timing and the detail of budgeting prompts to see how they affect spending plans and consumption smoothing.",
    },
    zh: {
      school: "苏黎世大学",
      type: "研究提案 · 发展经济学",
      title: "稀缺、选择性记忆与家庭消费",
      abstract: "收获前手头拮据，农户会更容易记住逾期代价高的账单吗？我计划在赞比亚农村开展两项实验。第一项将随机决定参与者提前还是按期收到同额报酬，检验付款时间是否改变他们对高、低滞纳金账单的记忆差异。第二项将同时改变报酬发放时间和预算提示的详细程度，考察两者如何影响家庭规划支出、平滑消费的能力。",
    },
  },
] as const;

export function studyPath(study: (typeof studies)[number]) {
  return `/${study.format === "slides" ? "slides" : "papers"}/${study.id}.pdf`;
}
