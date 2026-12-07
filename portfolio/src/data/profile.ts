export interface ProfileData {
  fullName: string;
  shortName: string;
  monogram: string;
  title: string;
  specialization: string;
  email: string;
  githubUrl: string;
  githubHandle: string;
  heroHeadline: string;
  heroIntro: string;
  summary: string;
  aboutLead: string;
  aboutParagraphs: string[];
  engineeringPrinciples: {
    title: string;
    description: string;
  }[];
}

export const profile: ProfileData = {
  fullName: 'Okwudili Emmanuel Ifeanyi',
  shortName: 'Emmanuel Okwudili',
  monogram: 'OE',
  title: 'Software Engineer',
  specialization: 'Frontend Development',
  email: 'emmanuelokwudili345@gmail.com',
  githubUrl: 'https://github.com/emmanuelokwudili345-tech/',
  githubHandle: 'emmanuelokwudili345-tech',
  heroHeadline: 'Building digital products that bring ideas to life.',
  heroIntro:
    "I'm Emmanuel, a software engineer focused on creating thoughtful, intuitive and reliable digital experiences through modern web technologies and purposeful engineering.",
  summary:
    'I build modern web applications, intuitive user interfaces, and practical digital products with an emphasis on clarity, structure, and dependable execution.',
  aboutLead:
    "I'm Okwudili Emmanuel Ifeanyi, a Software Engineer specializing in Frontend Development.",
  aboutParagraphs: [
    'My work centers on designing and building web applications that feel straightforward to use while remaining cleanly structured under the hood. I enjoy translating product requirements into responsive, accessible interfaces backed by predictable state and maintainable TypeScript.',
    'Alongside my primary focus on frontend architecture with React and TypeScript, I also work across backend APIs and relational or document databases when a product calls for end-to-end delivery—ranging from media discovery tools to single-store e-commerce flows and browser-based productivity utilities.',
  ],
  engineeringPrinciples: [
    {
      title: 'Clarity Over Decoration',
      description:
        'Interfaces should help people complete tasks without friction. Strong hierarchy, readable typography, and clear spacing come before visual noise.',
    },
    {
      title: 'Maintainable Foundations',
      description:
        'Modular components, explicit TypeScript types, and well-scoped stylesheets keep codebases predictable as features grow.',
    },
    {
      title: 'Responsive & Accessible UI',
      description:
        'Semantic HTML, keyboard navigation, and layouts tested across mobile, tablet, and desktop viewports are treated as baseline engineering requirements.',
    },
    {
      title: 'Honest Scope & Practical Delivery',
      description:
        'Every technical choice—from client-side localStorage to full-stack PostgreSQL persistence—should fit the actual problem being solved.',
    },
  ],
};
