type Copy = { en: string; th: string }

type Impact = {
  company: string
  metric: string
  measure: Copy
  title: Copy
  outcome: Copy
  context: Copy
}

export const businessImpacts: Impact[] = [
  {
    company: 'True IDC (AriseIDC)',
    metric: '190+',
    measure: { en: 'accounts billed correctly', th: 'บัญชีที่ออกบิลได้ถูกต้อง' },
    title: { en: 'Restored cloud billing', th: 'แก้ปัญหาการออกบิล Cloud' },
    outcome: { en: 'Restored billing in 2–3 months, from zero billable accounts.', th: 'จากเดิมออกบิลไม่ได้ กลับมาออกบิลได้ใน 2–3 เดือน' },
    context: { en: 'I validated the billing logic, then built a data pipeline across three clouds.', th: 'ผมตรวจสอบสูตร Billing แล้วสร้าง Data Pipeline เชื่อมข้อมูลจาก 3 Cloud' },
  },
  {
    company: 'Buzzebees',
    metric: '30%+',
    measure: { en: 'fewer integration errors', th: 'ลดข้อผิดพลาดในการเชื่อมระบบ' },
    title: { en: 'Improved integration reliability', th: 'ลดปัญหาการเชื่อมระบบ' },
    outcome: { en: 'Standardized REST APIs for e-commerce integrations.', th: 'วางมาตรฐาน REST API สำหรับการเชื่อมระบบ E-Commerce' },
    context: { en: 'I mapped client transactions and standardized how they reach the loyalty platform.', th: 'ผมวิเคราะห์รายการของลูกค้าและวางมาตรฐานการส่งข้อมูลเข้าแพลตฟอร์ม Loyalty' },
  },
  {
    company: 'Socket9',
    metric: '13',
    measure: { en: 'people across 10+ projects', th: 'คน ครอบคลุมกว่า 10 โปรเจกต์' },
    title: { en: 'Led delivery across projects', th: 'นำทีมส่งมอบหลายโครงการ' },
    outcome: { en: 'Led analysts and developers from proposal to delivery.', th: 'ดูแลทีมวิเคราะห์และพัฒนาตั้งแต่นำเสนอลูกค้าจนถึงส่งมอบ' },
    context: { en: 'I led 3 analysts and 10 developers and reviewed solutions with clients.', th: 'ผมดูแล Analyst 3 คนและ Developer 10 คน พร้อมรีวิว Solution ร่วมกับลูกค้า' },
  },
  {
    company: 'SCB TechX',
    metric: '10+',
    measure: { en: 'API specifications', th: 'ข้อกำหนด API' },
    title: { en: 'Designed loan disbursement', th: 'ออกแบบการเบิกจ่ายสินเชื่อ' },
    outcome: { en: 'Mapped loan disbursement flows for BAAC.', th: 'กำหนดขั้นตอนเบิกจ่ายสินเชื่อให้ ธ.ก.ส.' },
    context: { en: 'I co-designed the disbursement flow and documented 10+ APIs for the lending team.', th: 'ผมร่วมออกแบบขั้นตอนเบิกจ่ายและจัดทำข้อกำหนด API กว่า 10 ตัวให้ทีมสินเชื่อ' },
  },
  {
    company: 'GoFive',
    metric: '3',
    measure: { en: 'SaaS products connected', th: 'ผลิตภัณฑ์ SaaS ที่เชื่อมข้อมูล' },
    title: { en: 'Unified product data', th: 'รวมข้อมูลระหว่างผลิตภัณฑ์' },
    outcome: { en: 'Unified data for empeo, Venio and Salebear.', th: 'รวมข้อมูล empeo, Venio และ Salebear ให้ใช้ร่วมกัน' },
    context: { en: 'I led the migration so three products could use a common data source.', th: 'ผมนำการย้ายข้อมูลเพื่อให้ทั้ง 3 ผลิตภัณฑ์ใช้แหล่งข้อมูลร่วมกัน' },
  },
  {
    company: 'NetBay',
    metric: '4–5',
    measure: { en: 'prospective clients', th: 'รายที่เข้าพบนำเสนอ' },
    title: { en: 'Supported product sales', th: 'สนับสนุนการขายผลิตภัณฑ์' },
    outcome: { en: 'Demonstrated i-BOX and prepared pricing proposals.', th: 'สาธิต i-BOX และจัดทำข้อเสนอราคา' },
    context: { en: 'I demonstrated document workflows and handed qualified opportunities to sales.', th: 'ผมสาธิตการจัดการเอกสารและส่งต่อโอกาสที่มีศักยภาพให้ทีม Sales' },
  },
  {
    company: 'Pruksa Real Estate',
    metric: '8',
    measure: { en: 'approval workflows', th: 'กระบวนการอนุมัติ' },
    title: { en: 'Digitized approvals', th: 'พัฒนาระบบอนุมัติ' },
    outcome: { en: 'Integrated role-based approvals with K2 BlackPearl.', th: 'เชื่อมการอนุมัติตามบทบาทกับ K2 BlackPearl' },
    context: { en: 'I translated approval rules into workflows for sequential and parallel reviews.', th: 'ผมแปลงกฎการอนุมัติเป็น Workflow ที่รองรับทั้งแบบลำดับและแบบขนาน' },
  },
  {
    company: 'True Corporation',
    metric: '2',
    measure: { en: 'services supported', th: 'บริการที่รองรับ' },
    title: { en: 'Personalized renewals', th: 'ต่ออายุสัญญาด้วยข้อเสนอเฉพาะบุคคล' },
    outcome: { en: 'Delivered renewal offers for True Online and TrueMove H.', th: 'ส่งมอบข้อเสนอสำหรับการต่ออายุสัญญา True Online และ TrueMove H' },
    context: { en: 'I translated renewal requirements into specifications and coordinated delivery with the team.', th: 'ผมแปลงความต้องการต่ออายุสัญญาเป็นข้อกำหนดและประสานงานส่งมอบกับทีม' },
  },
]
