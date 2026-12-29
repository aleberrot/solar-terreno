import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { calculateRailLayout } from '@/features/rails/railLayout';
import { useTheme } from '@/hooks/use-theme';
import { useColorScheme } from 'react-native';

type Orientation = 'vertical' | 'horizontal';

function positiveNumber(value: string): number {
  return Number(value.replace(',', '.'));
}

export default function RielesScreen() {
  const theme = useTheme();
  const dark = useColorScheme() === 'dark';
  const border = dark ? '#667085' : '#8D959F';
  const selected = dark ? '#244968' : '#DCEEFF';
  const warningBackground = dark ? '#463716' : '#FFF0CC';
  const warningText = dark ? '#FFE7A3' : '#513B00';
  const [length, setLength] = useState('14.1');
  const [segments, setSegments] = useState('3');
  const [panels, setPanels] = useState('5');
  const [orientation, setOrientation] = useState<Orientation>('vertical');
  const [feet, setFeet] = useState('9');
  const [offsetCm, setOffsetCm] = useState('40');

  const inputValid = Number.isInteger(Number(panels)) && Number(panels) > 0;
  const result = useMemo(
    () => calculateRailLayout({
      lengthM: positiveNumber(length),
      segments: Number(segments),
      feet: Number(feet),
      endOffsetM: positiveNumber(offsetCm) / 100,
    }),
    [length, segments, feet, offsetCm],
  );

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <ThemedText type="subtitle">Distribución de rieles</ThemedText>
          <ThemedText themeColor="textSecondary">
            Boceto geométrico para soportes en L. No determina anclajes seguros,
            resistencia del techo ni separación admisible.
          </ThemedText>

          <View style={styles.form}>
            <Field label="Longitud total del riel (m)" value={length} onChange={setLength} />
            <Field label="Cantidad de tramos unidos" value={segments} onChange={setSegments} />
            <Field label="Cantidad de paneles" value={panels} onChange={setPanels} />
            <Field label="Cantidad total de patas L" value={feet} onChange={setFeet} />
            <Field label="Retiro de cada extremo (cm)" value={offsetCm} onChange={setOffsetCm} />
            <ThemedText type="smallBold">Orientación de paneles</ThemedText>
            <View style={styles.choices}>
              {(['vertical', 'horizontal'] as const).map((item) => (
                <Pressable
                  accessibilityRole="radio"
                  accessibilityState={{ selected: orientation === item }}
                  key={item}
                  onPress={() => setOrientation(item)}
                  style={[styles.choice, {
                    borderColor: orientation === item ? '#4E9EEC' : border,
                    backgroundColor: orientation === item ? selected : theme.backgroundElement,
                  }]}
                >
                  <ThemedText type="smallBold">
                    {item === 'vertical' ? 'Vertical' : 'Horizontal'}
                  </ThemedText>
                </Pressable>
              ))}
            </View>
          </View>

          {!result || !inputValid ? (
            <ThemedText>Revisa las cantidades y distancias ingresadas.</ThemedText>
          ) : (
            <View style={[styles.result, { borderColor: border, backgroundColor: theme.backgroundElement }]}>
              <ThemedText type="smallBold">Distribución uniforme ilustrativa</ThemedText>
              <ThemedText>
                {panels} paneles · orientación {orientation} · {segments} tramos
              </ThemedText>
              <ThemedText>
                Separación geométrica: {(result.intervalM * 100).toFixed(1)} cm
                entre centros consecutivos.
              </ThemedText>
              {result.feetPerSegment.map((count, index) => (
                <ThemedText key={index}>
                  Tramo {index + 1}: {count} pata{count === 1 ? '' : 's'}
                </ThemedText>
              ))}
              <ThemedText type="smallBold">Posiciones desde el extremo izquierdo</ThemedText>
              <View style={styles.positions}>
                {result.positions.map((foot) => (
                  <View key={foot.index} style={[styles.position, { backgroundColor: selected }]}>
                    <ThemedText type="small">
                      L{foot.index}: {foot.positionM.toFixed(2)} m
                    </ThemedText>
                  </View>
                ))}
              </View>
            </View>
          )}

          <View style={[styles.warning, { backgroundColor: warningBackground }]}>
            <ThemedText type="smallBold" style={{ color: warningText }}>Antes de perforar el techo</ThemedText>
            <ThemedText style={{ color: warningText }}>
              Estas posiciones NO son una recomendación de montaje. Confirma con
              el manual de rieles y fijaciones, luces máximas, cargas de
              viento/nieve, zonas de unión, estructura portante, sellado y
              restricciones de fijación de los módulos. Los soportes deben
              coincidir con elementos estructurales aprobados.
            </ThemedText>
            <ThemedText type="small" style={{ color: warningText }}>
              La cantidad y orientación de paneles solo se registran por ahora:
              faltan sus dimensiones y los requisitos del fabricante para
              comprobar cobertura y posiciones.
            </ThemedText>
          </View>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

type FieldProps = { label: string; value: string; onChange: (value: string) => void };
function Field({ label, value, onChange }: FieldProps) {
  const theme = useTheme();
  const dark = useColorScheme() === 'dark';
  return (
    <View style={styles.field}>
      <ThemedText type="smallBold">{label}</ThemedText>
      <TextInput
        accessibilityLabel={label}
        keyboardType="decimal-pad"
        onChangeText={onChange}
        placeholderTextColor={theme.textSecondary}
        selectionColor={dark ? '#70B6FF' : '#2377C7'}
        style={[styles.input, {
          color: theme.text,
          backgroundColor: theme.backgroundElement,
          borderColor: dark ? '#667085' : '#8D959F',
        }]}
        value={value}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20, gap: 18, paddingBottom: 48 },
  form: { gap: 12 },
  field: { gap: 6 },
  input: {
    borderColor: '#8D959F', borderWidth: 1, borderRadius: 10,
    padding: 12, fontSize: 16, color: '#20252B', backgroundColor: '#FFF',
  },
  choices: { flexDirection: 'row', gap: 8 },
  choice: { borderWidth: 1, borderColor: '#8D959F', padding: 12, borderRadius: 8 },
  result: { gap: 10, borderWidth: 1, borderColor: '#8D959F', borderRadius: 12, padding: 14 },
  positions: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  position: { padding: 8, backgroundColor: '#DCEEFF', borderRadius: 6 },
  warning: { backgroundColor: '#FFF0CC', padding: 14, borderRadius: 10, gap: 8 },
});
