import { Icon } from "../components/Icons";
import Nearby from "../components/Nearby";
import TopBar from "../components/TopBar";
import { go } from "../lib/nav";
import { telUrl } from "../lib/places";
import { useActiveDog } from "../lib/store";

const FILTERS = [{ f: '["amenity"="veterinary"]', r: 8000, kind: "מרפאה וטרינרית" }];

export default function Vet() {
  const dog = useActiveDog()!;
  return (
    <>
      <TopBar title="רופא בשכונה" />
      <section className="stack">
        <h2 className="section-label">הווטרינר שלנו</h2>
        {dog.clinic || dog.vetPhone ? (
          <div className="card place-row my-vet">
            <div className="place-text">
              <strong>{dog.clinic || "הווטרינר של " + dog.name}</strong>
              {dog.vetPhone && <small dir="ltr">{dog.vetPhone}</small>}
            </div>
            {dog.vetPhone && (
              <a className="icon-round accent" href={telUrl(dog.vetPhone)} aria-label="להתקשר לווטרינר">
                <Icon name="phone" size={18} />
              </a>
            )}
          </div>
        ) : (
          <button type="button" className="card add-row" onClick={() => go("health")}>
            <Icon name="plus" size={18} /> להוסיף את פרטי הווטרינר בתיק הרפואי
          </button>
        )}
        <h2 className="section-label">מרפאות קרובות</h2>
        <Nearby filters={FILTERS} cta="לחפש מרפאות לידי" empty="לא מצאנו מרפאות וטרינריות ברדיוס 8 ק״מ." />
        <p className="fine">במצב חירום כדאי להתקשר לפני שמגיעים, כדי לוודא שהמרפאה פתוחה.</p>
      </section>
    </>
  );
}
