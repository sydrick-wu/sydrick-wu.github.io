import { studies, studyPath } from "../research/catalog";

export function Research({ language }: { language: "en" | "zh" }) {
  const en = language === "en";
  return (
    <section className="study-index section-pad" id="research" tabIndex={-1} aria-labelledby="research-title">
      <header>
        <p className="folio-label">{en ? "02 B / Research" : "02 B / 研究"}</p>
        <h2 id="research-title">{en ? "Selected research." : "研究选集。"}</h2>
      </header>
      {studies.map(study => {
        const copy = study[language];
        const slides = study.format === "slides";
        const action = slides ? (en ? "View slides" : "查看幻灯片") : (en ? "Open PDF" : "原文 PDF");
        return (
          <article key={study.id} className="study-line" id={study.id}>
            <div className="study-meta">
              <span>{study.year}</span>
              {copy.school}
            </div>
            <div>
              <p className="folio-label">{copy.type}</p>
              <h3>{copy.title}</h3>
              <p className="study-abstract">
                <span>{slides ? (en ? "Study design" : "研究设计") : (en ? "Abstract" : "摘要")}</span>
                {copy.abstract}
              </p>
            </div>
            <a className="study-open" href={studyPath(study)} type="application/pdf" target="_blank" rel="noopener noreferrer"
              aria-label={en ? `${action} in a new tab — ${copy.title}, ${study.pages} pages` : `${action}《${copy.title}》，共 ${study.pages} 页，在新标签页打开`}>
              <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM13 2v7h7M8 13h8m-8 4h5"/>
              </svg>
              {action}
              <span aria-hidden="true">↗</span>
            </a>
          </article>
        );
      })}
      <article className="study-line planned">
        <div className="study-meta"><span>{en ? "Spring 2027" : "2027 年春季"}</span>{en ? "University of Zurich" : "苏黎世大学"}</div>
        <div>
          <p className="folio-label">{en ? "Planned master’s research · Neuroeconomics" : "硕士研究计划 · 神经经济学"}</p>
          <h3>{en ? "Autism and salience processing" : "自闭症与显著性加工"}</h3>
          <p className="study-abstract">{en ? "I plan to study how people on the autism spectrum process information that stands out in their surroundings." : "我计划在苏黎世大学研究自闭症谱系人群如何处理周围环境中引人注意的信息。"}</p>
        </div>
      </article>
    </section>
  );
}
