import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import ListScreen from '../screens/ListScreen'; // Pantalla principal con la lista de libros
import DetailScreen from '../screens/DetailScreen'; // Pantalla con los detalles de un libro
import FormScreen from '../screens/FormScreen'; // Pantalla para agregar/editar un libro
import { RootStackParamList } from './typesNavigation'; // Los tipos de navegación
import { COLORS } from '../styles/appStyles'; // Los colores globales

const Stack = createStackNavigator<RootStackParamList>(); // Crear el stack de navegación

export const StackNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="List" // Pantalla inicial cuando se abre la app
      screenOptions={{
        headerStyle: { backgroundColor: COLORS.primary },
        headerTintColor: COLORS.white,
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      {/* Pantalla ListScreen (Lista de libros) */}
      <Stack.Screen
        name="List"
        component={ListScreen}
        options={{ title: 'Mi Biblioteca' }} // Título en la barra de navegación
      />

      {/* Pantalla DetailScreen (Detalles de un libro) */}
      <Stack.Screen
        name="Detail"
        component={DetailScreen}
        options={{ title: 'Detalle del Libro' }} // Título para los detalles
      />

      {/* Pantalla FormScreen (Formulario para agregar o editar libro) */}
      <Stack.Screen
        name="Form"
        component={FormScreen}
        options={({ route }) => ({
          title: route.params?.id ? 'Editar Libro' : 'Nuevo Libro', // Condicional para saber si es edición o creación
        })}
      />
    </Stack.Navigator>
  );
};