// Bölüm seslerini üretir: node tools/gen-audio.mjs  (gerekli: pip install edge-tts)
// Sadece metni değişen bölümler yeniden üretilir (audio/index.js içindeki hash ile).
import fs from "fs"; import crypto from "crypto"; import { execFileSync } from "child_process";
globalThis.window = {};
await import("../content.js"); await import("../content-plus.js");
const B = window.BOOK, VOICE = "en-US-EmmaMultilingualNeural";
const EDGE = process.env.EDGE_TTS || "edge-tts";
const ent = { amp: "&", lt: "<", gt: ">", quot: '"', nbsp: " ", rarr: "→", "#39": "'" };
const toText = (h) => h.replace(/<\/(td|th)>/g, ", ").replace(/<\/(tr|li|p|h\d|div)>|<br\s*\/?>/g, ". ")
  .replace(/<[^>]+>/g, " ").replace(/&(\w+|#\d+);/g, (m, e) => ent[e] ?? m)
  .replace(/\s+/g, " ").replace(/\s+([.,])/g, "$1").replace(/([.,]\s*){2,}/g, ". ").trim();
const idxFile = "audio/index.js";
const old = fs.existsSync(idxFile) ? JSON.parse(fs.readFileSync(idxFile, "utf8").replace(/^window.AUDIO_IDX = |;\s*$/g, "")) : {};
const idx = {};
for (const c of B.chapters) c.sections.forEach((s, i) => {
  const text = s.h + ". " + toText(s.body), id = `${c.id}-${i}`;
  const hash = crypto.createHash("sha1").update(VOICE + text).digest("hex").slice(0, 10);
  const file = `audio/${id}.mp3`;
  if (old[id] !== hash || !fs.existsSync(file)) {
    execFileSync(EDGE, ["-v", VOICE, "-t", text, "--write-media", file], { stdio: "ignore" });
    console.log("üretildi", id, text.length);
  }
  idx[id] = hash;
});
fs.writeFileSync(idxFile, "window.AUDIO_IDX = " + JSON.stringify(idx) + ";\n");
