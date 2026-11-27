import type { Task } from '../types/Todo'

// Tehtävälistan tila sisältää tehtävät
export interface TodoState {
  tasks: Task[]
}

// Määritellään reducerille sallitut toiminnot eli actionit.
// ADD_TODO lisää tehtävän, 
// DELETE_TODO poistaa tehtävän ja 
// TOGGLE_TODO vaihtaa tehtävän valmiustilaa.


export type TodoAction =
  | { type: 'ADD_TODO'; task: Task }
  | { type: 'DELETE_TODO'; id: number }
  | { type: 'TOGGLE_TODO'; id: number }

// Tehtävälistan alkutila ja alussa se on tyhjä
export const initialState: TodoState = {
  tasks: [],
}

// Reducer käsittelee actionin ja palauttaa uuden tilan
export function todoReducer(
  state: TodoState,
  action: TodoAction
): TodoState {
  switch (action.type) {
    // Lisää uuden tehtävän listan loppuun
    case 'ADD_TODO':
      return {
        ...state,
        tasks: [...state.tasks, action.task],
      }

    // Poistaa tehtävän sen id:n perusteella
    case 'DELETE_TODO':
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.id),
      }

    // Vaihtaa tehtävän keskeneräisestä valmiiksi tai päinvastoin
    case 'TOGGLE_TODO':
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.id
            ? { ...task, completed: task.completed === 1 ? 0 : 1 }
            : task
        ),
      }

    // Jos actionia ei tunnisteta, nykyinen tila säilyy
    default:
      return state
  }
}

//Eli siis reducer käsittelee tehtävälistan tilaa ja palauttaa uuden tilan riippuen actionista.