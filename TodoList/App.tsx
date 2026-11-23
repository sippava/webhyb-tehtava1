import { StatusBar } from 'expo-status-bar'
import { useEffect, useState } from 'react'
import { FlatList, StyleSheet, TextInput, View } from 'react-native'
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context'
import AsyncStorage from '@react-native-async-storage/async-storage'
import type { Task } from './types/Todo'
import Row from './components/Row'

// Tehtävälista ja syöttökentän teksti ois tämä
export default function App() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [input, setInput] = useState<string>('')

  // Elikkäs tämä lataa tallennetut tehtävät laitteen muistista sovelluksen käynnistyessä

  useEffect(() => {
    const loadTodos = async () => {
      try {
        const storedTasks = await AsyncStorage.getItem('tasks')

        if (storedTasks !== null) {
          setTasks(JSON.parse(storedTasks))
        }
      } catch (error) {
        console.log('Error loading tasks:', error)
      }
    }

    loadTodos()
  }, [])

  // Tää lisää uuden tehtävän tilaan ja tallentaa listan AsyncStorageen

  const addTodo = async () => {
    if (!input.trim()) return

    const newTask: Task = {
      id: Date.now(),
      text: input.trim(),
      completed: 0,
    }

    const updatedTasks = [...tasks, newTask]

    try {
      await AsyncStorage.setItem('tasks', JSON.stringify(updatedTasks))
      setTasks(updatedTasks)
      setInput('')
    } catch (error) {
      console.log('Error saving task:', error)
    }
  }
  // Eli tämä poistaa valitun tehtävän ja päivittää tallennuksen
  const deleteTodo = async (id: number) => {
      const updatedTasks = tasks.filter((task) => task.id !== id)

      try {
        await AsyncStorage.setItem('tasks', JSON.stringify(updatedTasks))
        setTasks(updatedTasks)
      } catch (error) {
        console.log('Error deleting task:', error)
      }
    }
    // Vaihtaa tehtävän completed-tilan (0 <-> 1) ja tallentaa muutoksen muistiin
    const toggleTodo = async (id: number, completed: number) => {
      const updatedTasks = tasks.map((task) =>
        task.id === id
          ? { ...task, completed: completed === 1 ? 0 : 1 }
          : task
      )

      try {
        await AsyncStorage.setItem('tasks', JSON.stringify(updatedTasks))
        setTasks(updatedTasks)
      } catch (error) {
        console.log('Error updating task:', error)
      }
    }


 
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        {/* Eli syöttökenttä uuden tehtävän lisäämiseen Enterillä */}
        <View>
          <TextInput
            value={input}
            placeholder="Add new task"
            onChangeText={setInput}
            onSubmitEditing={addTodo}
          />
        </View>
        {/* Ja tämä renderöi tehtävät Row-komponentteina ja välittää toiminnot riveille */}

        <FlatList<Task>
          data={tasks}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <Row
              item={item}
              deleteTodo={deleteTodo}
              toggleTodo={toggleTodo}
            />
          )}
        />

        {/* Päänäkymän perusasettelu */}

        <StatusBar style="auto" />
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
})