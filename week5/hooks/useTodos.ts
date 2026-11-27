import { useReducer } from 'react'
import type { Task } from '../types/Todo'
import { todoReducer, initialState } from '../reducers/todoReducer'

// Eli tässä määritellään custom hookin palauttamat tiedot ja funktiot.
//  ja hook palauttaa tehtävälistan sekä funktiot tehtävien lisäämiseen,
// poistamiseen ja valmiustilan vaihtamiseen.

export type UseTodosResult = {
  tasks: Task[]
  addTodo: (text: string) => void
  deleteTodo: (id: number) => void
  toggleTodo: (id: number) => void
}

// Custom hook hallitsee tehtävälistan tilaa useReducerin avulla.
// Elikkäs näin App-komponentin ei tarvitse itse huolehtia tehtävälistan
// päivittämisestä, vaan se käyttää tämän hookin tarjoamia funktioita.


export function useTodos(): UseTodosResult {
  const [state, dispatch] = useReducer(todoReducer, initialState)

 

  // Lisää uuden tehtävän listaan
  const addTodo = (text: string) => {
    if (!text.trim()) return

    const newTask: Task = {
      id: Date.now(),
      text: text.trim(),
      completed: 0,
    }

    dispatch({
      type: 'ADD_TODO',
      task: newTask,
    })
  }

  // Poistaa tehtävän listalta
  const deleteTodo = (id: number) => {
    dispatch({
      type: 'DELETE_TODO',
      id,
    })
  }

  // Vaihtaa tehtävän valmiustilan
  const toggleTodo = (id: number) => {
    dispatch({
      type: 'TOGGLE_TODO',
      id,
    })
  }

  return {
    tasks: state.tasks,
    addTodo,
    deleteTodo,
    toggleTodo,
  }
}

// Eli siis useTodos on meidän hook, jonka tehtävänä on hallita sovelluksen tehtävälistaa. 
// Se käyttää Reactin useReducer-toimintoa tilan hallintaan ja lähettää reducerille actioneita tehtävien 
// lisäämiseksi, poistamiseksi ja valmiustilan vaihtamiseksi.