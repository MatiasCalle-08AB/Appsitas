import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Mi agenda</Text>
      <Text>Nombre: Matías Calle</Text>
      <Button title="Clases"
        onPress={() => Alert.alert('Aquí encontrarás tus clases.')} />
      <Button title="Actividades"
        onPress={() => Alert.alert('Aquí verás las tareas asignadas por tus docentes.')} />
      <Button title="Recordatorios"
        onPress={() => Alert.alert('Aquí encontrarás tus recordatorios.')} />
    </View>
  );
}