

import { View, Text, StyleSheet } from 'react-native';

// HomeScreen-komponentti, joka näyttää "Home Screen" -tekstin keskellä näyttöä. Eli aloitusnäyttö, josta pääsee SecondScreeniin.


const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text>Home Screen</Text>


    </View>
  );
}

