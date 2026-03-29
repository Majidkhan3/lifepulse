import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';

interface Contact {
  id: string;
  name: string;
  number: string;
}

export default function EmergencyContactsScreen({
  navigation,
}: {
  navigation: any;
}) {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [name, setName] = useState('');
  const [number, setNumber] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleAddOrEdit = () => {
    if (!name.trim() || !number.trim()) {
      Alert.alert('Please enter both name and number');
      return;
    }
    if (editingId) {
      setContacts(
        contacts.map(c => (c.id === editingId ? { ...c, name, number } : c)),
      );
      setEditingId(null);
    } else {
      setContacts([...contacts, { id: Date.now().toString(), name, number }]);
    }
    setName('');
    setNumber('');
  };

  const handleEdit = (contact: Contact) => {
    setName(contact.name);
    setNumber(contact.number);
    setEditingId(contact.id);
  };

  const handleDelete = (id: string) => {
    setContacts(contacts.filter(c => c.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setName('');
      setNumber('');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.heading}>Emergency Contacts</Text>
        <TouchableOpacity
          onPress={() => navigation.navigate('Home')}
          style={styles.closeButton}
        >
          <Text style={styles.closeText}>×</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Name"
          value={name}
          onChangeText={setName}
        />
        <TextInput
          style={styles.input}
          placeholder="Number"
          value={number}
          onChangeText={setNumber}
          keyboardType="phone-pad"
        />
        <TouchableOpacity style={styles.addBtn} onPress={handleAddOrEdit}>
          <Text style={styles.addBtnText}>{editingId ? 'Update' : 'Add'}</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={contacts}
        keyExtractor={item => item.id}
        ListEmptyComponent={<Text style={styles.empty}>No contacts added</Text>}
        renderItem={({ item }) => (
          <View style={styles.contactRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.contactName}>{item.name}</Text>
              <Text style={styles.contactNumber}>{item.number}</Text>
            </View>
            <TouchableOpacity
              onPress={() => handleEdit(item)}
              style={styles.editBtn}
            >
              <Text style={styles.editText}>Edit</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => handleDelete(item.id)}
              style={styles.deleteBtn}
            >
              <Text style={styles.deleteText}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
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
  inputRow: { flexDirection: 'row', marginBottom: 12 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#333',
    borderRadius: 6,
    padding: 8,
    marginRight: 6,
    fontSize: 15,
    color: '#fff',
    backgroundColor: '#232837',
  },
  addBtn: {
    backgroundColor: '#007bff',
    borderRadius: 6,
    paddingHorizontal: 14,
    justifyContent: 'center',
  },
  addBtnText: { color: '#fff', fontWeight: 'bold' },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: '#232837',
  },
  contactName: { fontSize: 16, fontWeight: '600', color: '#fff' },
  contactNumber: { color: '#ffd54f', marginTop: 2 },
  editBtn: { marginHorizontal: 8 },
  editText: { color: '#ffd600' },
  deleteBtn: {},
  deleteText: { color: '#ef4444' },
  empty: { color: '#bbb', textAlign: 'center', marginTop: 30 },
});
