// app/(tabs)/challenges.js
import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';

const challengesData = [
  { 
    id: '1', 
    title: 'Repas végétarien', 
    description: 'Manger un repas sans viande ni poisson',
    points: 15, 
    category: '🍎 Alimentation',
    difficulty: 'Facile'
  },
  { 
    id: '2', 
    title: 'Transport en vélo', 
    description: 'Utiliser le vélo pour un trajet habituel',
    points: 20, 
    category: '🚲 Transport',
    difficulty: 'Moyen'
  },
  { 
    id: '3', 
    title: 'Refuser le plastique', 
    description: 'Dire non aux sacs et emballages plastiques',
    points: 10, 
    category: '🗑️ Déchets',
    difficulty: 'Facile'
  },
  { 
    id: '4', 
    title: 'Douche de 5 minutes', 
    description: 'Limiter sa douche à 5 minutes maximum',
    points: 12, 
    category: '💧 Eau',
    difficulty: 'Moyen'
  },
  { 
    id: '5', 
    title: 'Achats en vrac', 
    description: 'Faire ses courses en vrac sans emballage',
    points: 18, 
    category: '🗑️ Déchets',
    difficulty: 'Moyen'
  },
  { 
    id: '6', 
    title: 'Éteindre les appareils', 
    description: 'Débrancher tous les appareils en veille',
    points: 8, 
    category: '⚡ Énergie',
    difficulty: 'Facile'
  },
];

export default function Challenges() {
  const [completedChallenges, setCompletedChallenges] = useState([]);

  const handleCompleteChallenge = (challengeId, points) => {
    if (completedChallenges.includes(challengeId)) {
      Alert.alert('Déjà complété', 'Vous avez déjà validé ce défi aujourd\'hui !');
      return;
    }

    setCompletedChallenges([...completedChallenges, challengeId]);
    Alert.alert('Bravo ! 🎉', `Vous avez gagné ${points} points !`);
  };

  const renderChallenge = ({ item }) => {
    const isCompleted = completedChallenges.includes(item.id);
    
    return (
      <TouchableOpacity 
        style={[styles.challengeCard, isCompleted && styles.completedCard]}
        onPress={() => handleCompleteChallenge(item.id, item.points)}
      >
        <View style={styles.challengeHeader}>
          <Text style={styles.challengeTitle}>{item.title}</Text>
          <Text style={[styles.difficulty, getDifficultyStyle(item.difficulty)]}>
            {item.difficulty}
          </Text>
        </View>
        <Text style={styles.challengeDescription}>{item.description}</Text>
        <View style={styles.challengeFooter}>
          <Text style={styles.challengeCategory}>{item.category}</Text>
          <Text style={styles.points}>
            {isCompleted ? '✅ Validé' : `+${item.points} points`}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  const getDifficultyStyle = (difficulty) => {
    switch(difficulty) {
      case 'Facile': return { backgroundColor: '#4CAF50' };
      case 'Moyen': return { backgroundColor: '#FF9800' };
      case 'Difficile': return { backgroundColor: '#F44336' };
      default: return {};
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Défis Disponibles</Text>
        <Text style={styles.subtitle}>Complétez des défis pour gagner des points !</Text>
      </View>
      
      <FlatList
        data={challengesData}
        renderItem={renderChallenge}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    backgroundColor: 'white',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
  },
  listContainer: {
    padding: 20,
  },
  challengeCard: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 15,
    marginBottom: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  completedCard: {
    backgroundColor: '#E8F5E9',
    opacity: 0.7,
  },
  challengeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  challengeTitle: {
    fontWeight: 'bold',
    fontSize: 18,
    color: '#333',
    flex: 1,
  },
  difficulty: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  challengeDescription: {
    color: '#666',
    fontSize: 14,
    marginBottom: 10,
    lineHeight: 20,
  },
  challengeFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  challengeCategory: {
    color: '#888',
    fontSize: 14,
  },
  points: {
    color: '#4CAF50',
    fontWeight: 'bold',
    fontSize: 16,
  },
});