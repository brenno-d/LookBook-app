import {
  View,
  Text,
  FlatList,
} from 'react-native';
import { useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { useAuth } from '../contexts/authcontext';
import { supabase } from '../lib/supabase';
import { buscarLivroPorId } from '../services/googleBooks';
import CardLivro from '../../components/cardLivro';
import styles from '../styles/favoritosStyles';

export default function Favoritos() {
  const [favoritos, setFavoritos] = useState([]);
  const { user } = useAuth();

  async function carregarFavoritos() {
    if (!user) {
      setFavoritos([]);
      return;
    }

    const { data, error } = await supabase
      .from('livros_favoritados')
      .select('*')
      .eq('id_usuario', user.id);

    if (error) {
      console.log(error);
      setFavoritos([]);
      return;
    }

    const livrosCompletos = await Promise.all(
      (data || []).map((item) => buscarLivroPorId(item.id_livro))
    );

    setFavoritos(livrosCompletos);
  }

  useFocusEffect(
    useCallback(() => {
      carregarFavoritos();
    }, [user])
  );

  return (
    <View style={styles.tela}>

      <View style={styles.cabecalho}>
        <Text style={styles.titulo}>
          Favoritos
        </Text>
      </View>

     <FlatList
        data={favoritos}
        numColumns={2}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <CardLivro item={item} />}
      />
    </View>
  );
}