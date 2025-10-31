export interface Product {
  id: string;
  name: string;
  slug: string;
  category: 'women' | 'men' | 'kids' | 'accessories';
  price: number;
  image: string;
  description: string;
  heritage: {
    era: string;
    inspiration: string;
    craftsmanship: string;
    culturalSignificance: string;
  };
  details: {
    materials: string[];
    sizes: string[];
    care: string;
  };
  brand: string;
}

export const productsData: Product[] = [
  {
    id: '1',
    name: 'Blouse de Luxe "Marie Antoinette"',
    slug: 'blouse-marie-antoinette',
    category: 'women',
    price: 1200,
    image: 'https://images.pexels.com/photos/7148445/pexels-photo-7148445.jpeg',
    description: 'Inspired by the corsages of the 18th century worn by French nobility, this timeless piece embodies eternal elegance. Each detail in hand-stitched lace perpetuates the know-how passed down through generations.',
    heritage: {
      era: 'XVIIIe Siècle (18th Century)',
      inspiration: 'Inspired by the elaborate fashion of Marie Antoinette\'s court at Versailles, this blouse captures the essence of French aristocratic elegance. The design reflects the refinement and luxury that characterized the golden age of French fashion.',
      craftsmanship: 'Each piece is meticulously handcrafted by master artisans using traditional techniques passed down through seven generations. The delicate lace is hand-stitched using methods unchanged since the 1700s, requiring over 40 hours of skilled labor.',
      culturalSignificance: 'This garment symbolizes the refinement and timeless elegance of French haute couture. It represents a living link to our glorious past, when French fashion dictated the standards of beauty and sophistication across Europe.'
    },
    details: {
      materials: ['Pure Silk Satin', 'Hand-stitched Chantilly Lace', 'Mother-of-Pearl Buttons'],
      sizes: ['S', 'M', 'L', 'XL'],
      care: 'Dry clean only. Store flat in acid-free tissue paper.'
    },
    brand: 'Maison de Luxe'
  },
  {
    id: '2',
    name: 'Robe Impériale "Joséphine"',
    slug: 'robe-imperiale-josephine',
    category: 'women',
    price: 2800,
    image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg',
    description: 'A magnificent Empire-style gown inspired by Empress Joséphine Bonaparte, featuring flowing silhouettes and intricate gold embroidery reminiscent of the First French Empire.',
    heritage: {
      era: 'Premier Empire (1804-1814)',
      inspiration: 'This design draws from the neoclassical elegance of the Napoleonic era, when Empress Joséphine revolutionized fashion with her graceful Empire waist gowns. The high waistline and flowing fabrics were influenced by ancient Greek and Roman aesthetics.',
      craftsmanship: 'Created using authentic embroidery techniques from the Imperial workshops of Paris. Gold thread work is applied by hand using methods documented in historical fashion archives, with each gown requiring 60+ hours of detailed needlework.',
      culturalSignificance: 'The Empire silhouette marked a dramatic departure from 18th-century fashion, symbolizing the new political era and French cultural dominance. This style influenced European fashion for decades and remains an iconic symbol of French elegance.'
    },
    details: {
      materials: ['Silk Chiffon', 'Gold Thread Embroidery', 'Silk Lining'],
      sizes: ['S', 'M', 'L'],
      care: 'Professional cleaning required. Handle embroidery with care.'
    },
    brand: 'Maison de Luxe'
  },
  {
    id: '3',
    name: 'Manteau "Belle Époque"',
    slug: 'manteau-belle-epoque',
    category: 'women',
    price: 3200,
    image: 'https://images.pexels.com/photos/7662764/pexels-photo-7662764.jpeg',
    description: 'An exquisite velvet coat embodying the artistic spirit of the Belle Époque, featuring dramatic silhouettes and ornate Art Nouveau-inspired details.',
    heritage: {
      era: 'Belle Époque (1871-1914)',
      inspiration: 'This coat captures the optimistic spirit and artistic flourishing of late 19th-century Paris. The design reflects the Art Nouveau movement\'s organic curves and the period\'s emphasis on luxury and refinement.',
      craftsmanship: 'Crafted from the finest French velvet, with hand-applied passementerie trim created using traditional techniques from Parisian ateliers. The construction methods follow patterns preserved from the golden age of haute couture.',
      culturalSignificance: 'The Belle Époque represented the pinnacle of French cultural influence, when Paris was the undisputed capital of fashion, art, and innovation. This coat embodies the era\'s celebration of beauty and craftsmanship.'
    },
    details: {
      materials: ['French Silk Velvet', 'Passementerie Trim', 'Silk Satin Lining'],
      sizes: ['S', 'M', 'L', 'XL'],
      care: 'Dry clean only. Store on padded hanger.'
    },
    brand: 'Maison de Luxe'
  },
  {
    id: '4',
    name: 'Gilet "Roi Soleil"',
    slug: 'gilet-roi-soleil',
    category: 'men',
    price: 1800,
    image: 'https://images.pexels.com/photos/8839887/pexels-photo-8839887.jpeg',
    description: 'A magnificent vest inspired by Louis XIV\'s court attire, featuring rich brocade and gold embellishments that evoke the splendor of Versailles.',
    heritage: {
      era: 'Siècle de Louis XIV (17th Century)',
      inspiration: 'Inspired by the opulent court dress of Louis XIV, the Sun King, who transformed Versailles into the epicenter of European fashion. The elaborate decoration reflects the grandeur and power of the French monarchy at its zenith.',
      craftsmanship: 'Woven using traditional Lyonnais silk techniques, with gold thread embroidery applied by master artisans trained in historical methods. Each button is hand-covered in matching brocade, following 17th-century conventions.',
      culturalSignificance: 'During Louis XIV\'s reign, French fashion became the standard across Europe. This vest represents the period when men\'s attire reached extraordinary levels of elaboration, symbolizing wealth, power, and refined taste.'
    },
    details: {
      materials: ['Silk Brocade', 'Gold Thread', 'Hand-covered Buttons'],
      sizes: ['M', 'L', 'XL', 'XXL'],
      care: 'Dry clean only. Avoid direct sunlight.'
    },
    brand: 'Maison de Luxe'
  },
  {
    id: '5',
    name: 'Redingote "Napoléon"',
    slug: 'redingote-napoleon',
    category: 'men',
    price: 2400,
    image: 'https://images.pexels.com/photos/5119136/pexels-photo-5119136.jpeg',
    description: 'A stately frock coat in the style of the Napoleonic era, combining military precision with civilian elegance.',
    heritage: {
      era: 'Empire (1804-1815)',
      inspiration: 'Modeled after the riding coats favored by Napoleon Bonaparte and his officers, this garment represents the fusion of military style with civilian fashion. The clean lines and structured silhouette reflect the era\'s neoclassical ideals.',
      craftsmanship: 'Tailored using traditional French construction methods, with hand-stitched lapels and reinforced shoulders. The wool is sourced from historical mills in the Champagne region, maintaining authenticity to period materials.',
      culturalSignificance: 'The redingote became a symbol of masculine sophistication during the Empire, representing both authority and refinement. This style influenced men\'s fashion throughout the 19th century and remains a cornerstone of classic tailoring.'
    },
    details: {
      materials: ['Merino Wool', 'Silk Lining', 'Horn Buttons'],
      sizes: ['M', 'L', 'XL', 'XXL'],
      care: 'Dry clean only. Press with steam if needed.'
    },
    brand: 'Maison de Luxe'
  },
  {
    id: '6',
    name: 'Costume "Dandy Parisien"',
    slug: 'costume-dandy-parisien',
    category: 'men',
    price: 3500,
    image: 'https://images.pexels.com/photos/8148581/pexels-photo-8148581.jpeg',
    description: 'An impeccably tailored three-piece suit embodying the refined aesthetic of the Parisian dandy tradition.',
    heritage: {
      era: 'XIXe Siècle (19th Century)',
      inspiration: 'Inspired by the dandy culture that flourished in Paris during the 1800s, when men of taste and refinement elevated dressing to an art form. The design reflects the period\'s emphasis on perfect proportion and understated elegance.',
      craftsmanship: 'Each suit is cut and sewn entirely by hand in our Parisian atelier, using techniques refined over two centuries. The jacket requires 80+ hours of work, with hand-padded lapels, pick-stitched edges, and hand-sewn buttonholes.',
      culturalSignificance: 'The Parisian dandy represented the ideal of masculine elegance, valuing subtlety and perfect craftsmanship over ostentatious display. This tradition continues to influence men\'s fashion worldwide, establishing French tailoring as the gold standard.'
    },
    details: {
      materials: ['Super 150s Wool', 'Silk Lining', 'Hand-sewn Details'],
      sizes: ['M', 'L', 'XL', 'XXL'],
      care: 'Dry clean only. Professional pressing recommended.'
    },
    brand: 'Maison de Luxe'
  },
  {
    id: '7',
    name: 'Robe Enfantine "Petit Prince"',
    slug: 'robe-petit-prince',
    category: 'kids',
    price: 650,
    image: 'https://images.pexels.com/photos/5624085/pexels-photo-5624085.jpeg',
    description: 'A charming children\'s dress inspired by the elegant attire of young French nobility, combining comfort with timeless style.',
    heritage: {
      era: 'XIXe Siècle (19th Century)',
      inspiration: 'Inspired by the refined children\'s fashion of French aristocracy, when even the youngest wore beautifully crafted garments. This dress captures the innocence and elegance of childhood in the grand tradition.',
      craftsmanship: 'Carefully tailored with attention to comfort and movement, using soft fabrics and gentle construction methods. Each piece is finished with hand-stitched details that honor traditional techniques while ensuring durability for active children.',
      culturalSignificance: 'French children\'s fashion has always balanced beauty with practicality, teaching appreciation for quality and elegance from an early age. This tradition continues to influence children\'s wear worldwide.'
    },
    details: {
      materials: ['Soft Cotton', 'Silk Ribbon Trim', 'Mother-of-Pearl Buttons'],
      sizes: ['2Y', '4Y', '6Y', '8Y', '10Y'],
      care: 'Hand wash or gentle cycle. Iron on low heat.'
    },
    brand: 'Maison de Luxe'
  },
  {
    id: '8',
    name: 'Costume Enfant "Jeune Héritier"',
    slug: 'costume-jeune-heritier',
    category: 'kids',
    price: 750,
    image: 'https://images.pexels.com/photos/8613089/pexels-photo-8613089.jpeg',
    description: 'A distinguished young gentleman\'s suit that introduces children to the art of French tailoring with age-appropriate elegance.',
    heritage: {
      era: 'Belle Époque (Late 19th Century)',
      inspiration: 'Based on the tailored suits worn by young boys in distinguished French families, this design maintains traditional proportions while allowing for childhood comfort and movement.',
      craftsmanship: 'Scaled-down versions of adult tailoring techniques, adapted for children\'s needs. The construction is simplified yet maintains the aesthetic appeal of fine menswear, introducing young ones to quality craftsmanship.',
      culturalSignificance: 'The tradition of dressing children in miniature versions of adult formalwear reflects the French emphasis on elegance at every age, instilling an appreciation for style and presentation from youth.'
    },
    details: {
      materials: ['Fine Cotton Blend', 'Silk Blend Lining', 'Adjustable Waist'],
      sizes: ['2Y', '4Y', '6Y', '8Y', '10Y', '12Y'],
      care: 'Dry clean or gentle machine wash. Press with steam.'
    },
    brand: 'Maison de Luxe'
  },
  {
    id: '9',
    name: 'Blouse Enfant "Petit Ange"',
    slug: 'blouse-petit-ange',
    category: 'kids',
    price: 480,
    image: 'https://images.pexels.com/photos/8535230/pexels-photo-8535230.jpeg',
    description: 'A delicate children\'s blouse featuring subtle lace details and classic French styling for young ones.',
    heritage: {
      era: 'Début du XXe Siècle (Early 20th Century)',
      inspiration: 'Drawing from the simple yet refined children\'s wear of early 1900s France, this blouse embodies the charm of traditional French childhood attire with modern comfort.',
      craftsmanship: 'Made with breathable natural fabrics and finished with delicate hand-applied details. The design prioritizes comfort while maintaining the aesthetic standards of fine children\'s wear.',
      culturalSignificance: 'French children\'s fashion has always emphasized natural fabrics and timeless designs that can be passed down through generations, creating lasting family heirlooms.'
    },
    details: {
      materials: ['Pure Cotton', 'Cotton Lace', 'Shell Buttons'],
      sizes: ['2Y', '4Y', '6Y', '8Y', '10Y'],
      care: 'Machine washable. Tumble dry low or line dry.'
    },
    brand: 'Maison de Luxe'
  },
  {
    id: '10',
    name: 'Foulard "Écharpe Royale"',
    slug: 'foulard-echarpe-royale',
    category: 'accessories',
    price: 420,
    image: 'https://images.pexels.com/photos/7148347/pexels-photo-7148347.jpeg',
    description: 'An exquisite silk scarf featuring hand-rolled edges and patterns inspired by French royal tapestries.',
    heritage: {
      era: 'Tradition Française Intemporelle',
      inspiration: 'French silk scarves have been symbols of elegance since the Renaissance. This design draws from the rich tapestries and textile arts that adorned royal palaces.',
      craftsmanship: 'Hand-rolled and hand-stitched using traditional techniques from Lyon, the historic center of French silk production. Each scarf requires hours of meticulous work to achieve the perfect finish.',
      culturalSignificance: 'The French scarf is an iconic accessory that has transcended fashion trends for centuries. It represents the French art de vivre and ability to elevate any outfit with a single elegant touch.'
    },
    details: {
      materials: ['100% Pure Silk Twill', 'Hand-rolled Edges'],
      sizes: ['90cm x 90cm'],
      care: 'Dry clean or hand wash in cold water. Iron on silk setting.'
    },
    brand: 'Maison de Luxe'
  },
  {
    id: '11',
    name: 'Gants "Marquise"',
    slug: 'gants-marquise',
    category: 'accessories',
    price: 380,
    image: 'https://images.pexels.com/photos/5885962/pexels-photo-5885962.jpeg',
    description: 'Elegant opera-length gloves crafted from the finest kid leather, echoing the sophistication of French nobility.',
    heritage: {
      era: 'XVIIIe & XIXe Siècles',
      inspiration: 'Long gloves were essential accessories for French aristocratic ladies, worn at court, opera, and formal occasions. This design honors that refined tradition.',
      craftsmanship: 'Hand-cut and hand-stitched by master glovers using techniques preserved since the 18th century. The leather is carefully selected and treated to ensure suppleness and perfect fit.',
      culturalSignificance: 'Gloves were once indispensable elements of a lady\'s wardrobe, representing modesty, elegance, and social standing. French glove-making set the standard for quality worldwide.'
    },
    details: {
      materials: ['Kid Leather', 'Silk Lining'],
      sizes: ['6', '7', '8'],
      care: 'Spot clean only. Store flat with tissue paper.'
    },
    brand: 'Maison de Luxe'
  },
  {
    id: '12',
    name: 'Sac "Petit Trésor"',
    slug: 'sac-petit-tresor',
    category: 'accessories',
    price: 1650,
    image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg',
    description: 'A beautifully structured handbag featuring traditional French leather craftsmanship and timeless design.',
    heritage: {
      era: 'Tradition Maroquinière Française',
      inspiration: 'French leather goods have been celebrated for centuries. This bag design reflects the perfect balance of functionality and elegance that characterizes French maroquinerie.',
      craftsmanship: 'Entirely handcrafted by master leather artisans using time-honored saddle-stitching techniques. Each bag requires 30+ hours of skilled work, from cutting to final finishing.',
      culturalSignificance: 'French leather craftsmanship represents the pinnacle of the art, with techniques passed down through generations. These bags are designed to last a lifetime and improve with age.'
    },
    details: {
      materials: ['Full-Grain Calfskin', 'Gold-Plated Hardware', 'Suede Lining'],
      sizes: ['One Size: 25cm x 20cm x 10cm'],
      care: 'Condition leather regularly. Store in dust bag.'
    },
    brand: 'Maison de Luxe'
  },
  {
    id: '13',
    name: 'Broche "Fleur de Lys"',
    slug: 'broche-fleur-de-lys',
    category: 'accessories',
    price: 580,
    image: 'https://images.pexels.com/photos/6343242/pexels-photo-6343242.jpeg',
    description: 'An ornate brooch featuring the iconic fleur-de-lys symbol, crafted in gilded bronze with enamel accents.',
    heritage: {
      era: 'Monarchie Française',
      inspiration: 'The fleur-de-lys has been the symbol of French royalty since the 12th century. This brooch pays homage to the emblematic flower that adorned the crowns and regalia of French kings.',
      craftsmanship: 'Cast using traditional lost-wax technique and hand-finished by skilled jewelers. The enamel work is applied using methods unchanged since medieval times.',
      culturalSignificance: 'The fleur-de-lys represents purity, light, and life—embodying the essence of French cultural identity. It remains one of the most recognizable symbols of French heritage.'
    },
    details: {
      materials: ['Gilded Bronze', 'Hand-Applied Enamel', 'Secure Pin Clasp'],
      sizes: ['5cm x 3.5cm'],
      care: 'Wipe gently with soft cloth. Avoid moisture.'
    },
    brand: 'Maison de Luxe'
  }
];
