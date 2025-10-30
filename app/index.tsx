import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import QuoteOptionsCard from '../components/QuoteOptionsCard';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Inspirational Quotes</Text>

      <View style={styles.cardsContainer}>
        <QuoteOptionsCard
          title="Browse All Quotes"
          colors={['#007AFF', '#fa5addff']}
          onPress={() => router.push('/all_quotes')}
        />

        <QuoteOptionsCard
          title="Get a Random Quote"
          colors={['#34C759', '#5e30d1ff']}
          onPress={() => router.push('/random_quote')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#F5F7FA',
    paddingTop: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#222',
  },
  cardsContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
});
