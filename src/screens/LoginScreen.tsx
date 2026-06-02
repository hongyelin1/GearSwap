import { Button, StyleSheet, Text } from 'react-native';
import { PlaceholderCard } from '../components/PlaceholderCard';
import { ScreenContainer } from '../components/ScreenContainer';
import { theme } from '../constants/theme';

interface Props {
  onLogin: () => void;
  onGoSignup: () => void;
}

export function LoginScreen({ onLogin, onGoSignup }: Props) {
  return (
    <ScreenContainer>
      <Text style={styles.heading}>GearSwap</Text>
      <PlaceholderCard
        title="LoginScreen"
        subtitle="Sign in to discover gear swaps across Photography and HiFi listings."
      />
      <Button title="Login (Mock)" onPress={onLogin} />
      <Button title="Go to Signup" onPress={onGoSignup} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  heading: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: theme.spacing.md,
    color: theme.colors.text
  }
});
