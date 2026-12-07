import { ReactNode } from "react";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { COLORES } from "../constants/colores";
import { ESPACIO } from "../constants/espaciado";

type Props = {
  children: ReactNode;
};

export default function Pantalla({ children }: Props) {
  return <SafeAreaView style={styles.contenedor}>{children}</SafeAreaView>;
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: COLORES.fondo,
    padding: ESPACIO.grande,
  },
});
