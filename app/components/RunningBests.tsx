import { useState } from "react";

// Personal bests are independent of the selected race log, especially the 5 km.
const bests = [
  { km: 2 * 1.609344, time: "10:44", en: "2 miles", zh: "2 英里" },
  { km: 5, time: "17:40", en: "5 km", zh: "5 公里" },
  { km: 8.5, time: "30:24.1", en: "8.5 km", zh: "8.5 公里" },
  { km: 21.0975, time: "1:19:50", en: "Half marathon", zh: "半程马拉松" },
].map(best => {
  const seconds = best.time.split(":").reduce((total, part) => total * 60 + Number(part), 0);
  return { ...best, seconds, pace: Math.round(seconds / best.km) };
});

function formatPace(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

export function RunningBests({ language }: { language: "en" | "zh" }) {
  const en = language === "en";
  const [pace, setPace] = useState(false);
  const ticks = pace ? [190, 200, 210, 220, 230] : [80, 60, 40, 20, 0];
  const unit = pace ? (en ? "min / km" : "分 / 公里") : (en ? "min" : "分钟");

  return (
    <section className="running-bests" id="athlete" aria-labelledby="bests-heading">
      <div className="bests-glass">
        <header>
          <h3 id="bests-heading">
            <svg viewBox="0 0 40 32" width="40" height="32" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <g transform="rotate(-26 20 16)">
                <rect x="2" y="5" width="36" height="22" rx="11" />
                <rect x="6" y="9" width="28" height="14" rx="7" />
                <path d="M22 5v5m-5 12v5"/>
                <circle cx="22" cy="7" r="3.3" stroke="none" fill="currentColor" />
              </g>
            </svg>
            {en ? "Personal bests" : "跑步个人最佳"}
          </h3>
          <div className="bests-switch" role="group" aria-label={en ? "Chart metric" : "图表指标"}>
            <button type="button" aria-pressed={!pace} onClick={() => setPace(false)}>{en ? "Time" : "用时"}</button>
            <button type="button" aria-pressed={pace} onClick={() => setPace(true)}>{en ? "Pace" : "配速"}</button>
          </div>
        </header>
        <div className="bests-plot" data-mode={pace ? "pace" : "time"}>
          <div className="bests-scale" aria-hidden="true">
            <span>{unit}</span>
            {ticks.map(tick => <div key={tick}>{pace ? formatPace(tick) : tick}</div>)}
          </div>
          <dl aria-label={en ? "Running personal bests" : "跑步个人最佳"} aria-live="polite" aria-atomic="true">
            {bests.map(best => {
              // Timings start at zero. Pace is a point on a faster-at-the-top axis.
              const value = pace ? best.pace : best.seconds / 60;
              const baseline = ticks[ticks.length - 1];
              const height = (value - baseline) / (ticks[0] - baseline) * 100;
              return (
                <div key={best.km}>
                  <dt>{best[language]}</dt>
                  <dd style={{ height: height + "%" }}>
                    <span>{pace ? formatPace(best.pace) : best.time}{pace && <span className="sr-only">{unit}</span>}</span>
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      </div>
    </section>
  );
}
