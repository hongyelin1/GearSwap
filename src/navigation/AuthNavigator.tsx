import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { LoginScreen } from '../screens/LoginScreen';
import { SignupScreen } from '../screens/SignupScreen';
import { AuthStackParamList } from '../types/navigation';

const Stack = createNativeStackNavigator<AuthStackParamList>();

interface AuthNavigatorProps {
  onLogin: () => void;
}

export function AuthNavigator({ onLogin }: AuthNavigatorProps) {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Login" options={{ headerShown: false }}>
        {({ navigation }) => (
          <LoginScreen
            onLogin={onLogin}
            onGoSignup={() => navigation.navigate('Signup')}
          />
        )}
      </Stack.Screen>
      <Stack.Screen name="Signup" options={{ title: 'Create Account' }}>
        {() => <SignupScreen onSignup={onLogin} />}
      </Stack.Screen>
    </Stack.Navigator>
  );
}
