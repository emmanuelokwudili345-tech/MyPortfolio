/**
 * Centralized asset registry for personal portrait and project screenshots.
 *
 * To add your real images:
 * 1. Place your image files inside `src/assets/images/` (e.g. `portrait.jpg`, `cinevra-main.png`).
 * 2. Import them at the top of this file, e.g.:
 *    import portraitImg from './portrait.jpg';
 * 3. Assign the imported asset to the corresponding slot below.
 */

export interface AssetSlot {
  src?: string;
  alt: string;
  placeholderPath: string;
  placeholderNote: string;
}

export const portfolioAssets = {
  portrait: {
    src: undefined,
    alt: 'Portrait of Okwudili Emmanuel Ifeanyi, Software Engineer',
    placeholderPath: 'src/assets/images/portrait.jpg',
    placeholderNote: 'Personal portrait photograph (recommended 4:5 vertical framing)',
  } satisfies AssetSlot,

  projects: {
    cinevra: {
      cover: {
        src: undefined,
        alt: 'Cinevra movie discovery and watchlist application interface',
        placeholderPath: 'src/assets/images/cinevra-cover.png',
        placeholderNote: 'Cinevra primary discovery or watchlist screenshot (16:10)',
      } satisfies AssetSlot,
      gallery: [
        {
          src: undefined,
          alt: 'Cinevra movie catalog browsing and search view',
          placeholderPath: 'src/assets/images/cinevra-browse.png',
          placeholderNote: 'Optional additional view: movie detail or search filter screen',
        } satisfies AssetSlot,
      ],
    },
    emmanex: {
      cover: {
        src: undefined,
        alt: 'Emmanex single-store e-commerce storefront interface',
        placeholderPath: 'src/assets/images/emmanex-cover.png',
        placeholderNote: 'Emmanex storefront / product browsing screenshot (16:10)',
      } satisfies AssetSlot,
      gallery: [
        {
          src: undefined,
          alt: 'Emmanex shopping bag and checkout navigation interface',
          placeholderPath: 'src/assets/images/emmanex-bag.png',
          placeholderNote: 'Optional additional view: shopping bag, auth, or account view',
        } satisfies AssetSlot,
      ],
    },
    clarix: {
      cover: {
        src: undefined,
        alt: 'Clarix CV and resume builder editor with live template preview',
        placeholderPath: 'src/assets/images/clarix-cover.png',
        placeholderNote: 'Clarix editor and Classic/Modern/Minimal template screenshot (16:10)',
      } satisfies AssetSlot,
      gallery: [
        {
          src: undefined,
          alt: 'Clarix template selector and PDF export preview',
          placeholderPath: 'src/assets/images/clarix-templates.png',
          placeholderNote: 'Optional additional view: template comparison or PDF layout',
        } satisfies AssetSlot,
      ],
    },
    furniture: {
      cover: {
        src: undefined,
        alt: 'Furniture shopping frontend responsive product presentation',
        placeholderPath: 'src/assets/images/furniture-cover.png',
        placeholderNote: 'Furniture storefront & product grid screenshot (16:10)',
      } satisfies AssetSlot,
      gallery: [
        {
          src: undefined,
          alt: 'Furniture mobile and tablet responsive product view',
          placeholderPath: 'src/assets/images/furniture-responsive.png',
          placeholderNote: 'Optional additional view: product detail or responsive layout',
        } satisfies AssetSlot,
      ],
    },
  },
};
