import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// Simple Home / Instructions screen
export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.page}>
      {/* gradient-like background using two stacked colors for a soft look */}
      <View style={styles.gradientTop} />
      <View style={styles.gradientBottom} />

      <View style={styles.headerRow}>
        <Text style={styles.title}>Wavelength - Offline</Text>
      </View>


      <View style={styles.card}>
        <Text style={styles.cardTitle}>Bienvenido</Text>
        <Text style={styles.cardText}>
          Uno ve la posición secreta
y tira la mejor pista que puede.

El otro no tiene que adivinar perfecto,
tiene que estar en sintonía.

Acá no gana el más preciso,
gana el que mejor entiende al otro.
        </Text>

        <TouchableOpacity style={styles.button} onPress={() => router.push('/juego')}>
          <Text style={styles.buttonText}>Comenzar Juego</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#eef2ff', alignItems: 'center', justifyContent: 'flex-start' },
  gradientTop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '45%',
    backgroundColor: '#CDB4FF',
  },
  gradientBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '55%',
    backgroundColor: '#A8E6FF',
  },
  headerRow: { marginTop: 60, alignItems: 'center' },
  title: { fontSize: 28, fontWeight: '800', color: '#2b2b2b' },
  statsRow: { width: '90%', marginTop: 18, flexDirection: 'row', justifyContent: 'space-between' },
  stat: { color: '#333', fontWeight: '600' },
  card: {
    width: '90%',
    backgroundColor: '#fff',
    padding: 20,
    marginTop: 30,
    borderRadius: 14,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  cardTitle: { fontSize: 20, fontWeight: '700', marginBottom: 8 },
  cardText: { color: '#333', marginBottom: 18 },
  button: {
    backgroundColor: '#6b46ff',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontWeight: '700' },
});
