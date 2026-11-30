
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function DeckCard({ deck, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.card, { borderLeftColor: deck.color }]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={styles.icon}>{deck.icon}</Text>

      <View style={styles.info}>
        <Text style={styles.name}>{deck.name}</Text>
        <Text style={styles.description}>
          {deck.description}
        </Text>
        <Text style={styles.count}>
          {deck.words.length} thẻ từ vựng
        </Text>
      </View>

      <Text style={styles.arrow}>›</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 18,
    borderRadius: 18,
    borderLeftWidth: 5,
    marginBottom: 16,
    elevation: 4,
  },
  icon: {
    fontSize: 38,
    marginRight: 15,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  description: {
    color: '#64748B',
    marginTop: 5,
  },
  count: {
    color: '#6366F1',
    marginTop: 8,
    fontWeight: 'bold',
  },
  arrow: {
    fontSize: 30,
    color: '#94A3B8',
  },
});
