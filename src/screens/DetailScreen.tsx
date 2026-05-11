import React, { useState, useCallback } from 'react';
import { View, Text, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { detailStyles } from '../styles/appStyles'; // Importa los estilos de detalle
import { ScreenProps } from '../navigation/typesNavigation'; // Importa las propiedades de navegación
import { Book } from '../types/book'; // Tipo para el libro
import { bookService } from '../services/bookService'; // Servicio para manejar los libros
import { useFocusEffect } from '@react-navigation/native'; // Hook para manejar el foco de la pantalla

type Props = ScreenProps<'Detail'>;

export default function DetailScreen({ route, navigation }: Props) {
  const { bookId } = route.params; // Obtener el ID del libro de los parámetros de navegación
  const [book, setBook] = useState<Book | null>(null);

  // Cargar el libro al enfocar la pantalla
  useFocusEffect(
    useCallback(() => {
      loadBook();
    }, [])
  );

  // Función para cargar los datos del libro
  const loadBook = async (): Promise<void> => {
    try {
      const data = await bookService.getById(bookId);
      setBook(data);
      if (data === null) {
        Alert.alert('Error', 'Libro no encontrado');
        navigation.goBack();
        return;
      }
    } catch (error) {
      Alert.alert('Error', 'No se puede cargar el libro');
      console.error(error);
    }
  };

  // Confirmación antes de eliminar el libro
  const confirmDelete = (): void => {
    if (book === null) return;

    Alert.alert(
      'Eliminar libro',
      `¿Estás seguro que deseas eliminar el libro "${book.title}"? Esta acción no se puede deshacer.`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Eliminar', style: 'destructive', onPress: handleDelete }
      ]
    );
  };

  // Manejo de la eliminación del libro
  const handleDelete = async (): Promise<void> => {
    if (book === null) return;
    try {
      await bookService.delete(book.id);
      Alert.alert('Exitoso', 'Libro eliminado con éxito');
      navigation.goBack(); // Volver a la lista de libros
    } catch (error) {
      Alert.alert('Error', 'No se puede eliminar el libro');
      console.error(error);
    }
  };

  // Si el libro no está cargado, muestra un mensaje de carga
  if (book === null) {
    return (
      <View style={detailStyles.container}>
        <Text style={detailStyles.loadingText}>Cargando....</Text>
      </View>
    );
  }

  return (
    <ScrollView style={detailStyles.container}>
      <View style={detailStyles.card}>
        <Text style={detailStyles.title}>{book.title}</Text>

        <View style={detailStyles.field}>
          <Text style={detailStyles.label}>Autor</Text>
          <Text style={detailStyles.value}>{book.author}</Text>
        </View>

        <View style={detailStyles.field}>
          <Text style={detailStyles.label}>Año</Text>
          <Text style={detailStyles.value}>{book.year}</Text>
        </View>

        <View style={detailStyles.field}>
          <Text style={detailStyles.label}>Género</Text>
          <Text style={detailStyles.value}>{book.genre}</Text>
        </View>

        <View style={detailStyles.buttonContainer}>
          <TouchableOpacity
            style={detailStyles.editButton}
            onPress={() => navigation.navigate('Form', { id: book.id })} // Navegar a FormScreen para editar
          >
            <Text style={detailStyles.editButtonText}>✏️ Editar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={detailStyles.deleteButton}
            onPress={confirmDelete} // Confirmar eliminación del libro
          >
            <Text style={detailStyles.deleteButtonText}>🗑️ Eliminar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}