import {
  View,
  Text,
  Pressable,
  Alert,
} from 'react-native';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/authcontext';
import styles from '../styles/perfilStyles';

export default function Perfil() {
  const { user, setAuth } = useAuth();

  async function handleSignOut() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      Alert.alert('Erro ao sair', error.message);
      return;
    }
    setAuth(null);
  }

  const nome =
    user?.user_metadata?.nm_usuario ||
    'Usuário';

  const email =
    user?.email || 'Email não informado';

  return (
    <View style={styles.tela}>
      <Text style={styles.titulo}>
        Meu perfil
      </Text>

      <View style={styles.usuarioContainer}>
        <View style={styles.avatar}>
          <Text style={styles.textoAvatar}>
            {nome.charAt(0).toUpperCase()}
          </Text>
        </View>

        <View>
          <Text style={styles.nome}>
            {nome}
          </Text>

          <Text style={styles.email}>
            {email}
          </Text>
        </View>
      </View>

      <Pressable
        style={styles.botaoSair}
        onPress={handleSignOut}
      >
        <Text style={styles.textoSair}>
          Sair da conta
        </Text>
      </Pressable>
    </View>
  );
}