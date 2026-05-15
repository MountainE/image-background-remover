export interface FaqItem {
  question: string;
  answer: string;
}

export interface SeoPage {
  path: string;
  title: string;
  description: string;
  h1: string;
  subtitle: string;
  intro: string;
  useCases: string[];
  faqs: FaqItem[];
  kind: 'tool' | 'privacy' | 'terms';
}

const sharedFaqs: FaqItem[] = [
  {
    question: 'Is this background remover free?',
    answer:
      'The MVP is designed for free use with basic abuse controls to keep processing costs manageable.',
  },
  {
    question: 'Do you store my images?',
    answer:
      'No. Images are sent to Remove.bg for background removal and discarded after processing.',
  },
  {
    question: 'What image formats are supported?',
    answer: 'You can upload JPG, PNG, and WEBP images up to 8MB.',
  },
  {
    question: 'Can I download a transparent PNG?',
    answer: 'Yes. Successful background removal returns a transparent PNG download.',
  },
];

export const seoPages: SeoPage[] = [
  {
    path: '/',
    title: 'Free Image Background Remover | Download Transparent PNGs',
    description:
      'Remove backgrounds from JPG, PNG, and WEBP images online and download transparent PNGs in seconds. No signup required.',
    h1: 'Free Image Background Remover',
    subtitle:
      'Remove backgrounds from images online and download transparent PNGs in seconds.',
    intro:
      'Upload a product photo, portrait, logo, or social image and get a clean transparent PNG without installing editing software.',
    useCases: [
      'Create transparent product photos for shops and marketplaces.',
      'Cut out profile pictures for social media and creator assets.',
      'Remove white or solid backgrounds from logos and presentation graphics.',
    ],
    faqs: sharedFaqs,
    kind: 'tool',
  },
  {
    path: '/image-background-remover',
    title: 'Image Background Remover Online | Transparent PNG Tool',
    description:
      'Use an online image background remover for JPG, PNG, and WEBP files. Preview the result and download a transparent PNG.',
    h1: 'Image Background Remover Online',
    subtitle: 'Upload an image and remove the background in a simple browser tool.',
    intro:
      'Designed for quick edits when you need a transparent cutout for ecommerce, documents, or design assets.',
    useCases: [
      'Prepare product cutouts for online catalogs.',
      'Make cleaner thumbnails and creator graphics.',
      'Turn office images into presentation-ready transparent PNGs.',
    ],
    faqs: sharedFaqs,
    kind: 'tool',
  },
  {
    path: '/remove-background-from-image',
    title: 'Remove Background From Image | Free Online PNG Download',
    description:
      'Remove the background from an image online. Upload JPG, PNG, or WEBP and download a transparent PNG result.',
    h1: 'Remove Background From Image',
    subtitle: 'Choose an image, remove its background, and download the PNG.',
    intro:
      'Use the upload tool for portraits, objects, product shots, and graphics that need a clean transparent background.',
    useCases: [
      'Clean up images before adding them to a design.',
      'Create object cutouts for listings and ads.',
      'Build transparent assets for slides or documents.',
    ],
    faqs: sharedFaqs,
    kind: 'tool',
  },
  {
    path: '/remove-white-background',
    title: 'Remove White Background From Image | Transparent PNG',
    description:
      'Remove a white background from logos, product photos, and graphics, then download a transparent PNG.',
    h1: 'Remove White Background',
    subtitle: 'Convert white-background images into transparent PNG assets.',
    intro:
      'Upload logos, screenshots, and product photos where a white background needs to become transparent.',
    useCases: [
      'Remove white boxes around logos for websites and slides.',
      'Turn marketplace product photos into transparent cutouts.',
      'Prepare sticker-style graphics for social posts.',
    ],
    faqs: [
      ...sharedFaqs,
      {
        question: 'Can I remove the white background from a logo?',
        answer:
          'Yes. Upload the logo as a JPG, PNG, or WEBP file and download the transparent PNG result.',
      },
    ],
    kind: 'tool',
  },
  {
    path: '/make-background-transparent',
    title: 'Make Image Background Transparent | Free PNG Tool',
    description:
      'Make an image background transparent online and download the finished file as a transparent PNG.',
    h1: 'Make Background Transparent',
    subtitle: 'Create a transparent-background PNG from your browser.',
    intro:
      'The checkerboard preview helps you confirm transparent areas before downloading the PNG file.',
    useCases: [
      'Create transparent headshots for profile pages.',
      'Prepare transparent product or object images for layouts.',
      'Export reusable assets for design tools and presentations.',
    ],
    faqs: sharedFaqs,
    kind: 'tool',
  },
  {
    path: '/product-photo-background-remover',
    title: 'Product Photo Background Remover | Transparent Product PNGs',
    description:
      'Remove backgrounds from product photos for shops, listings, and ads. Upload JPG, PNG, or WEBP and download PNG.',
    h1: 'Product Photo Background Remover',
    subtitle: 'Create clean product cutouts for listings, ads, and catalogs.',
    intro:
      'Upload a product image and get a transparent PNG that is easier to place on store pages, banners, or comparison tables.',
    useCases: [
      'Prepare Shopify, Etsy, and marketplace product cutouts.',
      'Create ad creative without a distracting original background.',
      'Keep product assets reusable across many page designs.',
    ],
    faqs: sharedFaqs,
    kind: 'tool',
  },
  {
    path: '/profile-picture-background-remover',
    title: 'Profile Picture Background Remover | Transparent Headshots',
    description:
      'Remove the background from profile pictures and portraits online. Preview and download a transparent PNG.',
    h1: 'Profile Picture Background Remover',
    subtitle: 'Cut out profile photos for social, work, and creator pages.',
    intro:
      'Upload a portrait or headshot and create a transparent PNG you can use in thumbnails, banners, and avatars.',
    useCases: [
      'Create a clean avatar for social profiles.',
      'Prepare creator assets for thumbnails and channel art.',
      'Make a headshot easier to place in slides and bios.',
    ],
    faqs: sharedFaqs,
    kind: 'tool',
  },
  {
    path: '/logo-background-remover',
    title: 'Logo Background Remover | Remove White Logo Backgrounds',
    description:
      'Remove white or solid backgrounds from logo images and download a transparent PNG for websites and presentations.',
    h1: 'Logo Background Remover',
    subtitle: 'Turn logo files into cleaner transparent PNG assets.',
    intro:
      'Upload a logo screenshot or raster file and remove the surrounding background so the mark can sit cleanly on your design.',
    useCases: [
      'Remove a white box behind a logo before placing it on a website.',
      'Prepare transparent brand assets for presentation decks.',
      'Create cleaner logo images for invoices, proposals, and documents.',
    ],
    faqs: [
      ...sharedFaqs,
      {
        question: 'Can I remove the white background from a logo?',
        answer:
          'Yes. The tool returns a transparent PNG that can be used on colored or image backgrounds.',
      },
    ],
    kind: 'tool',
  },
  {
    path: '/privacy',
    title: 'Privacy Policy | Image Background Remover',
    description:
      'Read how Image Background Remover handles uploads, processing, third-party background removal, and image storage.',
    h1: 'Privacy Policy',
    subtitle: 'How image uploads are handled in this background remover.',
    intro:
      'We do not store your images. Uploaded images are sent to Remove.bg for background removal and discarded after processing.',
    useCases: [],
    faqs: [],
    kind: 'privacy',
  },
  {
    path: '/terms',
    title: 'Terms of Use | Image Background Remover',
    description:
      'Terms for using the Image Background Remover tool, including acceptable use, uploads, and service availability.',
    h1: 'Terms of Use',
    subtitle: 'Terms for using this online image background remover.',
    intro:
      'Use this tool only for images you have the right to upload and process. Service availability may vary during MVP operation.',
    useCases: [],
    faqs: [],
    kind: 'terms',
  },
];

export const fallbackPage = seoPages[0];

export function getPageByPath(pathname: string): SeoPage {
  const normalized = pathname === '' ? '/' : pathname.replace(/\/$/, '') || '/';
  return seoPages.find((page) => page.path === normalized) ?? fallbackPage;
}
