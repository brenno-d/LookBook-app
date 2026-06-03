
import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Image,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from '../styles/pesquisaStyles';
import { buscarLivros } from '../services/googleBooks';

export default function Pesquisa({ navigation }) {
  const [query, setQuery] = useState('');
  const [livros, setLivros] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  async function handleSearch() {
    const termo = query.trim();

    if (!termo) {
      setLivros([]);
      setSearched(false);
      return;
    }

    setLoading(true);
    setSearched(true);

    const resultados = await buscarLivros(termo);

    setLivros(resultados);
    setLoading(false);
  }

  function renderItem({ item }) {
    const info = item.volumeInfo;

    return (
      <Pressable
        style={styles.cardResultado}
        onPress={() =>
          navigation.navigate('Livro', {
            livro: item,
          })
        }
      >
        <Image
          source={{
            uri:
              info.imageLinks?.thumbnail ||
              'https://bookstoreromanceday.org/wp-content/uploads/2020/08/book-cover-placeholder.png',
          }}
          style={styles.capa}
        />

        <View style={styles.conteudoResultado}>
          <Text style={styles.titulo} numberOfLines={2}>
            {info.title}
          </Text>

          <Text style={styles.autor} numberOfLines={1}>
            {info.authors || 'Autor não informado'}
          </Text>

          <View style={styles.reviews}>
            <Ionicons name="star" size={14} color="#F59E0B" />
            <Text style={styles.avaliacao}>
              {info.averageRating?.toFixed(1) || 'Sem nota'}
            </Text>

            <Text style={styles.separador}>•</Text>

            <Text style={styles.categoria} numberOfLines={1}>
              {Array.isArray(info.categories)
                ? info.categories.join(', ')
                : info.categories || 'Sem categoria'}
            </Text>
          </View>
        </View>
      </Pressable>
    );
  }

  return (
    <View style={styles.tela}>
      <View style={styles.barraBusca}>
        <Ionicons name="search" size={18} color="#6B7280" />

        <TextInput
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={handleSearch}
          placeholder="Buscar livros, autores ou temas"
          placeholderTextColor="#9CA3AF"
          style={styles.entrada}
          returnKeyType="search"
        />

        {query.length > 0 ? (
          <Pressable onPress={() => setQuery('')}>
            <Ionicons name="close-circle" size={18} color="#9CA3AF" />
          </Pressable>
        ) : null}

        <Pressable style={styles.botaoBuscar} onPress={handleSearch}>
          <Text style={styles.textoBotaoBuscar}>Buscar</Text>
        </Pressable>
      </View>

      <Text style={styles.tituloSecao}>Resultados</Text>

      {loading ? (
        <View style={styles.caixaEstado}>
          <ActivityIndicator size="small" color="#111827" />
          <Text style={styles.textoEstado}>Buscando livros...</Text>
        </View>
      ) : searched && livros.length === 0 ? (
        <View style={styles.caixaEstado}>
          <Text style={styles.textoEstado}>
            Nenhum livro encontrado para essa busca.
          </Text>
        </View>
      ) : !searched ? (
        <View style={styles.caixaEstado}>
          <Text style={styles.textoEstado}>
            Digite um termo e clique em buscar.
          </Text>
        </View>
      ) : (
        <FlatList
          data={livros}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.conteudoLista}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}