import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import AngleDisplay from '@/components/ui/AngleDisplay';

export default function InclinometroScreen() {
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.content}>
        <ThemedText type="subtitle">Inclinómetro</ThemedText>
        <AngleDisplay />
        <ThemedText themeColor="textSecondary" style={styles.help}>
          Apoya el teléfono en el plano, evita el desnivel causado por la cámara
          y espera a que la lectura se estabilice. Verifica con una referencia
          conocida: esta herramienta aún no está calibrada para certificación.
        </ThemedText>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, padding: 24, gap: 16 },
  help: { textAlign: 'center' },
});
