# Energy — Solar field and project map

## Visual authority

เว็บนี้เป็น public showcase แบบ static สำหรับ Energy และใช้ visual world เฉพาะของ vertical นี้: night field / solar yellow / steel line

## First viewport

หน้าแรกเริ่มด้วย promise ที่อธิบายการตัดสินใจที่ช่วยได้ ต่อด้วย thesis, working artifact, buyer/offer/status signal และ CTA ไปยัง scope ที่มีจริง

## Signature artifact

ภาพตัวอย่างแนวคิด ไม่ได้ผลิตไฟฟ้าและไม่รับประกันความคุ้มทุน

Artifact ใช้ geometry ที่อธิบายภาษาของ vertical นี้และทำหน้าที่เป็น evidence loom: buyer → problem → offer → readiness

## Boundaries

สถานะ commercial คือ locked / P3; URL นี้เป็น showcase เท่านั้น ไม่ใช่หลักฐานว่ามีลูกค้า agency, ไม่รับข้อมูลลูกค้า, ไม่ใช่คำแนะนำ regulated และไม่เปลี่ยนงาน freelance/client เดิมให้เป็น agency traction

## Quality floor

ใช้ design floor 1.0.0 ตาม [ADR-0007](https://github.com/bookchaowalit/architecture-docs/blob/main/docs/architecture/decisions/ADR-0007-central-design-floor-and-tokens.md) (WCAG 2.2 AA): Noto Sans Thai/Noto Serif Thai, ข้อความไทยไม่ใช้ letter-spacing ติดลบ, line-height ของ body ไทย ≥ 1.6 และ heading ≥ 1.3, visible focus, skip link, target ≥ 24px, ไม่มี horizontal scroll ที่ 320/375/390/768/1440 และ reduced-motion ตรวจด้วย `design-floor.json` + `check.mjs` ส่วนแถวที่ต้องตรวจด้วยคนต้อง sign off ใน ux-review

Content policy ยังอยู่ที่นี่ ไม่ได้อยู่ใน floor: ห้ามเติม client claims, testimonials, pricing, credentials, lead form หรือ backend โดยไม่มี approval และ evidence

## Tokens

Vendored `app/design-floor/tokens.css` (header `css-vars` 1.0.0, แก้ไม่ได้) ค่าของ visual world นี้อยู่ใน `app/app-theme.css`:

| Token | ค่า | หมายเหตุ |
|---|---|---|
| `--color-bg` | `#121714` | พื้นหลัง (`--bg`) |
| `--color-surface` | `#1e281f` | panel (`--panel`) |
| `--color-fg` | `#f4f3e7` | ตัวอักษรหลัก (`--ink`) 16.25:1 บนพื้นหลัง |
| `--color-fg-muted` | `#b1b7a7` | ตัวอักษรรอง (`--muted`) 8.81:1 บนพื้นหลัง, 7.4:1 บน panel |
| `--color-accent` | `#f4c744` | สีเน้น (`--accent`) |
| `--color-accent-fg` | `#121714` | ตัวอักษรบนพื้นสีเน้น 11.31:1 (ยังไม่มีหน้าไหนใช้) |
| `--color-border` | `#3e493d` | เส้น (`--line`) |
| `--color-focus` | `#f4c744` | focus ring และเส้น 11.31:1 บนพื้นหลัง (เกณฑ์ ≥ 3:1) |
| `--font-sans` / `--font-serif` | Noto Sans Thai / Noto Serif Thai ผ่าน `next/font/local` | |
| `--font-mono` | SFMono / Consolas / Liberation Mono / monospace ของระบบ แล้วต่อด้วย Noto Sans Thai | ตัวไทยในป้าย mono ใช้ Noto เมื่อ monospace ของระบบไม่มีตัวไทย ซึ่งเป็นกรณีปกติ |

`--accent-text` `#f4c744` (สีเน้นเมื่อใช้เป็นตัวอักษร) 11.31:1 บนพื้นหลัง, 9.5:1 บน panel

Dark mode: ไม่มี (visual world นี้มีธีมเดียว) Waivers: ไม่มี

## Page structure

หน้าแรกเป็นผังโครงการพลังงานมองจากด้านบน (`app/page.tsx`, สไตล์ใน `app/structure.css`)

- Hero เต็มความกว้างบนตารางสำรวจ: วงโคจรและดวงอาทิตย์ของ artifact ขยายใหญ่ล้นขอบขวา, promise / thesis / CTA / caption อยู่ซ้าย
- แถบ legend: สำหรับใคร / เริ่มจาก / สถานะ พร้อมสัญลักษณ์ผัง
- ป้าย `01`: problem อยู่บนเส้นขอบฟ้าที่มีดวงอาทิตย์ครึ่งดวง
- `#offer`: 4 แปลง (PLOT A offer, B scope เป็นแผงเซลล์ 2×2, C สิ่งที่จะได้, D สิ่งที่เรายังไม่อ้าง; ป้ายเป็นเลขกำกับอย่างเดียว) วางรอบเส้น grid กลางและดวงอาทิตย์; จอแคบเป็นราวแนวตั้งด้านซ้าย
- `#flow`: แถบเต็มความกว้าง `PROJECT / PERMIT / GRID` พร้อม FlowDiagram
- `#readiness`: ป้าย `02`, readiness note มีแถบเหลืองด้านบน

## Identity (รอบ 2, 2026-12-11)

ไฟล์ `app/identity.css` (โหลดท้ายสุด) และ `components/identity.tsx`

- โลโก้: sun ring — ดวงอาทิตย์ในวงรัศมี 12 แฉกเหนือเส้นขอบฟ้า (SVG)
- เมนู: ช่องมิเตอร์มีสัญลักษณ์สี่เหลี่ยมทึบ / กรอบ / วงกลม (ชุดเดียวกับ legend); ปุ่มหลัก: แผ่นเหลืองขอบหน้าโค้งแบบพระอาทิตย์ขึ้น
- หัวข้อ section: h2 ขึ้นต้นด้วยพระอาทิตย์ครึ่งดวง ป้าย PLOT มีขีดเหลืองนำหน้า
- ภาพหลัก: ผังโครงการมองจากด้านบนแทนวงโคจรเปล่า — เส้นทางดวงอาทิตย์มีจุดชั่วโมง, แผงโซลาร์ใน PLOT A–D, inverter, สายไฟ, สถานีไฟฟ้าและเสาส่งออกสู่ grid; ไม่มีกำลังผลิตหรือสถานที่จริง (`aria-hidden`) จอแคบซ่อนตัวอักษรใน SVG
