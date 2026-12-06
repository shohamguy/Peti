import { useState } from "react";
import { kmText, locate, mapsUrl, nearby, telUrl, type Place } from "../lib/places";
import { Icon } from "./Icons";

type State = { s: "idle" } | { s: "loading" } | { s: "error"; msg: string } | { s: "done"; list: Place[] };

const MSG: Record<string, string> = {
  denied: "אין הרשאת מיקום. אפשר לאשר מיקום בהגדרות הדפדפן ולנסות שוב.",
  unavailable: "לא הצלחנו לאתר את המיקום. כדאי לנסות שוב בעוד רגע.",
  nogeo: "הדפדפן הזה לא תומך באיתור מיקום.",
};

/** A list of nearby places from OSM; asks for location only when the user taps. */
export default function Nearby({
  filters,
  cta,
  empty,
}: {
  filters: { f: string; r: number; kind: string }[];
  cta: string;
  empty: string;
}) {
  const [st, setSt] = useState<State>({ s: "idle" });
  const run = async () => {
    setSt({ s: "loading" });
    try {
      const c = await locate();
      setSt({ s: "done", list: (await nearby(c.latitude, c.longitude, filters)).slice(0, 15) });
    } catch (e) {
      const k = (e as Error).message;
      setSt({ s: "error", msg: MSG[k] ?? "השירות לא זמין כרגע. כדאי לנסות שוב בעוד רגע." });
    }
  };

  if (st.s === "idle" || st.s === "error")
    return (
      <div className="card nearby-start">
        {st.s === "error" && <p className="muted" role="alert">{st.msg}</p>}
        <button type="button" className="btn btn-primary block" onClick={() => void run()}>
          <Icon name="pin" size={20} /> {cta}
        </button>
        <p className="fine">המיקום משמש רק לחיפוש ולא נשמר. הנתונים מ־OpenStreetMap.</p>
      </div>
    );
  if (st.s === "loading")
    return (
      <div className="card nearby-start" aria-busy="true">
        <p className="muted">מחפשים בסביבה…</p>
      </div>
    );
  if (!st.list.length)
    return (
      <div className="card nearby-start">
        <p className="muted">{empty}</p>
        <button type="button" className="btn btn-ghost block" onClick={() => void run()}>
          לחפש שוב
        </button>
      </div>
    );
  return (
    <ul className="card list nearby-list">
      {st.list.map((p) => (
        <li key={p.id} className="place-row">
          <div className="place-text">
            <strong>{p.name}</strong>
            <small>
              {p.kind} · {kmText(p.km)}
              {p.hours ? ` · ${p.hours}` : ""}
            </small>
          </div>
          {p.phone && (
            <a className="icon-round" href={telUrl(p.phone)} aria-label={`להתקשר אל ${p.name}`}>
              <Icon name="phone" size={18} />
            </a>
          )}
          <a className="icon-round" href={mapsUrl(p)} target="_blank" rel="noopener noreferrer" aria-label={`ניווט אל ${p.name}`}>
            <Icon name="map" size={18} />
          </a>
        </li>
      ))}
    </ul>
  );
}
