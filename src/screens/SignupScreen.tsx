import { Button } from 'react-native';
import { PlaceholderCard } from '../components/PlaceholderCard';
import { ScreenContainer } from '../components/ScreenContainer';

interface SignupScreenProps {
  onSignup: () => void;
}

export function SignupScreen({ onSignup }: SignupScreenProps) {
  return (
    <ScreenContainer>
      <PlaceholderCard
        title="SignupScreen"
        subtitle="Create an account and build a profile for your gear preferences."
      />
      <Button title="Create Account (Mock)" onPress={onSignup} />
    </ScreenContainer>
  );
}
