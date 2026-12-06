import Nearby from "../components/Nearby";
import TopBar from "../components/TopBar";
import { useActiveDog } from "../lib/store";

const FILTERS = [
  { f: '["leisure"="dog_park"]', r: 6000, kind: "גינת כלבים" },
  { f: '["leisure"="park"]', r: 1500, kind: "פארק" },
];

export default function Outings() {
  const dog = useActiveDog()!;
  return (
    <>
      <TopBar title="לאן יוצאים?" />
      <section className="stack">
        <p className="lead">גינות כלבים ופארקים קרובים לטיול הבא עם {dog.name}.</p>
        <Nearby filters={FILTERS} cta="לחפש גינות לידי" empty="לא מצאנו גינות כלבים בסביבה." />
      </section>
    </>
  );
}
