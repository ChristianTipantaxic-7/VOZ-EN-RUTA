import { View, StyleSheet } from "react-native";
import Bienvenida from "../components/Bienvenida";
import { COLORES } from "../constants/colores";

export default function Index() {
  return (
    <View style={styles.contenedor}>
      <Bienvenida />
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: COLORES.fondo,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
});