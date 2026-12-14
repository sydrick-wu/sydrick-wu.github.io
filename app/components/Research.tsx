import { studies, studyPath } from "../research/catalog";

export function Research({ language }: { language: "en" | "zh" }) {
  const en = language === "en";
  return (
    <section className="study-index section-pad" id="research" tabIndex={-1} aria-labelledby="research-title">
      <header>
        <p className="folio-label">{en ? "02 B   /   Research" : "02 B   /   研究"}</p>
        <h2 id="research-title">{en ? "Selected research." : "研究选集。"}</h2>
      </header>
      {studies.map(study => {
        const copy = study[language];
        return (
          <a key={study.id} className="study-line" href={studyPath(study.id, language)}>
            <div className="study-meta"><span>{study.year}</span>{copy.school}</div>
            <div>
              <p className="folio-label">{copy.type}</p>
              <h3>{copy.title}</h3>
              <p className="study-abstract">{copy.finding}</p>
            </div>
            <span className="study-open">{en ? "Read study" : "阅读研究"} <span aria-hidden="true">↗</span></span>
          </a>
        );
      })}
      <article className="study-line planned">
        <div className="study-meta"><span>{en ? "Spring 2027" : "2027 年春季"}</span>{en ? "University of Zurich" : "苏黎世大学"}</div>
        <div>
          <p className="folio-label">{en ? "Planned master’s research · Neuroeconomics" : "硕士研究计划 · 神经经济学"}</p>
          <h3>{en ? "Autism and salience processing" : "自闭症与显著性加工"}</h3>
          <p className="study-abstract">{en ? "In spring 2027, I plan to study how people on the autism spectrum process information that stands out in their surroundings." : "2027 年春季，我计划在苏黎世大学研究自闭症谱系人群如何处理周围环境中引人注意的信息。"}</p>
        </div>
      </article>
    </section>
  );
}
