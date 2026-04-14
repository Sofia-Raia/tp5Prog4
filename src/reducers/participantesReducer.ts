import { Participante } from "../models/Participante";

export interface ParticipantesState {
  participantes: Participante[];
  participanteActivo: Participante | null;
}

export type Action =
  | { type: "GET_PARTICIPANTES"; payload: Participante[] }
  | { type: "AGREGAR"; payload: Participante }
  | { type: "ELIMINAR"; payload: number }
  | { type: "RESET"; payload: Participante[] }
  | { type: "EDITAR"; payload: Participante }
  | { type: "SET_PARTICIPANTE_ACTIVO"; payload: Participante | null }
  | { type: "SET"; payload: Participante[] };

export const participantesReducer = (
  state: ParticipantesState,
  action: Action
): ParticipantesState => {
  switch (action.type) {
    case "GET_PARTICIPANTES":
    case "SET":
    case "RESET":
      return { ...state, participantes: action.payload };
    case "AGREGAR":
      return { ...state, participantes: [...state.participantes, action.payload] };
    case "ELIMINAR":
      return { ...state, participantes: state.participantes.filter((p) => p.id !== action.payload) };
    case "EDITAR":
      return {
        ...state,
        participantes: state.participantes.map((p) =>
          p.id === action.payload.id ? action.payload : p
        ),
        participanteActivo: null,
      };
    case "SET_PARTICIPANTE_ACTIVO":
      return { ...state, participanteActivo: action.payload };
    default:
      return state;
  }
};