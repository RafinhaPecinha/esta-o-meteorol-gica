import { Dimensions, Text, View, StyleSheet, ScrollView } from "react-native";
import { LineChart, PieChart } from "react-native-chart-kit";

export default function Dashboard({ navigation }) {
  const screenWidth = Dimensions.get("window").width;
  const graficWidth = screenWidth - 80;

  const dadosGraficoLinha = {
    labels: ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul"],
    datasets: [
      {
        data: [20, 30, 45, 67, 69, 42, 6],
        color: (opacity = 1) => `rgba(0, 200, 255, ${opacity})`,
      },
    ],
    legend: ["Medições"],
  };

  const dadosGraficoPizza = [
    { name: "Aeroporto", temp: 27, color: "#00c8ff" },
    { name: "Esplanada", temp: 30, color: "#ff004c" },
    { name: "Santa Rosa", temp: 24, color: "#ff7aa2" },
    { name: "Sampaio", temp: 32, color: "#00ff88" },
  ];

  const chartConfig = {
    backgroundGradientFrom: "#071421",
    backgroundGradientTo: "#071421",
    color: (opacity = 1) => `rgba(0, 200, 255, ${opacity})`,
    labelColor: () => "#fff",
    decimalPlaces: 0,
    propsForDots: {
      r: "5",
      strokeWidth: "2",
      stroke: "#00c8ff",
    },
    paddingRight: 0,
    paddingLeft: 0,
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <View style={styles.circulo}>
            <Text style={styles.icone}>☁️</Text>
          </View>

          <Text style={styles.titulo}>Estação Meteorológica</Text>
          <Text style={styles.subtitulo}>Monitoramento inteligente do clima</Text>

          {/* CARDS DE RESUMO EM TEMPO REAL */}
          <View style={styles.kpiContainer}>
            <View style={styles.kpiCard}>
              <Text style={styles.kpiEmoji}>🌡️</Text>
              <Text style={styles.kpiValor}>28°C</Text>
              <Text style={styles.kpiLegenda}>Agora</Text>
            </View>

            <View style={styles.kpiCard}>
              <Text style={styles.kpiEmoji}>💧</Text>
              <Text style={styles.kpiValor}>62%</Text>
              <Text style={styles.kpiLegenda}>Umidade</Text>
            </View>

            <View style={styles.kpiCard}>
              <Text style={styles.kpiEmoji}>💨</Text>
              <Text style={styles.kpiValor}>14 km/h</Text>
              <Text style={styles.kpiLegenda}>Vento</Text>
            </View>
          </View>

          {/* BOX DO GRÁFICO DE LINHA */}
          <View style={styles.graficoBox}>
            <Text style={styles.tituloGrafico}>Temperatura mensal</Text>
            <LineChart
              data={dadosGraficoLinha}
              width={graficWidth}
              height={220}
              chartConfig={chartConfig}
              style={styles.grafico}
              withInnerLines={true}
              withOuterLines={true}
            />
          </View>

          {/* GRÁFICO DE PIZZA ESTILIZADO (FORMATO ROSCA) */}
          <View style={styles.graficoBox}>
            <Text style={styles.tituloGrafico}>Regiões monitoradas</Text>
            
            <View style={styles.pizzaAlinhamento}>
              <PieChart
                data={dadosGraficoPizza}
                width={graficWidth}
                height={180}
                chartConfig={chartConfig}
                accessor="temp"
                backgroundColor="transparent"
                paddingLeft={(graficWidth / 4).toString()} // Centraliza o círculo perfeitamente
                hasLegend={false} // Remove a legenda padrão feia do lado direito
                center={[0, 0]}
              />
            </View>

            {/* LEGENDA CUSTOMIZADA EM GRID EMBAIXO DO GRÁFICO */}
            <View style={styles.legendaGrid}>
              {dadosGraficoPizza.map((item, index) => (
                <View key={index} style={styles.legendaItem}>
                  <View style={[styles.legendaCor, { backgroundColor: item.color }]} />
                  <Text style={styles.legendaTexto}>{item.name}: {item.temp}°C</Text>
                </View>
              ))}
            </View>
          </View>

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
    paddingTop: 40,
    paddingBottom: 40,
  },
  card: {
    width: "95%",
    backgroundColor: "#071421",
    borderRadius: 25,
    padding: 20,
    alignItems: "center",
    shadowColor: "#00c8ff",
    shadowOpacity: 0.5,
    shadowRadius: 15,
    elevation: 10,
  },
  circulo: {
    width: 90,
    height: 90,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: "#00c8ff",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },
  icone: {
    fontSize: 45,
  },
  titulo: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
  },
  subtitulo: {
    color: "#9bb8cc",
    marginBottom: 20,
  },
  kpiContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginBottom: 10,
  },
  kpiCard: {
    flex: 1,
    backgroundColor: "#0b2033",
    borderRadius: 15,
    padding: 12,
    alignItems: "center",
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: "#00c8ff22",
  },
  kpiEmoji: {
    fontSize: 20,
    marginBottom: 4,
  },
  kpiValor: {
    color: "#00c8ff",
    fontSize: 16,
    fontWeight: "bold",
  },
  kpiLegenda: {
    color: "#9bb8cc",
    fontSize: 11,
    marginTop: 2,
  },
  graficoBox: {
    width: "100%",
    backgroundColor: "#0b2033",
    borderRadius: 20,
    padding: 15,
    marginTop: 15,
    borderWidth: 1,
    borderColor: "#00c8ff33",
  },
  tituloGrafico: {
    color: "#fff",
    fontWeight: "bold",
    marginLeft: 5,
    marginBottom: 10,
  },
  grafico: {
    borderRadius: 20,
    paddingRight: 40,
  },
  // NOVOS ESTILOS PARA DESIGN DO GRÁFICO DE PIZZA
  pizzaAlinhamento: {
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
  },
  legendaGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginTop: 15,
    paddingHorizontal: 10,
  },
  legendaItem: {
    flexDirection: "row",
    alignItems: "center",
    width: "48%", // Divide em duas colunas organizadas
    marginBottom: 10,
  },
  legendaCor: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  legendaTexto: {
    color: "#fff",
    fontSize: 12,
  },
});