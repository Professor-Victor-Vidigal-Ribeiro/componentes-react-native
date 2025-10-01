import { TouchableOpacity, StyleSheet, Text } from "react-native"


export default function MeuBotao(props) {
    return (
        <TouchableOpacity style={[styles.botao, props.style]} onPress={props.clique}>
            <Text style={styles.texto}>{props.titulo}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    botao: {
        backgroundColor: '#2563EB',
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 8,
        alignItems: 'center',
    },
    texto: {
        color: '#FFFFFF',
        fontWeight: '600',
        fontSize: 16,
    },
});