import { useState } from 'react';
import { Text, TextInput, TouchableOpacity, ScrollView, Alert, StyleSheet } from 'react-native';

export default function SignupScreen({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');

  const signup = () => {
    if (!name || !email || !password || !confirm) {
      Alert.alert('SafeAlert', 'Please fill all fields');
      return;
    }
    if (password !== confirm) {
      Alert.alert('SafeAlert', 'Passwords do not match');
      return;
    }
    navigation.navigate('Home');
  };

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <Text style={styles.title}>SafeAlert</Text>

      <TextInput style={styles.input} placeholder="Full Name" value={name}
        onChangeText={setName} />
      <TextInput style={styles.input} placeholder="Email" value={email}
        onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
      <TextInput style={styles.input} placeholder="Password" value={password}
        onChangeText={setPassword} secureTextEntry />
      <TextInput style={styles.input} placeholder="Confirm password" value={confirm}
        onChangeText={setConfirm} secureTextEntry />

      <TouchableOpacity style={styles.button} onPress={signup}>
        <Text style={styles.buttonText}>Sign Up</Text>
      </TouchableOpacity>

      <Text style={styles.link} onPress={() => navigation.navigate('Login')}>
        Have an account? Login
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flexGrow: 1, justifyContent: 'center', padding: 24, backgroundColor: '#fff' },
  title: { fontSize: 32, fontWeight: 'bold', textAlign: 'center', marginBottom: 32 },
  input: { backgroundColor: '#F1EFE8', padding: 14, borderRadius: 8, marginBottom: 14 },
  button: { backgroundColor: '#1976D2', padding: 14, borderRadius: 8, marginTop: 8 },
  buttonText: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },
  link: { color: '#1976D2', textAlign: 'center', marginTop: 20 },
});