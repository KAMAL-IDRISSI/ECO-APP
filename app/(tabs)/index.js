// app/(tabs)/index.js
import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useAuth } from '../../src/context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.welcome}>Bonjour {user?.email?.split('@')[0]} ! 🌱</Text>
      
      <View style={styles.card}>
        <Text style={styles.cardTitle}>🎯 Défi du Jour</Text>
        <Text style={styles.cardText}>Manger un repas végétarien</Text>
        <Text style={styles.points}>+15 points</Text>
      </View>

      <View style={styles.stats}>
        <Text style={styles.statsTitle}>📊 Tes Statistiques</Text>
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>⭐ Niveau</Text>
          <Text style={styles.statValue}>1</Text>
        </View>
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>🏆 Points</Text>
          <Text style={styles.statValue}>0</Text>
        </View>
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>🌍 CO2 économisé</Text>
          <Text style={styles.statValue}>0 kg</Text>
        </View>
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>✅ Défis complétés</Text>
          <Text style={styles.statValue}>0</Text>
        </View>
      </View>

      <View style={styles.tips}>
        <Text style={styles.tipsTitle}>💡 Conseil du jour</Text>
        <Text style={styles.tipsText}>
          Commencez petit ! Un simple geste comme refuser un sac plastique peut faire la différence.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  welcome: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#2E7D32',
  },
  card: {
    backgroundColor: '#4CAF50',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 20,
    marginBottom: 8,
  },
  cardText: {
    color: 'white',
    fontSize: 16,
    marginBottom: 8,
  },
  points: {
    color: '#FFD700',
    fontWeight: 'bold',
    fontSize: 18,
  },
  stats: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statsTitle: {
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 15,
    color: '#333',
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  statLabel: {
    fontSize: 16,
    color: '#666',
  },
  statValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  tips: {
    backgroundColor: '#E8F5E9',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
  },
  tipsTitle: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 10,
    color: '#2E7D32',
  },
  tipsText: {
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
  },
});