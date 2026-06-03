import { View, Text, Image, StyleSheet, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function CardLivro({ item }) {
    const info = item.volumeInfo;
    const navigation = useNavigation();
    return (
        <Pressable
            onPress={() =>
                navigation.navigate('Livro', {
                    livro: item,
                })
            }
        >
            <View style={styles.card}>

                <Image
                    source={{
                        uri:
                            info.imageLinks?.thumbnail ||
                            'https://bookstoreromanceday.org/wp-content/uploads/2020/08/book-cover-placeholder.png',
                    }}
                    style={styles.capa}
                />

                <Text style={styles.titulo} numberOfLines={1}>
                    {info.title}
                </Text>

                <Text style={styles.autor} numberOfLines={1}>
                    {info.authors?.[0]}
                </Text>
            </View>
        </Pressable >
    );
}

const styles = StyleSheet.create({
    card: {
        width: 130,
        marginRight: 15,
    },

    capa: {
        width: 130,
        height: 190,
        borderRadius: 2,
    },

    titulo: {
        marginTop: 8,
        fontWeight: '600',
    },

    autor: {
        color: '#a7a7a7',
        fontSize: 12,
    },
});