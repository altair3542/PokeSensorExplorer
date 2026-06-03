import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Text } from 'react-native';

import HomeScreen     from '../screens/HomeScreen';
import PokedexScreen  from '../screens/PokedexScreen';
import ExplorerScreen from '../screens/ExplorerScreen';
import ProfileScreen  from '../screens/ProfileScreen';

const Tab   = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Icono de cada pestaña — usa emojis como placeholder visual
function TabIcon({ emoji, focused }) {
  return (
    <Text className={`text-2xl ${focused ? 'opacity-100' : 'opacity-40'}`}>
      {emoji}
    </Text>
  );
}

// Las 4 pestañas principales de la app
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#16213e',    // bg-card
          borderTopColor:  '#0f3460',    // accent
          borderTopWidth: 1,
          paddingBottom: 6,
          paddingTop: 6,
          height: 60,
        },
        tabBarActiveTintColor:   '#f43f5e', // primary-500
        tabBarInactiveTintColor: '#6b7280', // gray-500
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },
      }}
    >
      <Tab.Screen
        name="Inicio"
        component={HomeScreen}
        options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="🏠" focused={focused} /> }}
      />
      <Tab.Screen
        name="Pokédex"
        component={PokedexScreen}
        options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="📖" focused={focused} /> }}
      />
      <Tab.Screen
        name="Explorador"
        component={ExplorerScreen}
        options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="🔭" focused={focused} /> }}
      />
      <Tab.Screen
        name="Perfil"
        component={ProfileScreen}
        options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="👤" focused={focused} /> }}
      />
    </Tab.Navigator>
  );
}

// Stack raíz que envuelve todo — permite pantallas sobre los tabs en S02+
export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs" component={MainTabs} />
    </Stack.Navigator>
  );
}
