'use client'

import { useState } from 'react'
import { ChevronDown, ShieldCheck, Cloud, ShoppingCart, FileCode2, Building2, Code2, Briefcase, Sparkles, Tv, Brain, Lock, FileText, Users, MapPin, Layers, Target, Factory } from './PixelIcon'
import RevealWrapper from './RevealWrapper'
import type { PixelIconComponent } from './PixelIcon'
import { useLang } from '@/app/lang-context'
import { i18n } from '@/lib/i18n'

interface Experience {
  Icon: PixelIconComponent
  role: string
  company: string
  period: string
  current: boolean
  keyNote: { en: string; th: string }
  type?: string
  // Extra chip, e.g. a return to a previous employer.
  badge?: { en: string; th: string }
  // A career break renders as a compact card: no employment chip, no bullets.
  isBreak?: boolean
  bullets: { en: string; th: string }[]
}

const experiences: Experience[] = [
  {
    Icon: Tv,
    role: 'Senior System Analyst',
    company: 'True Universal Communication · via ASC Group',
    period: 'Aug 2026 – Present',
    current: true,
    keyNote: {
      en: 'Own non-telecom features end to end, from requirements through CAB approval to running the production deployment.',
      th: 'ดูแลฟีเจอร์กลุ่ม Non-telecom แบบ End-to-End ตั้งแต่ Requirement ผ่านการอนุมัติจาก CAB ไปจนถึง Deploy ขึ้น Production เอง',
    },
    type: 'Contractor',
    badge: { en: 'Returning · 2nd tenure at True', th: 'กลับมาร่วมงานกับ True รอบที่ 2' },
    bullets: [
      { en: "Own non-telecom products end to end, including True Internet and entertainment services.", th: "ดูแล Product กลุ่ม Non-telecom แบบ End-to-End ครอบคลุม True Internet และบริการด้าน Entertainment" },
      { en: "Gather requirements, then design the solution, database schema, and API specifications, and support developers on requirements and specs throughout development.", th: "เก็บ Requirement แล้วออกแบบ Solution, Database Schema และ API Specification พร้อม Support ทีม Dev เรื่อง Requirement และ Spec ตลอดการพัฒนา" },
      { en: "Raise the change request (CR) for every release and present it to the Change Advisory Board (CAB), with a deployment checklist and scripts prepared for each round; 5 releases shipped through CAB so far.", th: "เป็นผู้เปิด Change Request (CR) ทุก Release และนำเสนอต่อ Change Advisory Board (CAB) พร้อมเตรียม Deployment Checklist และ Script ทุกรอบ ส่งผ่าน CAB ขึ้น Production แล้ว 5 Release" },
      { en: "Lead production deployments step by step, directing DevOps to follow the runbook validated in pre-production.", th: "นำการ Deploy ขึ้น Production ด้วยตัวเองทุกขั้นตอน และควบคุมทีม DevOps ให้ทำตามขั้นตอนที่ผ่านการทดสอบบน Pre-Production แล้ว" },
      { en: "Currently delivering The Voice video content inside the new unified True / dtac app, which serves both True and dtac customers.", th: "ปัจจุบันกำลังส่งมอบฟีเจอร์วิดีโอ The Voice บนแอปใหม่ที่รวม True และ dtac ไว้ในแอปเดียว (True app / dtac app)" },
    ],
  },
  {
    Icon: Brain,
    role: 'Career Break',
    company: 'AI Application Development',
    period: 'Jul 2026',
    current: false,
    isBreak: true,
    keyNote: {
      en: 'Focused on hands-on AI application development: building RAG use cases and custom agent harnesses with LangGraph.',
      th: 'ใช้เวลาลงมือพัฒนา AI Application ทั้ง Use Case แบบ RAG และ Agent Harness ที่สร้างเองด้วย LangGraph',
    },
    bullets: [],
  },
  {
    Icon: ShieldCheck,
    role: 'System Analyst, Supervisor',
    company: 'Socket9',
    period: 'Dec 2024 – Jun 2026',
    current: false,
    keyNote: {
      en: 'Covered the full client journey—from finding and consulting clients through the sales process, SDLC, and deployment.',
      th: 'ดูแลครบตั้งแต่หาลูกค้า พูดคุยและนำเสนอขาย ไปจนถึงดำเนินงานตาม SDLC และ Deploy ระบบ',
    },
    bullets: [
      { en: "Supervised a team of 13 (3 System Analysts and a 10-person development squad) across 10+ projects.", th: "ดูแลทีม 13 คน (System Analyst 3 คน และ Development Squad 10 คน) ครอบคลุมมากกว่า 10 โปรเจกต์" },
      { en: "Collected and analyzed business requirements, translating them into BPMN workflows, use cases, and technical solutions.", th: "เก็บและวิเคราะห์ความต้องการทางธุรกิจ แล้วถ่ายทอดออกมาเป็น BPMN Workflow, Use Case และแนวทางเชิงเทคนิคที่ทีมนำไปใช้ได้จริง" },
      { en: "Designed system architecture, database schemas, and API specifications across multiple platforms, including event-driven architectures with message queues proposed to clients.", th: "ออกแบบ System Architecture, Database Schema และ API Specification สำหรับระบบที่ทำงานร่วมกันหลายแพลตฟอร์ม รวมถึง Event-driven Architecture ที่ใช้ Message Queue ซึ่งนำเสนอให้ลูกค้า" },
      { en: "Led and reviewed technical solutions to ensure alignment with business goals and system standards.", th: "ดูแลและรีวิว Technical Solution ให้ตอบโจทย์เป้าหมายทางธุรกิจและเป็นไปตามมาตรฐานของระบบ" },
      { en: "Collaborated with clients, Business Analysts, and development teams to validate feasibility and optimize implementation.", th: "ทำงานใกล้ชิดกับลูกค้า ทีม BA และทีมพัฒนา เพื่อตรวจสอบความเป็นไปได้และหาแนวทาง Implement ที่เหมาะสมที่สุด" },
      { en: "Maintained system documentation and knowledge bases to support delivery and team onboarding.", th: "จัดทำและดูแลเอกสารระบบรวมถึง Knowledge Base ช่วยให้การส่งมอบงานราบรื่น และสมาชิกใหม่เริ่มงานได้เร็วขึ้น" },
      { en: "Supported pre-sales by proposing solutions, defining key features, and delivering client presentations.", th: "ร่วมงาน Pre-sales ตั้งแต่เสนอ Solution กำหนด Key Feature ไปจนถึงนำเสนอให้ลูกค้า" },
      { en: "Led system design for manufacturing and logistics projects, covering factory operations and distribution workflows.", th: "นำการออกแบบระบบให้โปรเจกต์ด้าน Manufacturing และ Logistics ครอบคลุมตั้งแต่การทำงานในโรงงานจนถึงการกระจายสินค้า" },
      { en: "Applied AI-assisted development tools, including Claude, Codex and Hermes Agent, to accelerate solution design, documentation, prototyping, and software development workflows.", th: "นำเครื่องมือ AI อย่าง Claude, Codex และ Hermes Agent มาช่วยให้การออกแบบ Solution การทำเอกสาร การทำ Prototype และการพัฒนาซอฟต์แวร์เร็วขึ้น" },
    ],
  },
  {
    Icon: Lock,
    role: 'System Analyst',
    company: 'SCB TechX · via 3i-Infotech',
    period: 'Sep 2024 – Nov 2024',
    current: false,
    keyNote: {
      en: 'Co-designed a new loan-disbursement structure for the Bank for Agriculture and Agricultural Cooperatives (BAAC) and specified its APIs.',
      th: 'ร่วมออกแบบโครงสร้างการเบิกจ่ายสินเชื่อใหม่ให้ ธ.ก.ส. และเขียน API Specification ของระบบนี้',
    },
    type: 'Contractor',
    bullets: [
      { en: "Co-designed the redesigned loan-disbursement structure in BAAC's lending system.", th: "ร่วมออกแบบโครงสร้าง Loan Disbursement ใหม่ในระบบสินเชื่อของ ธ.ก.ส." },
      { en: "Wrote 10+ API specifications for disbursement, covering how borrowers draw down approved loans.", th: "เขียน API Specification ของการเบิกจ่ายมากกว่า 10 ตัว ครอบคลุมขั้นตอนที่ผู้กู้เบิกเงินกู้ที่ได้รับอนุมัติแล้ว" },
      { en: "Defined the GraphQL fields each API needs to read.", th: "กำหนด Field ใน GraphQL ที่แต่ละ API ต้องดึงไปใช้" },
      { en: "Documented every specification with a sequence diagram in PlantUML.", th: "จัดทำ Sequence Diagram ด้วย PlantUML ประกอบทุก Specification" },
    ],
  },
  {
    Icon: FileText,
    role: 'Product Technical Solution (Pre-sales)',
    company: 'NetBay',
    period: 'Jun 2024 – Aug 2024',
    current: false,
    keyNote: {
      en: "Led product presentations, demos, and pricing proposals for i-BOX, NetBay's document-management SaaS platform, across 4–5 clients.",
      th: 'นำเสนอ Product, Demo และเสนอราคา i-BOX แพลตฟอร์ม SaaS จัดการเอกสารของ NetBay ให้ลูกค้า 4–5 ราย',
    },
    bullets: [
      { en: "Presented i-BOX (e-Tax Invoice, e-Contract / e-Signature, and document storage) to 4–5 prospective clients, explaining how the platform fits their document workflows.", th: "นำเสนอ i-BOX (e-Tax Invoice, e-Contract / e-Signature และระบบจัดเก็บเอกสาร) ให้ลูกค้า 4–5 ราย พร้อมอธิบายว่าแพลตฟอร์มเข้ากับ Workflow เอกสารของลูกค้าอย่างไร" },
      { en: "Ran live product demos and prepared pricing proposals for each client.", th: "ทำ Live Product Demo และจัดทำใบเสนอราคาให้ลูกค้าแต่ละราย" },
      { en: "Handed qualified opportunities to the sales team for follow-up through to closing.", th: "ส่งต่อ Opportunity ที่มีศักยภาพให้ทีม Sales ติดตามจนปิดการขาย" },
    ],
  },
  {
    Icon: Cloud,
    role: 'Senior System Analyst & Product Owner',
    company: 'True IDC (AriseIDC)',
    period: 'Nov 2022 – May 2024',
    current: false,
    keyNote: {
      en: 'Raised billing data accuracy from near-zero to over 90%.',
      th: 'ยกระดับความแม่นยำของข้อมูล Billing จากแทบเป็นศูนย์ให้สูงกว่า 90%',
    },
    bullets: [
      { en: "Took on the Product Owner role, gathering requirements from internal users to understand customer-specific billing processes and define product requirements, managing the product backlog and roadmap.", th: "รับบทบาท Product Owner พูดคุยกับผู้ใช้งานภายในเพื่อเข้าใจกระบวนการ Billing ของลูกค้าแต่ละราย กำหนด Product Requirement และดูแล Product Backlog กับ Roadmap" },
      { en: "Designed multi-cloud ELT data pipelines across AWS, GCP, and Huawei to deliver unified billing insights.", th: "ออกแบบ Multi-cloud ELT Data Pipeline บน AWS, GCP และ Huawei เพื่อรวมข้อมูล Billing ให้เห็นภาพเดียวกันทั้งหมด" },
      { en: "Translated business requirements into solution designs, defining ELT/ETL workflows and developing a mini application to validate business logic and data processing before implementation.", th: "แปลง Business Requirement เป็น Solution Design กำหนด ELT/ETL Workflow และพัฒนา Mini Application เพื่อทดสอบ Business Logic และการประมวลผลข้อมูลก่อนลงมือพัฒนาจริง" },
      { en: "Improved billing data accuracy from near-zero to over 90% through workflow redesign and validation logic.", th: "ยกระดับความแม่นยำของข้อมูล Billing จากแทบเป็นศูนย์ให้สูงกว่า 90% ด้วยการออกแบบ Workflow และ Validation Logic ใหม่" },
      { en: "Developed scalable database schemas and API specifications for cross-platform integration.", th: "ออกแบบ Database Schema และ API Specification ที่รองรับการเติบโต สำหรับการเชื่อมต่อข้ามแพลตฟอร์ม" },
      { en: "Led cross-functional teams to solve complex data modeling and integration challenges.", th: "นำทีม Cross-functional ร่วมกันแก้โจทย์ Data Modeling และ Integration ที่ซับซ้อน" },
      { en: "Collaborated with product teams, clients, and management to align technical architecture with business objectives.", th: "ทำงานร่วมกับทีม Product ลูกค้า และผู้บริหาร เพื่อให้ Technical Architecture สอดคล้องกับเป้าหมายทางธุรกิจ" },
    ],
  },
  {
    Icon: ShoppingCart,
    role: 'System Analyst & Solution Architect (Pre-sales)',
    company: 'Buzzebees',
    period: 'Mar 2022 – Oct 2022',
    current: false,
    keyNote: {
      en: 'Reduced integration errors by 30%+ with standardized REST APIs.',
      th: 'ลด Integration Error มากกว่า 30% ด้วย REST API ที่เป็นมาตรฐาน',
    },
    bullets: [
      { en: "Consulted with clients to understand transaction flows and recommend the most suitable integration approach for feeding transaction data into the loyalty platform for points calculation.", th: "ให้คำปรึกษาลูกค้าเพื่อทำความเข้าใจ Transaction Flow และแนะนำวิธี Integration ที่เหมาะสมที่สุดในการส่งข้อมูลเข้า Loyalty Platform เพื่อคำนวณคะแนน" },
      { en: "Supported pre-sales by shaping integration solutions and presenting them to prospective clients.", th: "ร่วมงาน Pre-sales ด้วยการออกแบบ Integration Solution และนำเสนอให้ลูกค้าที่สนใจ" },
      { en: "Translated business requirements into technical specifications, reducing rework and improving delivery efficiency.", th: "แปลง Business Requirement เป็น Technical Specification ที่ชัดเจน ช่วยลดงานแก้ซ้ำและทำให้ส่งมอบงานได้เร็วขึ้น" },
      { en: "Designed standardized integration interfaces and REST APIs, reducing integration errors by 30%+ and improving consistency across platforms.", th: "ออกแบบ Integration Interface และ REST API ให้เป็นมาตรฐานเดียวกัน ลด Integration Error ได้มากกว่า 30% และทำให้ทุกแพลตฟอร์มเชื่อมต่อกันได้สม่ำเสมอ" },
      { en: "Researched and evaluated e-commerce APIs to ensure security, performance, and compatibility with the platform ecosystem.", th: "ศึกษาและประเมิน E-commerce API ทั้งด้าน Security, Performance และความเข้ากันได้กับระบบที่มีอยู่" },
      { en: "Modernized legacy systems by migrating applications from .NET Framework to .NET.", th: "Modernize ระบบเดิมด้วยการย้ายแอปพลิเคชันจาก .NET Framework ไปสู่ .NET" },
      { en: "Optimized core workflows, improving operational efficiency and cross-team collaboration.", th: "ปรับปรุง Core Workflow ให้ทำงานได้มีประสิทธิภาพขึ้น และช่วยให้ทีมต่าง ๆ ทำงานร่วมกันได้ราบรื่นขึ้น" },
    ],
  },
  {
    Icon: Users,
    role: 'System Analyst',
    company: 'GoFive',
    period: 'Nov 2021 – Feb 2022',
    current: false,
    keyNote: {
      en: "Championed the integration and migration that centralized data across GoFive's 3 SaaS products into one shared source.",
      th: 'เป็นแกนหลักในการ Integrate และ Migrate ข้อมูลของ SaaS ทุกตัวของ GoFive ให้รวมศูนย์และใช้ข้อมูลชุดเดียวกัน',
    },
    bullets: [
      { en: "Served as the System Analyst for multiple SaaS product teams, including empeo, acting as the technical lead and main point of contact for developers.", th: "เป็น System Analyst ให้หลายทีม SaaS Product รวมถึง empeo ทำหน้าที่คล้าย Tech Lead และเป็น Contact Point หลักของทีม Dev" },
      { en: "Championed the cross-product integration and data migration that centralized data across 3 SaaS products (empeo, Venio, and Salebear) so every product works from the same source.", th: "เป็นแกนหลักในการ Integrate และ Migrate ข้อมูลข้าม Product ของ SaaS 3 ตัว (empeo, Venio และ Salebear) ให้ทุกตัวใช้ข้อมูลจากแหล่งเดียวกัน" },
      { en: "Designed the API specifications and database schemas for each feature end to end on Azure Cloud.", th: "ออกแบบ API Specification และ Database Schema ของแต่ละ Feature ครบทั้งหมด บน Azure Cloud" },
      { en: "Reviewed solution designs with developers and revised them from their feedback, then confirmed the final spec before it entered the sprint.", th: "Review Solution Design ร่วมกับทีม Dev ปรับตาม Feedback แล้ว Confirm Spec สุดท้ายก่อนนำเข้า Sprint" },
      { en: "Supported developers on requirements throughout each sprint.", th: "Support ทีม Dev เรื่อง Requirement ตลอดทุก Sprint" },
    ],
  },
  {
    Icon: MapPin,
    role: 'System Analyst',
    company: 'True e-Logistics · via X10',
    period: 'Aug 2021 – Oct 2021',
    current: false,
    keyNote: {
      en: 'Designed a last-mile dispatching system that assigns delivery jobs to drivers organized by cluster and zone.',
      th: 'ออกแบบระบบ Dispatch งาน Last-mile ที่กระจายงานส่งให้คนขับตาม Cluster และ Zone',
    },
    type: 'Contractor',
    bullets: [
      { en: "Designed the system and operating solution for last-mile delivery dispatching.", th: "ออกแบบระบบและ Solution การทำงานของการ Dispatch งานส่ง Last-mile" },
      { en: "Modeled the dispatch structure as a cluster → zone → driver hierarchy, with zones mapped to Bangkok districts, so jobs reach the right driver in each area.", th: "วางโครงสร้างการ Dispatch แบบ Cluster → Zone → Driver โดยแบ่ง Zone ตามเขตในกรุงเทพฯ ให้งานไปถึงคนขับที่ถูกต้องในแต่ละพื้นที่" },
      { en: "Wrote complete, development-ready specifications and handed them to the development team.", th: "เขียน Specification ฉบับสมบูรณ์ที่พร้อมพัฒนาได้ทันที และส่งต่อให้ทีม Dev" },
    ],
  },
  {
    Icon: FileCode2,
    role: 'System Analyst',
    company: 'True Corporation · via X10',
    period: 'Jan 2021 – Jul 2021',
    current: false,
    keyNote: {
      en: 'Delivered a contract-renewal system with personalized offers for True Online and TrueMove H.',
      th: 'ส่งมอบระบบต่ออายุสัญญาพร้อมข้อเสนอโปรโมชันเฉพาะบุคคล ให้ True Online และ TrueMove H',
    },
    type: 'Contractor',
    bullets: [
      { en: "Translated business requirements into actionable tickets and API specifications using Domain-Driven Design (DDD) and microservices architecture.", th: "แปลง Business Requirement เป็น Ticket และ API Specification ที่พร้อมนำไปพัฒนา โดยใช้แนวคิด DDD และ Microservices" },
      { en: "Designed and delivered a contract renewal system with personalized, promotion-based offers for True Online and TrueMove H.", th: "ออกแบบและส่งมอบระบบต่ออายุสัญญาของ True Online และ TrueMove H ที่นำเสนอโปรโมชันให้เหมาะกับลูกค้าแต่ละราย" },
      { en: "Defined API ownership and data mapping between frontend and service layers to ensure clear system boundaries.", th: "กำหนด API Ownership และ Data Mapping ระหว่าง Frontend กับ Service Layer เพื่อให้ขอบเขตของแต่ละระบบชัดเจน" },
      { en: "Led Scrum ceremonies for a cross-functional team of 10+, including grooming, planning, sprint execution, and review.", th: "นำ Scrum Ceremony ให้ทีม Cross-functional มากกว่า 10 คน ทั้ง Grooming, Planning, Sprint และ Review" },
      { en: "Improved delivery efficiency and cross-team communication between business, development, and QA teams.", th: "ช่วยให้การส่งมอบงานมีประสิทธิภาพขึ้น และทีม Business, Dev และ QA สื่อสารกันได้ดีขึ้น" },
    ],
  },
  {
    Icon: Layers,
    role: 'System Analyst & Solution Design',
    company: 'PTG Energy · via APAR',
    period: 'Aug 2020 – Jan 2021',
    current: false,
    keyNote: {
      en: 'Defined the system scope, wireframes, and high-level architecture for an enterprise service-request platform, and presented them to the business and security teams.',
      th: 'กำหนดขอบเขตระบบ Wireframe และ High-level Architecture ของแพลตฟอร์ม Service Request ระดับองค์กร และนำเสนอต่อทีมธุรกิจและทีม Security',
    },
    type: 'Contractor',
    bullets: [
      { en: "Analyzed requirements for an enterprise service-request system covering 10+ request types, from submission to approval workflows.", th: "วิเคราะห์ Requirement ของระบบ Service Request ระดับองค์กร ครอบคลุมคำขอมากกว่า 10 ประเภท ตั้งแต่การยื่นคำขอจนถึง Workflow การอนุมัติ" },
      { en: "Took on the Business Analyst role in presenting the proposed system scope and features to stakeholders.", th: "รับบทบาท Business Analyst ในการนำเสนอขอบเขตและฟีเจอร์ของระบบให้ผู้เกี่ยวข้อง" },
      { en: "Designed UI wireframes and presented them to business stakeholders to align on the design before development.", th: "ออกแบบ UI Wireframe และนำเสนอฝั่งธุรกิจเพื่อให้เห็นตรงกันก่อนเริ่มพัฒนา" },
      { en: "Drafted the high-level solution architecture on Angular and Spring Boot, and presented it to the security team for review.", th: "ร่าง High-level Solution Architecture บน Angular และ Spring Boot และนำเสนอให้ทีม Security พิจารณา" },
    ],
  },
  {
    Icon: Target,
    role: 'System Analyst & .NET Developer',
    company: 'Ngern Tid Lor · via Innopia',
    period: 'May 2020 – Jul 2020',
    current: false,
    keyNote: {
      en: 'Built core microservices for Arigator, a car-insurance broker platform that matches each lead with the best-fit insurance plans.',
      th: 'พัฒนา Microservice หลักของ Arigator แพลตฟอร์ม Broker ประกันรถยนต์ที่จับคู่ Lead กับแผนประกันที่เหมาะที่สุด',
    },
    type: 'Contractor',
    bullets: [
      { en: "Developed the Lead, Quotation, and Policy .NET Core microservices for Arigator, a car-insurance broker platform.", th: "พัฒนา .NET Core Microservice ของ Lead, Quotation และ Policy ให้ Arigator แพลตฟอร์ม Broker ประกันรถยนต์" },
      { en: "Built a quotation comparison flow that lets brokers pick up to 5 suitable plans for each lead, from the same or different insurers, and present them to the customer side by side.", th: "พัฒนา Quotation Comparison ให้ Broker เลือกแผนประกันที่เหมาะกับแต่ละ Lead ได้สูงสุด 5 แผน จากบริษัทประกันเดียวกันหรือต่างบริษัท และนำเสนอเปรียบเทียบให้ลูกค้า" },
      { en: "Implemented commission-based discounting: a broker can give up part of their own commission to offer the customer a discount.", th: "พัฒนาระบบส่วนลดจาก Commission ที่ Broker สามารถลด Commission ของตัวเองเพื่อเป็นส่วนลดให้ลูกค้า" },
    ],
  },
  {
    Icon: Building2,
    role: 'System Analyst & .NET Developer',
    company: 'Pruksa Real Estate · via ADI',
    period: 'Jul 2019 – Jun 2020',
    current: false,
    keyNote: {
      en: 'Designed and integrated role-based approval workflows with K2 BlackPearl.',
      th: 'ออกแบบและเชื่อม Workflow อนุมัติตามบทบาทด้วย K2 BlackPearl',
    },
    type: 'Contractor',
    bullets: [
      { en: "Gathered workflow requirements from internal users, including organizational structure, approval hierarchy, and approval logic (parallel vs sequential flows).", th: "เก็บ Requirement ด้าน Workflow จากผู้ใช้งานภายใน ทั้งโครงสร้างองค์กร ลำดับขั้นการอนุมัติ และ Logic การอนุมัติแบบ Parallel และ Sequential" },
      { en: "Designed SQL Server database schemas to support workflow state management, approval routing, and process tracking.", th: "ออกแบบ Database Schema บน SQL Server เพื่อรองรับการจัดการสถานะของ Workflow การส่งต่อการอนุมัติ และการติดตามกระบวนการ" },
      { en: "Designed stored procedures to support K2 BlackPearl integration, covering both query and command operations.", th: "ออกแบบ Stored Procedure สำหรับเชื่อมต่อกับ K2 BlackPearl ครอบคลุมทั้งฝั่ง Query และ Command" },
      { en: "Developed and integrated 8 workflow processes with K2 BlackPearl, ensuring correct execution of role-based approval flows.", th: "พัฒนาและเชื่อม Workflow 8 ตัวเข้ากับ K2 BlackPearl ให้การอนุมัติตามบทบาททำงานได้ถูกต้อง" },
      { en: "Built and optimized full-stack applications using ASP.NET MVC and SQL Server to support workflow-driven business processes.", th: "พัฒนาและปรับปรุง Full-stack Application ด้วย ASP.NET MVC และ SQL Server เพื่อรองรับกระบวนการทางธุรกิจที่ขับเคลื่อนด้วย Workflow" },
      { en: "Created technical documentation covering workflow design, database schema, and system integration for development and support teams.", th: "จัดทำเอกสารทางเทคนิคครอบคลุม Workflow Design, Database Schema และ System Integration ให้ทีมพัฒนาและทีม Support" },
    ],
  },
  {
    Icon: Code2,
    role: '.NET Full-Stack Developer',
    company: 'PTT Digital · via Infinite',
    period: 'Feb 2019 – Jul 2019',
    current: false,
    keyNote: {
      en: 'Introduced stored procedures to the team, improving database performance alongside Entity Framework.',
      th: 'ริเริ่มนำ Stored Procedure มาใช้ในทีม ช่วยเพิ่ม Performance ของฐานข้อมูลควบคู่กับ Entity Framework',
    },
    type: 'Contractor',
    bullets: [
      { en: "Built full-stack features for the asset module of an online Access Control system: an asset registry showing each item's location and contact person, repair requests for damaged assets, and asset claims.", th: "พัฒนา Full-stack ให้โมดูล Asset ของระบบ Access Control แบบออนไลน์ ทั้งทะเบียน Asset ที่บอกตำแหน่งและผู้ติดต่อ ระบบส่งซ่อม Asset ที่เสียหาย และระบบเคลม" },
      { en: "Developed the frontend with Bootstrap 4 and jQuery, calling ASP.NET MVC (C#) controllers as web APIs.", th: "พัฒนา Frontend ด้วย Bootstrap 4 และ jQuery เรียกใช้ Controller ของ ASP.NET MVC (C#) แบบ Web API" },
      { en: "Structured the backend into controller, service, and repository layers on MSSQL Server.", th: "วางโครงสร้าง Backend แบบ Controller, Service และ Repository Layer บน MSSQL Server" },
      { en: "Introduced stored procedures to a team that had not used them yet, combining them with Entity Framework LINQ and moving query logic out of application code, so queries can be tuned without code changes.", th: "ริเริ่มนำ Stored Procedure มาใช้ในทีมที่ยังไม่เคยใช้ ควบคู่กับ Entity Framework LINQ และย้าย Query Logic ออกจากโค้ดแอป ทำให้ปรับ Query ได้โดยไม่ต้องแก้โค้ด" },
      { en: "Worked with the System Analyst to clarify requirements and screen behavior, and supported UAT, defect fixing, and production releases.", th: "ทำงานร่วมกับ System Analyst เพื่อทำ Requirement และพฤติกรรมของหน้าจอให้ชัดเจน พร้อมสนับสนุน UAT แก้ Defect และ Release ขึ้น Production" },
    ],
  },
  {
    Icon: Factory,
    role: '.NET Developer',
    company: 'Hoya Lens Thailand',
    period: 'Jul 2016 – Jan 2019',
    current: false,
    keyNote: {
      en: 'Built a factory Monitoring system that shows whether every production line is on schedule.',
      th: 'พัฒนาระบบ Monitoring ในโรงงาน ที่แสดงว่าการผลิตทุกไลน์เป็นไปตามแผนหรือไม่',
    },
    bullets: [
      { en: "Built a production Monitoring system with ASP.NET MVC (C#) and jQuery that tracks output on every production line against the production plan.", th: "พัฒนาระบบ Monitoring การผลิตด้วย ASP.NET MVC (C#) และ jQuery เพื่อติดตามยอดผลิตของทุกไลน์การผลิตเทียบกับแผน" },
      { en: "Developed internal service-request applications with task-based approval workflows on the intra-mart BPM platform.", th: "พัฒนาระบบ Service Request ภายในองค์กร พร้อม Workflow การอนุมัติแบบ Task บนแพลตฟอร์ม BPM ชื่อ intra-mart" },
      { en: "Developed a VB.NET web portal that brings the organization's internal web applications together in one entry point.", th: "พัฒนา Web Portal ด้วย VB.NET ที่รวมเว็บแอปภายในองค์กรไว้ในจุดเดียว" },
      { en: "Redesigned legacy web applications with a modern, responsive UI using W3.CSS.", th: "Redesign เว็บแอป Legacy ให้ทันสมัยและ Responsive ด้วย W3.CSS" },
      { en: "Wrote MSSQL stored procedures that serve data to other internal systems.", th: "เขียน MSSQL Stored Procedure เพื่อให้บริการข้อมูลแก่ระบบอื่นในองค์กร" },
    ],
  },
]

