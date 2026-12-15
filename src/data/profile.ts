export const profile = {
  name: 'Bhuvan Goyal', headline: 'Software Engineer · Full-Stack Development & AI',
  tagline: 'Building at the intersection of software and intelligence.',
  intro: 'I’m a software engineering and AI student with hands-on experience in full-stack development, intelligent application workflows and enterprise engineering.',
  github: 'https://github.com/Bhuvangoyal466', linkedin: 'https://www.linkedin.com/in/know-bhuvan/', instagram: 'https://www.instagram.com/_bhuvan_goyal_28_/', email: 'bhuvangoyal6002@gmail.com', portrait: '/images/portrait.webp',
  location: 'Solan, Himachal Pradesh & Hyderabad, India',
  about: 'I’m Bhuvan Goyal, originally from Solan, Himachal Pradesh, with professional experience in Hyderabad. Having worked there during my ServiceNow internship, I look forward to continuing my engineering journey in Hyderabad. I’m pursuing a B.E. in Computer Science Engineering with a specialization in Artificial Intelligence at Chitkara University. My interests span full-stack development, AI integration and understanding how software systems fit together.',
  education: {institution:'Chitkara University', degree:'B.E. Computer Science Engineering — Artificial Intelligence', dates:'2023–2027', cgpa:'9.6'},
  school: {institution:'MRA DAV Public School, Solan', class10:'95.4%', class12:'90.4%', physics:'95/100', mathematics:'95/100'},
  beyond: 'Growing up in Solan and teaching programming have shaped how I approach learning. Mentoring gives me opportunities to explain technical ideas in simple terms and revisit the fundamentals.',
  linkedinPresence: {
    handle: 'know-bhuvan',
    milestoneDate: 'November 2026',
    intro: 'LinkedIn is where I document my professional journey, share what I learn and connect with people across the technology community.',
    topics: [
      {icon:'briefcase', title:'Professional journey', description:'Industry experiences, career milestones and learning at work.'},
      {icon:'code', title:'Technology & engineering', description:'Software development, AI and technical learning.'},
      {icon:'award', title:'Achievements & growth', description:'Academic milestones, recognition and continuous improvement.'},
      {icon:'user', title:'Professional community', description:'Connecting with engineers, students and people who enjoy learning.'},
    ],
  },
  contact: 'I’m always interested in meaningful conversations about software engineering, AI and learning.',
} as const;
export const navigation = [{label:'Home',href:'/#top',icon:'home'},{label:'About',href:'/#about',icon:'user'},{label:'Experience',href:'/#experience',icon:'briefcase'},{label:'Expertise',href:'/#expertise',icon:'code'},{label:'Recognition',href:'/#recognition',icon:'award'},{label:'LinkedIn',href:'/#linkedin',icon:'linkedin'},{label:'Contact',href:'/#contact',icon:'mail'}] as const;
