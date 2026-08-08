import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Login from '../Login';
import Scanner from '../Scanner';

export default function HomeScreen() {
 const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <View style={styles.container}>
      {isAuthenticated ? (
        <Scanner onLogout={() => setIsAuthenticated(false)} />
      ) : (
        <Login onLoginSuccess={() => setIsAuthenticated(true)} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' }
});
