// src/hooks/useFetch.js
import { useState, useEffect, useRef, useCallback } from 'react';

// Caché a nivel de módulo: compartida por todas las instancias del hook
// Se limpia cuando la app se cierra o recarga
const memoryCache = new Map();

export default function useFetch(url) {
  const [data,    setData]    = useState(null);
  const [loading, setLoading] = useState(!!url); // true si hay url, false si no
  const [error,   setError]   = useState(null);

  // useRef para el AbortController: persiste entre renders sin provocar re-render
  const controllerRef = useRef(null);

  const execute = useCallback(async (targetUrl) => {
    if (!targetUrl) return;

    // ── Hit de caché: respuesta inmediata sin red ────────────────────────────
    if (memoryCache.has(targetUrl)) {
      setData(memoryCache.get(targetUrl));
      setLoading(false);
      setError(null);
      return;
    }

    // ── Cancelar la petición anterior si todavía está en vuelo ──────────────
    if (controllerRef.current) {
      controllerRef.current.abort();
    }
    controllerRef.current = new AbortController();

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(targetUrl, { signal: controllerRef.current.signal });
      if (!res.ok) throw new Error(`Error ${res.status}`);
      const json = await res.json();

      // Guardar en caché antes de actualizar el estado
      memoryCache.set(targetUrl, json);
      setData(json);
    } catch (err) {
      // AbortError no es un fallo de red: ocurre al cancelar intencionalmente
      if (err.name !== 'AbortError') {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    execute(url);

    // Cleanup: abortar si el componente se desmonta o cambia la URL
    return () => {
      if (controllerRef.current) {
        controllerRef.current.abort();
      }
    };
  }, [url, execute]);

  // refetch: fuerza una nueva petición ignorando la caché
  const refetch = useCallback(() => {
    memoryCache.delete(url);
    execute(url);
  }, [url, execute]);

  return { data, loading, error, refetch };
}
