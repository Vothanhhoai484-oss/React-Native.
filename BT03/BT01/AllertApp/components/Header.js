
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Header() {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>ALERT APP</Text>
      <Text style={styles.subtitle}>
        Ứng dụng sử dụng các API
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#1976D2',
    padding: 25,
    alignItems: 'center',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#E3F2FD',
    marginTop: 8,
    fontSize: 15,
  },
});
