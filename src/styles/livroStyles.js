import { StyleSheet } from 'react-native';
import { colors } from '../../constants/colors';

export default StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: colors.fundo,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 12,
    marginBottom: 18,
  },

  tituloHeader: {
    flex: 1,
    fontSize: 18,
    fontWeight: '700',
    color: colors.texto,
    textAlign: 'center',
    marginHorizontal: 12,
  },

  espacadorHeader: {
    width: 24,
  },

  containerCapa: {
    backgroundColor: colors.creme,
    marginHorizontal: 20,
    borderRadius: 24,
    alignItems: 'center',
    paddingVertical: 28,
  },

  capa: {
    width: 180,
    height: 260,
    borderRadius: 14,
  },

  containerCategoria: {
    marginTop: 20,
    marginHorizontal: 20,
  },

  categoria: {
    alignSelf: 'flex-start',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: colors.borda,
    borderRadius: 50,
    fontSize: 12,
    color: colors.apagado,
    backgroundColor: colors.superficie,
  },

  titulo: {
    fontSize: 30,
    fontWeight: '700',
    marginHorizontal: 20,
    marginTop: 15,
    color: colors.texto,
  },

  cardInfo: {
    marginTop: 25,
    marginHorizontal: 20,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.borda,
  },

  tituloSinopse: {
    fontSize: 20,
    fontWeight: '700',
    marginHorizontal: 20,
    marginTop: 30,
    marginBottom: 10,
    color: colors.texto,
  },

  sinopse: {
    marginHorizontal: 20,
    marginBottom: 80,
    lineHeight: 24,
    color: colors.apagado,
  },

  containerInferior: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    flexDirection: 'row',
    gap: 12,
    zIndex: 999,
  },

  botaoFavorito: {
    width: 60,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.superficie,
    borderWidth: 1,
    borderColor: colors.borda,
    justifyContent: 'center',
    alignItems: 'center',
  },

  botaoLer: {
    flex: 1,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.laranja,
    justifyContent: 'center',
    alignItems: 'center',
  },

  textoBotaoLer: {
    color: colors.branco,
    fontSize: 16,
    fontWeight: '700',
  },

  linhaInfo: {
    flexDirection: 'row',
    marginBottom: 12,
  },

  rotuloInfo: {
    width: 90,
    color: colors.apagado,
  },

  valorInfo: {
    flex: 1,
    color: colors.texto,
  },
});