import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Animated, GestureResponderEvent, StyleSheet, Text, TouchableWithoutFeedback, View } from 'react-native';

type Props = {
  izquierda: string;
  derecha: string;
  value: number; // 0 - 100
  showArrow?: boolean;
  showNumber?: boolean;
  overlay?: boolean;
  width?: number;
  interactive?: boolean;
  onTouch?: (value: number) => void;
  guessValue?: number; // Position for the red guess marker
  showGuessMarker?: boolean; // Show the red marker for guessing
};

// Zones configuration - all triangles start from the same point and rotate
const ZONES = [
  { rotate: -33, left: 0,  right: 20, points: 2, color: '#F4C542' },
  { rotate: -25, left: 10, right: 10, points: 3, color: '#E88D4F' },
  { rotate: -17,   left: 10, right: 10, points: 4, color: '#8FB4D9' },
  { rotate: -9,  left: 10, right: 10, points: 3, color: '#E88D4F' },
  { rotate: -1,  left: 20, right: 0,  points: 2, color: '#F4C542' },
];

// Calculate points based on guess value and target value
// The zones rotate with the target arrow, so we need to check if guess is within the colored zones
export function calculatePoints(guessValue: number, targetValue: number): number {
  // Convert both values to angles (0-100 -> 0-180 degrees)
  const guessAngle = (guessValue / 100) * 180;
  const targetAngle = (targetValue / 100) * 180;
  
  // Calculate the difference between guess and target
  // Positive means guess is to the right of target
  const angleDiff = guessAngle - targetAngle;
  
  // The zones are positioned relative to the target (which points up at 90 degrees)
  // Zone rotations from ZONES array:
  // -33°: Left yellow (far left) - roughly -33° to -13° from target
  // -25°: Left orange - roughly -25° to -15° from target  
  // -17°: Center blue - roughly -17° to -7° from target
  // -9°: Right orange - roughly -9° to 1° from target
  // -1°: Right yellow (far right) - roughly -1° to 19° from target
  
  // Check each zone (approximating based on triangle widths)
  if (angleDiff >= -40 && angleDiff <= -20) {
    return 2; // Left yellow
  } else if (angleDiff >= -20 && angleDiff <= -10) {
    return 3; // Left orange
  } else if (angleDiff >= -10 && angleDiff <= 10) {
    return 4; // Center blue
  } else if (angleDiff >= 10 && angleDiff <= 20) {
    return 3; // Right orange
  } else if (angleDiff >= 20 && angleDiff <= 40) {
    return 2; // Right yellow
  }
  
  return 0; // Outside all zones
}

