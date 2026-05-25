import { ChatMessage, GearListing, Match } from '../types/models';

export const mockGearListings: GearListing[] = [
  {
    id: 'g1',
    title: 'Sony A7 IV + 24-70mm',
    category: 'Photography',
    brand: 'Sony',
    model: 'A7 IV',
    ownerName: 'Alex',
    location: 'Portland, OR'
  },
  {
    id: 'g2',
    title: 'Focal Clear Mg Headphones',
    category: 'HiFi',
    brand: 'Focal',
    model: 'Clear Mg',
    ownerName: 'Jordan',
    location: 'San Diego, CA'
  }
];

export const mockMatches: Match[] = [
  {
    id: 'm1',
    withUser: 'Alex',
    gearTitle: 'Sony A7 IV + 24-70mm',
    lastMessage: 'Interested in trading for your Z7?',
    timestamp: '2h ago'
  },
  {
    id: 'm2',
    withUser: 'Jordan',
    gearTitle: 'Focal Clear Mg Headphones',
    lastMessage: 'Can we compare condition details?',
    timestamp: '1d ago'
  }
];

export const mockChatMessages: ChatMessage[] = [
  {
    id: 'c1',
    sender: 'them',
    text: 'Hey! I like your listing.',
    sentAt: '09:41'
  },
  {
    id: 'c2',
    sender: 'me',
    text: 'Awesome, want to discuss trade options?',
    sentAt: '09:43'
  }
];
