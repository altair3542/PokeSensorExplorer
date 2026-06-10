// src/components/TypeFilterBar.jsx
import { ScrollView, TouchableOpacity, Text } from 'react-native';
import { TYPE_COLORS } from '../utils/pokeUtils';

const TYPES = [
  'all',
  'fire', 'water', 'grass', 'electric', 'psychic', 'ice',
  'fighting', 'poison', 'ground', 'flying', 'bug', 'rock',
  'ghost', 'dragon', 'dark', 'steel', 'normal', 'fairy',
];

export default function TypeFilterBar({ selected, onSelect }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{
        paddingHorizontal: 16,
        paddingVertical: 10,
        gap: 8,
      }}
    >
      {TYPES.map(type => {
        const isActive   = selected === type;
        const typeColors = TYPE_COLORS[type] || { bg: '#6b7280', text: '#fff' };
        const activeBg   = type === 'all' ? '#e11d48' : typeColors.bg;

        return (
          <TouchableOpacity
            key={type}
            onPress={() => onSelect(type)}
            className="px-3 py-1.5 rounded-full"
            style={{
              backgroundColor: isActive ? activeBg : '#16213e',
              borderWidth: 1,
              borderColor:     isActive ? activeBg : '#0f3460',
            }}
            activeOpacity={0.8}
          >
            <Text
              className="text-xs font-bold capitalize"
              style={{ color: isActive ? '#ffffff' : '#9ca3af' }}
            >
              {type === 'all' ? 'Todos' : type}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}
