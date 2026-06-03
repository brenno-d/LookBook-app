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

export default function Signup({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSignup() {
    if (!name || !email || !password) {
      alert('Preencha nome, email e senha');
      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          nm_usuario: name,
        },
      },
    });

    setLoading(false);

    if (error) {
      alert(error.message);
      return;
    }

    alert('Cadastro realizado com sucesso!');
    navigation.goBack();
  }

  return (
    <View style={styles.tela}>
      <Text style={styles.marca}>LookBook</Text>

      <Text style={styles.titulo}>
        Criar conta
      </Text>

      <Text style={styles.subtitulo}>
        Crie sua conta e comece a ler seus livros favoritos.
      </Text>

      <Text style={styles.rotulo}>Nome</Text>

      <View style={styles.inputContainer}>
        <Ionicons
          name="person-outline"
          size={20}
          color="#6B7280"
        />

        <TextInput
          style={styles.campo}
          placeholder="Digite seu nome"
          value={name}
          onChangeText={setName}
        />
      </View>

      <Text style={styles.rotulo}>E-mail</Text>

      <View style={styles.inputContainer}>
        <Ionicons
          name="mail-outline"
          size={20}
          color="#6B7280"
        />

        <TextInput
          style={styles.input}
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
          secureTextEntry={!mostrarSenha}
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
        onPress={handleSignup}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#FFF" />
        ) : (
          <Text style={styles.textoBotaoLogin}>
            Criar conta
          </Text>
        )}
      </Pressable>

      <View style={styles.footer}>
        <Text>Já tem uma conta? </Text>

        <Pressable onPress={() => navigation.goBack()}>
          <Text style={styles.textoCadastro}>
            Entrar
          </Text>
        </Pressable>
      </View>
    </View>
  );
}