import { StyleSheet, View, Image, Text, ScrollView, KeyboardAvoidingView, Platform, Alert } from "react-native"
import { Input }  from "@/components/Input"
import { Button }  from "@/components/Button"
import { Link } from "expo-router"
import { useState } from "react"

export default function Index() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    function hanleSignIn() {
        if(!email.trim() || !password.trim()) {
            return Alert.alert("Entrar", "Preencha os campos de e-mail e/ou senha para entrar.")
        }
        Alert.alert("Bem-vindo", `Login realizado com sucesso!\nEmail: ${email}`)
        
    }
    return (
        <KeyboardAvoidingView style={{flex: 1}} behavior={Platform.select({ ios: 'padding', android: 'height'})}>
            <ScrollView
                contentContainerStyle={{ flexGrow: 1}}
                keyboardShouldPersistTaps='handled'
                showsVerticalScrollIndicator={false}>
                <View style={styles.container}>
                    <Image 
                        source={require('@/assets/img1.png')}
                        style={styles.illustration}
                    />
                    <Text style={styles.title}>Entrar</Text>
                    <Text style={styles.subtitle}>Acesse sua conta com e-mail e senha.</Text>
                    
                    <View style={styles.form}>
                        <Input placeholder="E-mail" keyboardType="email-address" onChangeText={(text) => setEmail(text)}/>
                        <Input placeholder="Senha" secureTextEntry onChangeText={setPassword}/>
                        <Button label="Entrar" onPress={hanleSignIn}/>
                    </View>
                    <Text style={styles.footerText}>Não tem uma conta? {""}
                        <Link href="/signup" style={styles.footerLink}>Cadastre-se aqui</Link>
                    </Text>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
        
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#FDFDFD",
        padding: 32,
    },
    illustration: {
        width: '100%',
        height: 330,
        resizeMode: "contain",
        marginTop: 62,
    },
    title: {
        fontSize: 32,
        fontWeight: 900,
    },
    subtitle: {
        fontSize: 16,
    },
    form: {
        marginTop: 24,
        gap: 12,
    },
    footerText: {
        textAlign: "center",
        marginTop: 24,
        color: "#585860"
    },
    footerLink: {
        textAlign: "center",
        fontWeight: 700,
        color: "#4F6CF3",
    }
})

