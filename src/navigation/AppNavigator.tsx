import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AppTabs } from './AppTabs';
import { ChatScreen } from '../screens/ChatScreen';
import { ChatStackParamList } from '../types/navigation';

const Stack = createNativeStackNavigator<ChatStackParamList>();

interface AppNavigatorProps {
  onLogout: () => void;
}

export function AppNavigator({ onLogout }: AppNavigatorProps) {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Tabs" options={{ headerShown: false }}>
        {({ navigation }) => (
          <AppTabs
            onLogout={onLogout}
            onOpenChat={(matchId, matchName) =>
              navigation.navigate('Chat', { matchId, matchName })
            }
          />
        )}
      </Stack.Screen>
      <Stack.Screen name="Chat" options={({ route }) => ({ title: route.params.matchName })}>
        {({ route }) => <ChatScreen matchName={route.params.matchName} />}
      </Stack.Screen>
    </Stack.Navigator>
  );
}
