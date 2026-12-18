export interface Flavor {
  id: string;
  name: string;
  italian: string;
  /** Soft shade of the gelato: the disc behind the scoop in the flavour carousel */
  color: string;
  /** Overhead scoop with its ingredients on a transparent background, public/images/sabores */
  scoop: string;
  scoopSmall: string;
  description: string;
  notes: readonly string[];
}

export interface SampleItem {
  id: string;
  name: string;
}
