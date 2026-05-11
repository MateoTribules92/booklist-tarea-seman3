import React, { useState, useEffect, useCallback } from 'react'; // Asegúrate de importar todos los hooks
import { View, FlatList, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { bookService } from '../services/bookService'; // Importar el servicio de libros
import { appStyles } from '../styles/appStyles'; // Estilos globales
import { Book } from '../types/book'; // El tipo Book para asegurar la tipificación
import { useFocusEffect } from '@react-navigation/native'; // Importa useFocusEffect

const ListScreen = ({ navigation }: any) => {
  const [books, setBooks] = useState<Book[]>([]); // Estado para almacenar los libros
  const [loading, setLoading] = useState<boolean>(false);
  const [searchText, setSearchText] = useState<string>(''); // Estado para la búsqueda

  // Cargar libros cuando la pantalla vuelva a estar visible
  useFocusEffect(
    useCallback(() => {
      loadBooks(); // Cambié de loadGadgets a loadBooks
    }, [])
  );

  // Cargar los libros
  const loadBooks = () => {
    bookService.getAll()
      .then(books => setBooks(books)) // Establecer los libros obtenidos
      .catch(err => console.error(err));
  };

  // Filtrar los libros basados en el término de búsqueda
  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(searchText.toLowerCase()) ||
      book.author.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <View style={appStyles.screenContainer}>
      {/* Barra de búsqueda */}
      <View style={appStyles.searchContainer}>
        <TextInput
          style={appStyles.searchInput}
          placeholder="🔍 Buscar por título o autor"
          value={searchText}
          onChangeText={setSearchText} // Actualizar búsqueda
        />
      </View>

      {/* Encabezado con el número de libros */}
      <View style={appStyles.headerContainer}>
        <Text style={appStyles.headerTitle}>Mi Biblioteca</Text>
        <View style={appStyles.headerBadge}>
          <Text style={appStyles.headerBadgeText}>
            {filteredBooks.length} {filteredBooks.length === 1 ? 'LIBRO' : 'LIBROS'}
          </Text>
        </View>
      </View>

      {/* Lista de libros */}
      <FlatList
        data={filteredBooks}
        keyExtractor={(item) => item.id.toString()} // Usar el ID como clave
        contentContainerStyle={appStyles.list}
        ListEmptyComponent={
          <Text style={appStyles.emptyText}>
            {loading
              ? 'Cargando...'
              : searchText
              ? 'Libro no encontrado'
              : 'Todavía no hay libros. Agrega el primero!'}
          </Text>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={appStyles.card}
            onPress={() => navigation.navigate('Detail', { bookId: item.id })} // Navegar a DetailScreen
          >
            <Text style={appStyles.cardName}>{item.title}</Text>
            {/* Autor con color */}
            <Text style={[appStyles.cardDetail, appStyles.cardDetailColor]}>
              {item.author}
            </Text>
            {/* Año con color */}
            <Text style={[appStyles.cardYear, appStyles.cardYearColor]}>
              {item.year}
            </Text>
            <Text style={appStyles.cardGenre}>{item.genre}</Text>

          </TouchableOpacity>
        )}
      />

      {/* Botón flotante para agregar un nuevo libro */}
      <TouchableOpacity
        style={appStyles.fab} // Usamos el estilo para el botón flotante
        onPress={() => navigation.navigate('Form', { id: undefined })} // Navegar a FormScreen para agregar un nuevo libro
      >
        <Text style={appStyles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ListScreen;