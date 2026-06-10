// src/components/PokemonCard.jsx
import { memo } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import Card from './Card';
import { formatPokedexNumber, getOfficialArtwork, TYPE_COLORS } from '../utils/pokeUtils';

function PokemonCard({ pokemon, onPress }) {
  const { id, name, types } = pokemon;

  const primaryType = types[0]?.type.name || 'normal';
  const typeColor   = TYPE_COLORS[primaryType]?.bg || '#9ca3af';
  const artworkUrl  = getOfficialArtwork(id);

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      className="flex-1"
    >
      <Card className="overflow-hidden p-0">

        {/* Área de imagen con fondo coloreado según tipo primario */}
        <View
          className="rounded-t-2xl items-center pt-4 pb-2"
          style={{ backgroundColor: typeColor + '33' }}
        >
          <Image
            source={{ uri: artworkUrl }}
            className="w-28 h-28"
            resizeMode="contain"
          />
        </View>

        {/* Info del Pokémon */}
        <View className="p-3 pb-4">
          <Text className="text-gray-400 text-xs font-medium mb-0.5">
            {formatPokedexNumber(id)}
          </Text>

          <Text
            className="text-white font-bold text-sm capitalize mb-2"
            numberOfLines={1}
          >
            {name}
          </Text>

          {/* Badges de tipo con colores propios */}
          <View className="flex-row gap-1 flex-wrap">
            {types.map(({ type }) => {
              const colors = TYPE_COLORS[type.name] || { bg: '#9ca3af', text: '#fff' };
              return (
                <View
                  key={type.name}
                  className="px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: colors.bg }}
                >
                  <Text
                    className="text-xs font-bold capitalize"
                    style={{ color: colors.text }}
                  >
                    {type.name}
                  </Text>
                </View>
              );
            })}
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );
}

export default memo(PokemonCard);
