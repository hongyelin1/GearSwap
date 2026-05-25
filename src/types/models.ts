export type GearCategory = 'Photography' | 'HiFi';

export interface GearListing {
  id: string;
  title: string;
  category: GearCategory;
  brand: string;
  model: string;
  ownerName: string;
  location: string;
  imageUrl?: string;
}

export interface Match {
  id: string;
  withUser: string;
  gearTitle: string;
  lastMessage: string;
  timestamp: string;
}

export interface ChatMessage {
  id: string;
  sender: 'me' | 'them';
  text: string;
  sentAt: string;
}
