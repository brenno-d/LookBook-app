import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { colors } from '../../constants/colors';

export default function Loading() {

    return (
        <View style={styles.tela}>
            <ActivityIndicator size="large" color={colors.laranja} />
            <Text style={styles.texto}>Carregando...</Text>
        </View>
    );
}


const styles = StyleSheet.create({
    tela: {
        flex: 1,
        backgroundColor: colors.fundo,
        justifyContent: 'center',
        alignItems: 'center',
    },

    text: {
        marginTop: 12,
        color: colors.apagado,
        fontSize: 14,
        fontWeight: '500',
    },
});