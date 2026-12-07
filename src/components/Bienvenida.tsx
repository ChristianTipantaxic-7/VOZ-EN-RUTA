import { View, Text, StyleSheet } from "react-native";
import Logo from "./Logo";
import { COLORES } from "../constants/colores";
import { ESPACIO } from "../constants/espaciado";

export default function Bienvenida() {
  return (
    <View style={styles.contenedor}>
      <Logo />

      <Text style={styles.titulo} accessibilityRole="header">
        Voz en Ruta
      </Text>

      <Text style={styles.descripcion}>Tu voz te lleva a tu destino.</Text>

      <Text style={styles.mensaje}>
        Solicita tu transporte hablando, sin escribir ni buscar botones.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    alignItems: "center",
    gap: ESPACIO.medio,
  },
  titulo: {
    color: COLORES.blanco,
    fontSize: 38,
    fontWeight: "bold",
    marginTop: ESPACIO.medio,
  },
  descripcion: {
    color: COLORES.primario,
    fontSize: 20,
    textAlign: "center",
  },
  mensaje: {
    color: COLORES.textoSecundario,
    fontSize: 16,
    textAlign: "center",
    maxWidth: 300,
  },
});
