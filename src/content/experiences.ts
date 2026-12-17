export type Locale = 'en' | 'id';

export interface ExperienceItem {
  id: string;
  period: string;
  isCurrent?: boolean;
  badgeTone: 'yellow' | 'cyan' | 'pink' | 'paper';
  colSpan: string;
  title: string;
  company: string;
  description: string;
  skills: string[];
}

export const EXPERIENCES: Record<Locale, ExperienceItem[]> = {
  en: [
    {
      id: 'indocyber',
      period: '2025 · AUG 2025 – PRESENT',
      isCurrent: true,
      badgeTone: 'yellow',
      colSpan: 'md:col-span-7',
      title: 'Frontend Developer (Satu Wings project)',
      company: 'PT Indocyber Global Teknologi',
      description:
        'Contributed as Frontend Developer on the internal Satu Wings project, building reusable and accessible UI components in a multi-zone micro-frontend architecture and integrating REST APIs with backend teams.',
      skills: ['Next.js', 'TypeScript', 'Material UI', 'Zustand', 'SSE', 'Tailwind CSS'],
    },
    {
      id: 'raisecall',
      period: '2024 · DEC 2024 – JUN 2025',
      badgeTone: 'cyan',
      colSpan: 'md:col-span-5',
      title: 'Frontend Developer, Raisecall CRM',
      company: 'PHINCON · Raisecall',
      description:
        'Integrated live chat and voice channels into the CRM platform, built reusable embeddable chat widgets, and implemented real-time agent notification flows for customer communication.',
      skills: ['Next.js', 'Tailwind CSS', 'Redux Toolkit', 'Socket.IO', 'TypeScript'],
    },
    {
      id: 'mytelkomsel',
      period: '2023 · OCT 2023 – DEC 2024',
      badgeTone: 'pink',
      colSpan: 'md:col-span-6',
      title: 'Fullstack Developer, MyTelkomsel Web Team',
      company: 'PHINCON · MyTelkomsel',
      description:
        'Developed and maintained new and existing platform features, supported SIT/UAT/regression cycles, and helped stabilize releases through testing and deployment support.',
      skills: ['React', 'Express.js', 'MySQL', 'Jest', 'Testing', 'Production Deployment'],
    },
    {
      id: 'trainee',
      period: '2023 · JUL 2023 – SEP 2023',
      badgeTone: 'paper',
      colSpan: 'md:col-span-6',
      title: 'Fullstack Developer Trainee',
      company: 'PHINCON',
      description:
        'Completed an intensive fullstack training program by building end-to-end web apps, including React-based frontend development and Express.js backend services with media and auth workflows.',
      skills: ['React', 'Redux', 'Express.js', 'Cloudinary', 'Redis', 'MySQL'],
    },
  ],
  id: [
    {
      id: 'indocyber',
      period: '2025 · AGU 2025 – SEKARANG',
      isCurrent: true,
      badgeTone: 'yellow',
      colSpan: 'md:col-span-7',
      title: 'Frontend Developer (Proyek Satu Wings)',
      company: 'PT Indocyber Global Teknologi',
      description:
        'Berkontribusi sebagai Frontend Developer pada proyek internal Satu Wings, membangun komponen UI yang reusable dan aksesibel dalam arsitektur micro-frontend multi-zona serta mengintegrasikan REST API bersama tim backend.',
      skills: ['Next.js 15', 'TypeScript', 'Material UI', 'Zustand', 'SSE', 'Tailwind CSS'],
    },
    {
      id: 'raisecall',
      period: '2024 · DES 2024 – JUN 2025',
      badgeTone: 'cyan',
      colSpan: 'md:col-span-5',
      title: 'Frontend Developer, Raisecall CRM',
      company: 'PHINCON · Raisecall',
      description:
        'Mengintegrasikan kanal live chat dan suara ke dalam platform CRM, membangun widget chat yang dapat disematkan ulang, serta mengimplementasikan alur notifikasi agen real-time untuk komunikasi pelanggan.',
      skills: ['Next.js', 'Tailwind CSS', 'Redux Toolkit', 'Socket.IO', 'TypeScript'],
    },
    {
      id: 'mytelkomsel',
      period: '2023 · OKT 2023 – DES 2024',
      badgeTone: 'pink',
      colSpan: 'md:col-span-6',
      title: 'Fullstack Developer, Tim Web MyTelkomsel',
      company: 'PHINCON · MyTelkomsel',
      description:
        'Mengembangkan dan memelihara fitur platform baru maupun eksisting, mendukung siklus SIT/UAT/regresi, serta membantu menstabilkan rilis melalui pengujian dan dukungan deployment produksi.',
      skills: ['React', 'Express.js', 'MySQL', 'Jest', 'Testing', 'Production Deployment'],
    },
    {
      id: 'trainee',
      period: '2023 · JUL 2023 – SEP 2023',
      badgeTone: 'paper',
      colSpan: 'md:col-span-6',
      title: 'Fullstack Developer Trainee',
      company: 'PHINCON',
      description:
        'Menyelesaikan program pelatihan intensif fullstack dengan membangun aplikasi web end-to-end, mencakup pengembangan frontend berbasis React dan layanan backend Express.js dengan alur media serta autentikasi.',
      skills: ['React', 'Redux', 'Express.js', 'Cloudinary', 'Redis', 'MySQL'],
    },
  ],
};
