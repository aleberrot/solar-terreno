import { Link } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import AngleDisplay from '@/components/ui/AngleDisplay';
import { MaxContentWidth, Spacing } from '@/constants/theme';

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ThemedText type="subtitle">Solar Terreno</ThemedText>
        <AngleDisplay />
        <Link href="/configuracion" asChild>
          <Pressable style={styles.commissioningButton} accessibilityRole="button">
            <ThemedText>Preparar configuración de equipos →</ThemedText>
          </Pressable>
        </Link>
        <ThemedText themeColor="textSecondary" style={styles.hint}>
          Apoya el teléfono sobre el paño y espera a que la lectura se estabilice.
        </ThemedText>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },
  safeArea: {
    flex: 1,
    width: '100%',
    maxWidth: MaxContentWidth,
    padding: Spacing.four,
    alignItems: 'center',
    gap: Spacing.three,
  },
  commissioningButton: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: '#2377C7',
    borderRadius: 12,
    padding: 12,
    justifyContent: 'center',
  },
  hint: {
    textAlign: 'center',
  },
});
