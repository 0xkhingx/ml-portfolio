/** Where the Sun is directly overhead at `date` (low-precision almanac formula, good to ~0.1°). */
export function subsolarPoint(date: Date) {
  const rad = Math.PI / 180;
  const n = date.getTime() / 86400000 + 2440587.5 - 2451545.0; // days since J2000
  const L = 280.46 + 0.9856474 * n;
  const g = (357.528 + 0.9856003 * n) * rad;
  const lambda = (L + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * rad;
  const eps = (23.439 - 0.0000004 * n) * rad;
  const lat = Math.asin(Math.sin(eps) * Math.sin(lambda)) / rad;
  const ra = Math.atan2(Math.cos(eps) * Math.sin(lambda), Math.cos(lambda)) / rad;
  const gmst = 18.697374558 + 24.06570982441908 * n; // hours
  const lon = ((((ra - gmst * 15) % 360) + 540) % 360) - 180;
  return { lat, lon };
}

/** Whether the point at lat/lon is in daylight given the subsolar point. */
export function isDay(lat: number, lon: number, sun: { lat: number; lon: number }) {
  const rad = Math.PI / 180;
  const cos =
    Math.sin(lat * rad) * Math.sin(sun.lat * rad) +
    Math.cos(lat * rad) * Math.cos(sun.lat * rad) * Math.cos((lon - sun.lon) * rad);
  return cos > 0;
}

/** Latitude of the day/night line at each longitude, for drawing the night side. */
export function terminator(sun: { lat: number; lon: number }, stepDeg = 3) {
  const rad = Math.PI / 180;
  const dec = Math.abs(sun.lat) < 0.01 ? 0.01 : sun.lat;
  const pts: [number, number][] = [];
  for (let lon = -180; lon <= 180; lon += stepDeg) {
    const lat = Math.atan(-Math.cos((lon - sun.lon) * rad) / Math.tan(dec * rad)) / rad;
    pts.push([lon, lat]);
  }
  return { pts, nightPole: dec > 0 ? -90 : 90 };
}
