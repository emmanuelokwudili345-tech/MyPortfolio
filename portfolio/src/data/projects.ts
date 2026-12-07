import { portfolioAssets, type AssetSlot } from '../assets/images';

export type ProjectCategory = 'All' | 'Full-Stack' | 'Frontend';

export interface ProjectItem {
  slug: string;
  index: string;
  name: string;
  tagline: string;
  category: Exclude<ProjectCategory, 'All'>;
  shortDescription: string;
  overview: string;
  purpose: string;
  implementation: string;
  technologies: string[];
  features: string[];
  scopeNotes?: string[];
  roleLabel: string;
  liveUrl?: string;
  githubUrl?: string;
  coverImage: AssetSlot;
  galleryImages: AssetSlot[];
}

export const projects: ProjectItem[] = [
  {
    slug: 'cinevra',
    index: '01',
    name: 'Cinevra',
    tagline: 'Movie discovery and watchlist web application',
    category: 'Full-Stack',
    shortDescription:
      'A movie discovery and personal watchlist application combining live TMDB catalog data with Supabase-backed persistence.',
    overview:
      'Cinevra is a web application built for browsing movies and managing a personal watchlist in a focused, dark-themed viewing interface.',
    purpose:
      'Make discovering films and organizing titles to watch later fast and cohesive without cluttering the browsing experience.',
    implementation:
      'Built with React, TypeScript, and Vite on the frontend. Movie metadata and discovery feeds are fetched from the TMDB API, while Supabase supports application data and watchlist persistence.',
    technologies: ['React', 'TypeScript', 'Vite', 'TMDB API', 'Supabase'],
    features: [
      'Movie discovery powered by live TMDB API data',
      'Personal watchlist management backed by Supabase',
      'Type-safe React and TypeScript interface bundled with Vite',
      'Deployed and accessible as a live web application',
    ],
    roleLabel: 'Full Application Build',
    liveUrl: 'https://cinevra-project.netlify.app',
    coverImage: portfolioAssets.projects.cinevra.cover,
    galleryImages: portfolioAssets.projects.cinevra.gallery,
  },
  {
    slug: 'emmanex',
    index: '02',
    name: 'Emmanex',
    tagline: 'Single-store e-commerce web application',
    category: 'Full-Stack',
    shortDescription:
      'A single-store e-commerce application featuring product browsing, user authentication, session management, shopping bag, and checkout navigation.',
    overview:
      'Emmanex is a dedicated single-store e-commerce platform—designed specifically for a single storefront rather than a multi-vendor marketplace—connecting a React and TypeScript interface to an Express and PostgreSQL backend.',
    purpose:
      'Deliver a complete end-to-end store browsing, account, and bag workflow backed by relational database storage and authenticated user sessions.',
    implementation:
      'The client is built with React and TypeScript, paired with a Node.js and Express.js backend. Product, user, and session data are persisted in PostgreSQL hosted on Neon using Drizzle ORM for schema modeling and queries.',
    technologies: [
      'React',
      'TypeScript',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Neon',
      'Drizzle ORM',
    ],
    features: [
      'Single-store product browsing experience',
      'User registration, authentication, and session management',
      'Persistent shopping bag and customer account functionality',
      'Structured checkout navigation flow',
    ],
    scopeNotes: [
      'Built strictly as a single-store application, not a multi-seller marketplace.',
      'Does not process real monetary payments.',
    ],
    roleLabel: 'Full-Stack Storefront & API',
    coverImage: portfolioAssets.projects.emmanex.cover,
    galleryImages: portfolioAssets.projects.emmanex.gallery,
  },
  {
    slug: 'clarix',
    index: '03',
    name: 'Clarix',
    tagline: 'Browser-based CV and resume builder with PDF export',
    category: 'Frontend',
    shortDescription:
      'A client-side CV and resume builder offering Classic, Modern, and Minimal templates with localStorage persistence and PDF export.',
    overview:
      'Clarix is a lightweight resume creation tool built to run entirely in the browser, letting users draft, switch templates, save progress locally, and export clean PDFs.',
    purpose:
      'Provide a focused resume-building workflow with multiple clean layouts and instant PDF export without requiring account registration.',
    implementation:
      'Developed with HTML, CSS, JavaScript, and TypeScript. Draft data is stored locally in the browser using localStorage, and PDF documents are generated directly on the client using html2pdf.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'localStorage', 'html2pdf'],
    features: [
      'Three switchable resume templates: Classic, Modern, and Minimal',
      'Automatic client-side draft persistence via localStorage',
      'Direct PDF resume generation powered by html2pdf',
    ],
    scopeNotes: [
      'Runs completely client-side with no backend server, user accounts, or cloud storage.',
    ],
    roleLabel: 'Frontend Engineering & Templates',
    coverImage: portfolioAssets.projects.clarix.cover,
    galleryImages: portfolioAssets.projects.clarix.gallery,
  },
  {
    slug: 'furniture',
    index: '04',
    name: 'Furniture',
    tagline: 'Responsive furniture shopping frontend',
    category: 'Frontend',
    shortDescription:
      'A React furniture shopping frontend centered on structured product presentation, responsive layout craft, and clear user experience.',
    overview:
      'Furniture is a frontend shopping experience built in React with deliberate attention to how physical home products are framed, browsed, and navigated across screen sizes.',
    purpose:
      'Present furniture items cleanly with clear visual hierarchy and reliable responsive behavior across desktop, tablet, and mobile viewports.',
    implementation:
      'Built using React with a focus on frontend architecture, modular interface structure, product presentation layout, responsiveness, and overall user experience.',
    technologies: ['React'],
    features: [
      'Structured frontend interface and component organization',
      'Clean product presentation layout',
      'Responsive adaptation across screen sizes',
      'Usability-focused navigation and browsing flow',
    ],
    roleLabel: 'Frontend Development & UX',
    coverImage: portfolioAssets.projects.furniture.cover,
    galleryImages: portfolioAssets.projects.furniture.gallery,
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}