// Semicircle component - renders a stylized semicircle with left/right labels
// and an arrow that rotates according to `value` (0..100 -> -90..90 degrees over 180° semicircle).
// Can be made interactive for user to touch and select position.
export default function Semicircle({
  izquierda,
  derecha,
  value,
  showArrow = true,
  showNumber = false,
  overlay = false,
  width = 320,
  interactive = false,
  onTouch,
  guessValue,
  showGuessMarker = false,
}: Props) {
  const height = Math.round(width / 2);

  // Map 0..100 -> 0..180 degrees (from left to right across semicircle)
  // 0 = 0deg (left), 50 = 90deg (center/up), 100 = 180deg (right)
  const angle = (value / 100) * 180;
  const guessAngle = guessValue !== undefined ? (guessValue / 100) * 180 : 90;

  const arrowLength = height * 0.65;

const arrowStyle = {
  transform: [
    { translateY: arrowLength / 2 },
    { rotate: `${angle - 90}deg` },
    { translateY: -arrowLength / 2 },
  ],
};

  const guessMarkerStyle = {
    transform: [
      { translateY: arrowLength / 2 },
      { rotate: `${guessAngle - 90}deg` },
      { translateY: -arrowLength / 2 },
    ],
  };

  const handleTouch = (event: GestureResponderEvent) => {
    if (!interactive || !onTouch) return;
    
    const { locationX } = event.nativeEvent;
    // Map touch position (0..width) to value (0..100)
    const touchValue = Math.max(0, Math.min(100, (locationX / width) * 100));
    onTouch(touchValue);
  };

  const semicircleContent = (
    <View style={[styles.semicircle, { width, height, borderTopLeftRadius: height, borderTopRightRadius: height }]}>
      {/* Gradient background */}
      <LinearGradient
        colors={['#C8A5FF', '#A8E6FF']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={[styles.gradient, { width, height, borderTopLeftRadius: height, borderTopRightRadius: height }]}
      />
      {overlay && <View style={[styles.overlay, { width, height }]} />}

      {/* Arrow - rotates from base center */}
      {showArrow && !overlay && (
        <Animated.View style={[styles.arrowContainer, arrowStyle]} pointerEvents="none">
          <View style={styles.arrowWrapper}>
            {/* Base triangle shape (white background) */}
            <View style={styles.arrow} />
            
            {/* 5 colored zones - all start from same point and rotate */}
            <View style={styles.zonesOverlay}>
              {ZONES.map((zone, index) => (
                <View key={index}>
                  <View
                    style={[
                      styles.zoneTriangle,
                      {
                        borderLeftWidth: zone.left,
                        borderRightWidth: zone.right,
                        borderTopWidth: 280,
                        borderTopColor: zone.color,
                        transform: [{ rotate: `${zone.rotate}deg` }],
                      },
                    ]}
                  />
                </View>
              ))}
            </View>
          </View>
        </Animated.View>
      )}

      {/* Red guess marker - shown during guessing phase */}
      {showGuessMarker && !overlay && (
        <Animated.View style={[styles.guessMarkerContainer, guessMarkerStyle]} pointerEvents="none">
          <View style={styles.guessMarker}>
            {/* Red marker stick */}
            <View style={styles.redStick} />
            {/* Red circular base */}
            <View style={styles.redBase} />
          </View>
        </Animated.View>
      )}
    </View>
  );

  return (
    <View style={[styles.container, { width }]}> 
      {/* Semicircle at the top */}
      <View style={{ width, height: height + 40, alignItems: 'center' }}>
        {interactive ? (
          <TouchableWithoutFeedback onPress={handleTouch}>
            {semicircleContent}
          </TouchableWithoutFeedback>
        ) : (
          semicircleContent
        )}
      </View>

      {/* Cards below the semicircle */}
      <View style={styles.cardsRow}>
        {/* Left card */}
        <View style={styles.cardBox}>
          <Text style={styles.cardText}>{izquierda}</Text>
        </View>

        {/* Right card */}
        <View style={styles.cardBox}>
          <Text style={styles.cardText}>{derecha}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  cardsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    // justifyContent: 'space-between',
    width: '100%',
    marginTop: -28,
    paddingHorizontal: 5,
    marginBottom: 12,
    gap: 50,
  },
  cardBox: {
    minHeight: 80,
    maxWidth: 140,
    flex: 1,
    marginHorizontal: 8,
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
    borderWidth: 2,
    borderColor: '#6B7AFF',
  },
  cardText: {
    fontSize: 13,
    color: '#6B7AFF',
    fontWeight: '700',
    textAlign: 'center',
  },
  semicircle: {
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'flex-end',
    position: 'relative',
  },
  gradient: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.55)',
    zIndex: 1,
  },
  arrowContainer: {
    position: 'absolute',
    bottom: 0,
    left: '50%',
    marginLeft: -2,
    width: 4,
    height: '65%',
    alignItems: 'center',
    justifyContent: 'flex-end',
    zIndex: 3,
  },
  arrowWrapper: {
    position: 'relative',
    width: 0,
    height: 0,
  },
  arrow: {
    width: 0,
    height: 0,
    borderLeftWidth: 40,
    borderRightWidth: 40,
    borderTopWidth: 100,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: 'transparent',
    position: 'absolute',
    bottom: 0,
    left: '50%',
    marginLeft: -40,
  },
  zonesOverlay: {
    position: 'absolute',
    bottom: 0,
    left: '50%',
    width: 0,
    height: 0,
  },
  zoneTriangle: {
    position: 'absolute',
    bottom: -140,
    left: '50%',
    marginLeft: -1,
    width: 0,
    height: 0,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
  },
  zoneNumber: {
    position: 'absolute',
    fontSize: 14,
    fontWeight: '700',
    color: '#333',
    left: '50%',
    marginLeft: -7,
  },
  valueRow: {
    marginTop: 12,
  },
  valueText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FF6B9D',
  },
  guessMarkerContainer: {
    position: 'absolute',
    bottom: 0,
    left: '50%',
    marginLeft: -3,
    width: 6,
    height: '65%',
    alignItems: 'center',
    justifyContent: 'flex-end',
    zIndex: 4,
  },
  guessMarker: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'flex-end',
    height: '100%',
  },
  redStick: {
    width: 6,
    height: '120%',
    backgroundColor: '#8B0000',
    borderRadius: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,
  },
  redBase: {
    position: 'absolute',
    bottom: -10,
    width: 16,
    height: 16,
    borderRadius: 12,
    backgroundColor: '#8B0000',
    borderWidth: 3,
    borderColor: 'transparent',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 4,
    elevation: 6,
  },
});
