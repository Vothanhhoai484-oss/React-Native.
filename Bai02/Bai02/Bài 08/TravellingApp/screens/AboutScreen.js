
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Ionicons name="airplane" size={65} color="#1976D2" />

      <Text style={styles.title}>
        TRAVELLING APP
      </Text>

      <Text style={styles.description}>
        TravellingApp là ứng dụng hỗ trợ khám phá
        những địa điểm du lịch nổi tiếng tại Việt Nam.
        Người dùng có thể tìm kiếm địa điểm, xem thông tin
        chi tiết và lưu những nơi yêu thích.
      </Text>

      <Text style={styles.version}>
        Phiên bản 1.0.0
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#1976D2',
    marginVertical: 20
  },
  description: {
    fontSize: 16,
    lineHeight: 26,
    color: '#555',
    textAlign: 'center'
  },
  version: {
    color: '#888',
    marginTop: 25
  }
});
