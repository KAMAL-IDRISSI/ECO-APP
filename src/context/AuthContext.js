// src/context/AuthContext.js
import React, { createContext, useState, useContext, useEffect } from 'react';
import { supabase } from '../services/supabase';
import { router } from 'expo-router';

const AuthContext = createContext({});

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Récupérer la session au démarrage
    const getSession = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        setUser(session?.user ?? null);
        setLoading(false);
        console.log('📱 Session initiale:', session?.user?.email || 'Non connecté');
      } catch (error) {
        console.error('❌ Erreur session:', error);
        setLoading(false);
      }
    };

    getSession();

    // Écouter les changements d'authentification
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        console.log('🔄 Auth state changed:', event);
        setUser(session?.user ?? null);
        setLoading(false);

        // Redirection automatique basée sur l'événement
        if (event === 'SIGNED_IN') {
          console.log('✅ Connexion réussie, redirection vers dashboard');
          router.replace('/(tabs)');
        } else if (event === 'SIGNED_OUT') {
          console.log('🚪 Déconnexion, redirection vers login');
          router.replace('/(auth)/login');
        }
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const signIn = async (email, password) => {
    try {
      const result = await supabase.auth.signInWithPassword({ 
        email, 
        password 
      });
      
      if (result.error) {
        console.error('❌ Erreur signIn:', result.error.message);
      } else {
        console.log('✅ SignIn réussi:', result.data.user.email);
      }
      
      return result;
    } catch (error) {
      console.error('❌ Exception signIn:', error);
      return { error };
    }
  };

  const signUp = async (email, password) => {
    try {
      const result = await supabase.auth.signUp({ 
        email, 
        password 
      });
      
      if (result.error) {
        console.error('❌ Erreur signUp:', result.error.message);
      } else {
        console.log('✅ SignUp réussi:', result.data.user?.email);
      }
      
      return result;
    } catch (error) {
      console.error('❌ Exception signUp:', error);
      return { error };
    }
  };

  const signOut = async () => {
    try {
      console.log('🚪 Tentative de déconnexion...');
      const { error } = await supabase.auth.signOut();
      
      if (error) {
        console.error('❌ Erreur signOut:', error.message);
        return { error };
      }
      
      console.log('✅ Déconnexion réussie');
      return { error: null };
    } catch (error) {
      console.error('❌ Exception signOut:', error);
      return { error };
    }
  };

  const value = {
    user,
    loading,
    signIn,
    signUp,
    signOut,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};