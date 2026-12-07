import { View, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import Pantalla from "../components/Pantalla";
import Bienvenida from "../components/Bienvenida";
import BotonBienvenida from "../components/BotonBienvenida";
import { ESPACIO } from "../constants/espaciado";

export default function Index() {
  const router = useRouter();

  return (
    <Pantalla>
      <View style={styles.centro}>
        <Bienvenida />
      </View>
      <BotonBienvenida
        titulo="COMENZAR"
        onPress={() => router.push("/asistente")}
      />
      <View style={{ height: ESPACIO.chico }} />
    </Pantalla>
  );
}

const styles = StyleSheet.create({
  centro: {
    flex: 1,
    justifyContent: "center",
  },
});
