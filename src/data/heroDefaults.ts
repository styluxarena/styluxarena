import { HeroConfig } from '../types';

export const ROOT_ADMIN_EMAIL = 'devtonicllc@gmail.com';

export const DEFAULT_HERO_CONFIG: HeroConfig = {
  titleLine1: 'Great Hair, Styled',
  titleHighlight: 'With Care.',
  subtitle:
    'Book your next hair session in seconds. From wig installs, braids, and silk presses to quality jewelry, watches, and clothes—everything you need to look and feel your best.',
  primaryCtaLabel: 'Book a Session',
  primaryCtaSubLabel: 'Via WhatsApp',
  slides: [
    {
      id: 'salon-melt',
      image:
        'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=1280&q=75',
      label: '01 / 04 · HAIR ATELIER',
      caption: 'HD Frontal Lace Melting & Scalp Therapy',
    },
    {
      id: 'silk-press',
      image:
        'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1280&q=75',
      label: '02 / 04 · SILK SANCTUARY',
      caption: 'Keratin Glaze & Mirror-Shine Silk Press',
    },
    {
      id: 'wig-craft',
      image:
        'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=1280&q=75',
      label: '03 / 04 · CUSTOM UNITS',
      caption: 'Glueless Custom-Fit Wig Construction',
    },
    {
      id: 'boutique-finish',
      image:
        'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1280&q=75',
      label: '04 / 04 · THE BOUTIQUE',
      caption: '18K Fine Jewelry, Horology & Evening Silks',
    },
  ],
};
