import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Presiona el botón para recibir un elogio</Text>
      <Button
        title="Presiona"
        onPress={() => Alert.alert('¡Hola guapo!', 'BZZ is free')}
      />
    </View>
  );
}