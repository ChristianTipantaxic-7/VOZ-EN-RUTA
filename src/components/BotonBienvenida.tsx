import { Pressable, Text, StyleSheet } from "react-native";
import { COLORES } from "../constants/colores";
import { RADIO } from "../constants/espaciado";

type Props = {
  titulo: string;
  onPress: () => void;
  variante?: "principal" | "borde";
};

export default function BotonBienvenida({
  titulo,
  onPress,
  variante = "principal",
}: Props) {
  const esBorde = variante === "borde";

  return (
    <Pressable
      style={({ pressed }) => [
        styles.boton,
        esBorde && styles.borde,
        pressed && styles.presionado,
      ]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={titulo}
    >
      <Text style={[styles.texto, esBorde && styles.textoBorde]}>
        {titulo}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  boton: {
    backgroundColor: COLORES.primario,
    minHeight: 64,
    paddingHorizontal: 32,
    borderRadius: RADIO.medio,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  borde: {
    backgroundColor: "transparent",
    borderWidth: 2,
    borderColor: COLORES.primario,
  },
  presionado: {
    opacity: 0.8,
  },
  texto: {
    color: COLORES.fondo,
    fontSize: 20,
    fontWeight: "bold",
  },
  textoBorde: {
    color: COLORES.primario,
  },
});
