export type Lang = "en" | "th";

export const i18n = {
  nav: {
    toggleTheme: { en: "Toggle light or dark theme", th: "สลับโหมดสว่าง/มืด" },
    openMenu: { en: "Open menu", th: "เปิดเมนู" },
    skipToContent: { en: "Skip to content", th: "ข้ามไปที่เนื้อหา" },
    closeMenu: { en: "Close menu", th: "ปิดเมนู" },
    about: { en: "About", th: "เกี่ยวกับ" },
    experience: { en: "Experience", th: "ประสบการณ์" },
    projects: { en: "Projects", th: "โปรเจค" },
    skills: { en: "Skills", th: "ทักษะ" },
    education: { en: "Education", th: "การศึกษา" },
    careerPath: { en: "Career Path", th: "เส้นทางอาชีพ" },
    testimonials: { en: "Testimonials", th: "คำรับรอง" },
    personality: { en: 'How I Work', th: 'วิธีทำงาน' },
    mbti: { en: 'Personality', th: 'บุคลิกภาพ' },
    hobbies: { en: 'Hobbies', th: 'งานอดิเรก' },
    github: { en: "GitHub", th: "GitHub" },
    businessValue: { en: "Approach", th: "แนวทาง" },
    opportunities: { en: "Opportunities", th: "ตำแหน่งที่มองหา" },
    contact: { en: "Contact", th: "ติดต่อ" },
    hireMe: { en: "Contact", th: "ติดต่อ" },
  },
  aboutQuote: {
    // [text, highlighted] pairs, from the CV's professional summary
    quote: {
      en: [
        ["", false], ["10 years in tech", true], [": ", false], ["7 as a System Analyst", true], [" and 3 as a developer, working as a ", false],
        ["Technical Product Owner", true],
        [" on enterprise products. I define product requirements and design solutions with business, development, and QA teams. Strong in system design, APIs, databases, and ", false],
        ["microservices architecture", true], [", with ", false],
        ["hands-on RAG work", true], [", from a client proof of concept at Socket9 to LangGraph agent projects.", false],
      ],
      th: [
        ["ผมมี", false], ["ประสบการณ์สายเทคโนโลยี 10 ปี", true], [" แบ่งเป็น ", false], ["System Analyst 7 ปี", true], [" และ Developer 3 ปี ทำงานในบทบาท ", false],
        ["Technical Product Owner", true],
        [" ให้ Enterprise Product กำหนด Product Requirement และออกแบบ Solution ร่วมกับทีมธุรกิจ ทีมพัฒนา และทีม QA มีความเชี่ยวชาญด้าน System Design, API, Database และ ", false],
        ["Microservices Architecture", true], [" พร้อม", false],
        ["ประสบการณ์ลงมือทำ RAG", true], [" ตั้งแต่ Proof of Concept ให้ลูกค้าที่ Socket9 ไปจนถึงโปรเจกต์ Agent ด้วย LangGraph ครับ", false],
      ],
    },
    motto: {
      label: { en: "My Motto", th: "คติประจำใจ" },
      quote: {
        en: "I believe work isn't just about doing my part — it's about making a difference that truly improves the organization.",
        th: "ผมเชื่อว่างานที่ดีไม่ใช่แค่ทำหน้าที่ของตัวเอง แต่คือการสร้างความเปลี่ยนแปลงที่ทำให้องค์กรดีขึ้นอย่างแท้จริง",
      },
    },
    by: { en: "Ittikorn (Aof) Sopawan", th: "อิทธิกร (อ๊อฟ) โสภาวรรณ" },
    role: { en: "Technical Product Owner · System Analyst · Solution Architect", th: "Technical Product Owner · System Analyst · Solution Architect" },
  },
  hobbies: {
    eyebrow: { en: "Beyond Work", th: "Beyond Work" },
    title: { en: "Life Outside the Desk", th: "Life Outside the Desk" },
    subtitle: {
      en: "A little about me outside of work — the things that keep me curious, happy, and recharged.",
      th: "ขอแนะนำอีกมุมหนึ่งของผมนอกเวลางาน กับสิ่งเล็ก ๆ ที่ช่วยเติมพลังและความสุขในแต่ละวันครับ",
    },
    items: [
      {
        icon: "tv",
        title: { en: "Anime & Manhwa", th: "อนิเมะและมังฮวา" },
        desc: { en: "I enjoy unwinding with Japanese anime, and I'm always happy to talk about a good manhwa.", th: "ผมชอบผ่อนคลายด้วยการดูอนิเมะญี่ปุ่น และยินดีมากครับถ้าได้คุยเรื่องมังฮวาเรื่องโปรด" },
        tagsLabel: { en: "Manhwa favorites", th: "มังฮวาเรื่องโปรด" },
        tags: ["Mercenary Enrollment", "Solo Leveling", "Omniscient Reader"],
      },
      {
        icon: "sport",
        title: { en: "Football & Basketball", th: "ฟุตบอลและบาสเกตบอล" },
        desc: { en: "I'm a proud Liverpool FC supporter, and I love getting out to play football and basketball.", th: "ผมเป็นแฟนลิเวอร์พูล และชอบออกไปเล่นฟุตบอลกับบาสเกตบอลเพื่อขยับร่างกายและพบปะเพื่อน ๆ ครับ" },
        tagsLabel: { en: "Team", th: "ทีมที่เชียร์" },
        tags: ["Liverpool FC"],
      },
      {
        icon: "paw",
        title: { en: "Dogs & Cats", th: "น้องหมาและน้องแมว" },
        desc: { en: "I'm a dog lover at heart, and I have a soft spot for cats as well.", th: "ผมรักน้องหมาเป็นพิเศษ และก็เอ็นดูน้องแมวไม่แพ้กันครับ" },
      },
      {
        icon: "food",
        title: { en: "Food & Drink", th: "อาหารและเครื่องดื่ม" },
        desc: { en: "I enjoy discovering good food. I don't drink beer or alcohol, but I'm always up for a nice meal together.", th: "ผมชอบตามหาร้านอร่อย ๆ แม้จะไม่ดื่มเบียร์หรือแอลกอฮอล์ แต่ยินดีร่วมโต๊ะทานข้าวด้วยกันเสมอครับ" },
      },
      {
        icon: "heart",
        title: { en: "Family", th: "ครอบครัว" },
        desc: {
          en: "My family means a great deal to me. I cherish the time we spend together and the moments we share.",
          th: "ครอบครัวมีความหมายกับผมมากครับ ผมให้ความสำคัญกับเวลาที่ได้อยู่ด้วยกัน และช่วงเวลาดี ๆ ที่ได้แบ่งปันร่วมกัน",
        },
        highlight: true,
      },
      {
        icon: "game",
        title: { en: "Gamer Life", th: "ชีวิตเกมเมอร์" },
        desc: {
          en: "I love playing games — it's my favorite way to unwind, and I enjoy the strategy and teamwork that a good game brings.",
          th: "ผมชอบเล่นเกมมาก เป็นวิธีพักผ่อนที่ชอบที่สุด และสนุกกับการวางแผนและการเล่นเป็นทีมที่เกมดี ๆ มอบให้ครับ",
        },
        highlight: true,
      },
    ],
  },
  scrollHint: { en: "Scroll for more", th: "เลื่อนดูต่อ" },
  scrollToTop: { en: "Back to top", th: "กลับขึ้นด้านบน" },
  musicPlayer: {
    play: { en: "Play background music", th: "เล่นเพลงพื้นหลัง" },
    pause: { en: "Pause background music", th: "หยุดเพลงพื้นหลัง" },
    autoplayBlocked: { en: "Click to start music", th: "คลิกเพื่อเริ่มเล่นเพลง" },
    promptTitle: { en: "This site has background music", th: "เว็บนี้มีเพลงประกอบ" },
    promptBody: { en: "Your browser paused it. Turn it on for the full experience?", th: "เบราว์เซอร์หยุดเสียงไว้ เปิดเพลงฟังระหว่างดูเว็บไหม?" },
    promptAccept: { en: "Play music", th: "เปิดเพลง" },
    promptDismiss: { en: "Not now", th: "ไว้ก่อน" },
  },
  hero: {
    badge: {
      en: "Actively Seeking Now",
      th: "กำลังหางานอย่างจริงจัง",
    },
    openToWork: {
      badge: { en: "Open to Work", th: "Open to Work" },
      viewDetails: { en: "View Roles", th: "ดูตำแหน่งงาน" },
      title: { en: "Open to the right opportunity", th: "พร้อมรับโอกาสที่ใช่" },
      pitch: {
        en: "A system analyst and solution architect who turns business goals into systems that ship — 10 years in tech (7 as a System Analyst, 3 as a developer) across enterprise, e-commerce, logistics and cloud.",
        th: "System Analyst และ Solution Architect ที่เปลี่ยนเป้าหมายธุรกิจให้เป็นระบบที่ใช้งานได้จริง ประสบการณ์ 10 ปี (System Analyst 7 ปี และ Developer 3 ปี) ใน Enterprise, E-Commerce, Logistics และ Cloud",
      },
      rolesTitle: { en: "Roles I'm looking for", th: "ตำแหน่งที่มองหา" },
      cultureTitle: { en: "We're a great match if you…", th: "เราเหมาะกันถ้าคุณ…" },
      culture: [
        {
          en: "Value people who stay focused and deliver under pressure.",
          th: "ให้คุณค่ากับคนที่ทำงานภายใต้แรงกดดันได้ โดยยังโฟกัสกับการส่งมอบงาน",
        },
        {
          en: "Encourage ideas beyond anyone's formal role when they can improve the work.",
          th: "เปิดพื้นที่ให้ทุกคนเสนอไอเดียเกินขอบเขตหน้าที่ หากช่วยพัฒนางาน",
        },
      ],
      lookingFor: { en: "Looking for", th: "กำลังมองหา" },
      celebrate: { en: "🎉 Officially open to work · 30-day notice", th: "🎉 เปิดหางานแล้วจ้า · แจ้งล่วงหน้า 30 วัน" },
      roles: [
        {
          name: "Technical Product Owner",
          tagline: {
            en: "Turn business strategy into a product roadmap teams can actually ship",
            th: "เปลี่ยน Business Strategy ให้เป็น Product Roadmap ที่ทีมส่งมอบได้จริง",
          },
          why: {
            en: "I've sat on both sides — writing specs as an SA and running Scrum for delivery teams — so the roadmap I own is one engineering can actually build.",
            th: "ผมเคยอยู่ทั้งฝั่งเขียน Spec ในฐานะ SA และฝั่งนำ Scrum ให้ทีม Delivery เลยวาง Roadmap ที่ทีม Engineering ทำได้จริง ไม่ใช่แค่สวยบนกระดาษ",
          },
          metrics: [
            { value: "Scrum", label: { en: "Led full ceremonies at True (X10)", th: "นำ Scrum ครบทุก Ceremony ที่ True (X10)" } },
            { value: ".NET", label: { en: "Legacy modernization at Buzzebees", th: "Modernize ระบบ Legacy ที่ Buzzebees" } },
            { value: "10 yrs", label: { en: "From developer to supervisor", th: "จาก Developer สู่ Supervisor" } },
          ],
          evidence: [
            { company: "True Corporation (X10)", text: { en: "Delivered a contract-renewal product with personalized promotions; ran grooming, planning, sprint and review across business, dev and QA.", th: "ส่งมอบระบบต่ออายุสัญญาพร้อมโปรโมชันเฉพาะบุคคล นำ Grooming, Planning, Sprint และ Review ร่วมกับ Business, Dev และ QA" } },
            { company: "Buzzebees", text: { en: "Optimized core workflows and upgraded legacy .NET Framework to .NET for an e-commerce platform.", th: "ปรับ Core Workflow และอัปเกรด .NET Framework เป็น .NET ให้แพลตฟอร์ม E-Commerce" } },
            { company: "Socket9", text: { en: "Shaped key features with clients in pre-sales, then carried them through to delivery.", th: "กำหนด Key Features ร่วมกับลูกค้าตั้งแต่ Pre-sales และพาไปจนถึง Delivery" } },
          ],
          toolkit: ["Scrum", "Backlog Prioritization", "User Story", "Roadmap", "Stakeholder Alignment", "API Product"],
          plan: [
            { en: "Week 1–4: meet stakeholders, map the current product, backlog and pain points", th: "สัปดาห์ 1–4: คุย Stakeholder ทำความเข้าใจ Product, Backlog และ Pain Point ปัจจุบัน" },
            { en: "Month 2: agree on a roadmap with clear outcomes and a groomed backlog", th: "เดือนที่ 2: วาง Roadmap ที่มี Outcome ชัดเจน และ Backlog ที่พร้อม Sprint" },
            { en: "Month 3: ship the first roadmap milestone and set a delivery rhythm", th: "เดือนที่ 3: ส่งมอบ Milestone แรก และตั้งจังหวะการ Delivery ของทีม" },
          ],
          focus: [
            { title: "Own Product Roadmap", desc: { en: "Set direction and prioritize the backlog with the business", th: "กำหนดทิศทางและจัด Priority ของ Backlog ร่วมกับฝั่ง Business" } },
            { title: "Lead Dev Squad", desc: { en: "Run Scrum/Agile for the squad, from sprint planning to release", th: "นำทีม Developer ด้วย Scrum/Agile ตั้งแต่ Sprint Planning ถึง Release" } },
            { title: "Digital Transformation", desc: { en: "Move the organization from legacy systems to a modern platform", th: "พาองค์กรจากระบบ Legacy ไปสู่ Modern Platform" } },
            { title: "Data/API Product", desc: { en: "Own API platforms, data platforms and integration hubs", th: "ดูแล Product ประเภท API Platform, Data Platform และ Integration Hub" } },
          ],
        },
        {
          name: "System Analyst",
          tagline: {
            en: "Set the SA standard for the AI era and turn requirements into specs teams trust",
            th: "วาง Standard ของงาน SA ให้ทันยุค AI และเปลี่ยน Requirement ให้เป็น Spec ที่ทีมเชื่อมั่น",
          },
          why: {
            en: "7 years as a System Analyst turning messy requirements into specs, APIs and data models — with measurable results, not just documents.",
            th: "7 ปีในบทบาท System Analyst ที่เปลี่ยน Requirement ที่ยุ่งเหยิงให้เป็น Spec, API และ Data Model ที่ชัดเจน พร้อมผลลัพธ์ที่วัดได้ ไม่ใช่แค่เอกสาร",
          },
          metrics: [
            { value: "90%+", label: { en: "Billing data accuracy (from near-zero)", th: "ความแม่นยำข้อมูล Billing (จากเกือบศูนย์)" } },
            { value: "−30%", label: { en: "Integration errors after API standards", th: "Integration Error หลังวาง API Standard" } },
            { value: "Supervisor", label: { en: "Led SA work at Socket9", th: "เคยดูแลงาน SA ที่ Socket9" } },
          ],
          evidence: [
            { company: "True IDC (AriseIDC)", text: { en: "Redesigned billing workflows and validation logic across AWS, GCP and Huawei, lifting accuracy to 90%+.", th: "ออกแบบ Workflow และ Validation Logic ของ Billing ข้าม AWS, GCP และ Huawei ใหม่ จนแม่นยำกว่า 90%" } },
            { company: "Buzzebees", text: { en: "Standardized integration interfaces and APIs, cutting integration errors by 30%+.", th: "วางมาตรฐาน Integration Interface และ API ลด Integration Error ได้มากกว่า 30%" } },
            { company: "Socket9", text: { en: "Reviewed technical solutions and kept documentation and knowledge bases that onboarded new team members fast.", th: "Review Technical Solution และดูแล Documentation/Knowledge Base ที่ช่วย Onboard ทีมได้เร็ว" } },
          ],
          toolkit: ["Use Case", "Sequence Diagram", "ERD / Data Model", "API Spec (OpenAPI)", "BPMN", "AI-assisted Analysis"],
          plan: [
            { en: "Week 1–4: learn the domain, review existing specs and find the gaps", th: "สัปดาห์ 1–4: เรียนรู้ Domain, Review Spec เดิม และหา Gap" },
            { en: "Month 2: set SA templates and an AI-assisted workflow the team can reuse", th: "เดือนที่ 2: วาง Template และ AI-assisted Workflow ของ SA ที่ทีมใช้ซ้ำได้" },
            { en: "Month 3: measurably faster spec turnaround with less rework", th: "เดือนที่ 3: ทำ Spec ได้เร็วขึ้นและลด Rework อย่างวัดผลได้" },
          ],
          focus: [
            { title: "SA Standards for the AI Era", desc: { en: "Define SA standards and workflows that use AI to boost productivity", th: "วาง Standard และ Workflow ของ SA ที่ใช้ AI ช่วยเพิ่ม Productivity" } },
            { title: "Requirement → Spec", desc: { en: "Gather requirements into specs, flows, use cases and data models", th: "เก็บ Requirement แล้วเขียน Spec, Flow, Use Case และ Data Model" } },
            { title: "Integration Design", desc: { en: "Design APIs and integrations between systems, including third parties", th: "ออกแบบ API และ Integration ระหว่างระบบ รวมถึง Third-party" } },
            { title: "Lead SA Team", desc: { en: "Lead a team of analysts and review specs at supervisor level", th: "ดูแลทีม SA และ Review Spec ในระดับ Supervisor" } },
            { title: "Process Improvement", desc: { en: "Analyze and redesign business processes", th: "วิเคราะห์และออกแบบ Business Process ใหม่" } },
          ],
        },
        {
          name: "Solution Architect",
          tagline: {
            en: "Find new solutions that move the organization forward, from concept to production",
            th: "หา Solution ใหม่ๆ ที่ช่วยพัฒนาองค์กร ตั้งแต่ Concept จนถึง Production",
          },
          why: {
            en: "I design architecture with the delivery team in mind — from multi-cloud data pipelines to DDD microservices — and I can sell it to clients too.",
            th: "ผมออกแบบ Architecture โดยคิดถึงทีมที่ต้อง Delivery จริง ตั้งแต่ Multi-cloud Data Pipeline ไปจนถึง DDD Microservices และนำเสนอให้ลูกค้าเข้าใจได้",
          },
          metrics: [
            { value: "3 Clouds", label: { en: "AWS · GCP · Huawei pipelines", th: "Pipeline บน AWS · GCP · Huawei" } },
            { value: "DDD", label: { en: "Microservices at True (X10)", th: "Microservices ที่ True (X10)" } },
            { value: "Pre-sales", label: { en: "Client-facing solution design", th: "ออกแบบ Solution ร่วมกับลูกค้า" } },
          ],
          evidence: [
            { company: "True IDC (AriseIDC)", text: { en: "Designed multi-cloud ELT pipelines for unified billing insights across AWS, GCP and Huawei.", th: "ออกแบบ Multi-cloud ELT Pipeline เพื่อรวม Billing Insight จาก AWS, GCP และ Huawei" } },
            { company: "Socket9", text: { en: "Led system design for manufacturing and logistics — factory operations to distribution — and presented solutions in pre-sales.", th: "นำการออกแบบระบบ Manufacturing และ Logistics ตั้งแต่ Factory Operation ถึง Distribution และนำเสนอ Solution ในงาน Pre-sales" } },
            { company: "True Corporation (X10)", text: { en: "Defined API ownership and data mapping across services using DDD and microservices.", th: "กำหนด API Ownership และ Data Mapping ระหว่าง Service ด้วย DDD และ Microservices" } },
          ],
          toolkit: ["DDD", "Event-Driven", "Microservices", "Cloud Architecture", ".NET", "C4 Model"],
          plan: [
            { en: "Week 1–4: map the current architecture, risks and tech debt", th: "สัปดาห์ 1–4: ทำ Map ของ Architecture ปัจจุบัน ความเสี่ยง และ Tech Debt" },
            { en: "Month 2: propose a target architecture and a phased roadmap", th: "เดือนที่ 2: เสนอ Target Architecture และ Roadmap แบบเป็น Phase" },
            { en: "Month 3: prove it with a first slice in production", th: "เดือนที่ 3: พิสูจน์ด้วย Slice แรกที่ขึ้น Production จริง" },
          ],
          focus: [
            { title: "Explore New Solutions", desc: { en: "Research and evaluate new solutions and technologies for the organization", th: "ค้นหาและประเมิน Solution/Technology ใหม่ๆ เพื่อพัฒนาองค์กร" } },
            { title: "Microservices / EDA / DDD", desc: { en: "Design microservices and event-driven systems with DDD", th: "ออกแบบระบบแบบ Microservices และ Event-Driven ด้วย DDD" } },
            { title: "Pre-sales Solution", desc: { en: "Shape solutions with clients and present proposals", th: "ออกแบบ Solution ร่วมกับลูกค้าและนำเสนอ Proposal" } },
          ],
        },
      ],
      employmentTitle: { en: "Employment type", th: "ประเภทการจ้าง" },
      employment: [
        { title: "Full-time", desc: { en: "Permanent role", th: "พนักงานประจำ" } },
      ],
      tabLabels: {
        focus: { en: "What I'll focus on", th: "สิ่งที่ผมจะทำให้" },
        proof: { en: "Proof from real work", th: "ผลงานจริงที่พิสูจน์แล้ว" },
        toolkit: { en: "Toolkit", th: "เครื่องมือที่ใช้" },
        plan: { en: "My first 90 days", th: "90 วันแรกของผม" },
      },
      conditionsTitle: { en: "Work style", th: "รูปแบบการทำงาน" },
      conditions: [
        { title: "Hybrid", desc: { en: "e.g. 2 days office / 3 days online", th: "เช่น เข้า Office 2 วัน / Online 3 วัน" } },
        { title: "Remote", desc: { en: "Open to fully remote", th: "ทำงาน Remote ได้" } },
      ],
      fitTitle: { en: "Where I can add value", th: "บริบทที่ผมช่วยสร้างคุณค่าได้" },
      fit: {
        en: [
          "Are building or modernizing an enterprise platform",
          "Need someone who speaks both business and tech",
          "Work in complex domains like e-commerce, logistics or cloud",
          "Are moving toward DDD, event-driven or microservices",
          "Want a hands-on lead for client-facing solution design",
        ],
        th: [
          "กำลังสร้างหรือปรับปรุงแพลตฟอร์มระดับ Enterprise",
          "ต้องการคนที่สื่อสารได้ทั้งฝั่งธุรกิจและเทคนิค",
          "ทำงานในโดเมนซับซ้อน เช่น E-Commerce, Logistics หรือ Cloud",
          "กำลังขยับไปสู่ DDD, Event-Driven หรือ Microservices",
          "ต้องการคนนำออกแบบ Solution ที่คุยกับลูกค้าได้",
        ],
      },
      facts: {
        years: { en: "Years experience", th: "ปีประสบการณ์" },
        languages: { en: "Working languages", th: "ภาษาที่ใช้ทำงาน" },
        level: { en: "Current level", th: "ระดับปัจจุบัน" },
        levelValue: { en: "Senior SA", th: "Senior SA" },
        notice: { en: "Notice period", th: "แจ้งล่วงหน้า" },
        noticeValue: { en: "30 days", th: "30 วัน" },
      },
      location: { en: "Based in Thailand", th: "อยู่ที่ประเทศไทย" },
      packageNote: {
        en: "Package discussed based on role & scope",
        th: "แพ็กเกจพิจารณาตามตำแหน่งและขอบเขตงาน",
      },
      contact: { en: "Discuss role & package", th: "สอบถามตำแหน่งและแพ็กเกจ" },
      call: { en: "Call me", th: "โทรหาผม" },
      close: { en: "Close dialog", th: "ปิดหน้าต่าง" },
    },
    name: { en: "Ittikorn (Aof) Sopawan", th: "อิทธิกร (อ๊อฟ) โสภาวรรณ" },
    headline: { en: "Business & Technology Solution Leader", th: "Business & Technology Solution Leader" },
    tagline: { en: "Turning Business Vision into Technology That Works.", th: "เปลี่ยนวิสัยทัศน์ทางธุรกิจให้เป็นเทคโนโลยีที่ใช้งานได้จริง" },
    intro: [
      {
        en: "I work where business strategy meets technology delivery. I take complex business needs and turn them into practical solutions, systems that scale, and results the organization can see.",
        th: "ผมทำงานตรงจุดที่กลยุทธ์ธุรกิจมาเจอกับการส่งมอบเทคโนโลยี รับโจทย์ธุรกิจที่ซับซ้อนมาเปลี่ยนเป็นทางออกที่ใช้ได้จริง ระบบที่รองรับการเติบโต และผลลัพธ์ที่องค์กรเห็นได้",
      },
      {
        en: "With 10 years across software development, system analysis, solution architecture, product ownership, and technical leadership, I cover the whole solution lifecycle: understanding the business challenge, shaping the solution, aligning the teams, and delivering the system into production.",
        th: "ด้วยประสบการณ์ 10 ปีทั้งงานพัฒนาซอฟต์แวร์ วิเคราะห์ระบบ ออกแบบ Solution Architecture ดูแล Product และนำทีมเทคนิค ผมทำงานได้ครบทั้งวงจร ตั้งแต่ทำความเข้าใจโจทย์ธุรกิจ ออกแบบทางออก ทำให้ทีมเห็นตรงกัน ไปจนถึงส่งระบบขึ้น Production",
      },
    ],
    lifecycle: [
      { label: { en: "Understand", th: "เข้าใจโจทย์" }, desc: { en: "the business challenge", th: "ปัญหาของธุรกิจ" } },
      { label: { en: "Shape", th: "ออกแบบ" }, desc: { en: "the solution", th: "ทางออกที่ใช้ได้จริง" } },
      { label: { en: "Align", th: "ให้ทีมเห็นตรงกัน" }, desc: { en: "the teams", th: "ธุรกิจและทีมพัฒนา" } },
      { label: { en: "Deliver", th: "ส่งมอบ" }, desc: { en: "into production", th: "ขึ้น Production" } },
    ],
    lifecycleLabel: { en: "How I work across the solution lifecycle", th: "วิธีที่ผมทำงานตลอดวงจรของ Solution" },
    ageLabel: { en: "Years Old", th: "อายุ" },
    languagesLabel: { en: "Working languages", th: "ภาษาที่ใช้ทำงาน" },
    referencesLabel: { en: "Testimonials", th: "คำรับรอง" },
    yearsLabel: { en: "Years Experience", th: "ปีประสบการณ์" },
    teamLabel: { en: "Team Led", th: "คนในทีมที่ดูแล" },
    noticeLabel: { en: "Notice Period", th: "แจ้งล่วงหน้า" },
    specialties: { en: "Specialties", th: "ความเชี่ยวชาญ" },
    supervisor: { en: "Senior System Analyst @ TUC", th: "Senior System Analyst @ TUC" },
    cta: {
      download: { en: "Download Resume", th: "ดาวน์โหลดเรซูเม่" },
      projects: { en: "Explore My Work", th: "ดูผลงาน" },
      contact: { en: "Let's Connect", th: "คุยกัน" },
    },
    resumePreview: {
      title: { en: "Resume preview", th: "ตัวอย่างเรซูเม่" },
      openInNewTab: { en: "Open PDF in a new tab", th: "เปิด PDF ในแท็บใหม่" },
    },
  },
  whatIBring: {
    eyebrow: { en: "My Value", th: "My Value" },
    title: { en: "What I Bring", th: "What I Bring" },
    items: [
      {
        title: { en: "Business Perspective", th: "Business Perspective" },
        desc: { en: "Understanding business goals, processes, and opportunities.", th: "เข้าใจเป้าหมาย กระบวนการ และโอกาสทางธุรกิจ" },
        metric: "200+",
        proof: { en: "customer accounts' billing I owned as Product Owner", th: "บัญชีลูกค้าที่ผมดูแลระบบ Billing ในฐานะ Product Owner" },
        source: "True IDC",
        chips: ["BPMN", "User Stories", "Product Backlog"],
      },
      {
        title: { en: "Technology Perspective", th: "Technology Perspective" },
        desc: { en: "Designing systems, architectures, data models, and integrations.", th: "ออกแบบระบบ Architecture, Data Model และการเชื่อมต่อระหว่างระบบ" },
        metric: "10+",
        proof: { en: "API specifications for BAAC loan disbursement", th: "API Specification สำหรับระบบเบิกจ่ายสินเชื่อของ ธ.ก.ส." },
        source: "SCB TechX",
        chips: ["ERD", "OpenAPI", "Microservices"],
      },
      {
        title: { en: "Leadership Perspective", th: "Leadership Perspective" },
        desc: { en: "Aligning stakeholders, guiding teams, and moving solutions toward delivery.", th: "ทำให้ Stakeholder เห็นตรงกัน นำทีม และพาทางออกไปจนถึงการส่งมอบ" },
        metric: "13 · 10+",
        proof: { en: "people led across more than 10 projects", th: "คนในทีมที่ผมดูแล ในมากกว่า 10 โปรเจกต์" },
        source: "Socket9",
        chips: ["Scrum", "Stakeholder Alignment", "Spec Review"],
      },
    ],
  },
  businessValue: {
    eyebrow: { en: "Approach", th: "Approach" },
    title: { en: "How I Create Business Value", th: "How I Create Business Value" },
    intro: {
      en: "Everyone on a product team owns the product. I own it from the technology side, with hands-on Product Owner experience at True IDC.",
      th: "ทุกคนในทีมเป็นเจ้าของ Product ร่วมกัน ผมเป็นเจ้าของจากฝั่งเทคโนโลยี และเคยทำหน้าที่ Product Owner จริงที่ True IDC",
    },
    exampleLabel: { en: "One real example, start to finish: the True IDC billing fix", th: "ตัวอย่างจริงตั้งแต่ต้นจนจบ: การแก้ระบบ Billing ที่ True IDC" },
    steps: [
      {
        title: { en: "Start from the business outcome", th: "เริ่มจากผลลัพธ์ทางธุรกิจ" },
        desc: { en: "What has to change for the business, and how we'll know it worked.", th: "ธุรกิจต้องเปลี่ยนอะไร และเราจะรู้ได้อย่างไรว่าสำเร็จ" },
        example: { en: "Bill the 200+ accounts that couldn't be billed.", th: "ทำให้บัญชีกว่า 200 บัญชีที่ออกบิลไม่ได้ กลับมาออกบิลได้" },
        chips: ["Requirements", "BPMN"],
      },
      {
        title: { en: "Shape the smallest solution that works", th: "ออกแบบทางออกที่เล็กที่สุดแต่ใช้ได้จริง" },
        desc: { en: "Requirements, architecture, and data designed for that outcome, not for completeness.", th: "Requirement, Architecture และข้อมูล ออกแบบเพื่อผลลัพธ์นั้น ไม่ใช่เพื่อให้ครบทุกอย่าง" },
        example: { en: "Proved the numbers with a proof of concept before building the pipeline.", th: "พิสูจน์ตัวเลขด้วย PoC ก่อนสร้าง Pipeline จริง" },
        chips: ["Proof of Concept", "ERD", "Data Pipeline"],
      },
      {
        title: { en: "Keep business and engineering on the same page", th: "ให้ฝั่งธุรกิจกับทีมพัฒนาเข้าใจตรงกัน" },
        desc: { en: "Specs, reviews, and decisions both sides can read.", th: "Spec, การ Review และการตัดสินใจที่ทั้งสองฝั่งอ่านแล้วเข้าใจ" },
        example: { en: "Verified the figures with stakeholders before go-live.", th: "ตรวจตัวเลขร่วมกับ Stakeholder ก่อนขึ้นระบบจริง" },
        chips: ["Specifications", "Reviews"],
      },
      {
        title: { en: "Check the result after go-live", th: "ตรวจผลหลังขึ้นระบบจริง" },
        desc: { en: "Measure whether the business outcome actually happened.", th: "วัดว่าผลลัพธ์ทางธุรกิจเกิดขึ้นจริงหรือไม่" },
        example: { en: "190+ of 200+ accounts now bill correctly, up from none.", th: "ออกบิลได้ถูกต้องมากกว่า 190 จาก 200+ บัญชี จากเดิมที่ออกไม่ได้เลย" },
        chips: ["UAT", "Stakeholder Sign-off"],
      },
    ],
  },
  opportunities: {
    eyebrow: { en: "Open to Work", th: "Open to Work" },
    title: { en: "Career Opportunities", th: "Career Opportunities" },
    subtitle: {
      en: "The roles I'm looking for and the results I'd bring to each.",
      th: "ตำแหน่งที่ผมมองหา และผลงานที่ผมนำไปได้ในแต่ละบทบาท",
    },
    details: { en: "See role details", th: "ดูรายละเอียดตำแหน่ง" },
  },
  experience: {
    eyebrow: { en: "Career Journey", th: "Career Journey" },
    title: { en: "Where I've Delivered", th: "Where I've Delivered" },
    active: { en: "Active", th: "ปัจจุบัน" },
    keyHighlight: { en: "Key contribution", th: "ผลงานเด่น" },
    contractor: { en: "Contractor", th: "Contractor" },
    fullTime: { en: "Full-time", th: "พนักงานประจำ" },
    showMore: { en: "Show {n} more", th: "ดูเพิ่มอีก {n} ข้อ" },
    showLess: { en: "Show less", th: "ย่อลง" },
  },
  projects: {
    eyebrow: { en: "Case Studies", th: "Case Studies" },
    title: { en: "Problems I've Solved", th: "Problems I've Solved" },
    subtitle: {
      en: "One problem told in full, then more systems I've delivered.",
      th: "เล่าเต็ม ๆ หนึ่งปัญหา ตามด้วยระบบอื่นที่ผมส่งมอบ",
    },
    caseStudy: {
      title: { en: "Making a billing system bill again", th: "ทำให้ระบบ Billing ออกบิลได้อีกครั้ง" },
      context: { en: "True IDC (AriseIDC) · Senior System Analyst & Product Owner · 2–3 months", th: "True IDC (AriseIDC) · Senior System Analyst & Product Owner · 2–3 เดือน" },
      problemLabel: { en: "Problem", th: "Problem" },
      problem: {
        en: "A multi-cloud billing system was already running, but its numbers couldn't be used for invoices: the calculation method and the data sources were wrong. None of the 200+ customer accounts could be billed from it.",
        th: "มีระบบ Billing หลาย Cloud ใช้งานอยู่แล้ว แต่ตัวเลขเอาไปออก Invoice ไม่ได้ เพราะวิธีคำนวณและแหล่งข้อมูลผิด ลูกค้ามากกว่า 200 บัญชีออกบิลจากระบบนี้ไม่ได้เลย",
      },
      roleLabel: { en: "My Role", th: "My Role" },
      role: {
        en: "I traced how the numbers were calculated before they became invoices, then built a proof of concept on the correct data sources to show the figures came out right.",
        th: "ไล่ดูวิธีคำนวณตัวเลขก่อนที่จะกลายเป็น Invoice แล้วทำ Proof of Concept ด้วยแหล่งข้อมูลที่ถูกต้อง เพื่อพิสูจน์ว่าได้ตัวเลขที่ถูก",
      },
      approachLabel: { en: "Approach", th: "Approach" },
      approach: [
        { en: "Picked the correct data sources.", th: "เลือกแหล่งข้อมูลที่ถูกต้อง" },
        { en: "Built the data pipeline to load and transform data the way the proof of concept did.", th: "สร้าง Data Pipeline ให้ Load และ Transform ข้อมูลตามแบบที่ PoC พิสูจน์แล้ว" },
        { en: "Verified the figures with stakeholders.", th: "ตรวจตัวเลขร่วมกับ Stakeholder" },
      ],
      outcomeLabel: { en: "Outcome", th: "Outcome" },
      outcome: {
        en: "Within 2–3 months, 190+ of 200+ accounts billed correctly, and billing data accuracy rose from near-zero to over 90%. The remaining accounts need a manual monthly setting, such as how much of a pooled discount a customer applies and to which products.",
        th: "ภายใน 2–3 เดือน ออกบิลได้ถูกต้องมากกว่า 190 จาก 200+ บัญชี และความแม่นยำของข้อมูล Billing เพิ่มจากแทบเป็นศูนย์เป็นมากกว่า 90% ส่วนบัญชีที่เหลือต้องตั้งค่าเองทุกเดือน เช่น ลูกค้าจะใช้ส่วนลดจาก Pool เท่าไหร่ และกับ Product ไหน",
      },
      before: { en: "Before: 0 of 200+ accounts billable", th: "ก่อน: ออกบิลได้ 0 จาก 200+ บัญชี" },
      after: { en: "After: 190+ of 200+ accounts billable", th: "หลัง: ออกบิลได้ 190+ จาก 200+ บัญชี" },
    },
    moreTitle: { en: "More Projects", th: "More Projects" },
  },

  skills: {
    eyebrow: { en: "Capabilities", th: "Capabilities" },
    title: { en: "What I Work With", th: "What I Work With" },
    subtitle: {
      en: "A broad stack spanning enterprise architecture, cloud, backend, and AI tooling.",
      th: "ครอบคลุม Enterprise Architecture, Cloud, Backend และเครื่องมือ AI",
    },
    groups: {
      skills: {
        title: { en: "Analysis & Architecture", th: "Analysis & Architecture" },
        desc: { en: "How I design and shape systems", th: "แนวคิดและวิธีที่ผมใช้ออกแบบระบบ" },
      },
      stacks: {
        title: { en: "Development", th: "Development" },
        desc: { en: "Languages, frameworks and databases I build with", th: "ภาษา Framework และ Database ที่ผมใช้พัฒนา" },
      },
      technologies: {
        title: { en: "Cloud & Delivery", th: "Cloud & Delivery" },
        desc: { en: "Cloud, DevOps and the tools around delivery", th: "Cloud, DevOps และเครื่องมือที่ใช้ส่งมอบงาน" },
      },
      ai: {
        title: { en: "AI-assisted Work", th: "AI-assisted Work" },
        desc: { en: "AI tools and practices in my daily workflow", th: "เครื่องมือและแนวทาง AI ที่ผมใช้ในงานทุกวัน" },
      },
    },
    core: { en: "Core", th: "ถนัดที่สุด" },
    softTitle: { en: "Leadership & Collaboration", th: "Leadership & Collaboration" },
  },
  certifications: {
    eyebrow: { en: "Credentials", th: "Credentials" },
    title: { en: "Education & Languages", th: "Education & Languages" },
    degreeLevel: { en: "Undergraduate Degree", th: "ปริญญาตรี" },
    subtitle: {
      en: "Academic foundation and communication capabilities.",
      th: "พื้นฐานทางวิชาการและความสามารถด้านการสื่อสาร",
    },
    edLabel: { en: "Education", th: "การศึกษา" },
    degree: { en: "Bachelor of Science in Computer Engineering", th: "วิศวกรรมศาสตรบัณฑิต สาขาวิศวกรรมคอมพิวเตอร์" },
    thai: { en: "Thai", th: "ภาษาไทย" },
    english: { en: "English", th: "ภาษาอังกฤษ" },
    native: { en: "Native", th: "ภาษาแม่" },
    intermediate: { en: "Intermediate", th: "ปานกลาง" },
    langLabel: { en: "Languages", th: "ภาษา" },
    nextLabel: { en: "Certification", th: "Certification" },
    nextTitle: { en: "AI Certification", th: "AI Certification" },
    nextStatus: { en: "Next up", th: "เป้าหมายถัดไป" },
    nextDesc: {
      en: "Planned next, to back the AI work I already do every day.",
      th: "วางแผนสอบเป็นลำดับถัดไป เพื่อรับรองงาน AI ที่ผมใช้อยู่ทุกวัน",
    },
  },
  careerPath: {
    eyebrow: { en: "Professional Vision", th: "Professional Vision" },
    title: { en: "Where I'm Heading", th: "Where I'm Heading" },
    subtitle: {
      en: "Five years going deep as a specialist, then five years running the function.",
      th: "ห้าปีแรกลงลึกในสาย Specialist อีกห้าปีถัดไปขึ้นไปบริหารทั้งสายงาน",
    },
    specialist: { en: "Specialist", th: "Specialist" },
    management: { en: "Management", th: "Management" },
  },

  testimonials: {
    eyebrow: { en: "Testimonials", th: "Testimonials" },
    title: { en: "What People Say", th: "What People Say" },
    subtitle: {
      en: "Feedback from managers, colleagues, and stakeholders across three companies.",
      th: "ความคิดเห็นจากผู้จัดการ เพื่อนร่วมงาน และ Stakeholder จากสามบริษัท",
    },
    references: {
      en: "5 references from 2 companies",
      th: "5 คำรับรองจาก 2 บริษัท",
    },
    originalQuote: { en: "Recommendations in original language", th: "คำแนะนำแสดงตามภาษาต้นฉบับ" },
    relations: {
      manager: { en: "Direct Manager", th: "ผู้จัดการโดยตรง" },
      stakeholder: { en: "Stakeholder", th: "ผู้มีส่วนเกี่ยวข้อง" },
      productOwner: { en: "Product Owner", th: "Product Owner" },
      engineeringLead: { en: "Engineering Lead", th: "หัวหน้าทีมพัฒนา" },
      baLead: { en: "BA Lead", th: "หัวหน้าทีม BA" },
    },
  },
  github: {
    eyebrow: { en: "Open Work", th: "Open Work" },
    title: { en: "Templates & Tools I Share", th: "Templates & Tools I Share" },
    subtitle: {
      en: "Selected repositories and personal projects available on GitHub.",
      th: "Repository ที่คัดสรรและโปรเจคส่วนตัวบน GitHub",
    },
    public: { en: "Public", th: "สาธารณะ" },
    samples: { en: "Selected spec samples", th: "ตัวอย่างเอกสารออกแบบระบบ" },
  },
  contact: {
    eyebrow: { en: "Let's Connect", th: "Let's Connect" },
    title1: { en: "Get in", th: "Get in" },
    title2: { en: "Touch", th: "Touch" },
    subtitle: {
      en: "Open to new projects, leadership roles, and consulting opportunities.",
      th: "พร้อมรับโปรเจคใหม่ บทบาทผู้นำ และโอกาสให้คำปรึกษา",
    },
    notice: { en: "30 days notice", th: "แจ้งล่วงหน้า 30 วัน" },
    resume: { en: "Resume", th: "เรซูเม่" },
    details: {
      email: { en: "Email", th: "อีเมล" },
      phone: { en: "Phone", th: "โทรศัพท์" },
      linkedin: { en: "LinkedIn", th: "LinkedIn" },
      location: { en: "Location", th: "ที่อยู่" },
      availability: { en: "Availability", th: "เริ่มงานได้" },
      thailand: { en: "Thailand", th: "ประเทศไทย" },
      noticePeriod: { en: "30 days notice", th: "แจ้งล่วงหน้า 30 วัน" },
    },
  },
  personality: {
    title: { en: "How I Work", th: "How I Work" },
    subtitle: { en: "Working Philosophy", th: "Working Philosophy" },
    principles: [
      { title: { en: "Everyone owns the product", th: "ทุกคนเป็นเจ้าของ Product" }, desc: { en: "Product decisions aren't only the Product Owner's job. I own mine from the technology side.", th: "การตัดสินใจเรื่อง Product ไม่ใช่หน้าที่ของ PO คนเดียว ผมรับผิดชอบส่วนของผมจากฝั่งเทคโนโลยี" } },
      { title: { en: "Start from the business outcome", th: "เริ่มจากผลลัพธ์ทางธุรกิจ" }, desc: { en: "I ask what should change for the business before I design anything.", th: "ก่อนออกแบบอะไร ผมถามก่อนว่าธุรกิจควรเปลี่ยนไปอย่างไร" } },
      { title: { en: "Make a difference that improves the organization", th: "สร้างความเปลี่ยนแปลงที่ทำให้องค์กรดีขึ้น" }, desc: { en: "Doing my part isn't enough. The work should leave the organization better.", th: "แค่ทำส่วนของตัวเองให้เสร็จยังไม่พอ งานควรทำให้องค์กรดีขึ้นจริง" } },
      { title: { en: "Listen first", th: "ฟังก่อน" }, desc: { en: "I listen to users, teams, and stakeholders before proposing a solution.", th: "ผมฟังผู้ใช้ ทีม และ Stakeholder ก่อนเสนอทางออก" } },
    ],
  },  mbti: {
    eyebrow:  { en: 'Personality',           th: 'บุคลิกภาพ'         },
    title:    { en: 'INFP-T · The Mediator', th: 'INFP-T · ผู้ไกล่เกลี่ย' },
    subtitle: {
      en: 'Driven by values, empathy, and a genuine desire to make a meaningful difference.',
      th: 'ขับเคลื่อนด้วยค่านิยม ความเห็นอกเห็นใจ และความปรารถนาที่จะสร้างความแตกต่างอย่างแท้จริง',
    },
    type:     { en: 'MBTI Personality Type', th: 'ประเภทบุคลิกภาพ MBTI' },
    mediator: { en: 'The Mediator',          th: 'ผู้ไกล่เกลี่ย'       },
    desc: {
      en: 'INFPs are driven by deeply held values and a genuine desire to make a positive difference. As a Turbulent Mediator, I bring thoughtfulness, creativity, and strong empathy to every team and project, always seeking meaningful impact over surface results.',
      th: 'INFP ขับเคลื่อนด้วยค่านิยมที่ยึดมั่นและความปรารถนาที่จะสร้างความแตกต่างที่ดี ในฐานะ Turbulent Mediator ผมนำความคิดรอบคอบ ความคิดสร้างสรรค์ และ Empathy สูงมาสู่ทุกทีมและโปรเจค โดยมุ่งสู่ผลลัพธ์ที่มีความหมายเสมอ',
    },
    traits: {
      empathetic:    { en: 'Empathetic',    th: 'เข้าอกเข้าใจ'   },
      empatheticDesc:{ en: 'Deeply values the feelings and needs of those around them.', th: 'ใส่ใจความรู้สึกและความต้องการของคนรอบข้างอย่างลึกซึ้ง' },
      idealistic:    { en: 'Idealistic',    th: 'มีอุดมการณ์'     },
      idealisticDesc:{ en: 'Driven by a personal vision and desire to make things better.', th: 'ขับเคลื่อนด้วยวิสัยทัศน์และความต้องการที่จะทำให้สิ่งต่าง ๆ ดีขึ้น' },
      principled:    { en: 'Principled',    th: 'มีหลักการ'       },
      principledDesc:{ en: 'Makes decisions guided by strong personal values and ethics.', th: 'ตัดสินใจโดยยึดค่านิยมและจริยธรรมส่วนตัวที่แข็งแกร่ง' },
      collaborative: { en: 'Collaborative', th: 'ทำงานร่วมกัน'    },
      collaborativeDesc: { en: 'Thrives when working toward a shared goal with a team.', th: 'เติบโตได้ดีเมื่อทำงานมุ่งสู่เป้าหมายร่วมกับทีม' },
      adaptive:      { en: 'Adaptive',      th: 'ปรับตัวได้'      },
      adaptiveDesc:  { en: 'Open to growth, feedback, and new ways of thinking.', th: 'เปิดรับการเติบโต ความคิดเห็น และแนวทางใหม่ ๆ' },
    },
  },


  footer: {
    name: { en: "Ittikorn (Aof) Sopawan", th: "อิทธิกร (อ๊อฟ) โสภาวรรณ" },
  },
};
