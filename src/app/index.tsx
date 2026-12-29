import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MaxContentWidth } from '@/constants/theme';

const TOOLS = [
  {
    href: '/rieles' as const,
    icon: '▤',
    title: 'Rieles y soportes L',
    description: 'Posiciones y distribución geométrica preliminar.',
  },
  {
    href: '/inclinometro' as const,
    icon: '∠',
    title: 'Inclinómetro',
    description: 'Medir inclinación usando el sensor del teléfono.',
  },
  {
    href: '/configuracion' as const,
    icon: '⚙',
    title: 'Preparación de equipos',
    description: 'Ficha y verificaciones previas a la puesta en marcha.',
  },
];

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.content}>
          <ThemedText type="subtitle">SolarTerreno</ThemedText>
          <ThemedText themeColor="textSecondary">
            Herramientas de campo para instalaciones fotovoltaicas.
          </ThemedText>
          <ThemedText type="smallBold" style={styles.heading}>
            Accesos rápidos
          </ThemedText>
          {TOOLS.map((tool) => (
            <Link key={tool.href} href={tool.href} asChild>
              <Pressable style={styles.card} accessibilityRole="button">
                <View style={styles.cardContent}>
                <ThemedText type="subtitle">{tool.icon}</ThemedText>
                <View style={styles.cardText}>
                  <ThemedText type="smallBold">{tool.title}</ThemedText>
                  <ThemedText themeColor="textSecondary">{tool.description}</ThemedText>
                </View>
                  <ThemedText>›</ThemedText>
                </View>
              </Pressable>
            </Link>
          ))}
          <ThemedText themeColor="textSecondary" type="small" style={styles.footer}>
            Versión piloto. Los cálculos geométricos no sustituyen los manuales
            ni la revisión estructural del sistema de montaje.
          </ThemedText>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    padding: 24,
    gap: 12,
  },
  heading: { marginTop: 18, marginBottom: 2 },
  card: {
    borderWidth: 1,
    borderColor: '#8394A7',
    borderRadius: 14,
    padding: 16,
    minHeight: 90,
  },
  cardContent: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  cardText: { flex: 1, gap: 4 },
  footer: { marginTop: 20 },
});
