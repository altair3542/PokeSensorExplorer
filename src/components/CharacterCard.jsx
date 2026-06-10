// src/components/CharacterCard.jsx
import { View, Text, Image, TouchableOpacity } from 'react-native';
import Card from './Card';

// Los 3 estados posibles de un personaje en R&M
const STATUS_COLORS = {
  Alive:   { bg: '#16a34a', text: '#ffffff' }, // verde
  Dead:    { bg: '#dc2626', text: '#ffffff' }, // rojo
  unknown: { bg: '#4b5563', text: '#ffffff' }, // gris
};

export default function CharacterCard({ character, onPress }) {
  const { name, status, species, image, location } = character;
  const colors = STATUS_COLORS[status] || STATUS_COLORS.unknown;

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      className="flex-1"
    >
      <Card className="overflow-hidden p-0">

        {/* Imagen del personaje — ocupa todo el ancho */}
        <Image
          source={{ uri: image }}
          className="w-full h-36"
          resizeMode="cover"
        />

        {/* Info */}
        <View className="p-3 pb-4">
          <Text
            className="text-white font-bold text-sm mb-1.5"
            numberOfLines={1}
          >
            {name}
          </Text>

          {/* Badge de status */}
          <View
            className="self-start rounded-full px-2 py-0.5 mb-1"
            style={{ backgroundColor: colors.bg }}
          >
            <Text
              className="text-xs font-bold"
              style={{ color: colors.text }}
            >
              {status}
            </Text>
          </View>

          <Text className="text-gray-400 text-xs" numberOfLines={1}>
            {species}
          </Text>

          <Text className="text-gray-500 text-xs mt-0.5" numberOfLines={1}>
            📍 {location?.name}
          </Text>
        </View>
      </Card>
    </TouchableOpacity>
  );
}
