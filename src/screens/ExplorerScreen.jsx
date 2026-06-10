// src/screens/ExplorerScreen.jsx
import { View, Text, FlatList, ActivityIndicator, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState, useEffect, useCallback } from 'react';
import Header        from '../components/Header';
import SearchBar     from '../components/SearchBar';
import CharacterCard from '../components/CharacterCard';

const API            = 'https://rickandmortyapi.com/api/character';
const STATUS_OPTIONS = ['all', 'Alive', 'Dead', 'unknown'];

export default function ExplorerScreen() {
  const [characters,   setCharacters]  = useState([]);
  const [loading,      setLoading]     = useState(true);
  const [loadingMore,  setLoadingMore] = useState(false);
  const [refreshing,   setRefreshing]  = useState(false);
  const [error,        setError]       = useState(null);
  const [page,         setPage]        = useState(1);
  const [hasMore,      setHasMore]     = useState(true);
  const [total,        setTotal]       = useState(0);
  const [pendingQuery, setPendingQuery]= useState('');
  const [searchQuery,  setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter]= useState('all');

  // Debounce: aplicar searchQuery 500ms después de dejar de escribir
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchQuery(pendingQuery);
    }, 500);
    return () => clearTimeout(timer);
  }, [pendingQuery]);

  // Construir la URL con los filtros activos
  const buildUrl = (pageNum, name, status) => {
    const params = new URLSearchParams({ page: String(pageNum) });
    if (name.trim())      params.set('name',   name.trim());
    if (status !== 'all') params.set('status', status);
    return `${API}?${params.toString()}`;
  };

  // ── Fetch paginado ─────────────────────────────────────────────────────────
  const fetchPage = useCallback(async (pageNum, name, status, append) => {
    try {
      if (!append) setLoading(true);
      else         setLoadingMore(true);
      setError(null);

      const url = buildUrl(pageNum, name, status);
      const res = await fetch(url);

      // La R&M API devuelve 404 cuando no hay resultados — no es un error
      if (res.status === 404) {
        if (!append) {
          setCharacters([]);
          setTotal(0);
        }
        setHasMore(false);
        return;
      }

      if (!res.ok) throw new Error(`Error del servidor: ${res.status}`);
      const data = await res.json();

      setTotal(data.info.count);
      setHasMore(data.info.next !== null);
      setCharacters(prev => append ? [...prev, ...data.results] : data.results);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
      setLoadingMore(false);
      setRefreshing(false);
    }
  }, []);

  // Re-fetch al cambiar la búsqueda o el filtro de status
  useEffect(() => {
    setPage(1);
    setHasMore(true);
    fetchPage(1, searchQuery, statusFilter, false);
  }, [searchQuery, statusFilter, fetchPage]);

  // ── Scroll infinito ────────────────────────────────────────────────────────
  const handleLoadMore = () => {
    if (loadingMore || !hasMore || loading) return;
    const nextPage = page + 1;
    setPage(nextPage);
    fetchPage(nextPage, searchQuery, statusFilter, true);
  };

  // ── Pull-to-refresh ────────────────────────────────────────────────────────
  const handleRefresh = () => {
    setRefreshing(true);
    setPage(1);
    setHasMore(true);
    setPendingQuery('');
    setSearchQuery('');
    setStatusFilter('all');
    fetchPage(1, '', 'all', false);
  };

  // ── Estado: carga inicial ─────────────────────────────────────────────────
  if (loading && characters.length === 0) {
    return (
      <SafeAreaView className="flex-1 bg-surface">
        <Header title="Explorador" subtitle="Rick & Morty Universe" />
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#f43f5e" />
          <Text className="text-gray-400 mt-4 text-sm">
            Cargando personajes...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  // ── Estado: error sin datos previos ───────────────────────────────────────
  if (error && characters.length === 0) {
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
        title="Explorador"
        subtitle={`${total} personaje${total !== 1 ? 's' : ''} encontrado${total !== 1 ? 's' : ''}`}
      />

      {/* Buscador */}
      <View className="px-4 pt-3 pb-1">
        <SearchBar
          value={pendingQuery}
          onChangeText={setPendingQuery}
          placeholder="Buscar personaje..."
        />
      </View>

      {/* Filtros de status */}
      <View className="flex-row gap-2 px-4 py-3">
        {STATUS_OPTIONS.map(status => {
          const isActive = statusFilter === status;
          return (
            <TouchableOpacity
              key={status}
              onPress={() => setStatusFilter(status)}
              className="flex-1 py-2 rounded-xl items-center"
              style={{
                backgroundColor: isActive ? '#e11d48' : '#16213e',
                borderWidth: 1,
                borderColor: isActive ? '#e11d48' : '#0f3460',
              }}
              activeOpacity={0.8}
            >
              <Text
                className="text-xs font-bold"
                style={{ color: isActive ? '#ffffff' : '#9ca3af' }}
              >
                {status === 'all' ? 'Todos' : status}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <FlatList
        data={characters}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={{ gap: 12, paddingHorizontal: 16 }}
        contentContainerStyle={{ paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}

        renderItem={({ item }) => (
          <CharacterCard character={item} onPress={() => {}} />
        )}

        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        onRefresh={handleRefresh}
        refreshing={refreshing}

        ListEmptyComponent={
          <View className="flex-1 items-center justify-center py-20 px-6">
            <Text className="text-4xl mb-4">👽</Text>
            <Text className="text-white font-semibold text-base mb-2">
              Sin resultados
            </Text>
            <Text className="text-gray-400 text-sm text-center">
              {pendingQuery
                ? `No se encontraron personajes para "${pendingQuery}"`
                : `No hay personajes con status "${statusFilter}"`}
            </Text>
            <TouchableOpacity
              onPress={handleRefresh}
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
