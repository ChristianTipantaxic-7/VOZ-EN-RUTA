import { URL_SERVIDOR } from "../constants/servidor";

// Envía el audio grabado al servidor y devuelve el texto que dijo la persona.
export async function transcribir(uriAudio: string): Promise<string> {
  const archivo = await fetch(uriAudio);
  const audio = await archivo.blob();

  const respuesta = await fetch(`${URL_SERVIDOR}/transcribir`, {
    method: "POST",
    headers: { "Content-Type": "audio/m4a" },
    body: audio,
  });

  if (!respuesta.ok) throw new Error("Error del servidor");
  const datos = await respuesta.json();
  return String(datos.texto ?? "");
}
