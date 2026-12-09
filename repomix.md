# Voz en Ruta

## Nombres
Christian Tipantaxi
Marco Sibri

## Descripción de la aplicación
Voz en Ruta es una aplicación móvil que busca facilitar la solicitud de transporte mediante un asistente de voz, ofreciendo mayor autonomía y accesibilidad a personas con discapacidad visual o movilidad limitada en las manos.

## Problemática social
Las personas con discapacidad visual o dificultades de movilidad pueden encontrar obstáculos al utilizar aplicaciones tradicionales de transporte, especialmente cuando dependen de interfaces visuales o de acciones manuales. Voz en Ruta busca reducir estas barreras mediante la interacción por voz.

## Módulos y funcionalidades completados

- **Pantalla de bienvenida:** presenta el nombre y el propósito de la aplicación.
- **Navegación inicial:** permite acceder a la sección del asistente.
- **Pantalla del asistente de voz:** presenta la interfaz inicial para comenzar la interacción.

## Repositorio de GitHub
[https://github.com/ChristianTipantaxic-7/VOZ-EN-RUTA/invitations]



code repomix.mdThis file is a merged representation of the entire codebase, combined into a single document by Repomix.

# File Summary

## Purpose
This file contains a packed representation of the entire repository's contents.
It is designed to be easily consumable by AI systems for analysis, code review,
or other automated processes.

## File Format
The content is organized as follows:
1. This summary section
2. Repository information
3. Directory structure
4. Repository files (if enabled)
5. Multiple file entries, each consisting of:
  a. A header with the file path (## File: path/to/file)
  b. The full contents of the file in a code block

## Usage Guidelines
- This file should be treated as read-only. Any changes should be made to the
  original repository files, not this packed version.
- When processing this file, use the file path to distinguish
  between different files in the repository.
- Be aware that this file may contain sensitive information. Handle it with
  the same level of security as you would the original repository.

## Notes
- Some files may have been excluded based on .gitignore rules and Repomix's configuration
- Binary files are not included in this packed representation. Please refer to the Repository Structure section for a complete list of file paths, including binary files
- Files matching patterns in .gitignore are excluded
- Files matching default ignore patterns are excluded
- Files are sorted by Git change count (files with more changes are at the bottom)

# Directory Structure
````
assets/
  expo.icon/
    Assets/
      expo-symbol 2.svg
      grid.png
    icon.json
  images/
    android-icon-background.png
    android-icon-foreground.png
    android-icon-monochrome.png
    favicon.png
    icon.png
    splash-icon.png
servidor/
  .env.example
  servidor.mjs
src/
  app/
    _layout.tsx
    asistente.tsx
    index.tsx
  components/
    Bienvenida.tsx
    BotonBienvenida.tsx
    BotonMicrofono.tsx
    BurbujaMensaje.tsx
    Logo.tsx
    Pantalla.tsx
  constants/
    colores.ts
    espaciado.ts
    servidor.ts
  hooks/
    useAsistente.ts
    useGrabadora.ts
  services/
    transcripcion.ts
    voz.ts
  types/
    mensaje.ts
.gitignore
AGENTS.md
app.json
LICENSE
package.json
README.md
tsconfig.json
````

# Files

## File: assets/expo.icon/Assets/expo-symbol 2.svg
````xml
<svg width="652" height="606" viewBox="0 0 652 606" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M353.554 0H298.446C273.006 0 249.684 14.6347 237.962 37.9539L4.37994 502.646C-1.04325 513.435 -1.45067 526.178 3.2716 537.313L22.6123 582.918C34.6475 611.297 72.5404 614.156 88.4414 587.885L309.863 222.063C313.34 216.317 319.439 212.826 326 212.826C332.561 212.826 338.659 216.317 342.137 222.063L563.559 587.885C579.46 614.156 617.352 611.297 629.388 582.918L648.728 537.313C653.451 526.178 653.043 513.435 647.62 502.646L414.038 37.9539C402.316 14.6347 378.994 0 353.554 0Z" fill="white"/>
</svg>
````

## File: assets/expo.icon/icon.json
````json
{
  "fill" : {
    "automatic-gradient" : "extended-srgb:0.00000,0.47843,1.00000,1.00000"
  },
  "groups" : [
    {
      "layers" : [
        {
          "image-name" : "expo-symbol 2.svg",
          "name" : "expo-symbol 2",
          "position" : {
            "scale" : 1,
            "translation-in-points" : [
              1.1008400065293245e-05,
              -16.046875
            ]
          }
        },
        {
          "image-name" : "grid.png",
          "name" : "grid"
        }
      ],
      "shadow" : {
        "kind" : "neutral",
        "opacity" : 0.5
      },
      "translucency" : {
        "enabled" : true,
        "value" : 0.5
      }
    }
  ],
  "supported-platforms" : {
    "circles" : [
      "watchOS"
    ],
    "squares" : "shared"
  }
}
````

## File: servidor/.env.example
````
GEMINI_API_KEY=pega_aqui_tu_clave_de_google_ai_studio
GEMINI_MODEL=pega_aqui_el_nombre_del_modelo
````

## File: src/components/BotonBienvenida.tsx
````typescript
import { Pressable, Text, StyleSheet } from "react-native";
import { COLORES } from "../constants/colores";
import { RADIO } from "../constants/espaciado";

type Props = {
  titulo: string;
  onPress: () => void;
  variante?: "principal" | "borde";
};

export default function BotonBienvenida({
  titulo,
  onPress,
  variante = "principal",
}: Props) {
  const esBorde = variante === "borde";

  return (
    <Pressable
      style={({ pressed }) => [
        styles.boton,
        esBorde && styles.borde,
        pressed && styles.presionado,
      ]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={titulo}
    >
      <Text style={[styles.texto, esBorde && styles.textoBorde]}>
        {titulo}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  boton: {
    backgroundColor: COLORES.primario,
    minHeight: 64,
    paddingHorizontal: 32,
    borderRadius: RADIO.medio,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  borde: {
    backgroundColor: "transparent",
    borderWidth: 2,
    borderColor: COLORES.primario,
  },
  presionado: {
    opacity: 0.8,
  },
  texto: {
    color: COLORES.fondo,
    fontSize: 20,
    fontWeight: "bold",
  },
  textoBorde: {
    color: COLORES.primario,
  },
});
````

## File: src/components/BotonMicrofono.tsx
````typescript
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
````

## File: src/components/BurbujaMensaje.tsx
````typescript
import { View, Text, StyleSheet } from "react-native";
import { COLORES } from "../constants/colores";
import { ESPACIO, RADIO } from "../constants/espaciado";
import { Mensaje } from "../types/mensaje";

type Props = {
  mensaje: Mensaje;
};

export default function BurbujaMensaje({ mensaje }: Props) {
  const esUsuario = mensaje.autor === "usuario";
  const quien = esUsuario ? "Tú" : "Asistente";

  return (
    <View
      style={[styles.burbuja, esUsuario ? styles.usuario : styles.asistente]}
      accessible
      accessibilityLabel={`${quien}: ${mensaje.texto}`}
    >
      <Text style={[styles.texto, esUsuario && styles.textoUsuario]}>
        {mensaje.texto}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  burbuja: {
    maxWidth: "85%",
    padding: ESPACIO.medio,
    borderRadius: RADIO.medio,
    marginBottom: ESPACIO.chico,
  },
  asistente: {
    alignSelf: "flex-start",
    backgroundColor: COLORES.tarjeta,
    borderWidth: 1,
    borderColor: COLORES.borde,
  },
  usuario: {
    alignSelf: "flex-end",
    backgroundColor: COLORES.primario,
  },
  texto: {
    color: COLORES.blanco,
    fontSize: 18,
    lineHeight: 26,
  },
  textoUsuario: {
    color: COLORES.fondo,
  },
});
````

## File: src/components/Logo.tsx
````typescript
import { View, Text, StyleSheet } from "react-native";
import { COLORES } from "../constants/colores";

export default function Logo() {
  return (
    <View
      style={styles.exterior}
      accessible
      accessibilityLabel="Logo de Voz en Ruta"
    >
      <View style={styles.interior}>
        <Text style={styles.icono}>🎙️</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  exterior: {
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 2,
    borderColor: COLORES.borde,
    alignItems: "center",
    justifyContent: "center",
  },
  interior: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: COLORES.primario,
    alignItems: "center",
    justifyContent: "center",
  },
  icono: {
    fontSize: 48,
  },
});
````

## File: src/components/Pantalla.tsx
````typescript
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
````

## File: src/constants/espaciado.ts
````typescript
export const ESPACIO = {
  chico: 8,
  medio: 16,
  grande: 24,
  enorme: 40,
};

export const RADIO = {
  medio: 16,
  grande: 24,
  circulo: 999,
};
````

## File: src/constants/servidor.ts
````typescript
// La URL del servidor va en el archivo .env (no es una clave secreta).
export const URL_SERVIDOR = process.env.EXPO_PUBLIC_URL_SERVIDOR ?? "";
````

## File: src/hooks/useGrabadora.ts
````typescript
import {
  AudioModule,
  RecordingPresets,
  setAudioModeAsync,
  useAudioRecorder,
} from "expo-audio";

export function useGrabadora() {
  const grabadora = useAudioRecorder(RecordingPresets.HIGH_QUALITY);

  // Devuelve false si la persona no da permiso al micrófono.
  const iniciar = async (): Promise<boolean> => {
    const { granted } = await AudioModule.requestRecordingPermissionsAsync();
    if (!granted) return false;

    await setAudioModeAsync({ playsInSilentMode: true, allowsRecording: true });
    await grabadora.prepareToRecordAsync();
    grabadora.record();
    return true;
  };

  // Devuelve la ubicación del archivo de audio grabado.
  const detener = async (): Promise<string | null> => {
    await grabadora.stop();
    return grabadora.uri;
  };

  return { iniciar, detener };
}
````

## File: src/services/transcripcion.ts
````typescript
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
````

## File: src/services/voz.ts
````typescript
import * as Speech from "expo-speech";

export function hablar(texto: string) {
  Speech.stop();
  Speech.speak(texto, { language: "es-ES" });
}

export function detenerVoz() {
  Speech.stop();
}
````

## File: src/types/mensaje.ts
````typescript
export type Mensaje = {
  id: string;
  autor: "asistente" | "usuario";
  texto: string;
};
````

## File: AGENTS.md
````markdown
This is an Expo/React Native mobile application. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo, EAS, or React Native API:

1. Read the major version of the `expo` package in `package.json`.
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, fetch https://docs.expo.dev/llms.txt — an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

## Commands

Use `bunx` instead of `npx` if the project uses bun (`bun.lock` present).

```bash
npx expo install <package>  # ALWAYS use instead of npm/yarn/pnpm/bun add — resolves SDK-compatible versions
npx expo start              # start the dev server
npx expo lint               # lint
npx tsc --noEmit            # typecheck
npx expo-doctor             # diagnose dependency and config issues
npx expo install --fix      # fix incompatible package versions
```

Run lint and typecheck before declaring any task done.

## Navigation & Routing

- Use **Expo Router** for all navigation. Routes live in `src/app/` — every file there is a screen, `_layout.tsx` files define navigators. Keep non-route code (components, hooks, utils) outside `src/app/`.
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`.
- Docs: https://docs.expo.dev/router/introduction.md

## Building with EAS

Use EAS to build, sign, and submit the app in the cloud (`eas build`, `eas submit`) and to ship over-the-air updates (`eas update`) — no local Xcode or Android Studio required. Run EAS CLI as `bunx eas-cli <command>` in Bun projects, or `npx eas-cli@latest <command>` otherwise; substitute that for bare `eas` in docs examples.
Docs: https://docs.expo.dev/eas/index.md

## Rules

- If `ios/` and `android/` directories do not exist, they are generated (Continuous Native Generation). Never create or edit them by hand — configure native behavior in `app.json` and config plugins.
- Expo Go only includes its bundled native modules. After adding a library with native code, the app needs a development build: `npx expo run:ios|android` locally, or `eas build --profile development`.
- Prefer recommended Expo modules over third-party libraries, and check your available skills before adding dependencies. Docs: https://docs.expo.dev/versions/latest/index.md
````

## File: LICENSE
````
The MIT License (MIT)

Copyright (c) 2015-present 650 Industries, Inc. (aka Expo)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
````

## File: tsconfig.json
````json
{
  "extends": "expo/tsconfig.base",
  "compilerOptions": {
    "strict": true,
    "paths": {
      "@/*": [
        "./src/*"
      ],
      "@/assets/*": [
        "./assets/*"
      ]
    }
  },
  "include": [
    "**/*.ts",
    "**/*.tsx",
    ".expo/types/**/*.ts",
    "expo-env.d.ts"
  ]
}
````

## File: servidor/servidor.mjs
````javascript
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
````

## File: src/app/_layout.tsx
````typescript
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
````

## File: src/app/asistente.tsx
````typescript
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
````

## File: src/components/Bienvenida.tsx
````typescript
import { View, Text, StyleSheet } from "react-native";
import Logo from "./Logo";
import { COLORES } from "../constants/colores";
import { ESPACIO } from "../constants/espaciado";

export default function Bienvenida() {
  return (
    <View style={styles.contenedor}>
      <Logo />

      <Text style={styles.titulo} accessibilityRole="header">
        Voz en Ruta
      </Text>

      <Text style={styles.descripcion}>Tu voz te lleva a tu destino.</Text>

      <Text style={styles.mensaje}>
        Solicita tu transporte hablando, sin escribir ni buscar botones.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    alignItems: "center",
    gap: ESPACIO.medio,
  },
  titulo: {
    color: COLORES.blanco,
    fontSize: 38,
    fontWeight: "bold",
    marginTop: ESPACIO.medio,
  },
  descripcion: {
    color: COLORES.primario,
    fontSize: 20,
    textAlign: "center",
  },
  mensaje: {
    color: COLORES.textoSecundario,
    fontSize: 16,
    textAlign: "center",
    maxWidth: 300,
  },
});
````

## File: src/constants/colores.ts
````typescript
export const COLORES = {
  fondo: "#0B1628",
  tarjeta: "#14243B",
  borde: "#23395B",
  primario: "#16B9E8",
  secundario: "#A8E9FA",
  blanco: "#FFFFFF",
  textoSecundario: "#B8C7D9",
  peligro: "#E5484D",
};
````

## File: src/hooks/useAsistente.ts
````typescript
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
````

## File: .gitignore
````
# Learn more https://docs.github.com/en/get-started/getting-started-with-git/ignoring-files

# dependencies
node_modules/

# Expo
.expo/
dist/
web-build/
expo-env.d.ts

# Native
.kotlin/
*.orig.*
*.jks
*.p8
*.p12
*.key
*.mobileprovision

# Metro
.metro-health-check*

# debug
npm-debug.*
yarn-debug.*
yarn-error.*

# macOS
.DS_Store
*.pem

# local env files
.env*.local
.env
servidor/.env

# typescript
*.tsbuildinfo

example

# generated native folders
/ios
/android
````

## File: app.json
````json
{
  "expo": {
    "name": "VOZ-EN-RUTA",
    "slug": "VOZ-EN-RUTA",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/images/icon.png",
    "scheme": "vozenruta",
    "userInterfaceStyle": "automatic",
    "ios": {
      "icon": "./assets/expo.icon"
    },
    "android": {
      "adaptiveIcon": {
        "backgroundColor": "#E6F4FE",
        "foregroundImage": "./assets/images/android-icon-foreground.png",
        "backgroundImage": "./assets/images/android-icon-background.png",
        "monochromeImage": "./assets/images/android-icon-monochrome.png"
      },
      "predictiveBackGestureEnabled": false
    },
    "web": {
      "output": "server",
      "favicon": "./assets/images/favicon.png"
    },
    "plugins": [
      "expo-router",
      [
        "expo-splash-screen",
        {
          "backgroundColor": "#208AEF",
          "image": "./assets/images/splash-icon.png",
          "imageWidth": 76
        }
      ],
      "expo-audio"
    ],
    "experiments": {
      "typedRoutes": true,
      "reactCompiler": true
    }
  }
}
````

## File: package.json
````json
{
  "name": "voz-en-ruta",
  "version": "1.0.0",
  "main": "expo-router/entry",
  "dependencies": {
    "@expo/ui": "~58.1.0",
    "@hookform/resolvers": "^7.0.12",
    "expo": "~58.1.1",
    "expo-audio": "~58.0.12",
    "expo-constants": "~58.0.16",
    "expo-device": "~58.0.5",
    "expo-font": "~58.0.12",
    "expo-glass-effect": "~58.0.6",
    "expo-image": "~58.0.19",
    "expo-linking": "~58.0.17",
    "expo-router": "~58.0.34",
    "expo-speech": "~58.0.4",
    "expo-splash-screen": "~58.0.15",
    "expo-status-bar": "~58.0.5",
    "expo-symbols": "~58.0.5",
    "expo-system-ui": "~58.0.7",
    "expo-web-browser": "~58.1.0",
    "react": "19.3.0",
    "react-dom": "19.3.0",
    "react-hook-form": "^7.93.0",
    "react-native": "0.88.1",
    "react-native-gesture-handler": "~3.3.0",
    "react-native-reanimated": "4.7.1",
    "react-native-safe-area-context": "~5.11.1",
    "react-native-screens": "~4.30.1",
    "react-native-web": "~0.21.4",
    "react-native-worklets": "0.13.0",
    "zod": "^4.6.7"
  },
  "devDependencies": {
    "@types/react": "~19.3.0",
    "typescript": "~6.0.3"
  },
  "scripts": {
    "start": "expo start",
    "reset-project": "node ./scripts/reset-project.js",
    "android": "expo start --android",
    "ios": "expo start --ios",
    "web": "expo start --web",
    "lint": "expo lint"
  },
  "private": true
}
````

## File: README.md
````markdown
# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **src/app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **example** directory and create a blank **src/app** directory where you can start developing.

### Other setup steps

- To set up ESLint for linting, run `npx expo lint`, or follow our guide on ["Using ESLint and Prettier"](https://docs.expo.dev/guides/using-eslint/)
- If you'd like to set up unit testing, follow our guide on ["Unit Testing with Jest"](https://docs.expo.dev/develop/unit-testing/)
- Learn more about the TypeScript setup in this template in our guide on ["Using TypeScript"](https://docs.expo.dev/guides/typescript/)

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
````

## File: src/app/index.tsx
````typescript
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
````
