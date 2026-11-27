
import { useState } from 'react'
import { StatusBar } from 'expo-status-bar'
import { Button, FlatList, StyleSheet, TextInput, View } from 'react-native'
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context'
import type { Task } from './types/Todo'
import Row from './components/Row'
import { useTodos } from './hooks/useTodos'

// Sovelluksen päänäkymä, joka yhdistää tehtävälistan ja sen käyttöliittymän.
export default function App() {
  const [input, setInput] = useState<string>('')

  // Haetaan tehtävälista ja siihen liittyvät funktiot custom hookista
  // Varsinainen tehtävälistan tilanhallinta tapahtuu useTodos-hookin ja reducerin avulla.
  const { tasks, addTodo, deleteTodo, toggleTodo } = useTodos()

  // Lisää uuden tehtävän ja tyhjentää syöttökentän
  const handleAddTodo = () => {
    if (!input.trim()) return

    addTodo(input)
    setInput('')
  }
  // Sovelluksen käyttöliittymä.
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        {/* Syöttökenttä uuden tehtävän lisäämiseen */}
        <View>
          <TextInput
            style={styles.input}
            value={input}
            placeholder="Add new task"
            onChangeText={setInput}
            onSubmitEditing={handleAddTodo}
          />

          {/* ADD-painike lisää tehtävän. Toimii siis entterillä ja napilla */}
          <Button
            title="ADD"
            onPress={handleAddTodo}
          />
        </View>

        {/* Näyttää tehtävät Row-komponentteina */}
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

        <StatusBar style="auto" />
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

// Päänäkymän tyylit
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 10,
  },
})

//Eli tämä on hyvin samanlainen kuin aiemminkin, mut lisätty tuo reducer ja custom hook, joka hallitsee tehtävälistan tilaa.