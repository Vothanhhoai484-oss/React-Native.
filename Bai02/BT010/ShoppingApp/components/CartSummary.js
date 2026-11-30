
import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

export default function CartSummary({
  totalQuantity = 0,
  totalPrice = 0,
  onCheckout
}) {
  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        📦 TỔNG ĐƠN HÀNG
      </Text>

      <View style={styles.row}>
        <Text style={styles.label}>
          Tổng số lượng:
        </Text>

        <Text style={styles.value}>
          {totalQuantity} sản phẩm
        </Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>
          Tổng tiền:
        </Text>

        <Text style={styles.total}>
          {totalPrice.toLocaleString('vi-VN')} đ
        </Text>
      </View>

      <View style={styles.divider} />

      <TouchableOpacity
        style={styles.button}
        onPress={onCheckout}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>
          💳 TIẾN HÀNH THANH TOÁN
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
    marginTop: 15,
    marginBottom: 20,
    elevation: 3
  },

  title: {
    fontSize: 19,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#1E293B'
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15
  },

  label: {
    color: '#64748B',
    fontSize: 15
  },

  value: {
    color: '#1E293B',
    fontWeight: 'bold',
    fontSize: 15
  },

  total: {
    color: '#EF4444',
    fontWeight: 'bold',
    fontSize: 19
  },

  divider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 10
  },

  button: {
    backgroundColor: '#16A34A',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15
  }
});
