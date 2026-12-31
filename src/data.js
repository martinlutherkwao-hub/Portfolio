// Edit your details here
export const profile = {
  name: 'Martin Luther Kwao',
  intro: 'Student by day, developer by night.',
  what: 'I am a final year BSc Information Technology student at the University of Professional Studies, Accra, building web and desktop software.',
  photo: '/me.jpg',
}

export const sections = [
  { id: 'about', title: 'About me' },
  { id: 'projects', title: 'My IT projects' },
  { id: 'works', title: 'Other works' },
  { id: 'skills', title: 'Skills and technologies' },
  { id: 'social', title: 'Social media' },
  { id: 'contact', title: 'Contact me' },
]

export const about = {
  intro: 'I enjoy building software that solves everyday problems, and I also do a little hardware work.',
  education: 'BSc Information Technology (final year), University of Professional Studies, Accra',
  interests: 'Cybersecurity, networking, system administration and web development.',
  goal: 'I want to become an IT auditor.',
}

// Add screenshot: '/name.png' (file goes in /public) and link: 'https://...' to any project
export const projects = [
  {
    name: "God's Will OTC",
    about: 'A web-based pharmacy inventory app used to sell and keep drugs, monitor transactions, and record and monitor stock.',
    problem: 'Keeping track of a pharmacy\'s sales, transactions and inventory.',
    tech: ['HTML', 'JavaScript', 'Firebase Firestore', 'Firebase Authentication', 'Netlify'],
    screenshot: '', link: '',
  },
  {
    name: 'LecturePlan',
    about: 'Time management software for lecturers with AI reading, timetable and calendar import, email notifications, scheduling and rescheduling, and clash detection.',
    problem: 'Helping lecturers manage their time effectively.',
    tech: ['Python'],
    screenshot: '', link: '',
  },
]

export const skills = {
  'Programming languages': ['Java', 'JavaScript', 'PHP', 'Python', 'C++'],
  'Web development': ['HTML', 'CSS', 'JavaScript', 'PHP'],
  'Database': ['Firebase Firestore'],
  'Tools and platforms': ['Firebase', 'Netlify', 'VS Code'],
  'Areas of interest': ['Cybersecurity', 'Networking', 'System administration', 'Hardware'],
}

export const email = 'martinlutherkwao@gmail.com'

export const socials = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/martin-kwao-68b29a3a6' },
  { name: 'GitHub', url: 'https://github.com/martinlutherkwao-hub' },
  { name: 'Instagram', url: 'https://www.instagram.com/doc_martinjnr/' },
  { name: 'TikTok', url: 'https://www.tiktok.com/@martin.luther703' },
  { name: 'X', url: 'https://x.com/ML_jnr007' },
]
