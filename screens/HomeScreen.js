import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

// --- Écran Home ---
export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.background}>
        <View style={styles.content}>
          <Text style={styles.welcomeText}>🏠 Welcome Home!</Text>
          <Text style={styles.subtitle}>Your dashboard awaits</Text>
          
          <View style={styles.cardContainer}>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Today's Stats</Text>
              <Text style={styles.cardValue}>42</Text>
              <Text style={styles.cardLabel}>Tasks Completed</Text>
            </View>
          </View>

          <TouchableOpacity
            style={[styles.button, styles.profileButton]}
            onPress={() => navigation.navigate('Profile')}
          >
            <Text style={styles.buttonText}>👤 Go to Profile</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.settingsButton]}
            onPress={() => navigation.navigate('Settings')}
          >
            <Text style={styles.buttonText}>⚙️ Settings</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

// --- Styles ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    flex: 1,
    backgroundColor: '#667eea',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  welcomeText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 10,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  subtitle: {
    fontSize: 18,
    color: '#E8E8E8',
    textAlign: 'center',
    marginBottom: 40,
  },
  cardContainer: {
    marginBottom: 40,
  },
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    padding: 25,
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  cardTitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 8,
  },
  cardValue: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#667eea',
    marginBottom: 5,
  },
  cardLabel: {
    fontSize: 14,
    color: '#888',
  },
  button: {
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 25,
    marginVertical: 8,
    minWidth: 200,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3,
    elevation: 5,
  },
  profileButton: {
    backgroundColor: '#4CAF50',
  },
  settingsButton: {
    backgroundColor: '#FF9800',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});