import { gFor } from "../lib/data";
import { levelInfo } from "../lib/gamify";
import { go } from "../lib/nav";
import { useActiveDog } from "../lib/store";
import { useUI } from "../lib/ui";
import { Icon } from "./Icons";
import ProgressRing from "./ProgressRing";

/** Header for inner pages: back to the hub (right, RTL), page title + whose page it is, level ring. */
export default function TopBar({ title }: { title: string }) {
  const dog = useActiveDog();
  const openSheet = useUI((s) => s.openSheet);
  if (!dog) return null;
  const lvl = levelInfo(dog.xp);
  const g = gFor(dog.sex);
  return (
    <header className="topbar">
      <button type="button" className="icon-round back-btn" onClick={() => go("hub")} aria-label="חזרה למסך הבית">
        <Icon name="back" size={20} />
      </button>
      <div className="topbar-text">
        <h1 className="topbar-title">{title}</h1>
        <small>{g("של", "של")} {dog.name}</small>
      </div>
      <button type="button" className="level-btn" onClick={() => openSheet("badges")} aria-label={`רמה ${lvl.level}: ${lvl.title}. הישגים`}>
        <ProgressRing value={lvl.pct} size={40} stroke={4}>
          <span className="level-num">{lvl.level}</span>
        </ProgressRing>
      </button>
    </header>
  );
}
