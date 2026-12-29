import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useTheme } from '@/hooks/use-theme';
import { useColorScheme } from 'react-native';

// Esta ficha prepara una puesta en marcha: no se conecta ni escribe en equipos.
const CHECKS = [
  { id: 'permission', label: 'Tengo autorización del propietario o responsable.' },
  { id: 'model', label: 'Verifiqué modelo, versión y manual del fabricante.' },
  { id: 'site', label: 'Tengo los parámetros aprobados para esta instalación.' },
  { id: 'safety', label: 'El técnico habilitado revisó las condiciones de seguridad.' },
] as const;

type CheckId = (typeof CHECKS)[number]['id'];

export default function ConfiguracionScreen() {
  const theme = useTheme();
  const dark = useColorScheme() === 'dark';
  const borderColor = dark ? '#667085' : '#8D959F';
  const activeBackground = dark ? '#244968' : '#DCEEFF';
  const [siteName, setSiteName] = useState('');
  const [deviceModel, setDeviceModel] = useState('');
  const [checks, setChecks] = useState<CheckId[]>([]);

  const completed = checks.length;
  const hasIdentification = siteName.trim().length > 0 && deviceModel.trim().length > 0;
  const readyForReview = hasIdentification && completed === CHECKS.length;

  function toggleCheck(id: CheckId) {
    setChecks((previous) =>
      previous.includes(id) ? previous.filter((item) => item !== id) : [...previous, id],
    );
  }

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <ThemedText type="subtitle">Preparación de equipos</ThemedText>
          <ThemedText themeColor="textSecondary">
            Registra la información antes de configurar un inversor. Esta pantalla
            no cambia parámetros ni se conecta con el equipo.
          </ThemedText>

          <View style={styles.section}>
            <ThemedText type="smallBold">Nombre de la instalación</ThemedText>
            <TextInput
              accessibilityLabel="Nombre de la instalación"
              autoCapitalize="words"
              onChangeText={setSiteName}
              placeholder="Ej.: Casa Los Álamos"
              placeholderTextColor={theme.textSecondary}
              style={[styles.input, {
                color: theme.text, backgroundColor: theme.backgroundElement, borderColor,
              }]}
              value={siteName}
            />
            <ThemedText type="smallBold">Modelo exacto del equipo</ThemedText>
            <TextInput
              accessibilityLabel="Modelo exacto del equipo"
              autoCapitalize="characters"
              onChangeText={setDeviceModel}
              placeholder="Ej.: SUN2000-... (según etiqueta)"
              placeholderTextColor={theme.textSecondary}
              style={[styles.input, {
                color: theme.text, backgroundColor: theme.backgroundElement, borderColor,
              }]}
              value={deviceModel}
            />
          </View>

          <View style={styles.section}>
            <ThemedText type="smallBold">
              Verificaciones previas ({completed}/{CHECKS.length})
            </ThemedText>
            {CHECKS.map((check) => {
              const checked = checks.includes(check.id);
              return (
                <Pressable
                  accessibilityLabel={check.label}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked }}
                  key={check.id}
                  onPress={() => toggleCheck(check.id)}
                  style={[styles.check, {
                    borderColor: checked ? '#4E9EEC' : borderColor,
                    backgroundColor: checked ? activeBackground : theme.backgroundElement,
                  }]}
                >
                  <ThemedText>{checked ? '☑' : '☐'}</ThemedText>
                  <ThemedText style={styles.checkLabel}>{check.label}</ThemedText>
                </Pressable>
              );
            })}
          </View>

          <View style={[styles.summary, { backgroundColor: activeBackground }]}>
            <ThemedText type="smallBold">
              {readyForReview ? 'Ficha lista para revisión' : 'Ficha incompleta'}
            </ThemedText>
            <ThemedText themeColor="textSecondary">
              {readyForReview
                ? 'Información registrada en esta sesión. Falta validación técnica antes de cualquier configuración.'
                : 'Completa la identificación y las verificaciones para preparar la revisión técnica.'}
            </ThemedText>
            <ThemedText themeColor="textSecondary" type="small">
              Prototipo: los datos todavía no se guardan al cerrar la pantalla.
            </ThemedText>
          </View>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1 },
  content: { padding: 24, gap: 22, paddingBottom: 48 },
  section: { gap: 12 },
  input: {
    minHeight: 48,
    borderColor: '#8D959F',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    color: '#20252B',
    backgroundColor: '#FFFFFF',
    fontSize: 16,
  },
  check: {
    minHeight: 54,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderColor: '#8D959F',
    borderWidth: 1,
    borderRadius: 10,
  },
  checkLabel: { flex: 1 },
  summary: { padding: 16, gap: 8, borderRadius: 12, backgroundColor: 'rgba(35,119,199,0.09)' },
});
