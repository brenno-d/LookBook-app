import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { useEffect, useState } from 'react';
import styles from '../styles/homeStyles';
import Banner from '../../components/banner';
import BookCard from '../../components/cardLivro';
import { buscarLivros } from '../services/googleBooks';

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [paraVoce, setParaVoce] = useState([]);
  const [maisVistos, setMaisVistos] = useState([]);

  async function carregarLivros() {
    try {
      const pvoce = await buscarLivros('subject:fiction');
      const mvistos = await buscarLivros('subject:bestseller');
      console.log('Dados recebidos:', JSON.stringify(pvoce, null, 2));

      setParaVoce(pvoce);
      setMaisVistos(mvistos);
    } catch (error) {
      console.log('ERRO:', error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    carregarLivros();
  }, []);

  return (
    <ScrollView style={styles.tela}>
    <View>
      <View style={styles.header}>
        <Text style={styles.marca}>LookBook</Text>
      </View>

      <Banner />


      <Text style={styles.tituloSecao}>
        Para você
      </Text>

      {loading ? (
        <View style={styles.caixaCarregamento}>
          <ActivityIndicator size="large" color="#FF9D52" />
          <Text style={styles.textoCarregamento}>Carregando recomendações...</Text>
        </View>
      ) : (
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={paraVoce}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <BookCard item={item} />
          )}
        />
      )}
      <Text style={styles.tituloSecao}>
        Mais vistos
      </Text>

      {loading ? (
        <View style={styles.caixaCarregamento}>
          <ActivityIndicator size="large" color="#FF9D52" />
          <Text style={styles.textoCarregamento}>Carregando destaques...</Text>
        </View>
      ) : (
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={maisVistos}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <BookCard item={item} />
          )}
        />
      )}
    </View>
    </ScrollView>
  );
}