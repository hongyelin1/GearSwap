import { useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AppNavigator } from './AppNavigator';
import { AuthNavigator } from './AuthNavigator';
import { RootStackParamList } from '../types/navigation';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {isLoggedIn ? (
        <Stack.Screen name="App">
          {() => <AppNavigator onLogout={() => setIsLoggedIn(false)} />}
        </Stack.Screen>
      ) : (
        <Stack.Screen name="Auth">
          {() => <AuthNavigator onLogin={() => setIsLoggedIn(true)} />}
        </Stack.Screen>
      )}
    </Stack.Navigator>
  );
}
