import { useRef } from "react";
import { FlatList, View, Text, StyleSheet } from "react-native";
import Pantalla from "../components/Pantalla";
import BurbujaMensaje from "../components/BurbujaMensaje";
import BotonMicrofono from "../components/BotonMicrofono";
import { useAsistente } from "../hooks/useAsistente";
import { COLORES } from "../constants/colores";
import { ESPACIO } from "../constants/espaciado";

export default function Asistente() {
  const { mensajes, escuchando, procesando, alternarVoz } = useAsistente();
  const lista = useRef<FlatList>(null);

  const estado = escuchando
    ? "Escuchando... toca para terminar"
    : procesando
      ? "Procesando..."
      : "Toca para hablar";

  return (
    <Pantalla>
      <FlatList
        ref={lista}
        style={styles.lista}
        data={mensajes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <BurbujaMensaje mensaje={item} />}
        onContentSizeChange={() => lista.current?.scrollToEnd()}
        accessibilityLiveRegion="polite"
      />

      <View style={styles.zonaVoz}>
        <BotonMicrofono escuchando={escuchando} onPress={alternarVoz} />
        <Text style={styles.estado}>{estado}</Text>
      </View>
    </Pantalla>
  );
}

const styles = StyleSheet.create({
  lista: {
    flex: 1,
  },
  zonaVoz: {
    alignItems: "center",
    gap: ESPACIO.medio,
    paddingTop: ESPACIO.medio,
    borderTopWidth: 1,
    borderTopColor: COLORES.borde,
  },
  estado: {
    color: COLORES.secundario,
    fontSize: 18,
  },
});
