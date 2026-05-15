import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import HabitsListScreen from './src/screens/HabitsListScreen';
import AddHabitScreen from './src/screens/AddHabitScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{headerStyle:{backgroundColor:'#4CAF50'}, headerTintColor:'#fff'}}>
        <Stack.Screen name="List" component={HabitsListScreen} options={{title:'📅 Трекер привычек'}} />
        <Stack.Screen name="Add" component={AddHabitScreen} options={{title:'➕ Добавить'}} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}