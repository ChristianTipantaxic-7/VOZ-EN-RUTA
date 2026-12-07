import { useState } from "react";
import { Mensaje } from "../types/mensaje";

const SALUDO: Mensaje = {
  id: "0",
  autor: "asistente",
  texto: "Hola, soy tu asistente. ¿A dónde quieres ir?",
};

// Versión 1.0.0: simulación. En la 2.0.0 aquí se conectará la voz y Google AI Studio.
export function useAsistente() {
  const [mensajes, setMensajes] = useState<Mensaje[]>([SALUDO]);
  const [escuchando, setEscuchando] = useState(false);

  const agregar = (autor: Mensaje["autor"], texto: string) =>
    setMensajes((actual) => [
      ...actual,
      { id: String(actual.length), autor, texto },
    ]);

  const alternarVoz = () => {
    if (!escuchando) {
      setEscuchando(true);
      return;
    }
    setEscuchando(false);
    agregar("usuario", "(Aquí aparecerá lo que digas)");
    agregar("asistente", "La voz real se activará en la versión 2.0.0.");
  };

  return { mensajes, escuchando, alternarVoz };
}
