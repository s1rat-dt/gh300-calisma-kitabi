# GH-300 Çalışma Kitabı

GitHub Copilot sertifikası (GH-300) için mobil uyumlu, offline çalışan interaktif çalışma kitabı.

https://s1rat-dt.github.io/gh300-calisma-kitabi/

## Sesli özet

Her bölüm için Türkçe, kavramları Türkçeleştirilmiş bir sesli özet var. Metinler `narration.js` dosyasında, sesler `audio/` klasöründe ve Edge `tr-TR-EmelNeural` sesiyle önceden üretilir. Metni değiştirince:

```sh
pip install edge-tts
node tools/gen-audio.mjs   # yalnızca metni değişen bölümleri yeniden üretir
```
