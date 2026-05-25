import { mockChatMessages, mockGearListings, mockMatches } from '../data/mockData';

export const mockService = {
  getGearListings: () => mockGearListings,
  getMatches: () => mockMatches,
  getChatMessages: () => mockChatMessages
};
