import { ChatMessage, GearListing, Match } from '../types/models';

export const mockGearListings: GearListing[] = [
  {
    id: 'g1',
    title: 'Sony A7 IV + 24-70mm',
    category: 'Photography',
    brand: 'Sony',
    model: 'A7 IV',
    ownerName: 'Alex',
    location: 'Portland, OR',
    imageUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1200&auto=format&fit=crop',
    condition: 'Excellent - light body wear, clean sensor',
    estimatedPrice: '$2,350',
    specs: {
      'Sensor Type': '33MP full-frame Exmor R CMOS',
      'Lens Mount': 'Sony E-mount',
      Weight: '658 g with battery',
      Dimensions: '131.3 x 96.4 x 79.8 mm',
      'Battery Type': 'NP-FZ100 rechargeable lithium-ion'
    },
    includedItems: ['Original Box', 'Manual', 'Charger', 'Battery', 'Lens Cap', 'Case', 'Accessories'],
    lookingFor: ['Leica M Lens', 'Fujifilm X100VI', 'Sony GM Lens'],
    tradeFlexibility: ['Trade Only', 'Trade + Cash', 'Cash Accepted']
  },
  {
    id: 'g2',
    title: 'Focal Clear Mg Headphones',
    category: 'HiFi',
    brand: 'Focal',
    model: 'Clear Mg',
    ownerName: 'Jordan',
    location: 'San Diego, CA',
    imageUrl: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=1200&auto=format&fit=crop',
    condition: 'Very good - pads recently replaced',
    estimatedPrice: '$850',
    specs: {
      'Driver Type': '40 mm magnesium dome',
      Impedance: '55 ohms',
      Weight: '450 g',
      'Cable Type': '3.5 mm and balanced XLR',
      'Frequency Response': '5 Hz - 28 kHz'
    },
    includedItems: ['Original Box', 'Manual', 'Case', 'Accessories'],
    lookingFor: ['Leica M Lens', 'Fujifilm X100VI', 'Sony GM Lens'],
    tradeFlexibility: ['Trade + Cash', 'Cash Accepted']
  },
  {
    id: 'g3',
    title: 'Fujifilm X-T5 Body',
    category: 'Photography',
    brand: 'Fujifilm',
    model: 'X-T5',
    ownerName: 'Mina',
    location: 'Austin, TX',
    imageUrl: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?q=80&w=1200&auto=format&fit=crop',
    condition: 'Mint - under 2,000 shutter count',
    estimatedPrice: '$1,375',
    specs: {
      'Sensor Type': '40.2MP APS-C X-Trans CMOS 5 HR',
      'Lens Mount': 'Fujifilm X-mount',
      Weight: '557 g with battery',
      Dimensions: '129.5 x 91 x 63.8 mm',
      'Battery Type': 'NP-W235 rechargeable lithium-ion'
    },
    includedItems: ['Original Box', 'Manual', 'Charger', 'Battery', 'Lens Cap'],
    lookingFor: ['Leica M Lens', 'Fujifilm X100VI', 'Sony GM Lens'],
    tradeFlexibility: ['Trade Only', 'Trade + Cash']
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
