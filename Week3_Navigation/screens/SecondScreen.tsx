
import { View, Text, StyleSheet } from 'react-native';

export default function SecondScreen() {
  return (
    <View style={styles.container}>
      <Text>Second Screen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
// SecondScreen-komponentti, joka näyttää "Second Screen" -tekstin keskellä näyttöä. Eli toinen näyttö, jonne pääsee HomeScreenistä.