
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function TravelHeader() {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.title}>TRAVELLING APP</Text>
        <Text style={styles.subtitle}>
          Khám phá vẻ đẹp Việt Nam
        </Text>
      </View>

      <Ionicons
        name="airplane"
        size={35}
        color="#1976D2"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15
  },
  title: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#1976D2'
  },
  subtitle: {
    color: '#777',
    marginTop: 5
  }
});
