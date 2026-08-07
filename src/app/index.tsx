import { StyleSheet, Text, View } from "react-native";

export default function Index() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Testes React Native</Text>
            <Text>Olá, Mundo!</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: "center",
    },
    
    title: {
        fontSize: 24,
        fontWeight: "bold"
    }
})

