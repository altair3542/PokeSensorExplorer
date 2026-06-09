// src/screens/PokemonDetailScreen.jsx
import { View, Text, Image, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState, useEffect } from 'react';
import {
  getOfficialArtwork,
  formatPokedexNumber,
  TYPE_COLORS,
  STAT_LABELS,
  STAT_COLORS,
} from '../utils/pokeUtils';

function StatBar({ statName, value }) {
  const label   = STAT_LABELS[statName] || statName;
  const color   = STAT_COLORS[statName] || '#6b7280';
  const percent = Math.min((value / 255) * 100, 100);

  return (
    <View className="mb-4">
      <View className="flex-row items-center mb-1.5">
        <Text className="text-gray-400 text-xs font-bold w-12">{label}</Text>
        <Text className="text-white text-xs font-bold w-8 text-right">{value}</Text>
        {/* Barra de progreso */}
        <View className="flex-1 ml-3 h-2 bg-accent rounded-full">
          <View
            className="h-2 rounded-full"
            style={{ width: `${percent}%`, backgroundColor: color }}
          />
        </View>
      </View>
    </View>
  );
}

export default function PokemonDetailScreen({ route, navigation }) {
  const { pokemonId, pokemonName } = route.params;

  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  const fetchDetail = () => {
    let isMounted = true;
    const controller = new AbortController();

    (async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonId}`, {
          signal: controller.signal,
        });

        if (!res.ok) throw new Error(`Error del servidor: ${res.status}`);

        const data = await res.json();

        if (isMounted) setPokemon(data);
      } catch (err) {
        if (err.name === 'AbortError') return;
        if (isMounted) setError(err.message);
      } finally {
        if (isMounted) setLoading(false);
      }
    })();

    return () => {
      isMounted = false;
      controller.abort();
    };
  };

  useEffect(() => {
    return fetchDetail();
  }, [pokemonId]);

  const primaryType = pokemon?.types[0]?.type.name || 'normal';
  const typeColor   = TYPE_COLORS[primaryType]?.bg  || '#9ca3af';

  // ── Estado: carga inicial ──────────────────────────────────────────────────
  if (loading) {
    return (
      <SafeAreaView className="flex-1 bg-surface items-center justify-center">
        <ActivityIndicator size="large" color="#f43f5e" />
        <Text className="text-gray-400 mt-4 capitalize text-sm">{pokemonName}...</Text>
      </SafeAreaView>
    );
  }

  // ── Estado: error ─────────────────────────────────────────────────────────
  if (error) {
    return (
      <SafeAreaView className="flex-1 bg-surface items-center justify-center px-6">
        <Text className="text-5xl mb-4">😵</Text>
        <Text className="text-white font-bold text-lg mb-2">Error al cargar</Text>
        <Text className="text-gray-400 text-sm text-center mb-6">{error}</Text>
        <TouchableOpacity
          className="bg-primary-600 rounded-xl py-3 px-8"
          onPress={fetchDetail}
          activeOpacity={0.8}
        >
          <Text className="text-white font-bold">Reintentar</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  // ── Estado: éxito ─────────────────────────────────────────────────────────
  return (
    <SafeAreaView className="flex-1 bg-surface">
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* ── Cabecera coloreada ───────────────────────────────────────────── */}
        <View
          className="items-center pt-2 pb-8 px-4"
          style={{ backgroundColor: typeColor + '44' }}
        >
          {/* Botón atrás */}
          <TouchableOpacity
            className="self-start mb-2 p-2"
            onPress={() => navigation.goBack()}
            activeOpacity={0.7}
          >
            <Text className="text-white text-lg font-bold">← Volver</Text>
          </TouchableOpacity>

          {/* Imagen principal */}
          <Image
            source={{ uri: getOfficialArtwork(pokemon.id) }}
            className="w-52 h-52"
            resizeMode="contain"
          />

          {/* Número y nombre */}
          <Text className="text-gray-300 text-sm mt-1">
            {formatPokedexNumber(pokemon.id)}
          </Text>
          <Text className="text-white text-3xl font-bold capitalize mt-1">
            {pokemon.name}
          </Text>

          {/* Badges de tipo */}
          <View className="flex-row gap-2 mt-3">
            {pokemon.types.map(({ type }) => {
              const colors = TYPE_COLORS[type.name] || { bg: '#9ca3af', text: '#fff' };
              return (
                <View
                  key={type.name}
                  className="px-5 py-1.5 rounded-full"
                  style={{ backgroundColor: colors.bg }}
                >
                  <Text
                    className="font-bold text-sm capitalize"
                    style={{ color: colors.text }}
                  >
                    {type.name}
                  </Text>
                </View>
              );
            })}
          </View>
        </View>

        {/* ── Cuerpo ───────────────────────────────────────────────────────── */}
        <View className="px-4 pt-6 pb-10">

          {/* Medidas */}
          <View className="flex-row gap-3 mb-8">
            <View className="flex-1 bg-card rounded-2xl p-4 items-center"
              style={{ elevation: 4, shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 4, shadowOffset: { width: 0, height: 2 } }}
            >
              <Text className="text-white font-bold text-2xl">
                {(pokemon.weight / 10).toFixed(1)} kg
              </Text>
              <Text className="text-gray-400 text-xs mt-1">Peso</Text>
            </View>
            <View className="flex-1 bg-card rounded-2xl p-4 items-center"
              style={{ elevation: 4, shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 4, shadowOffset: { width: 0, height: 2 } }}
            >
              <Text className="text-white font-bold text-2xl">
                {(pokemon.height / 10).toFixed(1)} m
              </Text>
              <Text className="text-gray-400 text-xs mt-1">Altura</Text>
            </View>
          </View>

          {/* Estadísticas base */}
          <Text className="text-white font-bold text-lg mb-4">
            Estadísticas base
          </Text>
          {pokemon.stats.map(({ stat, base_stat }) => (
            <StatBar key={stat.name} statName={stat.name} value={base_stat} />
          ))}

          {/* Botón captura — placeholder para S04 */}
          <TouchableOpacity
            className="bg-primary-600 rounded-2xl py-4 items-center mt-6"
            activeOpacity={0.8}
          >
            <Text className="text-white font-bold text-lg">
              ¡Capturar {pokemon.name}! 🎯
            </Text>
            <Text className="text-primary-300 text-xs mt-1">
              Mecánica disponible en la Sesión 04
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
