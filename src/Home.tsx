import { useState, useContext } from 'react';
import { ParticipantesContext } from './context/ParticipantesContext';
import Formulario from './components/Formulario';
import Filtros from './components/Filtros';
import ParticipanteCard from './components/ParticipanteCard';

function Home() {
  // 1. ESTADO GLOBAL DESDE EL CONTEXTO
  const context = useContext(ParticipantesContext);
  if (!context) return null;
  const { participantes, resetear } = context;

  // 2. ESTADO LOCAL PARA FILTROS
  const [filtros, setFiltros] = useState({
    nombre: '',
    modalidad: 'Todas',
    nivel: 'Todos'
  });

  const resetearDatos = () => {
    if (window.confirm('¿Estás seguro de eliminar todos los registros de la base de datos?')) {
      resetear();
    }
  };

  const limpiarFiltros = () => {
    setFiltros({ nombre: '', modalidad: 'Todas', nivel: 'Todos' });
  };

  // 3. LÓGICA DE FILTRADO DERIVADA
  const participantesFiltrados = participantes.filter((p) => {
    const matchNombre = p.nombre.toLowerCase().includes(filtros.nombre.toLowerCase());
    const matchModalidad = filtros.modalidad === 'Todas' || p.modalidad === filtros.modalidad;
    const matchNivel = filtros.nivel === 'Todos' || p.nivel === filtros.nivel;
    return matchNombre && matchModalidad && matchNivel;
  });

  // 4. RENDERIZADO
  return (
    <div className="max-w-6xl mx-auto p-6 bg-fuchsia-50 min-h-screen text-black"> 
      <h1 className="text-3xl font-extrabold text-center mb-6 text-black"> 
        Sistema de Registro de Eventos Tecnológicos
      </h1>

      {/* Formulario ya no recibe props */}
      <Formulario />

      {/* Filtros mantiene sus props porque es estado local */}
      <Filtros 
        filtros={filtros} 
        setFiltros={setFiltros} 
        onLimpiar={limpiarFiltros} 
      />

      <div className="flex justify-between items-center mb-6 p-3 bg-blue-100 rounded text-blue-900 font-bold border-2 border-fuchsia-500 shadow-sm">
        <span>Mostrando {participantesFiltrados.length} de {participantes.length} participantes</span>
        <button 
          onClick={resetearDatos}
          className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600 transition text-sm"
        >
          Resetear datos
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {participantesFiltrados.length === 0 ? (
          <p className="text-black font-bold col-span-full text-center text-lg mt-4">
            No hay participantes
          </p>
        ) : (
          participantesFiltrados.map(p => (
            /* ParticipanteCard ya no recibe onEliminar */
            <ParticipanteCard 
              key={p.id} 
              participante={p} 
            />
          ))
        )}
      </div>
    </div>
  );
}

export default Home;