import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const StatCard = ({ icon, number, title }) => {
  return (
    <View style={styles.card}>

      <View style={styles.iconBox}>
        <Text style={styles.icon}>
          {icon}
        </Text>
      </View>

      <Text style={styles.number}>
        {number}
      </Text>

      <Text style={styles.title}>
        {title}
      </Text>

    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 15,
    alignItems: 'center',
    marginHorizontal: 5,
    elevation: 3,
  },

  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#E3F2FD',
    justifyContent: 'center',
    alignItems: 'center',
  },

  icon: {
    fontSize: 20,
  },

  number: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1976D2',
    marginTop: 8,
  },

  title: {
    fontSize: 12,
    color: '#666666',
    textAlign: 'center',
    marginTop: 4,
  },
});

export default StatCard;