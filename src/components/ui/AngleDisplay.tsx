import { DeviceMotion } from "expo-sensors";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function AngleDisplay(){
    const [angle, setAngle] = useState<number | null>(null);


    useEffect(() =>{
        DeviceMotion.setUpdateInterval(200);
        // Subscribe to device motion updates
        const subscription = DeviceMotion.addListener(({ accelerationIncludingGravity }) => {
            setAngle(calculateInclination(
                accelerationIncludingGravity.x,
                accelerationIncludingGravity.y,
                accelerationIncludingGravity.z
            ));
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