// Show the first few bullets so the timeline stays skimmable; the rest open on request.
const VISIBLE_BULLETS = 4
// Hide bullets only when at least two would be hidden; a 'Show 1 more' button costs as much space as the bullet.
const collapses = (n: number) => n > VISIBLE_BULLETS + 1
const EXPERIENCE_HIGHLIGHTS = {
  en: [
    'True Internet and entertainment',
    '5 releases',
    'product backlog and roadmap',
    'BPMN workflows',
    'event-driven architectures with message queues',
    '10+ API specifications',
    'Bangkok districts',
    'team of 10+',
    '10+ request types',
    'up to 5 suitable plans',
    '8 workflow processes',
    'moving query logic out of application code',
    'team of 13',
    '10+ projects',
    '4–5 prospective clients',
    '3 SaaS products',
    'every production line',
    'solution, database schema, and API specifications',
    'change request (CR)',
    'Change Advisory Board (CAB)',
    'production deployments',
    'The Voice',
    'unified True / dtac app',
    'system architecture, database schemas, and API specifications',
    'pre-sales',
    'manufacturing and logistics projects',
    'AI-assisted development tools',
    'redesigned loan-disbursement structure',
    'API specifications for disbursement',
    'GraphQL',
    'sequence diagram in PlantUML',
    'i-BOX',
    'live product demos',
    'pricing proposals',
    'Product Owner role',
    'multi-cloud ELT data pipelines across AWS, GCP, and Huawei',
    'billing data accuracy from near-zero to over 90%',
    'standardized integration interfaces and REST APIs',
    'integration errors by 30%+',
    '.NET Framework to .NET',
    'multiple SaaS product teams, including empeo',
    'technical lead',
    'cross-product integration and data migration',
    'API specifications and database schemas',
    'Azure Cloud',
    'last-mile delivery dispatching',
    'cluster → zone → driver',
    'complete, development-ready specifications',
    'Domain-Driven Design (DDD) and microservices architecture',
    'contract renewal system with personalized, promotion-based offers',
    'API ownership and data mapping',
    'service-request system',
    'Business Analyst role',
    'UI wireframes',
    'solution architecture on Angular and Spring Boot',
    'security team for review',
    'Lead, Quotation, and Policy .NET Core microservices',
    'quotation comparison',
    'commission-based discounting',
    'SQL Server database schemas',
    'K2 BlackPearl integration',
    'role-based approval flows',
    'ASP.NET MVC and SQL Server',
    'online access control system',
    'Bootstrap 4 and jQuery',
    'ASP.NET MVC (C#)',
    'controller, service, and repository layers',
    'Introduced stored procedures',
    'Entity Framework LINQ',
    'Monitoring system',
    'intra-mart',
    'VB.NET web portal',
    'legacy web applications',
    'MSSQL stored procedures',
  ],
  th: [
    'True Internet',
    '5 Release',
    'Product Backlog กับ Roadmap',
    'BPMN Workflow',
    'Event-driven Architecture ที่ใช้ Message Queue',
    'มากกว่า 10 ตัว',
    'เขตในกรุงเทพฯ',
    'มากกว่า 10 คน',
    'คำขอมากกว่า 10 ประเภท',
    'สูงสุด 5 แผน',
    'Workflow 8 ตัว',
    'ย้าย Query Logic ออกจากโค้ดแอป',
    'ทีม 13 คน',
    'มากกว่า 10 โปรเจกต์',
    'ลูกค้า 4–5 ราย',
    'SaaS 3 ตัว',
    'ทุกไลน์การผลิต',
    'Solution, Database Schema และ API Specification',
    'Change Request (CR)',
    'Change Advisory Board (CAB)',
    'Deploy ขึ้น Production ด้วยตัวเองทุกขั้นตอน',
    'The Voice',
    'System Architecture, Database Schema และ API Specification',
    'Pre-sales',
    'Manufacturing และ Logistics',
    'Claude, Codex และ Hermes Agent',
    'โครงสร้าง Loan Disbursement ใหม่',
    'API Specification ของการเบิกจ่าย',
    'GraphQL',
    'Sequence Diagram ด้วย PlantUML',
    'i-BOX',
    'Live Product Demo',
    'ใบเสนอราคา',
    'Product Owner',
    'Multi-cloud ELT Data Pipeline บน AWS, GCP และ Huawei',
    'ความแม่นยำของข้อมูล Billing จากแทบเป็นศูนย์ให้สูงกว่า 90%',
    'Integration Interface และ REST API ให้เป็นมาตรฐานเดียวกัน',
    'ลด Integration Error ได้มากกว่า 30%',
    '.NET Framework ไปสู่ .NET',
    'หลายทีม SaaS Product รวมถึง empeo',
    'Tech Lead',
    'Integrate และ Migrate ข้อมูลข้าม Product',
    'API Specification และ Database Schema ของแต่ละ Feature',
    'Azure Cloud',
    'Dispatch งานส่ง Last-mile',
    'Cluster → Zone → Driver',
    'Specification ฉบับสมบูรณ์',
    'DDD และ Microservices',
    'ระบบต่ออายุสัญญาของ True Online และ TrueMove H',
    'API Ownership และ Data Mapping',
    'ระบบ Service Request ระดับองค์กร',
    'บทบาท Business Analyst',
    'UI Wireframe',
    'Solution Architecture บน Angular และ Spring Boot',
    'ทีม Security',
    '.NET Core Microservice ของ Lead, Quotation และ Policy',
    'Quotation Comparison',
    'ส่วนลดจาก Commission',
    'Database Schema บน SQL Server',
    'เชื่อมต่อกับ K2 BlackPearl',
    'การอนุมัติตามบทบาททำงานได้ถูกต้อง',
    'ASP.NET MVC และ SQL Server',
    'ระบบ Access Control แบบออนไลน์',
    'Bootstrap 4 และ jQuery',
    'ASP.NET MVC (C#)',
    'Controller, Service และ Repository Layer',
    'ริเริ่มนำ Stored Procedure มาใช้',
    'Entity Framework LINQ',
    'Performance ของฐานข้อมูล',
    'ระบบ Monitoring การผลิต',
    'intra-mart',
    'Web Portal ด้วย VB.NET',
    'เว็บแอป Legacy',
    'MSSQL Stored Procedure',
  ],
}

