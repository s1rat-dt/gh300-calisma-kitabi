// Bölüm sesli özetlerini üretir: node tools/gen-audio.mjs  (gerekli: pip install edge-tts)
// Kaynak metin narration.js. Yalnızca metni değişen bölümler yeniden üretilir (audio/index.js içindeki hash ile).
import fs from "fs"; import crypto from "crypto"; import { execFileSync } from "child_process";
globalThis.window = {};
await import("../content.js"); await import("../content-plus.js"); await import("../narration.js");
const B = window.BOOK, VOICE = "tr-TR-EmelNeural";
const EDGE = process.env.EDGE_TTS || "edge-tts";
// Türkçe sesin marka adlarını doğru okuması için yalnızca seste kullanılan okunuşlar
const SAY = [["Visual Studio Code", "Vijual Studyo Kod"], ["Visual Studio", "Vijual Studyo"], ["Copilot", "Kopaylıt"], ["GitHub", "Githab"],
  ["Microsoft", "Maykrosoft"], ["JetBrains", "Cetbreyns"], ["Xcode", "Ekskod"], ["Eclipse", "İklips"], ["JavaScript", "Cavaskript"],
  ["Python", "Paytın"], ["Java", "Cava"], ["Node", "Nod"], ["Escape", "İskeyp"], ["F, R, P, I, T, A", "Ef, Ar, Pi, Ay, Ti, Ey"]];
const spoken = (t) => SAY.reduce((s, [a, b]) => s.split(a).join(b), t);
const idxFile = "audio/index.js";
const old = fs.existsSync(idxFile) ? JSON.parse(fs.readFileSync(idxFile, "utf8").replace(/^window.AUDIO_IDX = |;\s*$/g, "")) : {};
const idx = {};
for (const c of B.chapters) {
  const text = spoken(B.narration[c.id]), file = `audio/${c.id}.mp3`;
  const hash = crypto.createHash("sha1").update(VOICE + text).digest("hex").slice(0, 10);
  if (old[c.id] !== hash || !fs.existsSync(file)) {
    execFileSync(EDGE, ["-v", VOICE, "-t", text, "--write-media", file], { stdio: "ignore" });
    console.log("üretildi", c.id, text.length);
  }
  idx[c.id] = hash;
}
fs.writeFileSync(idxFile, "window.AUDIO_IDX = " + JSON.stringify(idx) + ";\n");
