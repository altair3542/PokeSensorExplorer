// src/screens/PokedexScreen.jsx
import { View, Text, FlatList, ActivityIndicator, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState, useEffect, useCallback, useMemo } from 'react';
import Header          from '../components/Header';
import PokemonCard     from '../components/PokemonCard';
import PokemonCardSkeleton from '../components/PokemonCardSkeleton';
import SearchBar       from '../components/SearchBar';
import TypeFilterBar   from '../components/TypeFilterBar';
import useSearch       from '../hooks/useSearch';

const LIMIT = 20;
const API   = 'https://pokeapi.co/api/v2/pokemon';

export default function PokedexScreen({ navigation }) {
  const [allPokemons, setAllPokemons] = useState([]);
  const [loading,     setLoading]     = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [refreshing,  setRefreshing]  = useState(false);
  const [error,       setError]       = useState(null);
  const [offset,      setOffset]      = useState(0);
  const [hasMore,     setHasMore]     = useState(true);
  const [total,       setTotal]       = useState(0);
  const [typeFilter,  setTypeFilter]  = useState('all');

  // useSearch filtra los Pokémon cargados por nombre con debounce de 400ms
  const { query, setQuery, results: byText } = useSearch(allPokemons, ['name'], 400);

  // useMemo aplica el filtro de tipo sobre los resultados de la búsqueda
  const displayPokemons = useMemo(() => {
    if (typeFilter === 'all') return byText;
    return byText.filter(p =>
      p.types.some(({ type }) => type.name === typeFilter)
    );
  }, [byText, typeFilter]);

  // ── Fetch paginado ─────────────────────────────────────────────────────────
  const fetchPage = useCallback(async (pageOffset, append) => {
    try {
      if (!append) setLoading(true);
      else         setLoadingMore(true);
      setError(null);

      const listRes = await fetch(`${API}?limit=${LIMIT}&offset=${pageOffset}`);
      if (!listRes.ok) throw new Error(`Error del servidor: ${listRes.status}`);
      const listData = await listRes.json();

      setTotal(listData.count);
      setHasMore(listData.next !== null);

      const details = await Promise.all(
        listData.results.map(item => fetch(item.url).then(r => r.json()))
      );

      setAllPokemons(prev => append ? [...prev, ...details] : details);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
      setLoadingMore(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchPage(0, false);
  }, [fetchPage]);

  // ── Scroll infinito ────────────────────────────────────────────────────────
  // Solo cargar más si no hay búsqueda activa ni filtro de tipo aplicado
  const handleLoadMore = () => {
    if (loadingMore || !hasMore || loading) return;
    if (query.trim() || typeFilter !== 'all')  return;
    const nextOffset = offset + LIMIT;
    setOffset(nextOffset);
    fetchPage(nextOffset, true);
  };

  // ── Pull-to-refresh ────────────────────────────────────────────────────────
  const handleRefresh = () => {
    setRefreshing(true);
    setOffset(0);
    setHasMore(true);
    setQuery('');
    setTypeFilter('all');
    fetchPage(0, false);
  };

  const handlePokemonPress = (pokemon) => {
    navigation.navigate('PokemonDetail', {
      pokemonId:   pokemon.id,
      pokemonName: pokemon.name,
    });
  };

  // ── Estado: skeleton de carga inicial ─────────────────────────────────────
  if (loading && allPokemons.length === 0) {
    return (
      <SafeAreaView className="flex-1 bg-surface">
        <Header title="Pokédex" subtitle="Cargando Pokémon..." />
        <FlatList
          data={Array.from({ length: 6 })}
          keyExtractor={(_, i) => `sk-${i}`}
          numColumns={2}
          columnWrapperStyle={{ gap: 12, paddingHorizontal: 16 }}
          contentContainerStyle={{ paddingTop: 16 }}
          renderItem={() => (<View style={{ flex: 1 }}><PokemonCardSkeleton /></View>)}
          scrollEnabled={false}
        />
      </SafeAreaView>
    );
  }

  // ── Estado: error sin datos previos ───────────────────────────────────────
  if (error && allPokemons.length === 0) {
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

  // ── Estado: éxito ─────────────────────────────────────────────────────────
  return (
    <SafeAreaView className="flex-1 bg-surface">
      <Header
        title="Pokédex"
        subtitle={`${displayPokemons.length} de ${total} Pokémon`}
      />

      {/* Buscador */}
      <View className="px-4 pt-3 pb-1">
        <SearchBar
          value={query}
          onChangeText={setQuery}
          placeholder="Buscar Pokémon..."
        />
      </View>

      {/* Filtros de tipo scrollables */}
      <TypeFilterBar selected={typeFilter} onSelect={setTypeFilter} />

      <FlatList
        data={displayPokemons}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={{ gap: 12, paddingHorizontal: 16 }}
        contentContainerStyle={{ paddingTop: 8, paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}

        renderItem={({ item }) => (
          <PokemonCard
            pokemon={item}
            onPress={() => handlePokemonPress(item)}
          />
        )}

        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        onRefresh={handleRefresh}
        refreshing={refreshing}

        // Estado vacío cuando la búsqueda no tiene resultados
        ListEmptyComponent={
          <View className="flex-1 items-center justify-center py-20 px-6">
            <Text className="text-4xl mb-4">🔍</Text>
            <Text className="text-white font-semibold text-base mb-2">
              Sin resultados
            </Text>
            <Text className="text-gray-400 text-sm text-center">
              {query
                ? `No hay Pokémon que coincidan con "${query}"`
                : `No hay Pokémon de tipo ${typeFilter}`}
            </Text>
            <TouchableOpacity
              onPress={() => { setQuery(''); setTypeFilter('all'); }}
              className="mt-4 bg-accent rounded-xl py-2 px-5"
              activeOpacity={0.8}
            >
              <Text className="text-gray-300 text-sm font-semibold">
                Limpiar filtros
              </Text>
            </TouchableOpacity>
          </View>
        }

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
