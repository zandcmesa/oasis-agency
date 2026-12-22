// Renders public/og.png (1200x630) from an HTML card with headless Chrome. Run: node scripts/og-image.mjs
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const chrome = process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const font = (f) => `file://${join(root, "app/fonts", f)}`;

const html = `<!doctype html>
<html><head><meta charset="utf-8"><style>
@font-face { font-family: "Inter Tight"; src: url("${font("inter-tight-latin-variable.woff2")}") format("woff2"); font-weight: 400 700; }
@font-face { font-family: "Hermione"; src: url("${font("hermione.woff2")}") format("woff2"); font-weight: 400; }
* { box-sizing: border-box; margin: 0; }
html, body { width: 1200px; height: 630px; overflow: hidden; }
body { background: #F6F1EA; color: #0E141B; font-family: "Inter Tight", sans-serif; -webkit-font-smoothing: antialiased; }
.card { position: absolute; inset: 0; padding: 64px 80px 56px; display: flex; flex-direction: column; }
.eyebrow { display: flex; align-items: center; gap: 14px; font-size: 18px; font-weight: 500; letter-spacing: 0.12em; text-transform: uppercase; }
.dot { width: 10px; height: 10px; border-radius: 999px; background: #DB8A12; }
h1 { margin-top: 56px; font-size: 88px; line-height: 0.98; letter-spacing: -0.03em; font-weight: 600; max-width: 980px; text-wrap: balance; }
.foot { margin-top: auto; padding-top: 28px; border-top: 1px solid rgb(14 20 27 / 0.12); display: flex; align-items: flex-end; justify-content: space-between; }
.mark { font-family: "Hermione", serif; font-size: 64px; line-height: 0.8; }
.url { font-size: 20px; color: rgb(14 20 27 / 0.64); }
</style></head>
<body><div class="card">
  <p class="eyebrow"><span class="dot"></span>Oasis Creative Studios</p>
  <h1>Be refreshing, when so much online feels the same.</h1>
  <div class="foot"><span class="mark">oasis</span><span class="url">oasisagency.is</span></div>
</div></body></html>`;

const dir = mkdtempSync(join(tmpdir(), "oasis-og-"));
const page = join(dir, "og.html");
writeFileSync(page, html);
const out = join(root, "public/og.png");
try {
  execFileSync(chrome, [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--force-device-scale-factor=1",
    "--window-size=1200,630",
    "--virtual-time-budget=3000",
    "--allow-file-access-from-files",
    `--screenshot=${out}`,
    `file://${page}`,
  ], { stdio: "inherit" });
} finally {
  rmSync(dir, { recursive: true, force: true });
}
console.log(`og image written: ${out}`);
