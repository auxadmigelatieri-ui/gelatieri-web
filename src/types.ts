export interface Flavor {
  id: string;
  name: string;
  italian: string;
  /** Colour of the gelato itself: tints the brushstroke and the kit dot */
  color: string;
  /** Overhead scoop with transparent background, public/images/sabores */
  scoop: string;
  scoopSmall: string;
  description: string;
  notes: readonly string[];
}

export interface SampleItem {
  id: string;
  name: string;
}
