import { StyleSheet } from 'react-native';
import { colors } from '../../constants/colors';

export default StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: colors.fundo,
    paddingHorizontal: 20,
    paddingTop: 56,
  },

  barraBusca: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.borda,
    borderRadius: 18,
    paddingHorizontal: 14,
    height: 52,
    gap: 10,
    backgroundColor: colors.superficie,
  },

  entrada: {
    flex: 1,
    fontSize: 16,
    color: colors.texto,
  },

  botaoBuscar: {
    backgroundColor: colors.laranja,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 14,
  },

  textoBotaoBuscar: {
    color: colors.branco,
    fontWeight: '700',
  },

  tituloSecao: {
    fontSize: 20,
    fontWeight: '700',
    marginTop: 22,
    marginBottom: 14,
    color: colors.texto,
  },

  caixaEstado: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 32,
  },

  textoEstado: {
    marginTop: 10,
    color: colors.apagado,
    textAlign: 'center',
  },

  conteudoLista: {
    paddingBottom: 24,
  },

  cardResultado: {
    flexDirection: 'row',
    gap: 14,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f1eadf',
  },

  capa: {
    width: 72,
    height: 100,
    borderRadius: 10,
    backgroundColor: '#eadfce',
  },

  conteudoResultado: {
    flex: 1,
    justifyContent: 'center',
  },

  titulo: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.texto,
  },

  autor: {
    marginTop: 4,
    color: colors.apagado,
    fontSize: 13,
  },

  reviews: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    flexWrap: 'wrap',
  },

  avaliacao: {
    marginLeft: 4,
    color: colors.texto,
    fontSize: 12,
    fontWeight: '600',
  },

  separador: {
    marginHorizontal: 8,
    color: '#d6cbbd',
  },

  categoria: {
    flex: 1,
    color: colors.laranjaEscuro,
    fontSize: 12,
  },
});