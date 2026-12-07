export interface SkillCategory {
  id: string;
  category: string;
  description: string;
  items: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    category: 'Frontend',
    description: 'Core languages and component architecture for responsive, accessible interfaces.',
    items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React'],
  },
  {
    id: 'backend',
    category: 'Backend',
    description: 'Server-side runtime and API routing for full-stack web applications.',
    items: ['Node.js', 'Express.js'],
  },
  {
    id: 'databases',
    category: 'Databases',
    description: 'Structured relational persistence, document storage, and managed backend services.',
    items: ['PostgreSQL', 'MongoDB', 'Supabase'],
  },
  {
    id: 'tools',
    category: 'Tools',
    description: 'Version control, local development workflow, and modern build tooling.',
    items: ['Git', 'GitHub', 'VS Code', 'Vite'],
  },
];
