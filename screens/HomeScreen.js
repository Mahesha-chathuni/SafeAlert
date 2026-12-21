import { useState } from 'react';
import { Text, View, TouchableOpacity, ScrollView, Switch, ActivityIndicator, Alert, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation }) {
  const [shareLocation, setShareLocation] = useState(false);
  const [sending, setSending] = useState(false);

  const show = (title, message) => Alert.alert(title, message);

  const sendSOS = () => {
    setSending(true);
    setTimeout(() => {
      setSending(false);
      show('SOS (Demo)', shareLocation ? 'SOS with location (demo only)' : 'SOS without location (demo only)');
    }, 2000);
  };

  const Button = ({ title, color, onPress }) => (
    <TouchableOpacity style={[styles.button, { backgroundColor: color }]} onPress={onPress}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <Text style={styles.title}>SafeAlert</Text>
      <Text style={styles.subtitle}>Disaster Management App</Text>

      <Button title="Emergency Alerts" color="#F57C00"
        onPress={() => show('Alerts', 'Flood - Kalutara\nLandslide - Badulla\nCyclone - Trincomalee')} />
      <Button title="Report a Disaster" color="#1976D2"
        onPress={() => show('Report', 'Disaster report form (coming soon)')} />
      <Button title="Safe Shelters" color="#388E3C"
        onPress={() => show('Shelters', 'Colombo Town Hall\nGalle Road School')} />
      <Button title="Emergency Contacts" color="#00796B"
        onPress={() => show('Contacts', 'Disaster Centre: 117\nPolice: 119\nAmbulance: 1990')} />

      <View style={styles.row}>
        <Text>Share my location</Text>
        <Switch value={shareLocation} onValueChange={setShareLocation} />
      </View>

      <Button title="SOS - Emergency Help" color="#D32F2F" onPress={sendSOS} />
      {sending && <ActivityIndicator size="large" color="#D32F2F" />}

      <Button title="Logout" color="#757575" onPress={() => navigation.navigate('Login')} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { padding: 24, backgroundColor: '#fff', flexGrow: 1 },
  title: { fontSize: 32, fontWeight: 'bold', textAlign: 'center' },
  subtitle: { textAlign: 'center', marginBottom: 24 },
  button: { padding: 16, borderRadius: 8, marginBottom: 12 },
  buttonText: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
});