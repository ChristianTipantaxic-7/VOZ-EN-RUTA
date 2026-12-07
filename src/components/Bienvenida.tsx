import { View, Text, StyleSheet } from "react-native";
import { COLORES } from "../constants/colores";

export default function Bienvenida() {
  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Voz en Ruta</Text>

      <Text style={styles.descripcion}>
        Tu movilidad, con asistencia por voz.
      </Text>

      <Text style={styles.mensaje}>
        Viaja con mayor autonomía y seguridad.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    alignItems: "center",
    gap: 16,
  },
  titulo: {
    color: COLORES.blanco,
    fontSize: 34,
    fontWeight: "bold",
  },
  descripcion: {
    color: COLORES.secundario,
    fontSize: 18,
    textAlign: "center",
  },
  mensaje: {
    color: COLORES.textoSecundario,
    fontSize: 15,
    textAlign: "center",
  },
});