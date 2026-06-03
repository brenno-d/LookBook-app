import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../constants/colors';
export default function Banner() {
  return (
    <View style={styles.cartao}>
      <Text style={styles.marca}>LookBook</Text>

      <Text style={styles.titulo}>
        Olhe para o mundo
        {'\n'}
        pela literatura
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  cartao: {
    backgroundColor: '#ffeccd',
    borderRadius: 20,
    padding: 20,
    marginVertical: 20,
  },

  marca: {
    color: colors.laranja,
    fontWeight: '600',
    marginBottom: 10,
  },

  titulo: {
    fontSize: 28,
    fontWeight: '700',
  },
});