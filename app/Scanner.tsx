import React, { useState, useRef } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { supabase } from './supabase';

interface ScannerProps {
  onLogout: () => void;
}

export default function Scanner({ onLogout }: ScannerProps) {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const cameraRef = useRef<any>(null);

  if (!permission) {
    return <View style={styles.container}><ActivityIndicator size="large" color="#4CAF50" /></View>;
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>Necesitamos tu permiso para abrir la cámara 🌿</Text>
        <TouchableOpacity style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>Conceder Permiso</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handleScan = async () => {
    setScanning(true);
    setResult(null);

    // Simulación de 2.5 segundos de la IA procesando en el celular
    await new Promise((resolve) => setTimeout(resolve, 2500));

    const plantName = 'Monstera Deliciosa (Costilla de Adán)';
    const confidence = 0.94;

    setResult(`🌱 ${plantName}\n🎯 Confianza: ${(confidence * 100).toFixed(0)}%`);
    setScanning(false);

    // Guardado automático en la base de datos de Supabase
    try {
      const { error } = await supabase
        .from('scans')
        .insert([{ plant_name: plantName, confidence: confidence }]);
      
      if (error) console.log('Error Supabase:', error.message);
    } catch (e) {
      console.log('Error de red:', e);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Analizador Local</Text>
        <TouchableOpacity style={styles.logoutButton} onPress={onLogout}>
          <Text style={styles.logoutText}>Salir</Text>
        </TouchableOpacity>
      </View>

      <CameraView style={styles.camera} ref={cameraRef}>
        <View style={styles.overlay}>
          <View style={styles.scanFrame} />
        </View>
      </CameraView>

      <View style={styles.bottomSection}>
        {scanning ? (
          <View style={styles.loadingBox}>
            <ActivityIndicator size="large" color="#4CAF50" />
            <Text style={styles.scanningText}>Procesando imagen localmente...</Text>
          </View>
        ) : result ? (
          <View style={styles.resultBox}>
            <Text style={styles.resultText}>{result}</Text>
            <Text style={styles.infoText}>Estado: Saludable • Riego: Cada 7 días</Text>
          </View>
        ) : (
          <Text style={styles.hintText}>Apunta a una planta y presiona el botón</Text>
        )}

        <TouchableOpacity 
          style={[styles.scanButton, scanning && styles.disabledButton]} 
          onPress={handleScan}
          disabled={scanning}
        >
          <Text style={styles.scanButtonText}>{scanning ? 'Analizando...' : 'ESCANEAR PLANTA'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 60, paddingBottom: 20, backgroundColor: '#1E1E1E' },
  title: { fontSize: 20, fontWeight: 'bold', color: '#fff' },
  logoutButton: { padding: 8, borderRadius: 8, backgroundColor: '#333' },
  logoutText: { color: '#FF5252', fontWeight: 'bold' },
  camera: { flex: 1 },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center', alignItems: 'center' },
  scanFrame: { width: 250, height: 250, borderWidth: 2, borderColor: '#4CAF50', borderRadius: 16 },
  bottomSection: { padding: 24, backgroundColor: '#1E1E1E', borderTopLeftRadius: 24, borderTopRightRadius: 24 },
  hintText: { color: '#aaa', textAlign: 'center', marginBottom: 20, fontSize: 14 },
  loadingBox: { alignItems: 'center', marginBottom: 20 },
  scanningText: { color: '#4CAF50', marginTop: 10, fontWeight: '600' },
  resultBox: { backgroundColor: '#252525', padding: 16, borderRadius: 12, marginBottom: 20, borderWidth: 1, borderColor: '#4CAF50' },
  resultText: { color: '#fff', fontSize: 16, fontWeight: 'bold', textAlign: 'center' },
  infoText: { color: '#888', fontSize: 12, textAlign: 'center', marginTop: 8 },
  scanButton: { backgroundColor: '#4CAF50', padding: 18, borderRadius: 14, alignItems: 'center' },
  disabledButton: { backgroundColor: '#2E5A31' },
  scanButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  text: { color: '#fff', textAlign: 'center', marginBottom: 20, fontSize: 16 },
  button: { backgroundColor: '#4CAF50', padding: 12, borderRadius: 8, alignSelf: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold' }
});
