import { Text } from 'react-native';
import { PlaceholderCard } from '../components/PlaceholderCard';
import { ScreenContainer } from '../components/ScreenContainer';
import { useMockData } from '../hooks/useMockData';

export function MyGearScreen() {
  const { listings } = useMockData();

  return (
    <ScreenContainer>
      <PlaceholderCard
        title="MyGearScreen"
        subtitle="View and manage your listed gear items."
      />
      <Text>My mock gear count: {listings.length}</Text>
    </ScreenContainer>
  );
}
