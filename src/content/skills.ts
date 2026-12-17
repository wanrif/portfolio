export interface SkillLayer {
  id: string;
  labelKey:
    | 'skill_frontend'
    | 'skill_runtime'
    | 'skill_backend'
    | 'skill_infrastructure'
    | 'skill_tools';
  surface: 'cyan' | 'panel' | 'blue' | 'yellow' | 'pink';
  colSpan?: string;
  skills: string[];
}

export const SKILL_LAYERS: SkillLayer[] = [
  {
    id: 'frontend',
    labelKey: 'skill_frontend',
    surface: 'cyan',
    colSpan: 'lg:col-span-2',
    skills: [
      'React',
      'Next.js',
      'Vue',
      'Nuxt.js',
      'TypeScript',
      'Tailwind CSS',
      'SCSS',
      'Material UI',
      'Zustand',
      'Redux Toolkit',
    ],
  },
  {
    id: 'runtime',
    labelKey: 'skill_runtime',
    surface: 'panel',
    skills: ['Node.js', 'Bun'],
  },
  {
    id: 'backend',
    labelKey: 'skill_backend',
    surface: 'blue',
    skills: [
      'Express',
      'Hono',
      'Laravel',
      'MySQL',
      'PostgreSQL',
      'Redis',
      'MongoDB',
      'Drizzle ORM',
    ],
  },
  {
    id: 'infrastructure',
    labelKey: 'skill_infrastructure',
    surface: 'yellow',
    skills: ['Docker', 'Nginx', 'CI/CD', 'Linux'],
  },
  {
    id: 'tools',
    labelKey: 'skill_tools',
    surface: 'pink',
    skills: ['Git', 'GitHub', 'GitLab', 'Yarn', 'Postman', 'Figma'],
  },
];
