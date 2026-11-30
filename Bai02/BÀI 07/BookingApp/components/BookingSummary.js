
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function BookingSummary({ booking }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>THÔNG TIN ĐẶT LỊCH</Text>

      <Text style={styles.item}>
        Khách hàng: {booking.customerName}
      </Text>

      <Text style={styles.item}>
        Dịch vụ: {booking.service.name}
      </Text>

      <Text style={styles.item}>
        Thời lượng: {booking.service.duration}
      </Text>

      <Text style={styles.item}>
        Ngày hẹn: {booking.date.split('-').reverse().join('/')}
      </Text>

      <Text style={styles.item}>
        Giờ hẹn: {booking.time}
      </Text>

      <Text style={styles.price}>
        Tổng tiền: {booking.service.price.toLocaleString('vi-VN')}đ
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFF8F0',
    padding: 18,
    borderRadius: 12,
    marginVertical: 15,
  },
  title: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#795548',
    marginBottom: 15,
  },
  item: {
    fontSize: 16,
    color: '#333',
    marginVertical: 6,
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#D2691E',
    marginTop: 12,
  },
});
