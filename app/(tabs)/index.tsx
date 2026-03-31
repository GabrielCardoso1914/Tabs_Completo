import { View, Text, ScrollView } from "react-native";
import styles from "../css/homeStyle";

export default function Home() {
  return (
    <ScrollView>
      <View style={styles.container}>
        <Text style={styles.titulo}>Tela Inicial</Text>
        <View style={styles.contCard}>
          <View style={styles.card}>
            <Text></Text>
          </View>
          <View style={styles.card}>
            <Text></Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}