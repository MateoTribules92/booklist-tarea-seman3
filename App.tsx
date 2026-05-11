import React from 'react';
import { NavigationContainer } from '@react-navigation/native'; // Importa el contenedor de navegación
import { StatusBar } from 'expo-status-bar'; // Importa el componente para la barra de estado
import { StackNavigator } from './src/navigation/StackNavigator'; // Importa el StackNavigator

const App = () => {
  return (
    <NavigationContainer>
      <StatusBar style="light" /> 
      <StackNavigator /> 
    </NavigationContainer>
  );
};

export default App;