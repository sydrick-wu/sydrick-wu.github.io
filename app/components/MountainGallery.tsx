import Image from "next/image";
import { useRef, useState } from "react";
import { EditorialPhoto } from "./EditorialPhotos";

const frames = [
  ["fallboden", "Fallbodensee", "Jungfrau Region", "少女峰地区"],
  ["oeschinen", "Oeschinensee", "Kandersteg", "坎德施泰格"],
  ["alpstein", "Schäfler → Altenalptürm", "Alpstein", "阿尔普施泰因"],
  ["seceda", "Seceda", "Dolomites", "多洛米蒂"],
] as const;

export function MountainGallery({ language }: { language: "en" | "zh" }) {
  const modal = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const en = language === "en";
  const step = (delta: number) => setSelected(i => ((i ?? 0) + delta + frames.length) % frames.length);
  const frame = frames[selected ?? 0];
  return (
    <div className="mountain-gallery" id="mountains">
      <div className="alpine-album-heading"><span>{en ? "On foot / Switzerland & Italy" : "徒步手记 / 瑞士与意大利"}</span><span>01 — 04</span></div>
      <div className="mountain-prints">
        {frames.map(([name, place, region, regionZh], i) => (
          <div key={name}>
            <EditorialPhoto name={name} language={language} sizes={i === 1 ? "(max-width: 960px) 90vw, 33vw" : i === 3 ? "(max-width: 960px) 70vw, 21vw" : "(max-width: 960px) 44vw, 21vw"} caption={`${place} · ${en ? region : regionZh}`} />
            <button aria-label={`${en ? "Enlarge" : "放大"} ${place}`} onClick={() => { setSelected(i); modal.current?.showModal(); }}>↗</button>
          </div>
        ))}
      </div>
      <dialog ref={modal} aria-label={en ? "Mountain photographs" : "山间影像"} onClose={() => setSelected(null)}
        onKeyDown={event => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}>
        {selected !== null && <>
          <Image unoptimized width={1440} height={2200} src={`/photos/${frame[0]}-1440.webp`} alt={frame[1]} />
          <div><button aria-label={en ? "Previous" : "上一张"} onClick={() => step(-1)}>←</button>
            <span aria-live="polite">{frame[1]}</span>
            <button aria-label={en ? "Next" : "下一张"} onClick={() => step(1)}>→</button>
            <button aria-label={en ? "Close" : "关闭"} onClick={() => modal.current?.close()}>×</button>
          </div>
        </>}
      </dialog>
    </div>
  );
}
