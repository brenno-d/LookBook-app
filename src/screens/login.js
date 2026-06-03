import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { supabase } from '../lib/supabase';
import styles from '../styles/autenticacaoStyles';

export default function Login({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(true);
  const [loading, setLoading] = useState(false);

  async function fazerLogin() {
    if (!email || !password) {
      alert('Preencha e-mail e senha');
      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      alert(error.message);
    }
  }

  return (
    <View style={styles.tela}>
      <Text style={styles.marca}>LookBook</Text>

      <Text style={styles.titulo}>
        Bem-vindo de volta!
      </Text>

      <Text style={styles.rotulo}>E-mail</Text>

      <View style={styles.inputContainer}>
        <Ionicons
          name="mail-outline"
          size={20}
          color="#6B7280"
        />

        <TextInput
          style={styles.campo}
          placeholder="Digite seu e-mail"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />
      </View>

      <Text style={styles.rotulo}>Senha</Text>

      <View style={styles.inputContainer}>
        <Ionicons
          name="lock-closed-outline"
          size={20}
          color="#6B7280"
        />

        <TextInput
          style={styles.input}
          placeholder="Digite sua senha"
          secureTextEntry={mostrarSenha}
          value={password}
          onChangeText={setPassword}
        />

        <Pressable
          onPress={() =>
            setMostrarSenha(!mostrarSenha)
          }
        >
          <Ionicons
            name={
              mostrarSenha
                ? 'eye-off-outline'
                : 'eye-outline'
            }
            size={20}
            color="#6B7280"
          />
        </Pressable>
      </View>

      <Pressable
        style={styles.botaoLogin}
        onPress={fazerLogin}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#FFF" />
        ) : (
          <Text style={styles.textoBotaoLogin}>
            Entrar
          </Text>
        )}
      </Pressable>

      <View style={styles.footer}>
        <Text>
          Não tem uma conta?{' '}
        </Text>

        <Pressable
          onPress={() =>
            navigation.navigate('Signup')
          }
        >
          <Text style={styles.textoCadastro}>
            Cadastre-se
          </Text>
        </Pressable>
      </View>
    </View>
  );
}