import React, { useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Animated,
  PanResponder,
  TouchableOpacity,
} from 'react-native';
import MapView, { Marker, UrlTile } from 'react-native-maps';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');
const SHEET_HEIGHT = SCREEN_HEIGHT * 0.55;

export default function SosAlertScreen() {
  // Bottom sheet animation
  const translateY = useRef(new Animated.Value(SHEET_HEIGHT)).current;

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gestureState) => {
        return Math.abs(gestureState.dy) > 10;
      },
      onPanResponderMove: (_, gestureState) => {
        if (gestureState.dy < 0) {
          translateY.setValue(SHEET_HEIGHT + gestureState.dy);
        }
      },
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dy < -50) {
          Animated.spring(translateY, {
            toValue: 0,
            useNativeDriver: true,
          }).start();
        } else {
          Animated.spring(translateY, {
            toValue: SHEET_HEIGHT,
            useNativeDriver: true,
          }).start();
        }
      },
    }),
  ).current;

  // Open sheet on mount
  React.useEffect(() => {
    Animated.spring(translateY, {
      toValue: 0,
      useNativeDriver: true,
    }).start();
  }, [translateY]);

  return (
    <View style={{ flex: 1 }}>
      <MapView
        style={{ flex: 1 }}
        initialRegion={{
          latitude: 19.0737,
          longitude: 72.8996,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
      >
        <UrlTile
          urlTemplate="https://a.tile.openstreetmap.org/{z}/{x}/{y}.png"
          maximumZ={19}
          flipY={false}
        />
        <Marker
          coordinate={{ latitude: 19.0737, longitude: 72.8996 }}
          title="Leena"
        />
      </MapView>
      <Animated.View
        style={[styles.sheet, { transform: [{ translateY }] }]}
        {...panResponder.panHandlers}
      >
        <View style={styles.handle} />
        <Text style={styles.alertText}>Leena has triggered SOS button !</Text>
        <View style={styles.row}>
          <View style={styles.iconCircle}>
            <Text style={styles.icon}>💬</Text>
          </View>
          <Text style={styles.message}>Message</Text>
          <TouchableOpacity style={styles.iconCircle}>
            <Text style={styles.icon}>📞</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.actionBtn}>
          <Text style={styles.actionText}>Open navigation</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn}>
          <Text style={styles.actionText}>
            Distance view (518km from Leena)
          </Text>
        </TouchableOpacity>
        <Text style={styles.quickTitle}>Quick Suggestions</Text>
        <TouchableOpacity style={styles.suggestionBtn}>
          <Text style={styles.suggestionText}>
            See police stations near Leena
          </Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.suggestionBtn}>
          <Text style={styles.suggestionText}>See hospitals near Leena</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.resolveBtn}>
          <Text style={styles.resolveText}>Resolve ✓</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#fff',
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    padding: 18,
    elevation: 10,
    minHeight: 320,
  },
  handle: {
    width: 40,
    height: 5,
    backgroundColor: '#ccc',
    borderRadius: 3,
    alignSelf: 'center',
    marginBottom: 10,
  },
  alertText: {
    color: 'red',
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 12,
    textAlign: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#f1f1f1',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 6,
  },
  icon: { fontSize: 20 },
  message: { flex: 1, fontSize: 16, marginLeft: 8 },
  actionBtn: {
    backgroundColor: '#f6f6f6',
    borderRadius: 8,
    padding: 12,
    marginVertical: 4,
  },
  actionText: { fontSize: 15 },
  quickTitle: {
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 6,
    fontSize: 15,
  },
  suggestionBtn: {
    backgroundColor: '#ffd600',
    borderRadius: 8,
    padding: 12,
    marginVertical: 4,
  },
  suggestionText: { fontSize: 15, fontWeight: 'bold' },
  resolveBtn: {
    backgroundColor: '#e8fbe8',
    borderRadius: 8,
    padding: 12,
    marginTop: 14,
    alignItems: 'center',
  },
  resolveText: { color: 'green', fontWeight: 'bold', fontSize: 16 },
});
