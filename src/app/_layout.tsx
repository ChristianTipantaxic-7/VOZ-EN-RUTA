import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { COLORES } from "../constants/colores";

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: COLORES.tarjeta },
          headerTintColor: COLORES.blanco,
          headerTitleStyle: { fontWeight: "bold" },
          contentStyle: { backgroundColor: COLORES.fondo },
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen
          name="asistente"
          options={{ title: "Asistente de voz" }}
        />
      </Stack>
    </>
  );
}
