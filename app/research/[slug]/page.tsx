import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { studies, studyPath } from "../catalog";
import "../reader.css";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return studies.flatMap(({ id }) => [{ slug: id }, { slug: id + "-zh" }]);
}

function resolveStudy(slug: string) {
  const study = studies.find(({ id }) => slug === id || slug === id + "-zh");
  if (!study) notFound();
  const language = slug.endsWith("-zh") ? "zh" : "en";
  return { study, language, copy: study[language] } as const;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { study, language, copy } = resolveStudy((await params).slug);
  const title = copy.title + " — Sydrick Wu";
  const canonical = studyPath(study.id, language);
  return {
    title, description: copy.finding,
    alternates: { canonical, languages: { en: studyPath(study.id, "en"), "zh-CN": studyPath(study.id, "zh") } },
    openGraph: { title, type: "article", description: copy.finding, url: canonical, images: ["/og.jpg"] },
    twitter: { title, description: copy.finding, images: ["/og.jpg"] },
  };
}

const notes = {
  macro: {
    en: [
      "Does the way we measure geopolitical risk change what we see in the economy?",
      "I first revisited Caldara and Iacoviello’s 2022 study using their United States replication data. I then compared an index that counts keywords in news reports with one that uses artificial intelligence to interpret them in context.",
      "Using quarterly observations from the second quarter of 2000 to the end of 2025, I estimated local projections for Germany and the euro area. I tracked unemployment, share prices, industrial production and inflation after a one-standard-deviation increase in each risk measure.",
      "Both measures point to rising unemployment in Germany. German share prices reached their estimated low about six quarters after the shock. The choice of index mattered more for industrial production, where the language model implied a larger medium-term decline.",
      "In 1,000 simulations calibrated to the German sample, uncertainty widened at longer horizons. With a short sample and assumptions about the timing of shocks, the direction of the response is easier to defend than its exact size three years later.",
    ],
    zh: [
      "衡量地缘政治风险的方式，会改变我们观察到的经济反应吗？",
      "我先用 Caldara 和 Iacoviello（2022）公开的美国数据近似复现其研究，再比较两种新闻风险指标。一种统计关键词，另一种用人工智能结合语境识别风险。",
      "我用 2000 年第二季度至 2025 年第四季度的数据，对德国和欧元区分别做局部投影估计，追踪两种风险指标各上升一个标准差后，失业率、股价、工业生产与通胀如何变化。",
      "两种指标都显示德国失业率逐渐上升。德国股价的估计响应在约六个季度后触底。指标选择对工业生产的影响更明显，语言模型指标对应的中期降幅更大。",
      "根据德国样本校准的 1,000 次模拟显示，预测期越长，估计的不确定性越大。受样本长度和冲击时序假设限制，对反应方向的判断比三年后具体幅度的估计更有把握。",
    ],
  },
  health: {
    en: [
      "How did everyday routines and symptoms of depression change as public restrictions eased?",
      "I matched two surveys of the same 2,415 middle and high school students in Ningbo, China. In 2023, students reported 18 minutes less sleep per day on average than in 2022.",
      "I used individual fixed effects to compare each student with their earlier self, accounting for stable differences between students. I also looked at middle and high school students separately.",
      "The share of students scoring at least 16 on the Center for Epidemiologic Studies Depression Scale rose by 5.84 percentage points. In adjusted models, longer homework time was associated with higher odds of screening positive and longer sleep with lower odds.",
      "A screening score is not a clinical diagnosis. The surveys were self-reported and covered one city. With two waves and no untreated comparison group, I cannot isolate the effect of lifting restrictions from other changes over time.",
    ],
    zh: [
      "公共防疫限制放宽前后，学生的日常生活和抑郁症状发生了什么变化？",
      "我匹配了宁波同一批 2,415 名初高中生在 2022 和 2023 年的两轮调查。与 2022 年相比，2023 年他们自报的平均每日睡眠时间缩短了 18 分钟。",
      "我采用个体固定效应模型，比较每名学生自身的变化，控制不随时间变化的个体差异，并分别考察初中和高中两个群体。",
      "流行病学研究中心抑郁量表得分至少为 16 分的学生占比上升了 5.84 个百分点。调整其他因素后，作业时间较长与更高的筛查阳性几率相关，睡眠较长则与更低的几率相关。",
      "筛查分数不能用于临床确诊。数据来自单个城市的自报调查，仅有两轮观测，也没有未受影响的对照组，因此无法把这些变化单独归因于防疫限制的解除。",
    ],
  },
};

export default async function Study({ params }: Props) {
  const { study, language, copy } = resolveStudy((await params).slug);
  const en = language === "en";
  const macro = study.id === "geopolitical-risk";
  const [question, introduction, method, result, limits] = notes[macro ? "macro" : "health"][language];
  const other = studies[macro ? 1 : 0];
  return (
    <main className="study-paper" lang={en ? "en" : "zh-CN"}>
      <nav>
        <Link href="/#research" prefetch={false}>← {en ? "All research" : "研究选集"}</Link>
        <span>Sydrick Wu</span>
        <Link href={studyPath(study.id, en ? "zh" : "en")}>{en ? "中文" : "English"}</Link>
      </nav>
      <article>
        <header>
          <div>{copy.school}　/　{study.year}</div>
          <h1>{copy.title}</h1>
          <p>{copy.type}</p>
        </header>
        <h2>{question}</h2>
        <p>{introduction}</p>
        <p>{method}</p>
        {macro ? (
          <figure>
            <a href="/research/unemployment.webp" target="_blank" rel="noreferrer">
              <Image unoptimized src="/research/unemployment.webp" width={1800} height={1044} alt={copy.finding} />
            </a>
            <figcaption>{en ? "Figure 5 · Unemployment responses in percentage points. Blue and red show the keyword and artificial intelligence measures of geopolitical risk, respectively. Shading shows 68% confidence intervals. Open chart for detail ↗" : "原文图 5 · 欧元区（左）与德国（右）失业率响应，单位为百分点。蓝线和红线分别对应关键词和人工智能风险指标。阴影为 68% 置信区间。点击看大图 ↗"}</figcaption>
          </figure>
        ) : (
          <figure className="study-bars">
            <h3>{en ? "Share at or above the screening threshold" : "达到抑郁症状筛查阈值的学生占比"}</h3>
            {[19.34, 25.18].map((value, i) => (
              <div key={value}><span>{2022 + i}</span><i><b style={{ width: value / 30 * 100 + "%" }} /></i><strong>{value}%</strong></div>
            ))}
            <figcaption>{en ? "Table 1 · 467 students in 2022 and 608 in 2023, out of 2,415 in each survey. Scale from 0 to 30%." : "原文表 1 · 两年样本量均为 2,415 人，筛查达标人数分别为 467 和 608。刻度范围为 0–30%。"}</figcaption>
          </figure>
        )}
        <h2>{en ? "What I found" : "主要发现"}</h2><p>{result}</p>
        <h2>{en ? "Limits of the evidence" : "研究局限"}</h2><p>{limits}</p>
        <aside lang="en">{macro ? "From Keywords to AI: Geopolitical Risk Shocks and Macro-Financial Spillovers to the Euro Area and Germany" : "Change in health-related lifestyle behaviors and mental wellness in adolescents – a comparison during and after the COVID-19 public restriction"}</aside>
      </article>
      <Link className="study-next" href={studyPath(other.id, language)}>{other[language].title} ↗</Link>
    </main>
  );
}
