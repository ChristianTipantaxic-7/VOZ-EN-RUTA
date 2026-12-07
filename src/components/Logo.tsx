import { View, Text, StyleSheet } from "react-native";
import { COLORES } from "../constants/colores";

export default function Logo() {
  return (
    <View
      style={styles.exterior}
      accessible
      accessibilityLabel="Logo de Voz en Ruta"
    >
      <View style={styles.interior}>
        <Text style={styles.icono}>🎙️</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  exterior: {
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 2,
    borderColor: COLORES.borde,
    alignItems: "center",
    justifyContent: "center",
  },
  interior: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: COLORES.primario,
    alignItems: "center",
    justifyContent: "center",
  },
  icono: {
    fontSize: 48,
  },
});
