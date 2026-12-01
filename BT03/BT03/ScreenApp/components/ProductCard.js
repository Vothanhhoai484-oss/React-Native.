
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ProductCard({ product }) {
  return (
    <View style={styles.card}>
      <View style={styles.imageBox}>
        <Text style={styles.image}>{product.image}</Text>
      </View>

      <Text style={styles.name}>{product.name}</Text>

      <Text style={styles.description}>
        {product.description}
      </Text>

      <Text style={styles.price}>
        {product.price.toLocaleString('vi-VN')} đ
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minWidth: 0,
    backgroundColor: '#FFFFFF',
    margin: 7,
    padding: 12,
    borderRadius: 12,
    elevation: 3,
  },

  imageBox: {
    height: 110,
    backgroundColor: '#E8F1FF',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },

  image: {
    fontSize: 48,
  },

  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222222',
    marginBottom: 5,
  },

  description: {
    fontSize: 13,
    color: '#777777',
    marginBottom: 8,
  },

  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#E53935',
  },
});
