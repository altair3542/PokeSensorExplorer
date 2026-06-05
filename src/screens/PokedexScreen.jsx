// src/screens/PokedexScreen.jsx
import { View, Text, FlatList, ActivityIndicator, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState, useEffect, useCallback } from 'react';
import Header from '../components/Header';
import PokemonCard from '../components/PokemonCard';
import PokemonCardSkeleton from '../components/PokemonCardSkeleton';

const LIMIT  = 20;
const API    = 'https://pokeapi.co/api/v2/pokemon';

export default function PokedexScreen({ navigation }) {
  const [pokemons,    setPokemons]    = useState([]);
  const [loading,     setLoading]     = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [refreshing,  setRefreshing]  = useState(false);
  const [error,       setError]       = useState(null);
  const [offset,      setOffset]      = useState(0);
  const [hasMore,     setHasMore]     = useState(true);
  const [total,       setTotal]       = useState(0);

  // ── Función principal de fetch ────────────────────────────────────────────
  // append=false → reemplaza la lista (primer fetch o refresh)
  // append=true  → agrega al final (scroll infinito)
  const fetchPage = useCallback(async (pageOffset, append) => {
    try {
      if (!append) setLoading(true);
      else         setLoadingMore(true);
      setError(null);

      // Paso 1: listado paginado — obtiene nombre y URL de 20 Pokémon
      const listRes = await fetch(`${API}?limit=${LIMIT}&offset=${pageOffset}`);
      if (!listRes.ok) throw new Error(`Error del servidor: ${listRes.status}`);
      const listData = await listRes.json();

      setTotal(listData.count);
      setHasMore(listData.next !== null);

      // Paso 2: detalles en paralelo con Promise.all
      // Lanza las 20 peticiones simultáneamente en vez de en secuencia
      const details = await Promise.all(
        listData.results.map(item => fetch(item.url).then(r => r.json()))
      );

      // Paso 3: actualizar estado
      setPokemons(prev => append ? [...prev, ...details] : details);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
      setLoadingMore(false);
      setRefreshing(false);
    }
  }, []);

  // ── Carga inicial al montar ───────────────────────────────────────────────
  useEffect(() => {
    fetchPage(0, false);
  }, [fetchPage]);

  // ── Scroll infinito: cargar siguiente página ──────────────────────────────
  const handleLoadMore = () => {
    if (loadingMore || !hasMore || loading) return;
    const nextOffset = offset + LIMIT;
    setOffset(nextOffset);
    fetchPage(nextOffset, true);
  };

  // ── Pull-to-refresh: volver al inicio ────────────────────────────────────
  const handleRefresh = () => {
    setRefreshing(true);
    setOffset(0);
    setHasMore(true);
    fetchPage(0, false);
  };

  // ── Navegar al detalle ────────────────────────────────────────────────────
  const handlePokemonPress = (pokemon) => {
    navigation.navigate('PokemonDetail', {
      pokemonId:   pokemon.id,
      pokemonName: pokemon.name,
    });
  };

  // ── Estado: skeleton de carga inicial ─────────────────────────────────────
  if (loading && pokemons.length === 0) {
    return (
      <SafeAreaView className="flex-1 bg-surface">
        <Header title="Pokédex" subtitle="Cargando Pokémon..." />
        <FlatList
          data={Array.from({ length: 6 })}
          keyExtractor={(_, i) => `sk-${i}`}
          numColumns={2}
          columnWrapperStyle={{ gap: 12, paddingHorizontal: 16 }}
          contentContainerStyle={{ paddingTop: 16 }}
          renderItem={() => (
            <View style={{ flex: 1 }}>
              <PokemonCardSkeleton />
            </View>
          )}
          scrollEnabled={false}
        />
      </SafeAreaView>
    );
  }

  // ── Estado: error sin datos previos ──────────────────────────────────────
  if (error && pokemons.length === 0) {
    return (
      <SafeAreaView className="flex-1 bg-surface items-center justify-center px-6">
        <Text className="text-5xl mb-4">⚠️</Text>
        <Text className="text-white font-bold text-lg mb-2">Sin conexión</Text>
        <Text className="text-gray-400 text-sm text-center mb-6">{error}</Text>
        <TouchableOpacity
          onPress={handleRefresh}
          className="bg-primary-600 rounded-xl py-3 px-8"
          activeOpacity={0.8}
        >
          <Text className="text-white font-bold">Reintentar</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  // ── Estado: éxito — lista con datos ──────────────────────────────────────
  return (
    <SafeAreaView className="flex-1 bg-surface">
      <Header
        title="Pokédex"
        subtitle={`${pokemons.length} de ${total} Pokémon`}
      />

      <FlatList
        data={pokemons}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={{ gap: 12, paddingHorizontal: 16 }}
        contentContainerStyle={{ paddingTop: 16, paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}

        renderItem={({ item }) => (
          <PokemonCard
            pokemon={item}
            onPress={() => handlePokemonPress(item)}
          />
        )}

        // Scroll infinito
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}

        // Pull-to-refresh nativo
        onRefresh={handleRefresh}
        refreshing={refreshing}

        // Spinner al final cuando carga más páginas
        ListFooterComponent={
          loadingMore
            ? <ActivityIndicator
                size="small"
                color="#f43f5e"
                style={{ paddingVertical: 24 }}
              />
            : null
        }
      />
    </SafeAreaView>
  );
}
