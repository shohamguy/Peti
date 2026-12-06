import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { useEffect } from "react";
import FxLayer from "./components/FxLayer";
import { Paw } from "./components/Icons";
import Mascot from "./components/Mascot";
import { boot } from "./lib/boot";
import { go, useRoute } from "./lib/nav";
import { IS_ARTIFACT } from "./lib/persist";
import { useActiveDog, useApp } from "./lib/store";
import { useUI } from "./lib/ui";
import BadgesSheet from "./screens/BadgesSheet";
import DogSheet from "./screens/DogSheet";
import Growth from "./screens/Growth";
import Health from "./screens/Health";
import Home from "./screens/Home";
import Hub from "./screens/Hub";
import Journal from "./screens/Journal";
import Onboarding from "./screens/Onboarding";
import Outings from "./screens/Outings";
import Tricks from "./screens/Tricks";
import Vet from "./screens/Vet";

function Splash() {
  return (
    <div className="splash" aria-busy="true" aria-label="טוען">
      <div className="splash-logo">
        <Paw size={28} /> Peti
      </div>
      <Mascot peti coat="golden" pattern="patch" mood="happy" size={150} />
      <div className="splash-dots" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}

function LoadError() {
  return (
    <div className="splash">
      <Mascot peti coat="golden" pattern="patch" mood="bored" size={150} />
      <h1 className="ob-title">לא הצלחנו להגיע לנתונים השמורים</h1>
      <p className="ob-sub">כנראה בעיית חיבור. הנתונים שלכם לא נמחקו.</p>
      <div className="ob-actions">
        <button type="button" className="btn btn-primary block" onClick={() => void boot()}>
          לנסות שוב
        </button>
        <button type="button" className="btn btn-ghost block" onClick={() => void boot(true)}>
          להמשיך בלי סנכרון (שמירה בדפדפן הזה)
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const ready = useApp((s) => s.ready);
  const loadError = useApp((s) => s.loadError);
  const hasDogs = useApp((s) => s.dogs.length > 0);
  const theme = useApp((s) => s.theme);
  const dog = useActiveDog();
  const { sheet, openSheet, onboarding, endOnboarding } = useUI();
  const tab = useRoute();

  useEffect(() => {
    if (IS_ARTIFACT) return;
    const el = document.documentElement;
    if (theme === "auto") el.removeAttribute("data-theme");
    else el.setAttribute("data-theme", theme);
  }, [theme]);

  let body;
  if (loadError) body = <LoadError />;
  else if (!ready) body = <Splash />;
  else if (!hasDogs || onboarding)
    body = (
      <Onboarding
        mode={hasDogs ? "add" : "first"}
        onDone={() => {
          endOnboarding();
          go("hub");
        }}
      />
    );
  else {
    const screens = {
      hub: <Hub />,
      today: <Home go={go} />,
      journal: <Journal />,
      growth: <Growth />,
      health: <Health />,
      tricks: <Tricks />,
      vet: <Vet />,
      out: <Outings />,
    };
    const screen = screens[tab];
    body = (
      <>
        <AnimatePresence mode="wait" initial={false}>
          <motion.main
            key={tab + (dog?.id ?? "")}
            className={tab === "hub" ? "main main-hub" : "main"}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            {screen}
          </motion.main>
        </AnimatePresence>
        <DogSheet open={sheet === "dog"} onClose={() => openSheet(null)} />
        <BadgesSheet open={sheet === "badges"} onClose={() => openSheet(null)} />
      </>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="app">{body}</div>
      <FxLayer />
    </MotionConfig>
  );
}
