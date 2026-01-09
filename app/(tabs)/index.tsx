import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// Home / Instructions screen for the Wavelength-inspired game
export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.page}>
      {/* gradient-like background using two stacked colors for a soft look */}
      <View style={styles.gradientTop} />
      <View style={styles.gradientBottom} />

      <View style={styles.headerRow}>
        <Text style={styles.title}>Wavelength</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>¡Bienvenido!</Text>
        <Text style={styles.cardText}>
               Uno ve la posición secreta{'\n'}
            y tira la mejor pista que puede.{'\n\n'}
            El otro no tiene que adivinar perfecto,{'\n'}
            tiene que estar en sintonía.{'\n\n'}
            Acá no gana el más preciso,{'\n'}
            gana el que mejor entiende al otro.
        </Text>

        <TouchableOpacity style={styles.button} onPress={() => router.push('/(tabs)/juego')}>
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
    backgroundColor: '#F5F4FA',
  },
  gradientBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '55%',
    backgroundColor: '#F5F4FA',
  },
  headerRow: { marginTop: 200, alignItems: 'center' },
  title: { fontSize: 40, fontWeight: '800', color: '#7B8AFF' },
  statsRow: { width: '90%', marginTop: 24, flexDirection: 'row', justifyContent: 'space-between' },
  stat: { color: '#7B8AFF', fontWeight: '600', fontSize: 16 },
  card: {
    width: '90%',
    backgroundColor: '#fff',
    padding: 28,
    marginTop: 40,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  cardTitle: { fontSize: 24, fontWeight: '700', marginBottom: 12, color: '#7B8AFF', textAlign: 'center' },
  cardText: { color: '#999', marginBottom: 24, fontSize: 15, lineHeight: 22, textAlign: 'center' },
  button: {
    backgroundColor: '#A8B3FF',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
