export interface Flavor {
  id: string;
  name: string;
  italian: string;
  dot: string;
  image: string;
  /** Botanical engraving in public/images/laminas */
  lamina: string;
}

export interface SampleItem {
  id: string;
  name: string;
}
