import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function AboutScreen({ navigation }: { navigation: any }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Safepulse</Text>
        <TouchableOpacity
          onPress={() => navigation.navigate('Home')}
          style={styles.closeButton}
        >
          <Text style={styles.closeText}>×</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.desc}>
        Accident & emergency tracking app. Notify your emergency contacts and
        responders quickly.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  title: { fontSize: 20, fontWeight: '700' },
  closeButton: { padding: 4, marginLeft: 12 },
  closeText: { fontSize: 28, color: '#888', fontWeight: 'bold' },
  desc: { color: '#444' },
});
