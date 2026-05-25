import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { AppTabParamList } from '../types/navigation';
import { SwipeScreen } from '../screens/SwipeScreen';
import { CreateGearScreen } from '../screens/CreateGearScreen';
import { MyGearScreen } from '../screens/MyGearScreen';
import { MatchesScreen } from '../screens/MatchesScreen';
import { ProfileScreen } from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator<AppTabParamList>();

interface AppTabsProps {
  onLogout: () => void;
  onOpenChat: (matchId: string, matchName: string) => void;
}

export function AppTabs({ onLogout, onOpenChat }: AppTabsProps) {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Swipe" component={SwipeScreen} />
      <Tab.Screen name="CreateGear" component={CreateGearScreen} options={{ title: 'Create' }} />
      <Tab.Screen name="MyGear" component={MyGearScreen} options={{ title: 'My Gear' }} />
      <Tab.Screen
        name="Matches"
        options={{ title: 'Matches' }}
      >
        {() => <MatchesScreen onOpenChat={onOpenChat} />}
      </Tab.Screen>
      <Tab.Screen name="Profile" options={{ title: 'Profile' }}>
        {() => <ProfileScreen onLogout={onLogout} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}
