import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

interface QuoteCardProps {
  title: string;
  colors: string[];
  onPress: () => void;
}

export default function QuoteCard({ title, colors, onPress }: QuoteCardProps) {
  return (
    <Pressable onPress={onPress} style={styles.cardWrapper}>
      <LinearGradient
        colors={colors as [string, string]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.card}
      >
        <Text style={styles.cardText}>{title}</Text>
      </LinearGradient>

    </Pressable>
  );
}

const styles = StyleSheet.create({
  cardWrapper: {
    marginVertical: 10,
    height: 160,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  card: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardText: {
    fontSize: 22,
    fontWeight: '600',
    color: '#fff',
    textAlign: 'center',
    paddingHorizontal: 10,
  },
});
