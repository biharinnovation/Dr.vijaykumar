# Schema Notes

- `medicalclinic-physician.jsonld` — homepage par lagao. Naam, pata, telephone +919135534991, openingHours Mon–Sat 10:00–18:00, aggregateRating 4.4/40 (asal GBP rating, 1 Jan 2027; badle to update karo warna hata do).
- `website.jsonld` — homepage par lagao.
- `faq/faq-<page>.jsonld` — har page par usi page ka FAQ schema. Page par dikhne wale FAQ se word-to-word match hona chahiye.
- `breadcrumb-<page>.jsonld`, `medicalwebpage-<page>.jsonld` — har page par.
- Domain confirm hote hi har file me `[CONFIRM: custom domain...]` ki jagah asal domain lagao.
- Geo coordinates abhi nahi hain — GMB pin se confirm karke MedicalClinic schema me jodo, andaze se nahi.
- Fees/price schema me tabhi jodo jab fees confirm ho.
- Saari JSON-LD files JSON parse se validate ki gayi hain (pack banate samay). Lagane ke baad Google Rich Results Test se bhi validate karo.
- Yaad rakho: schema se GMB khud nahi badalta; GMB owner ko khud update karna hoga.
