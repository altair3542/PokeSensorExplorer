// src/navigation/AppNavigator.jsx
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Text } from 'react-native';

import HomeScreen            from '../screens/HomeScreen';
import PokedexScreen         from '../screens/PokedexScreen';
import ExplorerScreen        from '../screens/ExplorerScreen';
import ProfileScreen         from '../screens/ProfileScreen';
import PokemonDetailScreen   from '../screens/PokemonDetailScreen';

const Tab   = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function TabIcon({ emoji, focused }) {
  return (
    <Text className={`text-2xl ${focused ? 'opacity-100' : 'opacity-40'}`}>
      {emoji}
    </Text>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#16213e',
          borderTopColor:  '#0f3460',
          borderTopWidth: 1,
          paddingBottom: 6,
          paddingTop: 6,
          height: 60,
        },
        tabBarActiveTintColor:   '#f43f5e',
        tabBarInactiveTintColor: '#6b7280',
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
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

export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs"      component={MainTabs} />
      {/* Pantallas que cubren los tabs al navegar hacia ellas */}
      <Stack.Screen name="PokemonDetail" component={PokemonDetailScreen} />
      {/* CaptureScreen  → se agrega en S04 */}
      {/* MapaCapturas   → se agrega en S06 */}
    </Stack.Navigator>
  );
}
