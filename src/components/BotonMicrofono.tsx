import { useEffect, useRef } from "react";
import { Animated, Pressable, Text, StyleSheet } from "react-native";
import { COLORES } from "../constants/colores";

type Props = {
  escuchando: boolean;
  onPress: () => void;
};

export default function BotonMicrofono({ escuchando, onPress }: Props) {
  const pulso = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (!escuchando) {
      pulso.setValue(1);
      return;
    }
    const animacion = Animated.loop(
      Animated.sequence([
        Animated.timing(pulso, { toValue: 1.15, duration: 700, useNativeDriver: true }),
        Animated.timing(pulso, { toValue: 1, duration: 700, useNativeDriver: true }),
      ])
    );
    animacion.start();
    return () => animacion.stop();
  }, [escuchando, pulso]);

  return (
    <Animated.View style={{ transform: [{ scale: pulso }] }}>
      <Pressable
        style={[styles.boton, escuchando && styles.activo]}
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={
          escuchando ? "Detener micrófono" : "Activar micrófono"
        }
      >
        <Text style={styles.icono}>{escuchando ? "⏹" : "🎙️"}</Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  boton: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: COLORES.primario,
    alignItems: "center",
    justifyContent: "center",
  },
  activo: {
    backgroundColor: COLORES.peligro,
  },
  icono: {
    fontSize: 48,
  },
});
