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
