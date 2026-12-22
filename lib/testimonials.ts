import type { i18n } from './i18n'

export type Testimonial = {
  name: string
  role: string
  company: string
  relation: keyof typeof i18n.testimonials.relations
  text: string
  initials: string
  highlights: string[]
  gradient: string
}

export const testimonials: Testimonial[] = [
  {
    name: 'Soopalerk Roddech',
    role: 'Head of Solution Design & Architect',
    company: 'True IDC (AriseIDC)',
    relation: 'manager',
    text: "Aof has demonstrated exceptional diligence and dedication. His expertise in system analysis — particularly in developing billing systems for multi-cloud environments — is remarkable. His innovative thinking and proficiency have resulted in the accurate and efficient development of systems that meet clients' needs comprehensively. Aof possesses excellent communication skills and the ability to collaborate effectively with team members, invaluable for complex project work.",
    initials: 'SR',
    highlights: ['exceptional diligence and dedication', 'billing systems for multi-cloud environments', 'excellent communication skills'],
    gradient: 'from-violet-600 to-blue-500',
  },
  {
    name: 'Kan Utaipaisalwong',
    role: 'Strategic Partner Alliance',
    company: 'True IDC (AriseIDC)',
    relation: 'stakeholder',
    text: 'Khun Aof was instrumental in finding solutions for the project we worked on, even with its complex details. I also appreciated his ability to coordinate smoothly across departments. He took the lead to ensure the project was completed on time and explained technical knowledge clearly and politely. It was a pleasure working together.',
    initials: 'KU',
    highlights: ['instrumental in finding solutions', 'coordinate smoothly across departments', 'completed on time'],
    gradient: 'from-blue-500 to-cyan-400',
  },
  {
    name: 'Thongtong Hanpongsachitt',
    role: 'Project Manager (Product Owner)',
    company: 'True IDC (AriseIDC)',
    relation: 'productOwner',
    text: 'I worked with him for years on web application development projects. His ability to break down complex issues into understandable solutions is exceptional. He is a trustworthy system analyst with an open mind, good teamwork skills, and fast learning.',
    initials: 'TH',
    highlights: ['break down complex issues into understandable solutions', 'trustworthy system analyst'],
    gradient: 'from-indigo-500 to-violet-500',
  },
  {
    name: 'Wirach Semwong',
    role: 'Development Manager',
    company: 'Socket9',
    relation: 'engineeringLead',
    text: 'Despite joining the project at a later stage, he quickly developed a strong understanding of the system architecture and data structures. He consistently proposed thoughtful optimizations that improved system efficiency, and brings valuable experience, standards, and best practices. He communicates well with both technical teams and non-technical stakeholders, and is a fast learner always open to feedback and new technologies. He would be a valuable addition to any team.',
    initials: 'WS',
    highlights: ['quickly developed a strong understanding', 'thoughtful optimizations that improved system efficiency', 'valuable addition to any team'],
    gradient: 'from-violet-600 to-blue-500',
  },
  {
    name: 'Duangkamol Uttayanwittaya',
    role: 'Head of Business Analyst',
    company: 'Socket9',
    relation: 'baLead',
    text: "His ability to provide end-to-end consultation — covering enterprise solution architecture, technical design, and data modeling — is consistently impressive and always tailored to client needs. He doesn't just meet requirements — he enhances them. He works with speed, clarity, and a proactive mindset. His multitasking skills and collaborative spirit shine through in both project implementation and pre-sales engagements. A true asset to any team.",
    initials: 'DU',
    highlights: ['end-to-end consultation', "He doesn't just meet requirements — he enhances them.", 'A true asset to any team.'],
    gradient: 'from-blue-500 to-indigo-500',
  },
]

export const presentationTestimonials = [
  {
    testimonial: testimonials[0],
    excerpt: 'His expertise in system analysis — particularly in developing billing systems for multi-cloud environments — is remarkable.',
  },
  {
    testimonial: testimonials[1],
    excerpt: 'He took the lead to ensure the project was completed on time and explained technical knowledge clearly and politely.',
  },
  {
    testimonial: testimonials[4],
    excerpt: "He doesn't just meet requirements — he enhances them.",
  },
]
