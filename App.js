import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Re-import both screens
import EntryScreen from './EntryScreen';
import BoardScreen from './BoardScreen'; 

const Stack = createNativeStackNavigator();

function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Entry"
        screenOptions={{
          headerShown: false,
          contentStyle: { 
            backgroundColor: 'black'
          }
        }}
      >
        <Stack.Screen 
          name="Entry" 
          component={EntryScreen} 
        />
        <Stack.Screen 
          name="Board" 
          component={BoardScreen} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;

