import { DeviceMotion } from "expo-sensors";
import { useEffect, useRef, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

const WINDOW_SIZE = 5;

export default function AngleDisplay() {
    const [angle, setAngle] = useState<number | null>(null);
    // El historial persiste entre renders. Solo el promedio se muestra en pantalla.
    const angleRef = useRef<number[]>([]);

    useEffect(() => {
        DeviceMotion.setUpdateInterval(200);
        const subscription = DeviceMotion.addListener(({ accelerationIncludingGravity }) => {
            const newAngle = calculateInclination(
                accelerationIncludingGravity.x,
                accelerationIncludingGravity.y,
                accelerationIncludingGravity.z
            );
            // Una muestra inválida sesgaría el promedio si la contáramos como 0°.
            if (newAngle === null) return;

            const readings = angleRef.current;
            readings.push(newAngle);
            if (readings.length > WINDOW_SIZE) {
                readings.shift();
            }

            // Al iniciar, dividimos solo por la cantidad de muestras disponibles.
            const sum = readings.reduce((total, reading) => total + reading, 0);
            setAngle(sum / readings.length);
        });

        return () => {
            subscription.remove();
        };
    }, []);

    return (
        <View style={styles.container}>
            <Text style={styles.text}>
                {angle === null ? "Esperando lectura..." : `Inclinación: ${angle.toFixed(1)}°`}
            </Text>
        </View>
    )

}

function calculateInclination(x: number, y: number, z: number): number | null{
    
    if (![x,y,z].every(Number.isFinite)){
        return null; // Invalid input
    }
    const parallel = Math.hypot(x, y);
    const perpendicular = Math.abs(z);

    if (parallel === 0 && perpendicular === 0) {
        return null; // No inclination can be calculated
    }

    const radians = Math.atan2(parallel, perpendicular);
    return radians * (180 / Math.PI); // Convert to degrees
    
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    text: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
});
