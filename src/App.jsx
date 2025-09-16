import { useState, useEffect } from 'react'
import { Contendor } from "./components/Contenedor"
import { consultar } from "./api/api.js"
import { Tarjeta } from './components/Tarjeta.jsx'
import titulo from '../titulo.png' // Ajusta la ruta si es necesario
import bg from '../bg.jpg'

function App() {
  // States
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(false)
  const [busqueda, setBusqueda] = useState("")
  // Funciones
  // Effects
  useEffect(() => {
    async function cargar() {
      setLoading(true)
      const i = await consultar()
      setItems(i)
      setTimeout(() => {
        setLoading(false)
      }, 1000)
    }
    cargar()
  }, [])

  // Filtrado por búsqueda
  const itemsFiltrados = busqueda.trim() === ""
    ? items
    : items.filter(item =>
        item.name?.toLowerCase().includes(busqueda.toLowerCase())
      )

  if (loading) {
    return <p className="text-white text-center mt-10">Cargando....</p>
  }
  return (
    <div
    className="min-h-screen flex flex-col items-center"
    style={{
      backgroundImage: `url(${bg})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat'
    }}
  >
      {/* Imagen de título */}
      <img src={titulo} alt="Título" className="w-80 mt-8 mb-4" />

      {/* Input de búsqueda */}
      <input
        type="text"
        placeholder="Buscar personaje..."
        value={busqueda}
        onChange={e => setBusqueda(e.target.value)}
        className="mb-8 px-4 py-2 rounded shadow w-80"
      />

      {/* Tarjetas */}
      <Contendor>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-40 gap-y-10 justify-items-center'>
          {
            itemsFiltrados.map((item) => (
              <Tarjeta item={item} key={item?.id} />
            ))
          }
        </div>
      </Contendor>
    </div>
  )
}

export default App
