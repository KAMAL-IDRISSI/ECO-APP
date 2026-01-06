// app/index.js
import { useEffect } from 'react';
import { useAuth } from '../src/context/AuthContext';
import { router } from 'expo-router';
import { View, ActivityIndicator, Text } from 'react-native';

export default function Index() {
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading) {
      if (user) {
        // Utilisateur connecté → Dashboard
        router.replace('/(tabs)');
      } else {
        // Utilisateur non connecté → Login
        router.replace('/(auth)/login');
      }
    }
  }, [user, loading]);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f5f5f5' }}>
      <ActivityIndicator size="large" color="#4CAF50" />
      <Text style={{ marginTop: 10, color: '#666' }}>Chargement...</Text>
    </View>
  );
}