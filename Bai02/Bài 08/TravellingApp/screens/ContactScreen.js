
import React from 'react';

import {
  View,
  Text,
  StyleSheet
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

export default function ContactScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        LIÊN HỆ VỚI CHÚNG TÔI
      </Text>

      <View style={styles.item}>
        <Ionicons name="mail-outline" size={25} color="#1976D2" />
        <Text style={styles.text}>
          support@travellingapp.com
        </Text>
      </View>

      <View style={styles.item}>
        <Ionicons name="call-outline" size={25} color="#1976D2" />
        <Text style={styles.text}>
          0123456789
        </Text>
      </View>

      <View style={styles.item}>
        <Ionicons name="location-outline" size={25} color="#1976D2" />
        <Text style={styles.text}>
          Việt Nam
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    padding: 25
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1976D2',
    marginBottom: 25
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 12,
    marginVertical: 8
  },
  text: {
    marginLeft: 15,
    fontSize: 15,
    color: '#444'
  }
});
