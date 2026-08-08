import React, { useState } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import Login from '../Login'; // Buscamos el archivo Login.js que creamos en la raíz

export default function HomeScreen() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <View style={styles.container}>
      {isAuthenticated ? (
        <View style={styles.homeContainer}>
          <Text style={styles.welcomeText}>¡Bienvenido a la pantalla del Escáner! 🎉</Text>
        </View>
      ) : (
        <Login onLoginSuccess={() => setIsAuthenticated(true)} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  homeContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  welcomeText: { color: '#fff', fontSize: 20, fontWeight: 'bold' }
});
