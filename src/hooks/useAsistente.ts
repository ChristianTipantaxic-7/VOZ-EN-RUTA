import { useEffect, useState } from "react";
import { Mensaje } from "../types/mensaje";
import { hablar, detenerVoz } from "../services/voz";
import { transcribir } from "../services/transcripcion";
import { useGrabadora } from "./useGrabadora";

const SALUDO: Mensaje = {
  id: "0",
  autor: "asistente",
  texto: "Hola, soy tu asistente. ¿A dónde quieres ir?",
};

export function useAsistente() {
  const [mensajes, setMensajes] = useState<Mensaje[]>([SALUDO]);
  const [escuchando, setEscuchando] = useState(false);
  const [procesando, setProcesando] = useState(false);
  const { iniciar, detener } = useGrabadora();

  useEffect(() => {
    hablar(SALUDO.texto);
    return detenerVoz;
  }, []);

  const agregar = (autor: Mensaje["autor"], texto: string) => {
    setMensajes((actual) => [
      ...actual,
      { id: String(actual.length), autor, texto },
    ]);
    if (autor === "asistente") hablar(texto);
  };

  const terminarEscucha = async () => {
    setEscuchando(false);
    setProcesando(true);
    try {
      const uri = await detener();
      const texto = uri ? await transcribir(uri) : "";
      if (!texto) {
        agregar("asistente", "No te escuché bien. Intenta de nuevo.");
        return;
      }
      agregar("usuario", texto);
      agregar("asistente", "Te escuché. Pronto identificaré tu destino.");
    } catch {
      agregar("asistente", "No pude conectarme con el servidor.");
    } finally {
      setProcesando(false);
    }
  };

  const alternarVoz = async () => {
    if (procesando) return;
    if (escuchando) {
      await terminarEscucha();
      return;
    }
    detenerVoz();
    const listo = await iniciar();
    if (listo) setEscuchando(true);
    else agregar("asistente", "Necesito permiso del micrófono para escucharte.");
  };

  return { mensajes, escuchando, procesando, alternarVoz };
}
