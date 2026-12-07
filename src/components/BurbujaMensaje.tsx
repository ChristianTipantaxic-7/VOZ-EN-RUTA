import { View, Text, StyleSheet } from "react-native";
import { COLORES } from "../constants/colores";
import { ESPACIO, RADIO } from "../constants/espaciado";
import { Mensaje } from "../types/mensaje";

type Props = {
  mensaje: Mensaje;
};

export default function BurbujaMensaje({ mensaje }: Props) {
  const esUsuario = mensaje.autor === "usuario";
  const quien = esUsuario ? "Tú" : "Asistente";

  return (
    <View
      style={[styles.burbuja, esUsuario ? styles.usuario : styles.asistente]}
      accessible
      accessibilityLabel={`${quien}: ${mensaje.texto}`}
    >
      <Text style={[styles.texto, esUsuario && styles.textoUsuario]}>
        {mensaje.texto}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  burbuja: {
    maxWidth: "85%",
    padding: ESPACIO.medio,
    borderRadius: RADIO.medio,
    marginBottom: ESPACIO.chico,
  },
  asistente: {
    alignSelf: "flex-start",
    backgroundColor: COLORES.tarjeta,
    borderWidth: 1,
    borderColor: COLORES.borde,
  },
  usuario: {
    alignSelf: "flex-end",
    backgroundColor: COLORES.primario,
  },
  texto: {
    color: COLORES.blanco,
    fontSize: 18,
    lineHeight: 26,
  },
  textoUsuario: {
    color: COLORES.fondo,
  },
});
