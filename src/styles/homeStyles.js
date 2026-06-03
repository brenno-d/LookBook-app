import { StyleSheet } from 'react-native';
import { colors } from '../../constants/colors';

export default StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: colors.fundo,
    paddingHorizontal: 20,
    paddingTop: 56,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },

  marca: {
    fontSize: 30,
    fontWeight: '700',
    color: colors.laranja,
    letterSpacing: 0.3,
  },

  tituloSecao: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.texto,
    marginBottom: 14,
    marginTop: 16,
  },

  caixaCarregamento: {
    paddingVertical: 26,
    alignItems: 'center',
  },

  textoCarregamento: {
    marginTop: 10,
    color: colors.apagado,
  },
});