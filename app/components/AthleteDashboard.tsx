import { useState } from "react";

const races = [
  {
    id: "zurich", date: "13.12.2026", time: "30:24.1", city: "Zürich",
    en: {
      event: "50th Zürcher Silvesterlauf",
      label: "8.5 km · Road",
      measures: [["3:35", "Pace / km"], ["43 / 778", "Men’s age group (M20)"], ["134 / 4,229", "Men overall"]],
      note: "Nine days after the track race, I held nearly the same pace for 8.5 km in Zurich. I finished in the top 3.2% of the men’s field.",
    },
    zh: {
      event: "第 50 届苏黎世跨年跑",
      label: "8.5 公里 · 公路",
      measures: [["3:35", "每公里配速"], ["43 / 778", "男子 M20 组"], ["134 / 4,229", "男子总排名"]],
      note: "田径场比赛九天后，我在苏黎世用几乎相同的配速跑完了 8.5 公里，成绩进入男子前 3.2%。",
    },
  },
  {
    id: "witikon", date: "04.12.2026", time: "17:42.6", city: "Witikon",
    en: {
      event: "Witiker Track Night",
      label: "5,000 m · Track",
      measures: [["3:33", "Pace / km"], ["6:51.6", "First 2 km"], ["7:19.8", "Final 2 km"]],
      note: "I opened in 3:24.6 and slowed with each kilometre. The last kilometre took 19.2 seconds longer than the first.",
    },
    zh: {
      event: "Witiker 田径之夜",
      label: "5,000 米 · 田径场",
      measures: [["3:33", "每公里配速"], ["6:51.6", "前两公里"], ["7:19.8", "最后两公里"]],
      note: "第一公里跑了 3:24.6，此后逐公里放慢。最后一公里比第一公里多用了 19.2 秒。",
    },
  },
  {
    id: "heilbronn", date: "23.08.2026", time: "3:10:37", city: "Heilbronn",
    en: {
      event: "ADAC Cycling Tour Classic",
      label: "Deutschland Tour · 117.97 km",
      measures: [["37.19", "Official km/h"], ["48 / 1,660", "Overall"], ["22", "Men’s age group"]],
      note: "My chain dropped on the penultimate climb. I couldn’t close the 15-second gap to the second group, so I rode the last 45 km alone and stayed ahead of the next group.",
    },
    zh: {
      event: "环德国自行车大众经典赛",
      label: "海尔布隆 · 117.97 公里",
      measures: [["37.19", "官方均速（公里/小时）"], ["48 / 1,660", "总排名"], ["22", "男子年龄组名次"]],
      note: "倒数第二个爬坡时掉链，我没能追回与第二集团之间的 15 秒差距。最后约 45 公里独骑至终点，守住了对第三集团的领先。",
    },
  },
] as const;

const splits = ["3:24.6", "3:27.0", "3:31.2", "3:36.0", "3:43.8"];

export function AthleteDashboard({ language }: { language: "en" | "zh" }) {
  const [index, select] = useState(0);
  const race = races[index];
  const en = language === "en";
  const copy = race[language];
  return (
    <section className="performance" id="athlete" aria-labelledby="athlete-heading">
      <header>
        <h3 id="athlete-heading">{en ? "Race analysis" : "赛事分析"}</h3>
        <a href="https://www.strava.com/athletes/134105140" target="_blank" rel="noreferrer">Strava ↗</a>
      </header>
      <div className="race-picker" role="group" aria-label={en ? "Choose a race" : "选择比赛"}>
        {races.map((entry, i) => (
          <button key={entry.id} aria-pressed={index === i} onClick={() => select(i)} aria-controls="race-report">
            {entry.city}<span>{entry.date}</span>
          </button>
        ))}
      </div>
      <div className="race-report" id="race-report" aria-live="polite" aria-atomic="true">
        <div>
          <p className="folio-label">{copy.label}</p>
          <strong className="race-time">{race.time}</strong>
          <h4>{copy.event}</h4>
          <a href={`/records/${race.id}.webp`} target="_blank" rel="noreferrer">{en ? "View certificate" : "查看成绩证书"} ↗</a>
        </div>
        <div>
          <dl>{copy.measures.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          {race.id === "witikon" && <div className="split-plot" aria-label={en ? "Kilometre splits" : "逐公里分段"}>
            {splits.map((time,i) => (
              <div key={time}><span>{i + 1} km</span><i><b style={{ width: (parseFloat(time.slice(2)) - 20) * 4 + "%" }} /></i>{time}</div>
            ))}
            <small>{en ? "Split time · scale 3:20–3:45" : "分段用时 · 刻度 3:20–3:45"}</small>
          </div>}
          {race.id === "zurich" && <div className="rank-scale">
            <div><span>{en ? "Men’s field" : "男子组"}</span><strong>{en ? "Top 3.2%" : "前 3.2%"}</strong></div>
            <i><b style={{ left: 134 / 4229 * 100 + "%" }} /></i>
            <div><span>1</span><span>4,229</span></div>
          </div>}
          {race.id === "heilbronn" && <div className="ride-log">{en ? "Activity log · 1,670 m climbed · 3:10:41 elapsed" : "设备记录 · 爬升 1,670 米 · 总历时 3:10:41"}</div>}
          <p className="race-note">{copy.note}</p>
        </div>
      </div>
      <div className="half-record">
        <span>{en ? "Half marathon · selected results" : "半程马拉松 · 成绩对比"}</span>
        <span>2025　1:26:09　→　2026　1:19:50</span>
        <strong>{en ? "6:19 faster" : "快了 6 分 19 秒"}</strong>
      </div>
    </section>
  );
}
