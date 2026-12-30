import fs from "node:fs";
import path from "node:path";
import { renderMedia, selectComposition, ensureBrowser } from "@remotion/renderer";

const plan = JSON.parse(fs.readFileSync("plan.json", "utf-8"));
const tanda = plan.tandas[Number(process.argv[2])];
if (!tanda) { console.error(`no existe la tanda ${process.argv[2]}`); process.exit(1); }
const seg = (t) => ((Date.now() - t) / 1000).toFixed(0);
let t = Date.now();
await ensureBrowser();
const serveUrl = path.resolve("paquete");
const inputProps = { audio: false };
const composiciones = new Map();
for (const id of new Set(tanda.map((tr) => tr.comp))) composiciones.set(id, await selectComposition({ serveUrl, id, inputProps }));
console.log(`preparado en ${seg(t)} s`);
let fallos = 0;
fs.mkdirSync("tmp", { recursive: true });
for (const tr of tanda) {
  t = Date.now();
  const tmp = `tmp/${tr.file}`;
  let hecho = false;
  for (const concurrency of (tr.uno ? [1] : [2, 1])) { // si un plano pesado tumba el navegador, se repite con un solo proceso
    try {
      await renderMedia({ serveUrl, composition: composiciones.get(tr.comp), inputProps, concurrency, scale: plan.scale, timeoutInMilliseconds: 180000,
        logLevel: "error", codec: "h264", crf: plan.crf, muted: true, frameRange: [tr.a, tr.b], outputLocation: tmp });
      hecho = true;
      break;
    } catch (e) { console.log(`${tr.comp} ${tr.id} falló con ${concurrency} proceso(s): ${String(e.message).slice(0, 200)}`); }
  }
  if (!hecho) { fallos++; continue; } // los demás planos se aprovechan
  fs.mkdirSync(`salida/${tr.comp}`, { recursive: true });
  fs.renameSync(tmp, `salida/${tr.comp}/${tr.file}`);
  console.log(`${tr.comp} ${tr.id} hecho (${seg(t)} s, ${tr.b - tr.a + 1} fotogramas)`);
}
process.exit(fallos ? 1 : 0);
