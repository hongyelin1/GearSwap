import { Text } from 'react-native';
import { PlaceholderCard } from '../components/PlaceholderCard';
import { ScreenContainer } from '../components/ScreenContainer';
import { useMockData } from '../hooks/useMockData';

export function SwipeScreen() {
  const { listings } = useMockData();

  return (
    <ScreenContainer>
      <PlaceholderCard
        title="SwipeScreen"
        subtitle="Swipe right to like listings and left to pass."
      />
      <Text>Mock listings available: {listings.length}</Text>
    </ScreenContainer>
  );
}
