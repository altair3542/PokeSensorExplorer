const fetchData = async () => {
  setLoading(true) // 1. activa la carga de la data
  setError(null) // 2. limpiamos errores previos por si es un reintento

  try {
    const res = await fetch(url)
    if (!res.ok) throw new Error(`Error ${res.status}`)
    const json = await res.json
    setData(json) // 3. tenemos exito en la carga de los datos
  } catch (err) {
    setError(err.message) // guarda el mensaje de error
  } finally {
    setLoading(false) // siempre lo hago cuando termina la carga, para bien o para mal
  }
}


useEffect(() => {
  const load = async () => { ... }
  load()
}, [])

useEffect(() => {
  let isMounted = true

  const load = async () => {
    try {
      const res = await fetch(url)
      const data = await res.json
      if (isMounted) setData(data)
    } catch(err) {
      if (isMounted) setError(err.message)
    } finally {
      if (isMounted) setLoading(false)
    }
  }

  load()
  return () => { isMounted = false } //limpiar el componente cuando se desmonta
}, [])
