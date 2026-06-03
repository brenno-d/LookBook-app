import { StyleSheet } from 'react-native';
import { colors } from '../../constants/colors';
export default StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: colors.fundo,
    paddingHorizontal: 20,
    paddingTop: 56,
  },

  titulo: {
    fontSize: 30,
    fontWeight: '700',
    color: colors.texto,
    marginBottom: 30,
  },

  usuarioContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 35,
  },

  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.laranja,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },

  textoAvatar: {
    color: colors.branco,
    fontSize: 22,
    fontWeight: '700',
  },

  nome: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.texto,
  },

  email: {
    marginTop: 4,
    color: colors.apagado,
    fontSize: 14,
  },

  botaoSair: {
    backgroundColor: colors.laranja,
    height: 52,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },

  textoSair: {
    color: colors.branco,
    fontWeight: '700',
    fontSize: 14,
  },
});