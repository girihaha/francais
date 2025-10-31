export interface Brand {
  id: string;
  name: string;
  slug: string;
  logoText: string;
  featuredImageUrl?: string;
  description: string;
  foundedYear: number;
  headquarters: string;
  specialties: string[];
  website: string;
  achievements: string[];
  displayOrder: number;
  isFeatured: boolean;
}

export const brandsData: Brand[] = [
  {
    id: '1',
    name: 'Louis Vuitton',
    slug: 'louis-vuitton',
    logoText: 'LV',
    description: 'Founded in 1854, this Parisian house began as a trunk maker and revolutionized travel. Known for its iconic monogram and luxury leather goods, Louis Vuitton symbolizes timeless elegance and luxury craftsmanship that spans the globe.',
    foundedYear: 1854,
    headquarters: 'Paris, France',
    specialties: ['Leather Goods', 'Ready-to-Wear', 'Shoes', 'Accessories', 'Watches & Jewelry'],
    website: 'www.louisvuitton.com',
    achievements: [
      'World\'s most valuable luxury brand',
      'Iconic monogram recognized globally',
      'Pioneer in luxury travel accessories',
      'Over 460 stores worldwide'
    ],
    displayOrder: 1,
    isFeatured: true
  },
  {
    id: '2',
    name: 'Chanel',
    slug: 'chanel',
    logoText: 'CHANEL',
    description: 'Founded by Gabrielle "Coco" Chanel in 1910, the house revolutionized women\'s fashion with its timeless elegance and modern aesthetic. From the iconic Chanel No. 5 perfume to the classic tweed suit, Chanel embodies sophistication and feminine empowerment.',
    foundedYear: 1910,
    headquarters: 'Paris, France',
    specialties: ['Haute Couture', 'Ready-to-Wear', 'Handbags', 'Perfumes', 'Cosmetics'],
    website: 'www.chanel.com',
    achievements: [
      'Created the iconic little black dress',
      'Chanel No. 5 - world\'s best-selling perfume',
      'Revolutionized women\'s fashion',
      'Timeless tweed jacket design'
    ],
    displayOrder: 2,
    isFeatured: true
  },
  {
    id: '3',
    name: 'Hermès',
    slug: 'hermes',
    logoText: 'HERMÈS',
    description: 'Established in 1837 as a harness workshop in Paris, Hermès has become synonymous with unparalleled craftsmanship and luxury. Famous for the Birkin and Kelly bags, each piece is meticulously handcrafted by skilled artisans, representing the pinnacle of French savoir-faire.',
    foundedYear: 1837,
    headquarters: 'Paris, France',
    specialties: ['Leather Goods', 'Silk Scarves', 'Ready-to-Wear', 'Perfumes', 'Watches'],
    website: 'www.hermes.com',
    achievements: [
      'Birkin bag - most coveted handbag in the world',
      'Every piece handcrafted by single artisan',
      'Six generations of family ownership',
      'Iconic orange boxes recognized worldwide'
    ],
    displayOrder: 3,
    isFeatured: true
  },
  {
    id: '4',
    name: 'Dior',
    slug: 'dior',
    logoText: 'DIOR',
    description: 'Christian Dior founded his eponymous house in 1946, introducing the revolutionary "New Look" that redefined post-war fashion. With its emphasis on femininity, luxury, and innovation, Dior continues to set trends in haute couture, ready-to-wear, and accessories.',
    foundedYear: 1946,
    headquarters: 'Paris, France',
    specialties: ['Haute Couture', 'Ready-to-Wear', 'Leather Goods', 'Beauty', 'Jewelry'],
    website: 'www.dior.com',
    achievements: [
      'Introduced the revolutionary "New Look" in 1947',
      'Pioneer of modern luxury fashion',
      'Dior Beauty - leading luxury cosmetics',
      'Lady Dior bag - iconic handbag design'
    ],
    displayOrder: 4,
    isFeatured: true
  }
];
