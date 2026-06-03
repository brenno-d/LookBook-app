import {
  View,
  Text,
  Image,
  ScrollView,
  Pressable,
  Linking,
} from 'react-native';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../contexts/authcontext';
import styles from '../styles/livroStyles';

export default function DetalhesLivro({ route, navigation }) {
  const { livro } = route.params;
  const { user } = useAuth();
  const [favoritado, setFavoritado] = useState(false);

  async function abrirLivro() {
    const link = livro.accessInfo?.webReaderLink;

    if (!link) {
      alert('Este livro não possui prévia disponível.');
      return;
    }

    try {
      await Linking.openURL(link);
    } catch (error) {
      console.log(error);
      alert('Não foi possível abrir o livro.');
    }
  }
  async function toggleFavorito() {
    if (favoritado) {
      const { error } = await supabase
        .from('livros_favoritados')
        .delete()
        .eq('id_usuario', user.id)
        .eq('id_livro', livro.id);

      if (!error) {
        setFavoritado(false);
      }
    } else {
      const { error } = await supabase
        .from('livros_favoritados')
        .insert({
          id_usuario: user.id,
          id_livro: livro.id,
        });

      if (!error) {
        setFavoritado(true);
      }
    }
  }
  async function verificarFavorito() {
    const { data } = await supabase
      .from('livros_favoritados')
      .select('*')
      .eq('id_usuario', user.id)
      .eq('id_livro', livro.id)
      .single();

    setFavoritado(!!data);
  }
  const info = livro.volumeInfo;

  useEffect(() => {
    verificarFavorito();
  }, []);

  return (
    <View style={{ flex: 1, paddingTop: 40 }}>
      <ScrollView
        style={styles.tela}
        showsVerticalScrollIndicator={false}
      >

        <View style={styles.header}>
          <Pressable onPress={() => navigation.goBack()}>
            <Ionicons
              name="arrow-back"
              size={24}
              color="#000"
            />
          </Pressable>
          <Text style={styles.tituloHeader}>
            Detalhes do Livro
          </Text>
          <View style={styles.espacadorHeader} />
        </View>

        <View style={styles.containerCapa}>
          <Image
            source={{
              uri:
                info.imageLinks?.thumbnail ||
                'https://bookstoreromanceday.org/wp-content/uploads/2020/08/book-cover-placeholder.png',
            }}
            style={styles.capa}
          />
        </View>


        <View style={styles.containerCategoria}>
          <Text style={styles.categoria}>
            {Array.isArray(info.categories)
              ? info.categories.join(', ')
              : info.categories || 'Não informado'}
          </Text>
        </View>

        <Text style={styles.titulo}>
          {info.title}
        </Text>

        <View style={styles.cardInfo}>
          <InfoRow
            label="Autor"
            value={info.authors?.join(', ') || 'Não informado'}
          />

          <InfoRow
            label="Editora"
            value={info.publisher || 'Não informado'}
          />

          <InfoRow
            label="Idioma"
            value={
              info.language || 'Não informado'
            }
          />

          <InfoRow
            label="Páginas"
            value={
              info.pageCount?.toString() ||
              'Não informado'
            }
          />

          <InfoRow
            label="Publicado"
            value={
              info.publishedDate ||
              'Não informado'
            }
          />
        </View>

        <Text style={styles.tituloSinopse}>
          Sinopse
        </Text>

        <Text style={styles.sinopse}>
          {info.description ||
            'Este livro não possui descrição disponível.'}
        </Text>

      </ScrollView>

      <View style={styles.containerInferior}>
        <Pressable
          style={styles.botaoFavorito}
          onPress={toggleFavorito}
        >
          <Ionicons
            name={favoritado ? 'heart' : 'heart-outline'}
            size={24}
            color="#EF4444"
          />
        </Pressable>

        <Pressable style={styles.botaoLer} onPress={abrirLivro}>
          <Text style={styles.textoBotaoLer}>
            Ler agora
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

function InfoRow({ label, value }) {
  return (
    <View style={styles.linhaInfo}>
      <Text style={styles.rotuloInfo}>
        {label}
      </Text>

      <Text style={styles.valorInfo}>
        {value}
      </Text>
    </View>
  );
}