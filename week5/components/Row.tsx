import { StyleSheet, View, Text, TouchableOpacity } from 'react-native'
import type { Task } from '../types/Todo'
// Row saa tehtävän tiedot sekä poisto- ja tilanvaihtofunktiot App-komponentilta
interface TodoItemProps {
  item: Task
   deleteTodo: (id: number) => void
   toggleTodo: (id: number, completed: 0 | 1) => void
}
// Piirtää yhden tehtävärivin listaan
export default function Row({ item, deleteTodo, toggleTodo }: TodoItemProps) {
  return (
    <View style={styles.todoItem}>
      {/* Tekstiä painamalla vaihdetaan tehty/kesken-tila */}
      <TouchableOpacity
        style={{ flex: 1 }}
        onPress={() => toggleTodo(item.id, item.completed)}
        accessibilityRole="button"
      >
        {/* Tehdyille tehtäville (completed === 1) lisätään yliviivaus */}
        <Text style={[
          styles.todoText,
          item.completed === 1 && styles.completedText
        ]}>
          {item.text}
        </Text>
      </TouchableOpacity>
      {/* Poistaa tehtävän listalta */}

      <TouchableOpacity onPress={() => deleteTodo(item.id)}>
        <Text style={styles.deleteText}>Delete</Text>
      </TouchableOpacity>
    </View>
  )
}
// Rivin ja sen toimintojen tyylit
const styles = StyleSheet.create({
  todoItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    flexDirection: 'row',
    alignItems: 'center',
  },
  todoText: {
    fontSize: 16,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
  deleteText: {
    color: 'red',
    marginLeft: 10,
  },
})

//Tämä pysyi samana koska Row.tsx tiedosto on edelleen sama, eikä siihen ole tehty muutoksia.