# Dr. Vijay Kumar, Hajipur — SEO Implementation Pack (Summary)

**Date:** 1 January 2027
**Client:** Dr. Vijay Kumar (Kumar Clinic), Hajipur — Client A/B se bilkul alag
**Maksad:** Zip extract karo, is pack se poori website implement karo. Saare page ka content, metadata, schema, GMB checklist aur developer prompt ek jagah hai.

## Pakke tathya (live verify, 1 Jan 2027)
- Google profile naam: **Dr Vijay Kumar (Kumar Clinic)**, SDO Road, Opposite Veterinary Hospital, Hajipur, Bihar 844101
- Rating **4.4 star, 40 reviews**; samay **Mon–Sat 10 AM–6 PM, Sunday band**
- Website number **+91 91355 34991** — pack me har jagah yahi primary number hai (NAP consistency)
- GMB par abhi purana number 099347 04967 dikh raha hai; user ne number update daala hai, abhi live nahi hua

## Zaroori saaf baat — Google/GMB aur schema
**Schema ya website badalne se Google GMB khud nahi badalta.** GMB ka number/naam/timing sirf profile owner ke Google account se badalta hai aur Google use approve karta hai. Website aur schema me wahi number rakhna ek **consistency signal** hai — Google dono jagah ek jaisi jaankari dekhkar bharosa karta hai, lekin GMB update owner ko khud karwana hoga. Isi liye pack me `gmb/gmb-update-checklist.md` alag se hai.

## Pack me kya-kya hai
| File/Folder | Kya hai |
|---|---|
| `00-README-SUMMARY.md` | Ye summary, keypoints, implement order, HOLD list |
| `01-IMPLEMENTATION-PROMPT.txt` | Developer/AI ko dene wala copy-ready prompt, saare SEO rules + verification checklist |
| `pages/` | 13 page ka poora content (title, meta, H1, body, FAQ, internal links, CTA, target keywords) |
| `metadata/metadata-all-pages.csv` | Har page ka title, description, canonical, OG tags, robots |
| `schema/` | JSON-LD: MedicalClinic/Physician, WebSite, har page ke FAQPage + BreadcrumbList + MedicalWebPage |
| `gmb/gmb-update-checklist.md` | GMB me kya-kya ek jaisa karna hai |
| `keywords-100-booking-commercial.csv` | 100 keyword, 9 cluster, target page, priority |

## 13 Pages
1. `/` Homepage — physician in hajipur
2. `/best-physician-in-hajipur`
3. `/general-physician-hajipur`
4. `/book-appointment`
5. `/diabetes-doctor-hajipur`
6. `/heart-bp-doctor-hajipur`
7. `/chest-doctor-hajipur`
8. `/thyroid-doctor-hajipur`
9. `/fever-health-checkup-hajipur`
10. `/about-dr-vijay-kumar`
11. `/contact`
12. `/fees-and-timing`
13. `/faq`

## Implement kis order me karein (Keypoints)
1. **Pehle custom domain** lo (vercel.app par pages mat banao). Domain confirm hote hi pack me har jagah `[CONFIRM: custom domain...]` ki jagah asal domain lagao — canonical, schema, sitemap sab me.
2. **HOLD placeholders bharo** (neeche list) — fees, degree, registration confirm hue bina page live mat karo.
3. Homepage + money pages pehle: general physician, diabetes, heart/BP, book-appointment. Phir chest, thyroid, fever, about, contact, fees, FAQ.
4. Har page: ek H1, title/meta metadata CSV se, canonical, internal links page file ke hisaab se, call/WhatsApp CTA upar-neeche, mobile par sticky call button.
5. Schema lagao: homepage par MedicalClinic/Physician + WebSite, har page par uska FAQPage + BreadcrumbList + MedicalWebPage. Lagane ke baad Google Rich Results Test se validate karo.
6. Sitemap me saare 13 URL, robots.txt sahi, purane vercel URL se naye domain par 301 redirect.
7. GMB checklist se profile ek jaisa karo (number update approve hone ka intezaar karo).
8. Search Console me naya domain jodo, sitemap submit karo, har hafte cluster-wise position dekho.

## HOLD placeholders — confirm hue bina publish nahi
Pack me jahan `[CONFIRM: ...]` hai, wahan asal jaankari bharni hai, invent bilkul nahi:
- Custom domain naam
- Consultation fees, follow-up fees/policy, ECG charges
- Degree, medical council registration number, RCP UK certification ka exact naam
- Experience kitne saal
- Lunch break, online consultation hota hai ya nahi, home visit, bacchon ka ilaaj
- ECG/PFT clinic me hota hai ya nahi
- Payment tareeke (cash/UPI/card), parking
- Geo coordinates (schema me abhi nahi dale — GMB pin se confirm karke dalna)

## Medical aur ranking niyam
- Ilaaj ki guarantee, "sabse best" ka pakka daava, fake review/rating — bilkul nahi. "Best physician" keyword page par hai lekin copy me daava nahi, sahi doctor chunne ke sanket hain.
- Emergency (chest pain) par honest copy: hospital jayein, 24x7 ka daava nahi.
- Ranking position/date ki guarantee nahi hai. Ye white-hat clustering hai; asar aane me hafte lagte hain.
- aggregateRating schema me asal 4.4/40 hai (GBP se, 1 Jan 2027). Rating/review badle to schema update karna, warna hata dena.
