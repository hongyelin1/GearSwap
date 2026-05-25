import { useMemo } from 'react';
import { mockService } from '../services/mockService';

export function useMockData() {
  return useMemo(
    () => ({
      listings: mockService.getGearListings(),
      matches: mockService.getMatches(),
      messages: mockService.getChatMessages()
    }),
    []
  );
}
