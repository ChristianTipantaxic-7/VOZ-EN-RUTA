import { createServer } from "node:http";

const PUERTO = 3000;
const CLAVE = process.env.GEMINI_API_KEY;
const MODELO = process.env.GEMINI_MODEL;
// Si Gemini rechaza el audio, prueba cambiar a "audio/aac".
const TIPO_AUDIO = "audio/m4a";
const PROMPT =
  "Transcribe exactamente lo que dice la persona en este audio, en español. " +
  "Responde solo con la transcripción. Si no hay voz clara, no respondas nada.";

if (!CLAVE || !MODELO) {
  console.error("Faltan GEMINI_API_KEY o GEMINI_MODEL en servidor/.env");
  process.exit(1);
}

const URL_GEMINI = `https://generativelanguage.googleapis.com/v1beta/models/${MODELO}:generateContent`;

function leerCuerpo(peticion) {
  return new Promise((resolver) => {
    const partes = [];
    peticion.on("data", (parte) => partes.push(parte));
    peticion.on("end", () => resolver(Buffer.concat(partes)));
  });
}

async function transcribir(audio) {
  const respuesta = await fetch(URL_GEMINI, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": CLAVE },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            { text: PROMPT },
            { inline_data: { mime_type: TIPO_AUDIO, data: audio.toString("base64") } },
          ],
        },
      ],
    }),
  });
  const datos = await respuesta.json();
  if (!respuesta.ok) throw new Error(JSON.stringify(datos.error ?? datos));
  return datos.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ?? "";
}

function responder(res, codigo, objeto) {
  res.writeHead(codigo, {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
  });
  res.end(JSON.stringify(objeto));
}

createServer(async (peticion, res) => {
  if (peticion.method === "POST" && peticion.url === "/transcribir") {
    try {
      const audio = await leerCuerpo(peticion);
      console.log("Audio recibido:", audio.length, "bytes, cabecera:", audio.subarray(4, 8).toString());
      responder(res, 200, { texto: await transcribir(audio) });
    } catch (error) {
      console.error("Error al transcribir:", error.message);
      responder(res, 500, { error: "No se pudo transcribir" });
    }
    return;
  }
  responder(res, 404, { error: "No encontrado" });
}).listen(PUERTO, () => console.log(`Servidor listo en el puerto ${PUERTO}`));