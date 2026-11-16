

import 'react-native-gesture-handler';

import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { PaperProvider } from 'react-native-paper';

import HomeScreen from './screens/HomeScreen';
import SecondScreen from './screens/SecondScreen';
import CustomPalkki from './components/custompalkki';

// Määritellään navigoinnin näytöt TypeScriptille. Eli home ja second.
export type RootStackParamList = {
  Home: undefined;
  Second: undefined;
};
// Luodaan pino-navigaattori. eli Stack-navigaattori, joka mahdollistaa näytöstä toiseen siirtymisen.
const Stack = createStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <PaperProvider>
      <NavigationContainer>
        <Stack.Navigator
        //Määrittellään aloitusnäyttö.
          initialRouteName="Home" 
          screenOptions={{ header: (props) => <CustomPalkki {...props} /> }}
        >
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Second" component={SecondScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}
