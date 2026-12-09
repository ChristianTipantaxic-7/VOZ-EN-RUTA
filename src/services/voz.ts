import * as Speech from "expo-speech";

export function hablar(texto: string) {
  Speech.stop();
  Speech.speak(texto, { language: "es-ES" });
}

export function detenerVoz() {
  Speech.stop();
}