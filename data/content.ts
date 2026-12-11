// EDIT THIS FILE: everything shown on the site lives here.
// Replace TODO items with real details (what it does, your part, numbers). Remove a field to hide it.

export const site = {
  name: 'Varsine Poghosyan',
  role: 'Frontend Developer',
  url: 'https://varsine-frontend-developer.vercel.app', // TODO: your final domain
  headline: 'I build fast, accessible web apps with React, Next.js and TypeScript.',
  intro:
    '6 years of experience across e-commerce, LMS, document processing and Web3 products. I also build Telegram Mini Apps and Google Sheets automations for small businesses.',
  availability: 'Open to local and remote roles',
  email: 'varspoghosyan93@gmail.com',
  telegram: 'https://t.me/Varsine_93',
  linkedin: 'https://www.linkedin.com/in/varsine-poghosyan-3b9990183/',
  github: 'https://github.com/Varsine',
  cv: '/Varsine_Poghosyan_CV.pdf', // TODO: put your CV PDF in /public with this name
};

export const skills: { group: string; items: string[] }[] = [
  { group: 'Frontend', items: ['React.js', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'Redux Toolkit', 'Redux-Saga'] },
  { group: 'UI', items: ['CSS3', 'Tailwind CSS', 'Material UI', 'Ant Design', 'Storybook', 'Formik'] },
  { group: 'Data & integration', items: ['GraphQL', 'REST API', 'WebSocket', 'Firebase', 'Supabase', 'AWS', 'PDF.js'] },
  { group: 'Workflow', items: ['Git / GitHub', 'Figma to code', 'Jira', 'Trello'] },
];

export type Project = {
  title: string;
  kind: string;
  description: string;
  tags: string[];
  live?: string; // TODO: add live link when you can share it
  repo?: string;
};

export const projects: Project[] = [
  {
    title: 'Intelligent Documents Processing',
    kind: 'ShellLogix',
    description: 'Document-processing interface built with React and PDF.js for working with complex PDF files.',
    tags: ['React', 'TypeScript', 'PDF.js'],
  },
  {
    title: 'Laguna Wallet Extension',
    kind: 'ShellLogix',
    description: 'Released Web3 browser-extension wallet for exchanging Bitcoin. I built the interface.',
    tags: ['React', 'TypeScript', 'Web3'],
  },
  {
    title: 'Rio platform',
    kind: 'ShellLogix',
    description: 'Frontend work on Rio AI\'s enterprise ESG and carbon-accounting platform: sustainability data, reporting and AI-driven insights for organisations. About a year on the project.',
    live: 'https://sustainability.rio.ai/v2',
    tags: ['React', 'Next.js'],
  },
  {
    title: 'Cristobal',
    kind: 'ShellLogix',
    description: 'Web application for a footwear e-commerce business, built with React and Next.js.',
    tags: ['React', 'Next.js'],
  },
  {
    title: 'Foodstop Delivery platform',
    kind: 'Freelance',
    description: 'Frontend for a food delivery platform: ordering, online payments, order tracking and an admin dashboard, integrated with the backend API and payment system.',
    live: 'https://food-stop.am/',
    tags: ['React', 'Next.js'],
  },
  {
    title: 'Foodstop attendance Mini App',
    kind: 'Freelance',
    description: 'Telegram Mini App for employee check-in with location check and automatic daily and monthly Excel reports. Used by 15 employees.',
    tags: ['Telegram Mini App', 'Supabase', 'Google Sheets'],
  },
  {
    title: 'O&M System Service',
    kind: 'Freelance',
    description:
      'Maintenance tracking system: weekly tasks sent by a Telegram bot, workers mark them done, managers approve, and a colour-coded Google Sheet shows status.',
    tags: ['Telegram bot', 'Google Sheets', 'Apps Script'],
  },
  {
    title: 'AEC Company',
    kind: 'Freelance',
    description: 'Company website.', // TODO: pages, performance, result
    tags: ['React', 'Next.js'],
    live: 'https://aeccompany.am/',
  },
];

export const experience = [
  { role: 'Freelance Software Engineer', company: 'Self-employed', period: '2025 – Present',
    points: ['Delivered SaaS, e-commerce and automation products for small businesses.', 'Worked directly with clients on requirements, design and delivery.'] },
  { role: 'Front-End Developer', company: 'ShellLogix', period: '2021 – 2025',
    points: ['Built responsive React and Next.js applications.', 'Turned complex Figma designs into pixel-perfect interfaces.', 'Integrated REST APIs and Firebase for authentication, storage and dynamic data.'] },
  { role: 'React Developer', company: 'FlexyCode', period: '2020 – 2021',
    points: ['Improved state management with Redux Toolkit and Context API.', 'Took part in sprint planning and code reviews.'] },
];