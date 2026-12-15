# GH-300 Çalışma Kitabı

GitHub Copilot sertifikası (GH-300) için mobil uyumlu, offline çalışan interaktif çalışma kitabı.

https://s1rat-dt.github.io/gh300-calisma-kitabi/

## Sesli okuma

Bölüm sesleri `audio/` klasöründe, Edge `en-US-EmmaMultilingualNeural` sesiyle önceden üretilir. İçerik değişince yeniden üretmek için:

```sh
pip install edge-tts
node tools/gen-audio.mjs   # yalnızca metni değişen bölümleri yeniden üretir
```
