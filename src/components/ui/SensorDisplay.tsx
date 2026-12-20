import {useState, useEffect} from 'react';

import { Text, View, StyleSheet } from 'react-native';
import { Accelerometer, Gyroscope, Magnetometer } from 'expo-sensors';

const SensorDisplay = ({ sensorType, interval = 100 }) => {
  const [data, setData] = useState({ x: 0, y: 0, z: 0 });
  const [subscription, setSubscription] = useState(null);

  const _subscribe = () => {
    // Función para suscribirse a un sensor específico
    const sensorHandlers = {
      accelerometer: Accelerometer,
      gyroscope: Gyroscope,
      magnetometer: Magnetometer,
    };
    const Sensor = sensorHandlers[sensorType];

    if (Sensor) {
      Sensor.setUpdateInterval(interval);
      setSubscription(Sensor.addListener(result => {
        setData(result);
      }));
    } else {
      console.warn('Tipo de sensor no válido:', sensorType);
    }
  };

  const _unsubscribe = () => {
    subscription && subscription.remove();
    setSubscription(null);
  };

  useEffect(() => {
    _subscribe();
    return () => _unsubscribe();
  }, [sensorType, interval]); // Re-suscribir si cambia el tipo de sensor o el intervalo

  return (
    <View style={styles.sensorContainer}>
      <Text style={styles.sensorTitle}>{sensorType.toUpperCase()}</Text>
      <Text>x: {data.x.toFixed(2)}</Text>
      <Text>y: {data.y.toFixed(2)}</Text>
      <Text>z: {data.z.toFixed(2)}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  sensorContainer: {
    marginBottom: 20,
    padding: 15,
    borderRadius: 8,
    backgroundColor: '#f0f0f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
  },
  sensorTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
});

export default SensorDisplay;

