import React, { useRef, useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  TouchableOpacity,
  Switch,
  Alert,
  SafeAreaView,
} from 'react-native';

export default function HomeScreen({ navigation }: { navigation: any }) {
  const pulse = useRef(new Animated.Value(0)).current;
  const [locationSharing, setLocationSharing] = useState(true);
  const [geofencing, setGeofencing] = useState(false);
  const [inactivityTracking, setInactivityTracking] = useState(true);

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: 1200,
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 0,
          duration: 1200,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, [pulse]);

  const scale = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.12],
  });
  const opacity = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.6, 0.95],
  });

  function onSosPress() {
    Alert.alert(
      'Trigger SOS',
      'Your emergency contacts will be notified in 10s',
      [
        { text: 'Cancel' },
        { text: 'OK', onPress: () => Alert.alert('SOS sent') },
      ],
    );
  }

  return (
    <SafeAreaView style={styles.background}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.toggleDrawer()}
          style={styles.iconButton}
        >
          <Text style={styles.hamburger}>☰</Text>
        </TouchableOpacity>
        <Text style={styles.appTitle}>Safepulse</Text>
        <View style={styles.personbutton}>
          <TouchableOpacity
            onPress={() => navigation.navigate('Notifications')}
            style={styles.iconButton}
          >
            <Text style={styles.hamburger}>🔔</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.navigate('Login')}
            style={styles.iconButton}
          >
            <Text style={styles.hamburger}>👤</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.content}>
        <Text style={styles.sosTitle}>SOS</Text>
        <Text style={styles.subtitle}>
          We are always here in case of emergencies!{'\n'}Tap to initiate
          emergency protocol!
        </Text>

        <View style={styles.centerArea}>
          <TouchableOpacity activeOpacity={0.8} onPress={onSosPress}>
            <Animated.View
              style={[styles.sosButton, { transform: [{ scale }], opacity }]}
            >
              <View style={styles.sosInner}>
                <Text style={styles.sosIcon}>📡</Text>
              </View>
            </Animated.View>
          </TouchableOpacity>
        </View>

        <View style={styles.cardsRow}>
          <View style={styles.card}>
            <Text style={styles.cardIcon}>📍</Text>
            <Text style={styles.cardTitle}>Location{'\n'}Sharing</Text>
            <Switch
              value={locationSharing}
              onValueChange={setLocationSharing}
            />
          </View>
          <View style={styles.card}>
            <Text style={styles.cardIcon}>📡</Text>
            <Text style={styles.cardTitle}>Device{'\n'}Geofencing</Text>
            <Switch value={geofencing} onValueChange={setGeofencing} />
          </View>
          <View style={styles.card}>
            <Text style={styles.cardIcon}>😴</Text>
            <Text style={styles.cardTitle}>Inactivity{'\n'}Tracking</Text>
            <Switch
              value={inactivityTracking}
              onValueChange={setInactivityTracking}
            />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, backgroundColor: '#0b0b0d' },
  header: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
  },
  iconButton: { width: 36, alignItems: 'center' },
  personbutton: { flexDirection: 'row' },
  hamburger: { fontSize: 22, color: '#fff' },
  appTitle: { color: '#ffd54f', fontSize: 18, fontWeight: '700' },
  content: { padding: 18, alignItems: 'center' },
  sosTitle: { color: '#fff', fontSize: 36, fontWeight: '700', marginTop: 12 },
  subtitle: {
    color: '#d1d5db',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 18,
  },
  centerArea: { alignItems: 'center', marginTop: 18 },
  sosButton: {
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: '#ef4444',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#ef4444',
    shadowOpacity: 0.6,
    shadowRadius: 20,
    elevation: 10,
  },
  sosInner: {
    width: 128,
    height: 128,
    borderRadius: 64,
    backgroundColor: '#ff6b6b',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sosIcon: { fontSize: 36 },
  cardsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
  },
  card: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.03)',
    marginHorizontal: 6,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  cardIcon: { fontSize: 26, marginBottom: 8 },
  cardTitle: {
    color: '#f3f4f6',
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 8,
  },
});
