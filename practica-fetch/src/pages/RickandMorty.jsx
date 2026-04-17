import { useState, useEffect } from 'react'; 
import RickandMortyCard from '../components/RickandMortyCard'; 
const PepinilloRick = () => {
  const apiUrl = 'https://rickandmortyapi.com/api/character'; // url de la api
  const [characters, setCharacters] = useState([]); // estado para almacenar los datos de personajes
  const [loading, setLoading] = useState(true); // estado para controlar la carga de datos
 
  // función para obtener los datos de la API
  const fetchCharacters = async () => {
    try {
      const response = await fetch(apiUrl); // hacer la solicitud a la API
      const data = await response.json(); // convertir la respuesta a JSON
    setCharacters(Array.isArray(data.results) ? data.results : []);    } catch (error) {
      console.error('Error fetching characters:', error); // manejar errores
    } finally {
      setLoading(false);
    }
  }
 
  useEffect(() => {
    fetchCharacters();
  }, []); 
 
  return (
    <div>
      <h1 className='text-center text-2xl'>Personajes</h1>
      {loading ? (
        <p className='text-center'>Cargando...</p> 
      ) : (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4'>
          {characters.map((character) => (
            <RickandMortyCard key={character.id} character={character} />
            // renderizar un componente RickAndMorty para cada personaje
          ))}
        </div>
      )}
    </div>
  )
}
 
export default PepinilloRick; // exportar el componente para su uso en otras partes de la aplicación