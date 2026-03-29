import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';

const SAMPLE = [
  { id: '1', title: 'Leena triggered SOS', time: '2m ago' },
  { id: '2', title: 'Vehicle detected movement', time: '1h ago' },
];

export default function NotificationsScreen({
  navigation,
}: {
  navigation: any;
}) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.heading}>Notifications</Text>
        <TouchableOpacity
          onPress={() => navigation.navigate('Home')}
          style={styles.closeButton}
        >
          <Text style={styles.closeText}>×</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={SAMPLE}
        keyExtractor={i => i.id}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.time}>{item.time}</Text>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>No notifications</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#181c24', padding: 16 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  heading: { fontSize: 18, fontWeight: '700', color: '#ffd54f' },
  closeButton: { padding: 4, marginLeft: 12 },
  closeText: { fontSize: 28, color: '#fff', fontWeight: 'bold' },
  row: { paddingVertical: 12, borderBottomWidth: 1, borderColor: '#232837' },
  title: { fontSize: 15, color: '#fff' },
  time: { color: '#ffd54f', marginTop: 4 },
  empty: { color: '#bbb', textAlign: 'center' },
});
