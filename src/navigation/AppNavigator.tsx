import React, { useRef, useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  StyleSheet,
  Dimensions,
} from 'react-native';
import HomeScreen from '../screens/HomeScreen';
import EmergencyContactsScreen from '../screens/EmergencyContactsScreen';
import AboutScreen from '../screens/AboutScreen';
import SettingsScreen from '../screens/SettingsScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import SosAlertScreen from '../screens/SosAlertScreen';
import LoginScreen from '../screens/LoginScreen';
import SignupScreen from '../screens/SignupScreen';
import ForgotPasswordScreen from '../screens/ForgotPasswordScreen';

const SCREEN_WIDTH = Dimensions.get('window').width;
const DRAWER_WIDTH = Math.min(300, SCREEN_WIDTH * 0.75);

const SCREENS: Record<string, any> = {
  Home: HomeScreen,
  Notifications: NotificationsScreen,
  EmergencyContacts: EmergencyContactsScreen,
  About: AboutScreen,
  Settings: SettingsScreen,
  SosAlert: SosAlertScreen,
  Login: LoginScreen,
  Signup: SignupScreen,
  ForgotPassword: ForgotPasswordScreen,
};

export default function AppNavigator() {
  const [current, setCurrent] = useState('Home');
  const [open, setOpen] = useState(false);
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: open ? 1 : 0,
      duration: 220,
      useNativeDriver: true,
    }).start();
  }, [open, anim]);

  const translateX = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [-DRAWER_WIDTH, 0],
  });
  const overlayOpacity = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 0.5],
  });

  const ScreenComponent = SCREENS[current] || HomeScreen;

  const navigation = {
    navigate: (name: string) => {
      setCurrent(name);
      setOpen(false);
    },
    toggleDrawer: () => setOpen(v => !v),
    openDrawer: () => setOpen(true),
    closeDrawer: () => setOpen(false),
  } as any;

  return (
    <View style={styles.container}>
      <ScreenComponent navigation={navigation} />

      {/* overlay clickable area */}
      {open && (
        <Animated.View style={[styles.overlay, { opacity: overlayOpacity }]}>
          <TouchableOpacity
            style={styles.overlayTouchable}
            onPress={() => setOpen(false)}
          />
        </Animated.View>
      )}

      <Animated.View
        style={[
          styles.drawer,
          { width: DRAWER_WIDTH, transform: [{ translateX }] },
        ]}
      >
        <Text style={styles.drawerTitle}>Safepulse</Text>
        <TouchableOpacity
          onPress={() => {
            setCurrent('Home');
            setOpen(false);
          }}
          style={styles.item}
        >
          <Text style={styles.iconshow}>🏠</Text>
          <Text style={styles.itemText}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            setCurrent('EmergencyContacts');
            setOpen(false);
          }}
          style={styles.item}
        >
          <Text style={styles.iconshow}>📞</Text>
          <Text style={styles.itemText}>Emergency Contacts</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            setCurrent('Notifications');
            setOpen(false);
          }}
          style={styles.item}
        >
          <Text style={styles.iconshow}>🔔</Text>
          <Text style={styles.itemText}>Notifications</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            setCurrent('About');
            setOpen(false);
          }}
          style={styles.item}
        >
          <Text style={styles.iconshow}>ℹ️</Text>
          <Text style={styles.itemText}>About</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            setCurrent('Settings');
            setOpen(false);
          }}
          style={styles.item}
        >
          <Text style={styles.iconshow}>⚙️</Text>
          <Text style={styles.itemText}>Settings</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            setCurrent('SosAlert');
            setOpen(false);
          }}
          style={styles.item}
        >
          <Text style={styles.iconshow}>🚨</Text>
          <Text style={styles.itemText}>SOS Alert</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  drawer: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    backgroundColor: '#181c24',
    paddingTop: 60,
    paddingHorizontal: 18,
    elevation: 20,
    borderTopRightRadius: 24,
    borderBottomRightRadius: 24,
    shadowColor: '#000',
    shadowOpacity: 0.7,
    shadowRadius: 16,
  },
  overlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    backgroundColor: '#000',
  },
  overlayTouchable: { flex: 1 },
  drawerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 28,
    color: '#ffd54f',
    letterSpacing: 1.2,
    alignSelf: 'center',
  },
  iconshow: {
    fontSize: 18,
    marginRight: 12,
  },

  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 6,
    borderRadius: 8,
    marginBottom: 2,
  },
  itemText: {
    fontSize: 16,
    color: '#f3f4f6',
    marginLeft: 12,
    fontWeight: '500',
    letterSpacing: 0.2,
  },
});
