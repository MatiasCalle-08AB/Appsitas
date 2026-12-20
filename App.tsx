import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Unidad Educativa Técnico Salesiano</Text>
      <Text>Bienvenidos a nuestra Familia Salesiana</Text>
      <Button title="Oferta académica"
        onPress={() => Alert.alert('Revisar Oferta académica')} />
      <Button title="Horarios"
        onPress={() => Alert.alert('Organizar Horarios')} />
      <Button title="Contacto"
        onPress={() => Alert.alert('Contáctenos =)')} />
    </View>
  );
}