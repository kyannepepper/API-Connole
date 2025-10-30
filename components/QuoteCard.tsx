// components/QuoteCard.tsx
import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

interface QuoteCardProps {
  quote: string;
  author: string;
  onPress?: () => void;
  hint?: string;
}

export default function QuoteCard({ quote, author, onPress, hint }: QuoteCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        pressed && { transform: [{ scale: 0.98 }], opacity: 0.9 },
      ]}
    >
      <Text style={styles.quoteText}>"{quote}"</Text>
      <Text style={styles.authorText}>— {author}</Text>
      {hint && <Text style={styles.hintText}>{hint}</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginHorizontal: 20,
    marginBottom: 15,
    paddingVertical: 20,
    paddingHorizontal: 18,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
    alignItems: 'center',
  },
  quoteText: {
    fontSize: 18,
    fontStyle: 'italic',
    color: '#333',
    marginBottom: 10,
    lineHeight: 26,
    textAlign: 'center',
  },
  authorText: {
    fontSize: 16,
    color: '#acacacff',
    textAlign: 'center',
  },
  hintText: {
    fontSize: 14,
    color: '#007AFF',
    textAlign: 'center',
    marginTop: 8,
  },
});
