
import React from 'react';

import {
  View,
  Text,
  ScrollView,
  StyleSheet
} from 'react-native';

import ProfileInfo from '../components/ProfileInfo';

export default function ProfileScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>
        THÔNG TIN CÁ NHÂN
      </Text>

      <ProfileInfo />

      <View style={styles.infoBox}>
        <Text style={styles.item}>
          ✉ Email: traveller@example.com
        </Text>

        <Text style={styles.item}>
          ☎ Điện thoại: 0123456789
        </Text>

        <Text style={styles.item}>
          Địa chỉ: Việt Nam
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    padding: 15
  },
  heading: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#1976D2',
    marginVertical: 15
  },
  infoBox: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12
  },
  item: {
    fontSize: 16,
    color: '#444',
    marginVertical: 12
  }
});
