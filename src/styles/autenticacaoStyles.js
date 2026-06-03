import { StyleSheet } from 'react-native';
import { colors } from '../../constants/colors';

export default StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: colors.fundo,
    paddingHorizontal: 20,
    paddingTop: 72,
  },

  marca: {
    textAlign: 'center',
    fontSize: 34,
    fontWeight: '700',
    color: colors.laranja,
    marginBottom: 36,
  },

  titulo: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.texto,
  },

  subtitulo: {
    marginTop: 10,
    color: colors.apagado,
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 28,
  },

  rotulo: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
    marginTop: 10,
    color: colors.texto,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.borda,
    borderRadius: 16,
    height: 58,
    paddingHorizontal: 14,
    marginBottom: 20,
    backgroundColor: colors.superficie,
  },

  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: colors.texto,
  },

  botaoLogin: {
    backgroundColor: colors.laranja,
    height: 58,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 18,
  },

  textoBotaoLogin: {
    color: colors.branco,
    fontWeight: '700',
    fontSize: 18,
  },

  footer: {
    position: 'absolute',
    bottom: 34,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    alignSelf: 'center',
    paddingHorizontal: 20,
  },

  textoCadastro: {
    color: colors.laranjaEscuro,
    fontWeight: '700',
  },
});