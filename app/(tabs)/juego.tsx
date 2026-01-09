import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Semicircle, { calculatePoints } from '../../components/semicircle';
import TARJETAS from '../../src/data/tarjetas';

type Tarjeta = { id: number; izquierda: string; derecha: string };

export default function JuegoScreen() {
  const router = useRouter();

  // Game state as requested
  const [tarjetaActual, setTarjetaActual] = useState<Tarjeta | null>(null);
  const [posicionReal, setPosicionReal] = useState<number>(50);
  const [pista, setPista] = useState<string>('');
  const [mostrarFlecha, setMostrarFlecha] = useState<boolean>(true);
  const [faseDelJuego, setFaseDelJuego] = useState<'inicio'|'pista'|'adivinanza'|'resultado'>('pista');
  const [ronda, setRonda] = useState<number>(1);
  const [puntos, setPuntos] = useState<number>(0);
  const [pistaEnviada, setPistaEnviada] = useState<boolean>(false);
  const [guessValue, setGuessValue] = useState<number>(50);
  const [puntosGanados, setPuntosGanados] = useState<number>(0);

  useEffect(() => {
    nuevaRonda();
  }, []);

  function pickRandomTarjeta() {
    const idx = Math.floor(Math.random() * TARJETAS.length);
    return TARJETAS[idx];
  }

  function nuevaRonda() {
    const t = pickRandomTarjeta();
    setTarjetaActual(t);
    // Limitar el rango para que las zonas amarillas no salgan del semicírculo
    // Las zonas amarillas ocupan aproximadamente 40 grados desde el centro de la flecha
    // En valor 0-100, eso es aproximadamente 22% en cada lado
    // Entonces generamos entre 22 y 78 para tener margen
    const pos = Math.floor(Math.random() * 57) + 22; // Rango: 22..78
    setPosicionReal(pos);
    setPista('');
    setMostrarFlecha(true);
    setFaseDelJuego('pista');
    setPistaEnviada(false);
    setGuessValue(50);
    setPuntosGanados(0);
  }

  function onEnviarPista() {
    if (!pista.trim()) {
      return; // No hacer nada si no hay pista
    }
    // Save the pista; activate adivinanza mode immediately
    setPistaEnviada(true);
    setFaseDelJuego('adivinanza'); // Go directly to guessing mode
    setMostrarFlecha(true); // show arrow at guess position
    setGuessValue(50); // reset to center
  }

  function onGirar() {
    // This function is no longer needed, but keep it for compatibility
    setFaseDelJuego('adivinanza');
    setMostrarFlecha(true);
    setGuessValue(50);
  }

  function onRevelar() {
    const guessNum = Math.round(guessValue);
    const earned = calculatePoints(guessNum, posicionReal);
    setPuntosGanados(earned);
    setPuntos(prev => prev + earned);
    setFaseDelJuego('resultado');
    setMostrarFlecha(true); // reveal arrow for result
  }

  function onSiguienteRonda() {
    setRonda(prev => prev + 1);
    nuevaRonda();
  }

  function onVolverAEmpezar() {
    setRonda(1);
    setPuntos(0);
    nuevaRonda();
  }

  if (!tarjetaActual) return null;

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.select({ ios: 'padding', android: undefined })}>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.page}>
          <View style={styles.headerRow}>
            <Text style={styles.title}>Wavelength - Juego</Text>
            <TouchableOpacity style={styles.resetButton} onPress={onVolverAEmpezar}>
              <Text style={styles.resetButtonText}>Volver a empezar</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.statsRow}>
          <Text style={styles.stat}>Ronda: {ronda}</Text>
          <Text style={styles.stat}>Puntos: {puntos}</Text>
        </View>

        {/* Leyenda de puntuación */}
        <View style={styles.legendContainer}>
          <View style={styles.legendItem}>
            <View style={[styles.colorBox, { backgroundColor: '#F4C542' }]} />
            <Text style={styles.legendText}>2 puntos</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.colorBox, { backgroundColor: '#E88D4F' }]} />
            <Text style={styles.legendText}>3 puntos</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.colorBox, { backgroundColor: '#8FB4D9' }]} />
            <Text style={styles.legendText}>4 puntos</Text>
          </View>
        </View>

        <View style={styles.cardLarge}>
          <Text style={styles.sectionTitle}>
            {faseDelJuego === 'pista' && !pistaEnviada ? 'Da una pista' : 
             faseDelJuego === 'adivinanza' ? 'Adivina la posición' : 
             'Resultado'}
          </Text>

          {/* Mostrar la pista durante la fase de adivinanza */}
          {faseDelJuego === 'adivinanza' && pista && (
            <View style={styles.pistaBox}>
              <Text style={styles.pistaLabel}>Pista: </Text>
              <Text style={styles.pistaText}>"{pista}"</Text>
            </View>
          )}

          <Semicircle
            izquierda={tarjetaActual.izquierda}
            derecha={tarjetaActual.derecha}
            value={faseDelJuego === 'resultado' ? posicionReal : 
                   faseDelJuego === 'pista' && !pistaEnviada ? posicionReal : 
                   guessValue}
            showArrow={faseDelJuego === 'resultado' || (faseDelJuego === 'pista' && !pistaEnviada)}
            showNumber={faseDelJuego === 'pista' && !pistaEnviada}
            overlay={false}
            width={320}
            interactive={faseDelJuego === 'adivinanza'}
            onTouch={(val: number) => setGuessValue(val)}
            guessValue={guessValue}
            showGuessMarker={faseDelJuego === 'adivinanza' || faseDelJuego === 'resultado'}
          />

          {faseDelJuego === 'pista' && !pistaEnviada && (
            <>
              <Text style={styles.label}>Tu pista:</Text>
              <TextInput
                style={styles.input}
                placeholder="Escribe una pista breve"
                value={pista}
                onChangeText={setPista}
              />
            </>
          )}

          {faseDelJuego === 'adivinanza' && (
            <Text style={styles.instructionText}>
              Toca sobre el semicírculo para elegir la posición
            </Text>
          )}

          {/* Mostrar resultados en la pantalla */}
          {faseDelJuego === 'resultado' && (
            <View style={styles.resultadoContainer}>
            
              {/* Mensaje dinámico según puntos */}
              <View style={[styles.resultadoRow, styles.puntosRow]}>
                {puntosGanados === 0 ? (
                  <View style={styles.mensajeContainer}>
                    <Text style={styles.mensajeFallo}>No sumas puntos</Text>
                    <Text style={styles.mensajeSubtitulo}>¡Estuviste muy lejos!</Text>
                  </View>
                ) : (
                  <View style={styles.mensajeContainer}>
                    <Text style={styles.mensajeExito}> ¡Sumas {puntosGanados} puntos!</Text>
                    <Text style={styles.mensajeSubtitulo}>
                      {puntosGanados === 4 ? '¡Excelente! Zona azul' : 
                       puntosGanados === 3 ? '¡Muy bien! Zona naranja' : 
                       '¡Bien! Zona amarilla'}
                    </Text>
                  </View>
                )}
              </View>
            </View>
          )}

          {/* Button behaviour by state */}
          {!pistaEnviada ? (
            <TouchableOpacity style={styles.button} onPress={onEnviarPista}>
              <Text style={styles.buttonText}>Enviar Pista</Text>
            </TouchableOpacity>
          ) : faseDelJuego === 'adivinanza' ? (
            <TouchableOpacity style={styles.button} onPress={onRevelar}>
              <Text style={styles.buttonText}>Revelar</Text>
            </TouchableOpacity>
          ) : faseDelJuego === 'resultado' ? (
            <View style={{ width: '100%' }}>
              <TouchableOpacity style={styles.button} onPress={onSiguienteRonda}>
                <Text style={styles.buttonText}>Siguiente Ronda</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.button, { marginTop: 8, backgroundColor: '#aaa' }]} onPress={() => router.push('/(tabs)')}>
                <Text style={styles.buttonText}>Volver al inicio</Text>
              </TouchableOpacity>
            </View>
          ) : null}
        </View>
      </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: '#eef2ff',
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 40,
  },
  page: { 
    flex: 1, 
    alignItems: 'center', 
    paddingTop: 40, 
    backgroundColor: '#eef2ff',
    minHeight: '100%',
  },
  headerRow: { alignItems: 'center', marginTop: 50, marginBottom: 20 },
  title: { fontSize: 25, fontWeight: '800', color: '#7B8AFF' },
  resetButton: {
    marginTop: 8,
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: '#FF6B6B',
    borderRadius: 8,
  },
  resetButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  statsRow: { width: '85%', marginTop: 12, flexDirection: 'row', justifyContent: 'space-between' },
  stat: { color: '#737798ff', fontWeight: '600', fontSize: 16 },
  cardLarge: {
    width: '92%',
    backgroundColor: '#fff',
    padding: 18,
    marginTop: 18,
    borderRadius: 14,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  sectionTitle: { fontWeight: '700', fontSize: 18, marginBottom: 16, color: '#7B8AFF' },
  pistaBox: {
    width: '100%',
    backgroundColor: '#F5F4FA',
    padding: 12,
    borderRadius: 15,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  pistaLabel: {
    fontSize: 14,
    color: '#999',
    fontWeight: '600',
    marginBottom: 4,
  },
  pistaText: {
    fontSize: 14,
    color: '#7B8AFF',
    fontWeight: '700',
    textAlign: 'left',
  },
  label: { alignSelf: 'flex-start', marginLeft: 6, marginTop: 12, fontWeight: '600', color: '#999' },
  instructionText: { marginTop: 16, marginBottom: 8, color: '#999', fontSize: 14, textAlign: 'center' },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 10,
    borderRadius: 8,
    marginTop: 6,
    marginBottom: 6,
  },
  button: {
    marginTop: 14,
    width: '100%',
    backgroundColor: '#A8B3FF',
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  legendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
    gap: 16,
    paddingHorizontal: 10,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  colorBox: {
    width: 16,
    height: 16,
    borderRadius: 3,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  legendText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '600',
  },
  resultadoContainer: {
    width: '100%',
    marginTop: 5,
    padding: 10,
    backgroundColor: '#f8f9ff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e0e4ff',
  },
  resultadoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  resultadoLabel: {
    fontSize: 15,
    color: '#666',
    fontWeight: '500',
  },
  resultadoValue: {
    fontSize: 16,
    color: '#333',
    fontWeight: '700',
  },
  puntosRow: {
    marginTop: 8,
    paddingTop: 5,
    borderTopWidth: 2,
    borderTopColor: 'transparent',
    justifyContent: 'center',
  },
  puntosLabel: {
    fontSize: 16,
    color: '#7B8AFF',
    fontWeight: '700',
  },
  puntosValue: {
    fontSize: 18,
    color: '#4CAF50',
    fontWeight: '700',
  },
  mensajeContainer: {
    alignItems: 'center',
    width: '100%',
  },
  mensajeFallo: {
    fontSize: 18,
    color: '#E74C3C',
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 4,
  },
  mensajeExito: {
    fontSize: 18,
    color: '#4CAF50',
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 4,
  },
  mensajeSubtitulo: {
    fontSize: 14,
    color: '#888',
    fontWeight: '600',
    textAlign: 'center',
  },
});
