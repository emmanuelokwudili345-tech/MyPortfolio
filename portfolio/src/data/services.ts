export type ServiceIconName = 'globe' | 'layout' | 'shopping-bag' | 'refresh-cw';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  icon: ServiceIconName;
  summary: string;
  deliverables: string[];
}

export const services: ServiceItem[] = [
  {
    id: 'website-development',
    index: '01',
    title: 'Website Development',
    icon: 'globe',
    summary:
      'Complete, responsive websites built with semantic HTML, clean CSS architecture, and modern performance and SEO fundamentals.',
    deliverables: [
      'Multi-page or landing-page architecture with clean routing',
      'Mobile, tablet, and desktop responsive layouts',
      'Semantic markup, accessible navigation, and baseline SEO metadata',
    ],
  },
  {
    id: 'frontend-development',
    index: '02',
    title: 'Frontend Development',
    icon: 'layout',
    summary:
      'Interactive React and TypeScript applications engineered for predictable state management, reusable components, and smooth user workflows.',
    deliverables: [
      'Component-driven UI built with React and strict TypeScript',
      'Integration with REST APIs, authentication, and client-side persistence',
      'Maintainable CSS systems tailored to your product design',
    ],
  },
  {
    id: 'ecommerce-development',
    index: '03',
    title: 'E-Commerce Development',
    icon: 'shopping-bag',
    summary:
      'Single-store online shopping experiences focused on intuitive product discovery, shopping bag workflows, account areas, and clean checkout navigation.',
    deliverables: [
      'Product catalog browsing and structured product detail views',
      'Shopping bag state, user registration, and session handling',
      'Responsive storefront layouts designed for clear purchasing paths',
    ],
  },
  {
    id: 'website-redesign',
    index: '04',
    title: 'Website Redesign',
    icon: 'refresh-cw',
    summary:
      'Thoughtful modernization of existing websites to improve visual hierarchy, usability, responsiveness, and frontend maintainability.',
    deliverables: [
      'Cleaner layout structure, typography, and visual consistency',
      'Refactored responsive breakpoints for modern device widths',
      'Improved navigation clarity and accessible interactive controls',
    ],
  },
];