function HighlightedExperienceText({ text, lang }: { text: string; lang: 'en' | 'th' }) {
  const highlights = EXPERIENCE_HIGHLIGHTS[lang]
  const escapedHighlights = [...highlights]
    .sort((a, b) => b.length - a.length)
    .map(phrase => phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  const pattern = new RegExp(`(${escapedHighlights.join('|')})`, 'gi')
  const highlighted = new Set(highlights.map(phrase => phrase.toLocaleLowerCase()))

  return <>{text.split(pattern).map((part, index) => highlighted.has(part.toLocaleLowerCase()) ? <mark key={index} className="testimonial-mark">{part}</mark> : part)}</>
}

export default function Experience() {
  const { lang } = useLang()
  const T = i18n.experience
  const [expanded, setExpanded] = useState<Record<number, boolean>>({})

  return (
    <section id="experience" className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">

      <RevealWrapper className="text-center mb-10 sm:mb-14">
        <div className="eyebrow-pill mb-4 mx-auto w-fit">
          <Briefcase size={12} />
          {T.eyebrow[lang]}
        </div>
        <h2 className="font-display font-extrabold tracking-tight text-theme text-[clamp(1.9rem,3vw,2.8rem)] mb-4">
          {T.title[lang]}
        </h2>
      </RevealWrapper>

      {/* Timeline */}
      <div className="relative">
        <div className="absolute left-5 top-6 bottom-6 w-px bg-gradient-to-b from-violet-600/60 via-blue-500/40 to-transparent hidden md:block" />

        <div className="flex flex-col gap-4">
          {experiences.map((exp, i) => (
            <RevealWrapper key={`${exp.company}-${i}`} delay={i * 70}>
              <div className="flex gap-5 items-start">
                {/* Icon */}
                <div className="hidden md:flex flex-col items-center shrink-0">
                  <div
                    className={`w-10 h-10 rounded-2xl flex items-center justify-center z-10 shadow-[0_6px_18px_rgba(124,58,237,0.32)] ${
                      exp.current
                        ? 'bg-gradient-to-br from-violet-600 to-blue-500 ring-4 ring-violet-500/20'
                        : 'bg-gradient-to-br from-violet-700 to-blue-600'
                    }`}
                  >
                    <exp.Icon size={18} className="text-white" strokeWidth={2} />
                  </div>
                </div>

                {/* Card */}
                <div className={`glass-card flex-1 p-6 md:p-7 ${exp.current ? 'border-violet-500/30 shadow-[0_4px_30px_rgba(124,58,237,0.12)]' : ''}`}>
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                    <div>
                      <h3 className="font-display font-bold text-[1.05rem] text-theme mb-1">{exp.role}</h3>
                      <span className="text-sm font-semibold gradient-text">{exp.company}</span>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap shrink-0">
                      <span className="tag-chip tag-chip--neutral">
                        {exp.period}
                      </span>
                      {exp.current && (
                        <span className="tag-chip tag-chip--highlight">
                          <span className="tag-chip-dot" aria-hidden="true" />
                          {T.active[lang]}
                        </span>
                      )}
                      {exp.badge && (
                        <span className="tag-chip tag-chip--neutral">{exp.badge[lang]}</span>
                      )}
                      {!exp.isBreak && (
                        <span className={`tag-chip ${exp.type ? 'tag-chip--contractor' : 'tag-chip--fulltime'}`}>
                          <span className="employment-chip-dot" aria-hidden="true" />
                          {exp.type ? T.contractor[lang] : T.fullTime[lang]}
                        </span>
                      )}
                    </div>
                  </div>

                  {exp.isBreak ? (
                    <p className="text-[0.875rem] text-theme2 leading-relaxed">{exp.keyNote[lang]}</p>
                  ) : (
                  <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-violet-500/20 bg-violet-500/[0.045] px-3.5 py-3">
                    <Sparkles
                      size={15}
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-violet-600 dark:text-violet-300"
                    />
                    <div className="min-w-0">
                      <p className="mb-0.5 text-[0.75rem] font-bold uppercase tracking-[0.1em] text-violet-700 dark:text-violet-300">
                        {T.keyHighlight[lang]}
                      </p>
                      <p className="text-[0.85rem] font-semibold leading-snug text-theme">
                        {exp.keyNote[lang]}
                      </p>
                    </div>
                  </div>
                  )}

                  <ul className="space-y-2">
                    {(expanded[i] || !collapses(exp.bullets.length) ? exp.bullets : exp.bullets.slice(0, VISIBLE_BULLETS)).map((b, bi) => (
                      <li key={bi} className="text-[0.875rem] text-theme2 flex gap-2.5 items-start leading-relaxed">
                        <span className="mt-2 w-1 h-1 rounded-full bg-violet-500/60 shrink-0" />
                        <span className="min-w-0 flex-1">
                          <HighlightedExperienceText text={b[lang]} lang={lang} />
                        </span>
                      </li>
                    ))}
                  </ul>
                  {collapses(exp.bullets.length) && (
                    <button
                      type="button"
                      onClick={() => setExpanded(e => ({ ...e, [i]: !e[i] }))}
                      aria-expanded={!!expanded[i]}
                      className="mt-3 inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 py-2 -ml-2 text-[0.8rem] font-semibold text-violet-600 hover:bg-violet-500/[0.08] dark:text-violet-300"
                    >
                      {expanded[i]
                        ? T.showLess[lang]
                        : T.showMore[lang].replace('{n}', String(exp.bullets.length - VISIBLE_BULLETS))}
                      <ChevronDown size={15} className={`transition-transform ${expanded[i] ? 'rotate-180' : ''}`} />
                    </button>
                  )}
                </div>
              </div>
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  )
}
