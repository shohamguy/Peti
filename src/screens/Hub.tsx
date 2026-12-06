import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Icon, type IconName } from "../components/Icons";
import Mascot from "../components/Mascot";
import ProgressRing from "../components/ProgressRing";
import { kgFmt } from "../components/WeightChart";
import { ageText, dayKey, daysBetween } from "../lib/dates";
import { LOG_TYPES } from "../lib/data";
import { doneKey, levelInfo } from "../lib/gamify";
import { go, type Route } from "../lib/nav";
import { useActiveDog, useApp } from "../lib/store";
import type { LogType } from "../lib/types";
import { useNow, useUI } from "../lib/ui";
import { quickLog } from "./Home";

type Area = "day" | "weight" | "health" | "school" | "vet" | "out";
interface Bubble {
  area: Area;
  route: Route;
  icon: IconName;
  title: string;
  hint: string;
  alert?: boolean;
}

/** Bubbles sit on an ellipse around the dog, clockwise from the top (Figma: angles -90…210, rx 136, ry 210). */
const ANGLES = [-90, -30, 30, 90, 150, 210];
const QUICK: LogType[] = ["meal", "walk", "pee", "poop"];

function inDays(n: number) {
  if (n < 0) return n === -1 ? "באיחור של יום" : `באיחור של ${-n} ימים`;
  if (n === 0) return "היום";
  if (n === 1) return "מחר";
  return `בעוד ${n} ימים`;
}

export default function Hub() {
  const dog = useActiveDog()!;
  const taskDone = useApp((s) => s.taskDone);
  const weights = useApp((s) => s.weights);
  const tricks = useApp((s) => s.tricks);
  const health = useApp((s) => s.health);
  const openSheet = useUI((s) => s.openSheet);
  const now = useNow();
  const day = dayKey(now);
  const [quick, setQuick] = useState(false);

  const done = taskDone[doneKey(dog.id, day)] ?? {};
  const doneCount = dog.routine.filter((t) => t.id in done).length;

  const ws = weights.filter((w) => w.dogId === dog.id).sort((a, b) => a.date.localeCompare(b.date));
  const last = ws[ws.length - 1];
  const prev = ws[ws.length - 2];
  const delta = last && prev ? last.kg - prev.kg : 0;

  const next = health
    .filter((h) => h.dogId === dog.id && h.due)
    .sort((a, b) => a.due!.localeCompare(b.due!))[0];
  const nextIn = next ? daysBetween(day, next.due!) : null;

  const mine = tricks.filter((t) => t.dogId === dog.id);
  const mastered = mine.filter((t) => t.level === 3).length;
  const learning = mine.find((t) => t.level > 0 && t.level < 3);

  const bubbles: Bubble[] = [
    { area: "day", route: "today", icon: "sun", title: `היום של ${dog.name}`, hint: dog.routine.length ? `${doneCount} מתוך ${dog.routine.length} משימות` : "סדר יום" },
    {
      area: "weight",
      route: "growth",
      icon: "scale",
      title: "על המשקל",
      hint: last ? `${kgFmt(last.kg)} ק״ג${delta ? ` · ${delta > 0 ? "עלייה" : "ירידה"}` : ""}` : "שקילה ראשונה",
    },
    {
      area: "health",
      route: "health",
      icon: "health",
      title: "תיק רפואי",
      hint: nextIn !== null ? (nextIn < 0 ? inDays(nextIn) : `הטיפול הבא ${inDays(nextIn)}`) : "הכול מעודכן",
      alert: nextIn !== null && nextIn < 0,
    },
    { area: "vet", route: "vet", icon: "pin", title: "רופא בשכונה", hint: dog.clinic || "מרפאות קרובות" },
    { area: "out", route: "out", icon: "compass", title: "לאן יוצאים?", hint: "גינות כלבים קרובות" },
    {
      area: "school",
      route: "tricks",
      icon: "school",
      title: "בית הספר",
      hint: learning ? `לומדים: ${learning.name}` : mine.length ? `${mastered} מתוך ${mine.length} טריקים` : "טריק ראשון",
    },
  ];

  const lvl = levelInfo(dog.xp);
  const dateText = now.toLocaleDateString("he-IL", { weekday: "long", day: "numeric", month: "long" });
  const sub = [dog.breed, dog.birth ? ageText(dog.birth) : ""].filter(Boolean).join(" · ");

  return (
    <div className="hub">
      <header className="hub-head">
        <button type="button" className="hub-who" onClick={() => openSheet("dog")} aria-label={`הפרופיל של ${dog.name} והגדרות`}>
          <span className="hub-date">{dateText}</span>
          <span className="hub-name">{dog.name}</span>
          {sub && <span className="hub-sub">{sub}</span>}
        </button>
        <button type="button" className="level-btn" onClick={() => openSheet("badges")} aria-label={`רמה ${lvl.level}: ${lvl.title}. הישגים`}>
          <ProgressRing value={lvl.pct} size={44} stroke={4}>
            <span className="level-num">{lvl.level}</span>
          </ProgressRing>
        </button>
      </header>

      <div className="orbit-wrap">
      <div className="orbit">
        <div className="orbit-glow" aria-hidden="true" />
        <div className="orbit-ring" aria-hidden="true" />
        <div className="orbit-dog">
          <Mascot peti coat="golden" pattern="patch" mood="happy" size={150} interactive label={`ליטוף את ${dog.name}`} />
        </div>
        {bubbles.map((b, i) => {
          const a = (ANGLES[i] * Math.PI) / 180;
          const x = 50 + Math.cos(a) * 35;
          const y = 50 + Math.sin(a) * 37.5;
          return (
            <motion.button
              key={b.area}
              type="button"
              className={`orb area-${b.area}`}
              style={{ left: `${x}%`, top: `${y}%` }}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.05 * i, type: "spring", stiffness: 380, damping: 26 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => go(b.route)}
            >
              <span className="orb-icon">
                <Icon name={b.icon} size={22} />
                {b.alert && <span className="orb-dot" aria-label="דורש תשומת לב" />}
              </span>
              <span className="orb-title">{b.title}</span>
              <span className="orb-hint">{b.hint}</span>
            </motion.button>
          );
        })}
      </div>
      </div>

      <div className="hub-cta">
        <AnimatePresence>
          {quick && (
            <motion.div
              className="quick-row"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.16 }}
            >
              {QUICK.map((t) => (
                <button
                  key={t}
                  type="button"
                  className="quick-chip"
                  onClick={() => {
                    quickLog(t);
                    setQuick(false);
                  }}
                >
                  <span aria-hidden="true">{LOG_TYPES[t].emoji}</span> {LOG_TYPES[t].label}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
        <button type="button" className="btn btn-primary cta-pill" aria-expanded={quick} onClick={() => setQuick((q) => !q)}>
          <Icon name={quick ? "close" : "plus"} size={20} /> רישום מהיר
        </button>
      </div>
    </div>
  );
}
