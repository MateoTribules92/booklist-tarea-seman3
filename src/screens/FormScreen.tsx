import React, { useState, useEffect } from 'react';
import { View, TextInput, TouchableOpacity, Text, Alert, ScrollView } from 'react-native';
import { formStyles } from '../styles/appStyles'; // Importa los estilos para el formulario
import { ScreenProps } from '../navigation/typesNavigation'; // Importa el tipo de navegación
import { bookService } from '../services/bookService'; // Servicio para manejar los libros
import { Book, NewBook } from '../types/book'; // Tipos para los libros

// Tipo para las propiedades de navegación (obtenemos el ID del libro para editar)
type Props = ScreenProps<'Form'>;

export default function FormScreen({ route, navigation }: Props) {
  const { id } = route.params || {}; // Obtener el ID del libro si está presente
  const [title, setTitle] = useState<string>(''); // Estado para el título
  const [author, setAuthor] = useState<string>(''); // Estado para el autor
  const [year, setYear] = useState<string>(''); // Estado para el año
  const [genre, setGenre] = useState<string>(''); // Estado para el género

  // Cargar los datos del libro si estamos editando uno
  useEffect(() => {
    if (id) {
      loadBook(id); // Cargar libro por ID si estamos en modo edición
    }
  }, [id]);

  const loadBook = async (bookId: number) => {
    try {
      const book: Book | null = await bookService.getById(bookId);
      if (book) {
        setTitle(book.title);
        setAuthor(book.author);
        setYear(book.year.toString());
        setGenre(book.genre);
      }
    } catch (error) {
      Alert.alert('Error', 'No se pudo cargar el libro');
      console.error(error);
    }
  };

  // Función para guardar o actualizar el libro
  const handleSave = async () => {
    if (!title || !author || !year || !genre) {
      Alert.alert('Error', 'Todos los campos son obligatorios');
      return;
    }

    const newBook: NewBook = { title, author, year: parseInt(year), genre };

    try {
      if (id) {
        // Si hay un ID, actualizamos el libro
        await bookService.update(id, newBook);
        Alert.alert('Éxito', 'Libro actualizado con éxito');
      } else {
        // Si no hay ID, creamos un nuevo libro
        await bookService.create(newBook);
        Alert.alert('Éxito', 'Libro agregado con éxito');
      }

      // Volver a la pantalla de lista y pasar un parámetro para actualizar la lista
      navigation.goBack(); // Vuelve a ListScreen
    } catch (error) {
      Alert.alert('Error', 'No se pudo guardar el libro');
      console.error(error);
    }
  };

  return (
    <ScrollView style={formStyles.container}>
      <Text style={formStyles.title}>{id ? 'Editar Libro' : 'Nuevo Libro'}</Text>

      {/* Campo para el título */}
      <Text style={formStyles.label}>Título *</Text>
      <TextInput
        style={formStyles.input}
        value={title}
        onChangeText={setTitle}
        placeholder="Ingrese el título del libro"
      />

      {/* Campo para el autor */}
      <Text style={formStyles.label}>Autor *</Text>
      <TextInput
        style={formStyles.input}
        value={author}
        onChangeText={setAuthor}
        placeholder="Ingrese el autor del libro"
      />

      {/* Campo para el año */}
      <Text style={formStyles.label}>Año *</Text>
      <TextInput
        style={formStyles.input}
        value={year}
        onChangeText={setYear}
        placeholder="Ingrese el año de publicación"
        keyboardType="numeric"
      />

      {/* Campo para el género */}
      <Text style={formStyles.label}>Género *</Text>
      <TextInput
        style={formStyles.input}
        value={genre}
        onChangeText={setGenre}
        placeholder="Ingrese el género del libro"
      />

      {/* Botón para guardar el libro */}
      <TouchableOpacity style={formStyles.saveButton} onPress={handleSave}>
        <Text style={formStyles.saveButtonText}>Guardar Libro</Text>
      </TouchableOpacity>

      {/* Botón para cancelar */}
      <TouchableOpacity
        style={formStyles.cancelButton}
        onPress={() => navigation.goBack()} // Volver a la pantalla anterior
      >
        <Text style={formStyles.cancelButtonText}>Cancelar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}