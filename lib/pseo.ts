export type PseoService = Readonly<{
  kind: 'service';
  slug: string;
  name: string;
  title: string;
  description: string;
  intent: string;
  buyer: string;
  context: string;
  workflow: readonly string[];
  deliverables: readonly string[];
  evidence: readonly string[];
  readiness: string;
  agencySlug: string;
  agencyName: string;
  agencyThaiName: string;
  agencyStatus: 'incubating' | 'target' | 'locked';
  agencyStage: string;
}>;

export const pseoService: PseoService = {
  "kind": "service",
  "slug": "energy-project-development-map",
  "name": "แผนผังพัฒนาโครงการพลังงาน",
  "title": "แผนผังพัฒนาโครงการพลังงาน ก่อนตัดสินใจลงเงิน",
  "description": "วางให้เห็นว่าโครงการต้องมีใบอนุญาต การเชื่อมสายส่ง เงินทุน และหลักฐานการเดินระบบอะไรบ้าง ก่อนเริ่มพัฒนา",
  "intent": "อยากเห็นความคุ้มทุน ใบอนุญาต สายส่ง และความเสี่ยงของโครงการก่อนใช้เงินลงทุน",
  "buyer": "ผู้พัฒนาโครงการพลังงาน เจ้าของโรงงาน และผู้ลงทุนโครงสร้างพื้นฐาน",
  "context": "เป็นแผนบริการทำแผนผังโครงการ ยังไม่เปิดรับงาน เราไม่ใช่ผู้ผลิตไฟฟ้า ไม่รับประกันความคุ้มทุน และไม่ให้คำแนะนำการลงทุน",
  "workflow": [
    "กำหนดโครงการ พื้นที่ และจุดที่ต้องตัดสินใจ",
    "ทำผังว่าใบอนุญาต สายส่ง เงินทุน และการเดินระบบขึ้นต่อกันอย่างไร",
    "แยกหลักฐานจริงออกจากข้อสันนิษฐานและเรื่องที่ยังไม่ได้ตรวจ",
    "ส่งแผนผังให้เจ้าของโครงการและผู้เชี่ยวชาญพันธมิตร"
  ],
  "deliverables": [
    "ขอบเขตการพัฒนาโครงการ",
    "ผังใบอนุญาต สายส่ง และเงินทุน",
    "ทะเบียนความเสี่ยงและหลักฐาน",
    "แผนตรวจสอบขั้นถัดไป"
  ],
  "evidence": [
    "ไม่อ้างใบอนุญาต กำลังผลิต สัญญาซื้อขายไฟ ผลตอบแทน (IRR) หรือโครงการในมือที่ไม่มีหลักฐาน",
    "ไม่เปิดเผยโครงการหรือข้อมูลลับบนเว็บนี้",
    "งานวิศวกรรม กฎหมาย และการเงินต้องผ่านพันธมิตรที่เหมาะสม"
  ],
  "readiness": "ก่อนเปิดรับการสอบถาม ต้องมีผู้นำด้านพลังงาน ผู้ตรวจด้านกฎระเบียบและวิศวกรรม หลักฐานโครงการ และขอบเขตเรื่องใบอนุญาตที่ชัดเจน",
  "agencySlug": "energy",
  "agencyName": "Energy",
  "agencyThaiName": "พลังงาน",
  "agencyStatus": "locked",
  "agencyStage": "P3"
};
