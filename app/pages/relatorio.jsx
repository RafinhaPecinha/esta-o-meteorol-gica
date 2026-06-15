import React from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function Relatorio() {
  const medicoes = [
    {
      id: "1",
      temperatura: "28°C",
      umidade: "70%",
      vento: "12 km/h",
      imagem: "https://cdn-icons-png.flaticon.com/512/1779/1779940.png",
    },
    {
      id: "2",
      temperatura: "31°C",
      umidade: "65%",
      vento: "18 km/h",
      imagem: "https://cdn-icons-png.flaticon.com/512/1779/1779940.png",
    },
    {
      id: "3",
      temperatura: "24°C",
      umidade: "80%",
      vento: "9 km/h",
      imagem: "https://cdn-icons-png.flaticon.com/512/1779/1779940.png",
    },
  ];

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.card} activeOpacity={0.8}>
      <View style={styles.imagemContainer}>
        <Image source={{ uri: item.imagem }} style={styles.imagem} />
      </View>

      <View style={styles.info}>
        <View style={styles.cardHeader}>
          <Text style={styles.tituloCard}>Medição #{item.id}</Text>
          <Text style={styles.statusBadge}>Ativa</Text>
        </View>

        <View style={styles.dadosGrid}>
          <Text style={styles.texto}>🌡️ {item.temperatura}</Text>
          <Text style={styles.texto}>💧 {item.umidade}</Text>
          <Text style={styles.texto}>💨 {item.vento}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.cabecalho}>🌦️ Histórico de Leituras</Text>
      
      <FlatList
        data={medicoes}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listaContainer}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#050b14", // Fundo oficial do app
    paddingHorizontal: 15,
  },
  cabecalho: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 25,
    marginBottom: 15,
    paddingLeft: 5,
  },
  listaContainer: {
    paddingBottom: 30,
  },
  card: {
    width: "100%",
    backgroundColor: "#071421", // Cor interna dos cards principais
    borderRadius: 20,
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#00c8ff15", // Borda sutil neon
    shadowColor: "#00c8ff",
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 4,
  },
  imagemContainer: {
    backgroundColor: "#0b2033",
    padding: 10,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#00c8ff22",
  },
  imagem: {
    width: 45,
    height: 45,
    resizeMode: "contain",
  },
  info: {
    flex: 1,
    marginLeft: 15,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  tituloCard: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  statusBadge: {
    color: "#00ff88", // Verde neon discreto para status
    backgroundColor: "#00ff8815",
    fontSize: 11,
    fontWeight: "bold",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  dadosGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 4,
  },
  texto: {
    color: "#9bb8cc", // Cor secundária de textos
    fontSize: 13,
    fontWeight: "500",
  },
});