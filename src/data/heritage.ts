export interface HeritageArtifact {
  id: string;
  src: string;
  alt: string;
  position: {
    top?: string;
    left?: string;
    right?: string;
    bottom?: string;
  };
  rotation: number;
  zIndex: number;
  scale: number;
}

export interface HeritageEra {
  year: string;
  title: string;
  copy: string;
  artifacts: HeritageArtifact[];
}

export const heritageData: HeritageEra[] = [
  {
    year: "1924",
    title: "The Foundation",
    copy: "In the heart of Paris, our maison was born from a passion for timeless elegance. The atelier opened its doors on Rue Saint-Honoré, establishing a legacy of craftsmanship.",
    artifacts: [
      {
        id: "1924-1",
        src: "https://images.pexels.com/photos/6044266/pexels-photo-6044266.jpeg?auto=compress&cs=tinysrgb&w=600",
        alt: "Vintage workshop",
        position: { top: "10%", left: "5%" },
        rotation: -3,
        zIndex: 3,
        scale: 1.0,
      },
      {
        id: "1924-2",
        src: "https://images.pexels.com/photos/3965543/pexels-photo-3965543.jpeg?auto=compress&cs=tinysrgb&w=600",
        alt: "Early collection",
        position: { top: "45%", left: "15%" },
        rotation: 2,
        zIndex: 2,
        scale: 0.9,
      },
      {
        id: "1924-3",
        src: "https://images.pexels.com/photos/3738386/pexels-photo-3738386.jpeg?auto=compress&cs=tinysrgb&w=600",
        alt: "Artisan tools",
        position: { top: "25%", right: "8%" },
        rotation: -5,
        zIndex: 1,
        scale: 0.85,
      },
    ],
  },
  {
    year: "1956",
    title: "The Golden Age",
    copy: "Post-war Paris witnessed an explosion of creativity. Our maison expanded internationally, bringing Parisian sophistication to the world's most discerning clientele.",
    artifacts: [
      {
        id: "1956-1",
        src: "https://images.pexels.com/photos/1148957/pexels-photo-1148957.jpeg?auto=compress&cs=tinysrgb&w=600",
        alt: "Fashion show 1956",
        position: { top: "15%", left: "10%" },
        rotation: 4,
        zIndex: 3,
        scale: 1.0,
      },
      {
        id: "1956-2",
        src: "https://images.pexels.com/photos/6311392/pexels-photo-6311392.jpeg?auto=compress&cs=tinysrgb&w=600",
        alt: "Atelier work",
        position: { top: "50%", left: "5%" },
        rotation: -2,
        zIndex: 1,
        scale: 0.85,
      },
      {
        id: "1956-3",
        src: "https://images.pexels.com/photos/7679454/pexels-photo-7679454.jpeg?auto=compress&cs=tinysrgb&w=600",
        alt: "Luxury details",
        position: { top: "20%", right: "10%" },
        rotation: -4,
        zIndex: 2,
        scale: 0.95,
      },
    ],
  },
  {
    year: "1972",
    title: "Modern Evolution",
    copy: "A new generation embraced bold innovation while honoring tradition. The maison's designs became icons of a transformative era, balancing heritage with contemporary vision.",
    artifacts: [
      {
        id: "1972-1",
        src: "https://images.pexels.com/photos/5698852/pexels-photo-5698852.jpeg?auto=compress&cs=tinysrgb&w=600",
        alt: "Modern collection",
        position: { top: "8%", left: "8%" },
        rotation: -2,
        zIndex: 2,
        scale: 0.95,
      },
      {
        id: "1972-2",
        src: "https://images.pexels.com/photos/6311320/pexels-photo-6311320.jpeg?auto=compress&cs=tinysrgb&w=600",
        alt: "Textile innovation",
        position: { top: "40%", left: "12%" },
        rotation: 3,
        zIndex: 3,
        scale: 1.0,
      },
      {
        id: "1972-3",
        src: "https://images.pexels.com/photos/7679432/pexels-photo-7679432.jpeg?auto=compress&cs=tinysrgb&w=600",
        alt: "Design sketch",
        position: { top: "18%", right: "5%" },
        rotation: -4,
        zIndex: 1,
        scale: 0.88,
      },
    ],
  },
  {
    year: "1988",
    title: "Global Expansion",
    copy: "The maison's reputation transcended borders. Flagship boutiques opened in Tokyo, New York, and London, while maintaining the intimate connection to Parisian heritage.",
    artifacts: [
      {
        id: "1988-1",
        src: "https://images.pexels.com/photos/6046231/pexels-photo-6046231.jpeg?auto=compress&cs=tinysrgb&w=600",
        alt: "International boutique",
        position: { top: "10%", left: "7%" },
        rotation: -4,
        zIndex: 2,
        scale: 0.93,
      },
      {
        id: "1988-2",
        src: "https://images.pexels.com/photos/7679620/pexels-photo-7679620.jpeg?auto=compress&cs=tinysrgb&w=600",
        alt: "Signature pieces",
        position: { top: "42%", left: "10%" },
        rotation: 3,
        zIndex: 3,
        scale: 0.98,
      },
      {
        id: "1988-3",
        src: "https://images.pexels.com/photos/3965545/pexels-photo-3965545.jpeg?auto=compress&cs=tinysrgb&w=600",
        alt: "Craftsmanship detail",
        position: { top: "20%", right: "6%" },
        rotation: -3,
        zIndex: 1,
        scale: 0.87,
      },
    ],
  },
  {
    year: "2003",
    title: "Digital Renaissance",
    copy: "Embracing the new millennium while preserving traditional values. The maison launched its digital presence, connecting with a new generation of connoisseurs worldwide.",
    artifacts: [
      {
        id: "2003-1",
        src: "https://images.pexels.com/photos/5886041/pexels-photo-5886041.jpeg?auto=compress&cs=tinysrgb&w=600",
        alt: "Modern design studio",
        position: { top: "14%", left: "8%" },
        rotation: 2,
        zIndex: 3,
        scale: 0.96,
      },
      {
        id: "2003-2",
        src: "https://images.pexels.com/photos/7679395/pexels-photo-7679395.jpeg?auto=compress&cs=tinysrgb&w=600",
        alt: "Contemporary pieces",
        position: { top: "48%", left: "12%" },
        rotation: -4,
        zIndex: 1,
        scale: 0.88,
      },
      {
        id: "2003-3",
        src: "https://images.pexels.com/photos/6311354/pexels-photo-6311354.jpeg?auto=compress&cs=tinysrgb&w=600",
        alt: "Innovation meets tradition",
        position: { top: "16%", right: "7%" },
        rotation: 3,
        zIndex: 2,
        scale: 0.94,
      },
    ],
  },
  {
    year: "2015",
    title: "Sustainable Luxury",
    copy: "Leading the industry in ethical practices and sustainability. The maison pioneered eco-conscious luxury without compromising on quality or timeless elegance.",
    artifacts: [
      {
        id: "2015-1",
        src: "https://images.pexels.com/photos/7679581/pexels-photo-7679581.jpeg?auto=compress&cs=tinysrgb&w=600",
        alt: "Sustainable materials",
        position: { top: "11%", left: "6%" },
        rotation: -2,
        zIndex: 1,
        scale: 0.91,
      },
      {
        id: "2015-2",
        src: "https://images.pexels.com/photos/7679576/pexels-photo-7679576.jpeg?auto=compress&cs=tinysrgb&w=600",
        alt: "Eco-conscious design",
        position: { top: "40%", left: "11%" },
        rotation: 4,
        zIndex: 3,
        scale: 1.0,
      },
      {
        id: "2015-3",
        src: "https://images.pexels.com/photos/6311245/pexels-photo-6311245.jpeg?auto=compress&cs=tinysrgb&w=600",
        alt: "Ethical craftsmanship",
        position: { top: "18%", right: "9%" },
        rotation: -3,
        zIndex: 2,
        scale: 0.89,
      },
    ],
  },
  {
    year: "Today",
    title: "Continuing the Legacy",
    copy: "A century of excellence guides our future. We honor the past while crafting tomorrow's heirlooms, maintaining the same dedication to artisanal perfection that defined our beginning.",
    artifacts: [
      {
        id: "today-1",
        src: "https://images.pexels.com/photos/8148586/pexels-photo-8148586.jpeg?auto=compress&cs=tinysrgb&w=600",
        alt: "Contemporary atelier",
        position: { top: "12%", left: "6%" },
        rotation: 2,
        zIndex: 1,
        scale: 0.9,
      },
      {
        id: "today-2",
        src: "https://images.pexels.com/photos/7679414/pexels-photo-7679414.jpeg?auto=compress&cs=tinysrgb&w=600",
        alt: "Current collection",
        position: { top: "35%", left: "10%" },
        rotation: -3,
        zIndex: 3,
        scale: 1.0,
      },
      {
        id: "today-3",
        src: "https://images.pexels.com/photos/6311612/pexels-photo-6311612.jpeg?auto=compress&cs=tinysrgb&w=600",
        alt: "Modern craftsmanship",
        position: { top: "15%", right: "8%" },
        rotation: 4,
        zIndex: 2,
        scale: 0.92,
      },
    ],
  },
];
