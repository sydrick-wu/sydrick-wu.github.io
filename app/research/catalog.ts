export const studies = [
  {
    id: "geopolitical-risk",
    year: "2026",
    en: {
      school: "University of Mannheim",
      type: "Independent project · E570 Macroeconometrics",
      title: "Geopolitical risk in Germany and the euro area",
      finding: "German unemployment rose after a risk shock. The euro-area average showed little movement.",
    },
    zh: {
      school: "曼海姆大学",
      type: "个人研究项目 · E570 宏观计量经济学",
      title: "地缘政治风险冲击下的德国与欧元区",
      finding: "风险冲击之后，德国失业率逐步上升，欧元区整体的变化却很小。",
    },
  },
  {
    id: "adolescent-wellbeing",
    year: "2025",
    en: {
      school: "University of Nottingham Ningbo China",
      type: "Undergraduate dissertation · Economics",
      title: "Sleep, schoolwork and adolescent mental health",
      finding: "I followed 2,415 students in Ningbo across two surveys. By 2023, they were sleeping less and spending more time on homework.",
    },
    zh: {
      school: "宁波诺丁汉大学",
      type: "经济学本科毕业论文",
      title: "睡眠、课业与青少年心理健康",
      finding: "对宁波 2,415 名中学生的两轮追踪调查显示，与 2022 年相比，2023 年他们的睡眠更短，作业时间更长。",
    },
  },
] as const;

export function studyPath(id: string, language: "en" | "zh") {
  return `/research/${id}${language === "zh" ? "-zh" : ""}/`;
}
