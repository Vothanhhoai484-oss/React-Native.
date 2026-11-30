
import React from 'react';

import {
  View,
  Text,
  Pressable,
  StyleSheet
} from 'react-native';

import BookingSummary from '../components/BookingSummary';

export default function ConfirmationScreen({ route, navigation }) {
  const { booking } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.success}>✓</Text>

      <Text style={styles.heading}>
        ĐẶT LỊCH THÀNH CÔNG!
      </Text>

      <Text style={styles.message}>
        Cảm ơn bạn đã sử dụng dịch vụ.
      </Text>

      <BookingSummary booking={booking} />

      <Pressable
        style={styles.button}
        onPress={() => navigation.popToTop()}
      >
        <Text style={styles.buttonText}>VỀ TRANG CHỦ</Text>
      </Pressable>

      <Pressable
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backText}>
          ← Quay lại chỉnh sửa lịch hẹn
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 20,
    justifyContent: 'center',
  },
  success: {
    fontSize: 65,
    color: '#4CAF50',
    textAlign: 'center',
  },
  heading: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#4CAF50',
    textAlign: 'center',
    marginVertical: 10,
  },
  message: {
    fontSize: 16,
    textAlign: 'center',
    color: '#555',
  },
  button: {
    backgroundColor: '#795548',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 15,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  backButton: {
    padding: 15,
    alignItems: 'center',
  },
  backText: {
    color: '#795548',
  },
});
