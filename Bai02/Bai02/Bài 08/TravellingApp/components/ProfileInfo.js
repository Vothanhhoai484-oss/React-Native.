
import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

export default function ProfileInfo() {
  return (
    <View style={styles.container}>
      <Image
        source={{
          uri: 'https://i.pravatar.cc/300?img=12'
        }}
        style={styles.avatar}
      />

      <Text style={styles.name}>
        Nguyễn Văn A
      </Text>

      <Text style={styles.email}>
        traveller@example.com
      </Text>

      <View style={styles.row}>
        <Ionicons
          name="location-outline"
          size={20}
          color="#1976D2"
        />

        <Text style={styles.text}>Việt Nam</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    padding: 25,
    borderRadius: 15,
    marginVertical: 15,
    elevation: 2
  },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 15,
    color: '#263238'
  },
  email: {
    color: '#777',
    marginTop: 6
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15
  },
  text: {
    marginLeft: 7,
    color: '#555'
  }
});
