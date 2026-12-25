import { DeviceMotion } from 'expo-sensors';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';

const UPDATE_INTERVAL_MS = 200;
const WINDOW_SIZE = 5;

export default function AngleDisplay() {
  const [angle, setAngle] = useState<number | null>(null);

  useEffect(() => {
    // Cada suscripción conserva su propio historial entre lecturas.
    const readings: number[] = [];
    DeviceMotion.setUpdateInterval(UPDATE_INTERVAL_MS);

    const subscription = DeviceMotion.addListener(({ accelerationIncludingGravity }) => {
      const { x, y, z } = accelerationIncludingGravity;
      const newAngle = calculateInclination(x, y, z);

      // Una muestra inválida sesgaría el promedio si la contáramos como 0°.
      if (newAngle === null) return;

      readings.push(newAngle);
      if (readings.length > WINDOW_SIZE) {
        readings.shift();
      }

      // Al iniciar, dividimos solo por la cantidad de muestras disponibles.
      const sum = readings.reduce((total, reading) => total + reading, 0);
      setAngle(sum / readings.length);
    });

    return () => subscription.remove();
  }, []);

  return (
    <View style={styles.container}>
      <ThemedText themeColor="textSecondary">Inclinación del paño</ThemedText>
      <ThemedText type={angle === null ? 'default' : 'title'} style={styles.value}>
        {angle === null ? 'Esperando lectura…' : `${angle.toFixed(1)}°`}
      </ThemedText>
    </View>
  );
}

function calculateInclination(x: number, y: number, z: number): number | null {
  if (![x, y, z].every(Number.isFinite)) return null;

  // Al girar el teléfono sobre el paño cambian x e y, pero su magnitud se conserva.
  const parallel = Math.hypot(x, y);
  const perpendicular = Math.abs(z);
  if (parallel === 0 && perpendicular === 0) return null;

  const radians = Math.atan2(parallel, perpendicular);
  return radians * (180 / Math.PI);
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  value: {
    fontVariant: ['tabular-nums'],
  },
});
