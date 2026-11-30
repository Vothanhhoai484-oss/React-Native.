
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ProgressBar({ current, total }) {
  const progress = total > 0 ? current / total : 0;

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Text style={styles.title}>📊 Tiến độ học tập</Text>
        <Text style={styles.number}>
          {current}/{total} thẻ
        </Text>
      </View>

      <View style={styles.background}>
        <View
          style={[
            styles.fill,
            { width: `${progress * 100}%` },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 25,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  number: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  background: {
    height: 10,
    backgroundColor: '#CBD5E1',
    borderRadius: 10,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: '#A3E635',
    borderRadius: 10,
  },
});
