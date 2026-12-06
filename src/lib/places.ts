/** Nearby places from OpenStreetMap (Overpass API, free, no key). */
export interface Place {
  id: string;
  name: string;
  lat: number;
  lon: number;
  km: number;
  phone?: string;
  hours?: string;
  kind: string;
}

export function locate(): Promise<GeolocationPosition["coords"]> {
  return new Promise((res, rej) => {
    if (!("geolocation" in navigator)) return rej(new Error("nogeo"));
    navigator.geolocation.getCurrentPosition(
      (p) => res(p.coords),
      (e) => rej(new Error(e.code === 1 ? "denied" : "unavailable")),
      { enableHighAccuracy: false, timeout: 12_000, maximumAge: 300_000 },
    );
  });
}

function distKm(a: number, b: number, c: number, d: number) {
  const r = (x: number) => (x * Math.PI) / 180;
  const h = Math.sin(r(c - a) / 2) ** 2 + Math.cos(r(a)) * Math.cos(r(c)) * Math.sin(r(d - b) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}

interface OsmEl {
  type: string;
  id: number;
  lat?: number;
  lon?: number;
  center?: { lat: number; lon: number };
  tags?: Record<string, string>;
}

/** filters: Overpass tag filters like `["amenity"="veterinary"]`, each with its own radius in metres. */
export async function nearby(lat: number, lon: number, filters: { f: string; r: number; kind: string }[]): Promise<Place[]> {
  const q = `[out:json][timeout:20];(${filters.map(({ f, r }) => `nwr${f}(around:${r},${lat},${lon});`).join("")});out center tags 60;`;
  const res = await fetch("https://overpass-api.de/api/interpreter", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: "data=" + encodeURIComponent(q),
  });
  if (!res.ok) throw new Error("overpass " + res.status);
  const json = (await res.json()) as { elements: OsmEl[] };
  const out: Place[] = [];
  for (const el of json.elements) {
    const p = el.center ?? (el.lat != null ? { lat: el.lat, lon: el.lon! } : null);
    if (!p) continue;
    const t = el.tags ?? {};
    const kind = filters.find(({ f }) => {
      const m = f.match(/\["(.+?)"="(.+?)"\]/);
      return m && t[m[1]] === m[2];
    })?.kind;
    const name = t["name:he"] || t.name;
    if (!kind || (!name && kind !== "גינת כלבים")) continue;
    out.push({
      id: el.type + el.id,
      name: name || "גינת כלבים",
      lat: p.lat,
      lon: p.lon,
      km: distKm(lat, lon, p.lat, p.lon),
      phone: t.phone || t["contact:phone"],
      hours: t.opening_hours,
      kind,
    });
  }
  return out.sort((a, b) => a.km - b.km);
}

export const mapsUrl = (p: Place) => `https://www.google.com/maps/search/?api=1&query=${p.lat},${p.lon}`;
export const telUrl = (phone: string) => `tel:${phone.split(/[;,]/)[0].replace(/[^\d+]/g, "")}`;
export const kmText = (km: number) => (km < 1 ? `${Math.round(km * 1000 / 10) * 10} מ׳` : `${km.toLocaleString("he-IL", { maximumFractionDigits: 1 })} ק״מ`);
