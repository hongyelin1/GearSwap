import { Button, Text } from 'react-native';
import { PlaceholderCard } from '../components/PlaceholderCard';
import { ScreenContainer } from '../components/ScreenContainer';
import { useMockData } from '../hooks/useMockData';

interface MatchesScreenProps {
  onOpenChat: (matchId: string, matchName: string) => void;
}

export function MatchesScreen({ onOpenChat }: MatchesScreenProps) {
  const { matches } = useMockData();

  return (
    <ScreenContainer>
      <PlaceholderCard
        title="MatchesScreen"
        subtitle="When both users like each other's gear, you can chat here."
      />
      <Text>Mock matches: {matches.length}</Text>
      {matches.map((match) => (
        <Button
          key={match.id}
          title={`Chat with ${match.withUser}`}
          onPress={() => onOpenChat(match.id, match.withUser)}
        />
      ))}
    </ScreenContainer>
  );
}
