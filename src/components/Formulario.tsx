import { useState, useContext, useEffect } from 'react';
import { Participante } from '../models/Participante';
import { ParticipantesContext } from '../context/ParticipantesContext';

const Formulario = () => {
  const context = useContext(ParticipantesContext);
  if (!context) return null;
  const { agregar, editar, participanteActivo } = context;

  const [formData, setFormData] = useState({
    nombre: '', email: '', edad: '' as number | '', pais: 'Argentina', modalidad: 'Presencial', tecnologias: [] as string[], nivel: 'Principiante', aceptaTerminos: false,
  });

  const paises = ['Argentina', 'Chile', 'Uruguay', 'México', 'España'];
  const opcionesTecnologias = ['React', 'Angular', 'Vue', 'Node', 'Python', 'Java'];

  useEffect(() => {
    if (participanteActivo) {
      setFormData({ ...participanteActivo, edad: participanteActivo.edad });
    } else {
      setFormData({ nombre: '', email: '', edad: '', pais: 'Argentina', modalidad: 'Presencial', tecnologias: [], nivel: 'Principiante', aceptaTerminos: false });
    }
  }, [participanteActivo]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox' && name === 'aceptaTerminos') {
      setFormData({ ...formData, aceptaTerminos: (e.target as HTMLInputElement).checked });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleTechChange = (tech: string) => {
    setFormData((prev) => ({
      ...prev,
      tecnologias: prev.tecnologias.includes(tech) ? prev.tecnologias.filter((t) => t !== tech) : [...prev.tecnologias, tech],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); 
    if (!formData.aceptaTerminos) return alert("Debes aceptar los términos.");
    
    const p = new Participante(
      participanteActivo?.id || 0, 
      formData.nombre, formData.email, Number(formData.edad), formData.pais, formData.modalidad, formData.tecnologias, formData.nivel, formData.aceptaTerminos
    );
    
    participanteActivo ? editar(p) : agregar(p);
  };

  return (
    // Mantenemos tu borde fucsia
    <div className="bg-white p-6 shadow-md rounded-lg mb-8 border-2 border-fuchsia-500">
      {/* El PDF muestra este encabezado en verde para el TP5 */}
      <div className="bg-green-600 -m-6 mb-4 p-3 rounded-t-sm">
         <h2 className="text-xl font-bold text-white">Registro de Participantes</h2>
      </div>
      
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col">
          <label className="font-bold text-sm mb-1 text-black">Nombre</label>
          <input required type="text" name="nombre" value={formData.nombre} onChange={handleChange} className="border-2 border-fuchsia-400 p-2 rounded focus:outline-none focus:border-fuchsia-600" />
        </div>
        <div className="flex flex-col">
          <label className="font-bold text-sm mb-1 text-black">Email</label>
          <input required type="email" name="email" value={formData.email} onChange={handleChange} className="border-2 border-fuchsia-400 p-2 rounded focus:outline-none focus:border-fuchsia-600" />
        </div>
        <div className="flex flex-col">
          <label className="font-bold text-sm mb-1 text-black">Edad</label>
          <input required type="number" name="edad" value={formData.edad} onChange={handleChange} className="border-2 border-fuchsia-400 p-2 rounded focus:outline-none focus:border-fuchsia-600" />
        </div>
        <div className="flex flex-col">
          <label className="font-bold text-sm mb-1 text-black">País</label>
          <select name="pais" value={formData.pais} onChange={handleChange} className="border-2 border-fuchsia-400 p-2 rounded focus:outline-none focus:border-fuchsia-600 bg-white">
            {paises.map(pais => <option key={pais} value={pais}>{pais}</option>)}
          </select>
        </div>
        <div className="flex flex-col md:col-span-2">
          <label className="font-bold text-sm mb-1 text-black">Modalidad</label>
          <div className="flex gap-4">
            {['Presencial', 'Virtual', 'Híbrido'].map(mod => (
              <label key={mod} className="flex items-center gap-1 font-medium cursor-pointer">
                <input type="radio" name="modalidad" value={mod} checked={formData.modalidad === mod} onChange={handleChange} className="accent-fuchsia-600" />
                {mod}
              </label>
            ))}
          </div>
        </div>
        <div className="flex flex-col md:col-span-2">
          <label className="font-bold text-sm mb-2 text-black">Tecnologías conocidas</label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {opcionesTecnologias.map(tech => (
              <label key={tech} className="flex items-center gap-2 font-medium cursor-pointer">
                <input type="checkbox" checked={formData.tecnologias.includes(tech)} onChange={() => handleTechChange(tech)} className="accent-fuchsia-600" />
                {tech}
              </label>
            ))}
          </div>
        </div>
        <div className="flex flex-col md:col-span-2">
          <label className="font-bold text-sm mb-1 text-black">Nivel de experiencia</label>
          <select name="nivel" value={formData.nivel} onChange={handleChange} className="border-2 border-fuchsia-400 p-2 rounded max-w-xs focus:outline-none focus:border-fuchsia-600 bg-white">
            <option value="Principiante">Principiante</option>
            <option value="Intermedio">Intermedio</option>
            <option value="Avanzado">Avanzado</option>
          </select>
        </div>
        <div className="flex flex-col md:col-span-2 my-2">
          <label className="flex items-center gap-2 font-bold cursor-pointer text-black">
            <input required type="checkbox" name="aceptaTerminos" checked={formData.aceptaTerminos} onChange={handleChange} className="accent-fuchsia-600" />
            Acepto los términos y condiciones del evento
          </label>
        </div>
        <div className="md:col-span-2 flex justify-start">
          <button 
            type="submit" 
            className={`${
              participanteActivo ? 'bg-blue-600 hover:bg-blue-700' : 'bg-fuchsia-600 hover:bg-fuchsia-700'
            } text-white font-bold px-6 py-2 rounded transition shadow-md`}
          >
            {participanteActivo ? 'Actualizar' : 'Registrar Participante'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Formulario;