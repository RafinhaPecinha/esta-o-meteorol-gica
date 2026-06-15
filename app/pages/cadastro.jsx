import { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

export default function Cadastro() {
    const [temp, setTemp] = useState('');
    const [hum, setHum] = useState('');
    const [vento, setVento] = useState('');

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
                
                <View style={styles.card}>
                    <View style={styles.circulo}>
                        <Text style={styles.icone}>📝</Text>
                    </View>

                    <Text style={styles.titulo}>Cadastro de Medição</Text>
                    <Text style={styles.subtitulo}>Insira os dados climáticos atuais</Text>

                    {/* CAMPO: TEMPERATURA */}
                    <View style={styles.inputBox}>
                        <Text style={styles.label}>Temperatura</Text>
                        <TextInput
                            style={styles.input}
                            placeholder='0°C'
                            placeholderTextColor='#557085'
                            value={temp}
                            onChangeText={setTemp}
                            keyboardType='numeric'
                        />
                    </View>

                    {/* CAMPO: UMIDADE */}
                    <View style={styles.inputBox}>
                        <Text style={styles.label}>Umidade</Text>
                        <TextInput
                            style={styles.input}
                            placeholder='0%'
                            placeholderTextColor='#557085'
                            value={hum}
                            onChangeText={setHum}
                            keyboardType='numeric'
                        />
                    </View>

                    {/* CAMPO: VENTO */}
                    <View style={styles.inputBox}>
                        <Text style={styles.label}>Velocidade do Vento</Text>
                        <TextInput
                            style={styles.input}
                            placeholder='0 Km/h'
                            placeholderTextColor='#557085'
                            value={vento}
                            onChangeText={setVento}
                            keyboardType='numeric'
                        />
                    </View>

                    {/* BOTÃO SALVAR */}
                    <TouchableOpacity style={styles.botao} activeOpacity={0.7}>
                        <Text style={styles.botaoTexto}>Salvar Medição</Text>
                    </TouchableOpacity>
                </View>

            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#050b14",
    },
    scrollContainer: {
        alignItems: "center",
        paddingTop: 30,
        paddingBottom: 40,
    },
    card: {
        width: "95%",
        backgroundColor: "#071421",
        borderRadius: 25,
        padding: 20,
        alignItems: "center",
        shadowColor: "#00c8ff",
        shadowOpacity: 0.4,
        shadowRadius: 15,
        elevation: 10,
    },
    circulo: {
        width: 80,
        height: 80,
        borderRadius: 40,
        borderWidth: 2,
        borderColor: "#00c8ff",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 15,
    },
    icone: {
        fontSize: 38,
    },
    titulo: {
        color: "#fff",
        fontSize: 22,
        fontWeight: "bold",
    },
    subtitulo: {
        color: "#9bb8cc",
        marginBottom: 25,
        fontSize: 14,
    },
    inputBox: {
        width: "100%",
        marginBottom: 18,
    },
    label: {
        color: "#9bb8cc",
        fontSize: 14,
        fontWeight: "600",
        marginBottom: 8,
        marginLeft: 4,
    },
    input: {
        width: "100%",
        height: 50,
        backgroundColor: "#0b2033",
        borderRadius: 12,
        paddingHorizontal: 15,
        color: "#fff",
        fontSize: 16,
        borderWidth: 1,
        borderColor: "#00c8ff22",
    },
    botao: {
        width: "100%",
        height: 50,
        backgroundColor: "#00c8ff",
        borderRadius: 12,
        justifyContent: "center",
        alignItems: "center",
        marginTop: 15,
        shadowColor: "#00c8ff",
        shadowOpacity: 0.5,
        shadowRadius: 10,
        elevation: 5,
    },
    botaoTexto: {
        color: "#050b14",
        fontSize: 16,
        fontWeight: "bold",
    },
});