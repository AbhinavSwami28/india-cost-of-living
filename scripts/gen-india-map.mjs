// Pre-computes India map paths + city marker points with the same projection
// the map used before (react-simple-maps: geoMercator, translate [w/2,h/2]).
// Output: src/components/shared/indiaMapGeo.json. Re-run only if the topo file or city coords change.
import { readFileSync, writeFileSync } from "node:fs";
import { geoMercator, geoPath } from "d3-geo";
import { feature } from "topojson-client";

const WIDTH = 550, HEIGHT = 580;
const CITY_MARKERS = JSON.parse(readFileSync("scripts/india-city-coords.json", "utf8"));

const topo = JSON.parse(readFileSync("public/india.topo.json", "utf8"));
const objectName = Object.keys(topo.objects)[0];
const fc = feature(topo, topo.objects[objectName]);

const proj = geoMercator()
  .translate([WIDTH / 2, HEIGHT / 2])
  .center([0, 23])
  .rotate([-83, 0, 0])
  .scale(850);
const path = geoPath().projection(proj);

// One decimal place: <0.05 SVG units at display size. Keeps the file near the old topo size.
const round1 = (d) => d.replace(/-?\d+\.\d+/g, (n) => String(Math.round(Number(n) * 10) / 10));
const paths = fc.features.map((f) => round1(path(f)));
const markers = {};
for (const [slug, coords] of Object.entries(CITY_MARKERS)) {
  const [x, y] = proj(coords);
  markers[slug] = [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
}
writeFileSync("src/components/shared/indiaMapGeo.json", JSON.stringify({ paths, markers }));
console.log("features", paths.length, "markers", Object.keys(markers).length);
