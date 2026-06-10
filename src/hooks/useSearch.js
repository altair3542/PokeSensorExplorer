// src/hooks/useSearch.js
import { useState, useEffect, useRef } from 'react';

export default function useSearch(data, searchKeys, debounceMs = 300) {
  const [query,   setQuery]   = useState('');
  const [results, setResults] = useState([]);
  const timerRef = useRef(null);

  // Cuando los datos externos cambian, sincronizar los resultados
  useEffect(() => {
    if (!data) return;
    // Aplicar el filtro actual sobre los nuevos datos
    if (!query.trim()) {
      setResults(data);
    } else {
      applyFilter(data, query);
    }
  }, [data]);

  // Función de filtrado — extrae el valor de una clave con dot notation
  const applyFilter = (source, q) => {
    const lowerQ = q.toLowerCase().trim();
    const filtered = source.filter(item =>
      searchKeys.some(keyPath => {
        const value = keyPath
          .split('.')
          .reduce((obj, key) => obj?.[key], item);
        return String(value ?? '').toLowerCase().includes(lowerQ);
      })
    );
    setResults(filtered);
  };

  // Debounce: esperar debounceMs antes de filtrar
  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      if (!data) return;

      if (!query.trim()) {
        setResults(data);
        return;
      }

      applyFilter(data, query);
    }, debounceMs);

    // Cleanup: cancelar el timer si query o data cambian antes de que expire
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [query, data, debounceMs]);

  // Limpiar la búsqueda y volver a todos los resultados
  const clearSearch = () => setQuery('');

  return { query, setQuery, results, clearSearch };
}
