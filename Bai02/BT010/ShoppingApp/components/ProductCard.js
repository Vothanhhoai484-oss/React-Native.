
import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

export default function ProductCard({ product, onPress }) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Image
        source={{ uri: product.image }}
        style={styles.image}
      />

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>

        <Text style={styles.price}>
          {product.price.toLocaleString('vi-VN')} đ
        </Text>

        <View style={styles.button}>
          <Text style={styles.buttonText}>
            Xem chi tiết
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    marginBottom: 15,
    overflow: 'hidden',
    elevation: 3
  },
  image: {
    width: '100%',
    height: 125,
    resizeMode: 'cover'
  },
  info: {
    padding: 11
  },
  name: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1E293B',
    minHeight: 38
  },
  price: {
    color: '#EF4444',
    fontSize: 14,
    fontWeight: 'bold',
    marginVertical: 9
  },
  button: {
    backgroundColor: '#2563EB',
    padding: 9,
    borderRadius: 8,
    alignItems: 'center'
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 12
  }
});
