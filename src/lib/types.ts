export interface Studio {
  id: string;
  name: string;
  neighborhood: string;
  address: string;
  description: string;
  classTypes: string[];
  tags: string[];
  priceRange: string;
  vibe: string;
  website: string;
  image: string;
}

export interface ItineraryItem {
  id: string;
  studioId: string;
  studioName: string;
  classType: string;
  date: string; // ISO date string
  time: string;
  notes: string;
  completed: boolean;
  rating?: number;
}

export type ViewMode = 'studios' | 'itinerary' | 'progress';
