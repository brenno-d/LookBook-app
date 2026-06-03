import { StyleSheet } from 'react-native';
import { colors } from '../../constants/colors';

export default StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: colors.fundo,
    paddingHorizontal: 20,
    paddingTop: 56,
  },

  cabecalho: {
    marginBottom: 18,
  },

  titulo: {
    fontSize: 30,
    fontWeight: '700',
    color: colors.texto,
  },

  conteudoLista: {
    paddingBottom: 20,
  },

  linha: {
    justifyContent: 'space-between',
    marginBottom: 16,
  },

  estadoVazio: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 48,
  },

  tituloVazio: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.texto,
    marginBottom: 6,
    textAlign: 'center',
  },

  textoVazio: {
    color: colors.apagado,
    textAlign: 'center',
    lineHeight: 22,
  },
});