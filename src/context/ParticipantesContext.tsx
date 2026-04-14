import { createContext, useReducer, useEffect,  type ReactNode } from 'react';
import { Participante } from '../models/Participante';

// Importamos el reducer y el estado inicial que creamos en el Paso 1
import { participantesReducer } from '../reducers/participantesReducer';
import type { ParticipantesState } from '../reducers/participantesReducer';

// 1. Actualizamos la interfaz para incluir la lógica de edición 
export interface ContextType {
    participantes: Participante[];
    participanteActivo: Participante | null;
    agregar: (p: Participante) => Promise<void>;
    eliminar: (id: number) => Promise<void>;
    editar: (p: Participante) => Promise<void>;
    seleccionarParaEditar: (p: Participante | null) => void;
    resetear: () => void;
}

export const ParticipantesContext = createContext<ContextType | undefined>(undefined);

const API_URL = 'http://localhost:8000/participantes';

// 2. Definimos el estado inicial para el useReducer
const initialState: ParticipantesState = {
    participantes: [],
    participanteActivo: null
};

export const ParticipantesProvider = ({ children }: { children: ReactNode }) => {
    // 3. Reemplazamos useState por useReducer 
    const [state, dispatch] = useReducer(participantesReducer, initialState);

    // GET: Obtener participantes
    useEffect(() => {
        fetch(API_URL)
            .then(response => {
                if (!response.ok) throw new Error('Error al obtener datos');
                return response.json();
            })
            .then(data => {
                // En lugar de setParticipantes, disparamos la acción 
                dispatch({ type: "GET_PARTICIPANTES", payload: data });
            })
            .catch(error => console.error("Error fetching:", error));
    }, []);

    // POST: Agregar participante
    const agregar = async (nuevo: Participante) => {
        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(nuevo)
            });
            const data = await response.json();
            dispatch({ type: "AGREGAR", payload: data });
        } catch (error) {
            console.error("Error al agregar:", error);
        }
    };

    // DELETE: Eliminar participante
    const eliminar = async (id: number) => {
        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: 'DELETE'
            });
            if (response.ok) {
                dispatch({ type: "ELIMINAR", payload: id }); 
            }
        } catch (error) {
            console.error("Error al eliminar:", error);
        }
    };

    // PUT: Editar participante (NUEVO REQUERIMIENTO TP5) 
    const editar = async (participanteModificado: Participante) => {
        try {
            const response = await fetch(`${API_URL}/${participanteModificado.id}`, {
                method: 'PUT', // Usamos PUT para actualizar en la base de datos
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(participanteModificado)
            });
            if (response.ok) {
                const data = await response.json();
                dispatch({ type: "EDITAR", payload: data }); 
            }
        } catch (error) {
            console.error("Error al editar:", error);
        }
    };

    // Función auxiliar para cargar los datos en el formulario cuando se hace clic en "Editar" 
    const seleccionarParaEditar = (participante: Participante | null) => {
        dispatch({ type: "SET_PARTICIPANTE_ACTIVO", payload: participante });
    };

    // RESET: Limpiar estado local
    const resetear = () => {
        dispatch({ type: "RESET", payload: [] }); 
    };

    return (
        <ParticipantesContext.Provider value={{ 
            participantes: state.participantes, 
            participanteActivo: state.participanteActivo,
            agregar, 
            eliminar, 
            editar,
            seleccionarParaEditar,
            resetear 
        }}>
            {children}
        </ParticipantesContext.Provider>
    );
};