# حزمة قسم القرآن — نور الإسلام

## اللي جوّاها
- `quran/mushaf/noor-mushaf-ux-v998.js` — بند ٧ (إخفاء الأسهم + التنقل بلمس الحواف) وبند ٤ (١٢ قارئ، الافتراضي المنشاوي).
- `quran/mushaf/noor-tafsir-v1000.js` — بند ٥ (٧ تفاسير، أجزاء ~٤٠ كيلو، كاش IndexedDB، skeleton، prefetch).
- `quran/mushaf/tafsir/` — بيانات التفاسير السبعة (ملف لكل سورة صغيرة، ومجلد لكل سورة كبيرة فيه `chunk-NN.json` + `index.json`).
- `quran/mushaf/fonts/` — خطوط النسخ وIBM Plex + ملفَّي الترخيص OFL.
- `quran/mushaf/checks.md` — جداول الفحص (السلامة، الأداء على 3G، النقط، الخطوط).
- `patch-15-mushaf-ux.py` و`patch-16-tafsir.py` — سكريبتات الحقن في `quran/mushaf/index.html` (idempotent، بتعمل نسخة احتياطية).

## التطبيق (من جذر المستودع)
```
python3 patch-15-mushaf-ux.py
python3 patch-16-tafsir.py
```
كل سكريبت بيلاقي الملفات جنبه وينسخها في مكانها ويحقن سطر `<script>` قبل `</body>` في صفحة المصحف. شغّلهم مرة واحدة، ولو شغّلتهم تاني مش بيكرروا.

## ملاحظة
`quran/mushaf/index.html` نفسه مش في الحزمة — السكريبتين هما اللي بيعدّلوه في المستودع، عشان ما يتمسحش أي حاجة موجودة فيه.
