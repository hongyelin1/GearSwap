import { Button } from 'react-native';
import { PlaceholderCard } from '../components/PlaceholderCard';
import { ScreenContainer } from '../components/ScreenContainer';

interface ProfileScreenProps {
  onLogout: () => void;
}

export function ProfileScreen({ onLogout }: ProfileScreenProps) {
  return (
    <ScreenContainer>
      <PlaceholderCard
        title="ProfileScreen"
        subtitle="User profile placeholder for bio, location, and preferred swap categories."
      />
      <Button title="Logout (Mock)" onPress={onLogout} />
    </ScreenContainer>
  );
}
