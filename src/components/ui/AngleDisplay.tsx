import { DeviceMotion } from 'expo-sensors';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Linking, Platform, Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { useTheme } from '@/hooks/use-theme';

const UPDATE_INTERVAL_MS = 200;
const WINDOW_SIZE = 5;

type SensorState = 'idle' | 'starting' | 'running' | 'denied' | 'unavailable' | 'error';

export default function AngleDisplay() {
  const theme = useTheme();
  const [angle, setAngle] = useState<number | null>(null);
  const [sensorState, setSensorState] = useState<SensorState>('idle');
  const [message, setMessage] = useState('Presiona Iniciar medición para activar el sensor.');
  const subscriptionRef = useRef<ReturnType<typeof DeviceMotion.addListener> | null>(null);
  const readingsRef = useRef<number[]>([]);
  const startingRef = useRef(false);
  const mountedRef = useRef(true);

  const stop = useCallback(() => {
    subscriptionRef.current?.remove();
    subscriptionRef.current = null;
    readingsRef.current = [];
    startingRef.current = false;
    setSensorState('idle');
    setAngle(null);
    setMessage('Medición detenida.');
  }, []);

  useEffect(() => {
    // El sensor se libera al abandonar la herramienta para ahorrar batería.
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      subscriptionRef.current?.remove();
      subscriptionRef.current = null;
    };
  }, []);

  const start = useCallback(async () => {
    if (startingRef.current || subscriptionRef.current) return;
    startingRef.current = true;
    setSensorState('starting');
    setMessage('Comprobando sensor y permisos…');

    try {
      // La solicitud proviene de este botón: requisito para Safari móvil.
      const permission = await DeviceMotion.requestPermissionsAsync();
      if (!mountedRef.current) return;
      if (!permission.granted) {
        setSensorState('denied');
        setMessage(
          permission.canAskAgain
            ? 'El acceso al movimiento no fue autorizado. Puedes volver a intentarlo.'
            : 'El sistema no permite volver a solicitar el acceso. Revisa los ajustes del dispositivo.',
        );
        return;
      }

      const available = await DeviceMotion.isAvailableAsync();
      if (!mountedRef.current) return;
      if (!available) {
        setSensorState('unavailable');
        setMessage('El sensor no está disponible en este dispositivo o navegador.');
        return;
      }

      DeviceMotion.setUpdateInterval(UPDATE_INTERVAL_MS);
      readingsRef.current = [];
      subscriptionRef.current = DeviceMotion.addListener((measurement) => {
        const gravity = measurement?.accelerationIncludingGravity;
        if (!gravity) {
          setMessage('Esperando datos de gravedad…');
          return;
        }

        const next = calculateInclination(gravity.x, gravity.y, gravity.z);
        if (next === null) return;

        const readings = readingsRef.current;
        readings.push(next);
        if (readings.length > WINDOW_SIZE) readings.shift();
        setAngle(readings.reduce((total, value) => total + value, 0) / readings.length);
        setSensorState('running');
        setMessage('Medición activa');
      });
      setMessage('Esperando primera lectura…');
    } catch {
      if (mountedRef.current) {
        setSensorState('error');
        setMessage('No se pudo iniciar el sensor. Revisa los permisos e inténtalo de nuevo.');
      }
    } finally {
      startingRef.current = false;
    }
  }, []);

  const running = sensorState === 'running' || Boolean(subscriptionRef.current);

  return (
    <View style={styles.container}>
      <ThemedText themeColor="textSecondary">Inclinación del paño</ThemedText>
      <ThemedText type={angle === null ? 'default' : 'title'} style={styles.value}>
        {angle === null ? '—' : `${angle.toFixed(1)}°`}
      </ThemedText>
      <ThemedText themeColor="textSecondary" type="small" style={styles.status}>
        {message}
      </ThemedText>
      <Pressable
        accessibilityRole="button"
        disabled={sensorState === 'starting'}
        onPress={running ? stop : () => void start()}
        style={[styles.button, { backgroundColor: theme.backgroundElement, borderColor: theme.text }]}
      >
        <ThemedText type="smallBold">
          {running ? 'Detener medición' : sensorState === 'starting' ? 'Iniciando…' : 'Iniciar medición'}
        </ThemedText>
      </Pressable>
      {sensorState === 'denied' && Platform.OS !== 'web' && (
        <Pressable
          accessibilityRole="button"
          onPress={() => void Linking.openSettings()}
          style={[styles.button, { borderColor: theme.textSecondary }]}
        >
          <ThemedText>Ver ajustes de permisos</ThemedText>
        </Pressable>
      )}
      {sensorState === 'denied' && Platform.OS === 'web' && (
        <ThemedText themeColor="textSecondary" type="small" style={styles.status}>
          En Safari revisa Ajustes → Safari → Acceso a movimiento y orientación.
          Utiliza una conexión HTTPS.
        </ThemedText>
      )}
    </View>
  );
}

export function calculateInclination(x: number, y: number, z: number): number | null {
  if (![x, y, z].every(Number.isFinite)) return null;
  const parallel = Math.hypot(x, y);
  const perpendicular = Math.abs(z);
  if (parallel === 0 && perpendicular === 0) return null;
  return (Math.atan2(parallel, perpendicular) * 180) / Math.PI;
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 },
  value: { fontVariant: ['tabular-nums'] },
  status: { textAlign: 'center' },
  button: {
    minHeight: 48, borderWidth: 1, borderRadius: 12,
    paddingHorizontal: 18, paddingVertical: 12, justifyContent: 'center',
    alignItems: 'center',
  },
});
