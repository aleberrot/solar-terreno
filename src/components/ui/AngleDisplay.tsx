import { DeviceMotion } from 'expo-sensors';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';

const UPDATE_INTERVAL_MS = 200;
const WINDOW_SIZE = 5;

export default function AngleDisplay() {
  const [angle, setAngle] = useState<number | null>(null);
  const [status, setStatus] = useState('Comprobando sensor…');

  useEffect(() => {
    let cancelled = false;
    let subscription: ReturnType<typeof DeviceMotion.addListener> | undefined;
    const readings: number[] = [];

    async function startSensor() {
      try {
        if (!(await DeviceMotion.isAvailableAsync())) {
          if (!cancelled) setStatus('Sensor de movimiento no disponible.');
          return;
        }

        const permission = await DeviceMotion.requestPermissionsAsync();
        if (cancelled) return;
        if (!permission.granted) {
          setStatus('Permiso de movimiento denegado.');
          return;
        }

        DeviceMotion.setUpdateInterval(UPDATE_INTERVAL_MS);
        subscription = DeviceMotion.addListener((measurement) => {
          // Algunos dispositivos entregan eventos iniciales sin vector de gravedad.
          const gravity = measurement?.accelerationIncludingGravity;
          if (!gravity) {
            setStatus('Esperando datos de gravedad…');
            return;
          }

          const newAngle = calculateInclination(gravity.x, gravity.y, gravity.z);
          if (newAngle === null) return;

          readings.push(newAngle);
          if (readings.length > WINDOW_SIZE) readings.shift();
          setAngle(readings.reduce((sum, value) => sum + value, 0) / readings.length);
          setStatus('Lectura en tiempo real');
        });
        if (cancelled) subscription.remove();
      } catch {
        if (!cancelled) setStatus('No fue posible iniciar el sensor.');
      }
    }

    void startSensor();
    return () => {
      cancelled = true;
      subscription?.remove();
    };
  }, []);

  return (
    <View style={styles.container}>
      <ThemedText themeColor="textSecondary">Inclinación del paño</ThemedText>
      <ThemedText type={angle === null ? 'default' : 'title'} style={styles.value}>
        {angle === null ? '—' : `${angle.toFixed(1)}°`}
      </ThemedText>
      <ThemedText themeColor="textSecondary" type="small">{status}</ThemedText>
    </View>
  );
}

export function calculateInclination(x: number, y: number, z: number): number | null {
  if (![x, y, z].every(Number.isFinite)) return null;

  // Rotar el teléfono sobre un plano conserva la magnitud de x/y.
  const parallel = Math.hypot(x, y);
  const perpendicular = Math.abs(z);
  if (parallel === 0 && perpendicular === 0) return null;

  return (Math.atan2(parallel, perpendicular) * 180) / Math.PI;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  value: { fontVariant: ['tabular-nums'] },
});
