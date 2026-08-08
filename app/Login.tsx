import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { supabase } from './supabase';

interface LoginProps {
  onLoginSuccess: () => void;
}

export default function Login({ onLoginSuccess }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleEmailLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Por favor rellena todos los campos');
      return;
    }
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);

    if (error) {
      Alert.alert('Error de acceso', error.message);
    } else {
      onLoginSuccess();
    }
  };

  const handleGoogleLogin = () => {
    Alert.alert('OAuth Google', 'Iniciando pasarela de autenticación segura con Google...');
  };

  const handleAppleLogin = () => {
    Alert.alert('OAuth Apple', 'Iniciando pasarela de autenticación segura con Apple...');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>🌿 PlantAI</Text>
      <Text style={styles.subtitle}>Escáner inteligente de plantas</Text>

      <TextInput 
        style={styles.input} 
        placeholder="Correo electrónico" 
        placeholderTextColor="#aaa"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <TextInput 
        style={styles.input} 
        placeholder="Contraseña" 
        placeholderTextColor="#aaa"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        autoCapitalize="none"
      />

      <TouchableOpacity style={styles.button} onPress={handleEmailLogin} disabled={loading}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Iniciar Sesión</Text>}
      </TouchableOpacity>

      <View style={styles.dividerContainer}>
        <View style={styles.line} />
        <Text style={styles.dividerText}>o continuar con</Text>
        <View style={styles.line} />
      </View>

      <TouchableOpacity style={[styles.oauthButton, styles.googleButton]} onPress={handleGoogleLogin}>
        <Text style={styles.oauthButtonText}>Continuar con Google</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.oauthButton, styles.appleButton]} onPress={handleAppleLogin}>
        <Text style={[styles.oauthButtonText, styles.appleButtonText]}>Continuar con Apple</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', justifyContent: 'center', padding: 24 },
  logo: { fontSize: 36, fontWeight: 'bold', color: '#4CAF50', textAlign: 'center', marginBottom: 8 },
  subtitle: { fontSize: 16, color: '#888', textAlign: 'center', marginBottom: 40 },
  input: { backgroundColor: '#1E1E1E', color: '#fff', padding: 16, borderRadius: 12, marginBottom: 16, fontSize: 16 },
  button: { backgroundColor: '#4CAF50', padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 8 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  dividerContainer: { flexDirection: 'row', alignItems: 'center', marginVertical: 32 },
  line: { flex: 1, height: 1, backgroundColor: '#333' },
  dividerText: { color: '#666', paddingHorizontal: 16, fontSize: 14 },
  oauthButton: { padding: 16, borderRadius: 12, alignItems: 'center', marginBottom: 12, borderWidth: 1 },
  googleButton: { backgroundColor: '#fff', borderColor: '#fff' },
  appleButton: { backgroundColor: '#000', borderColor: '#333' },
  oauthButtonText: { fontSize: 16, fontWeight: '600', color: '#000' },
  appleButtonText: { color: '#fff' }
});
