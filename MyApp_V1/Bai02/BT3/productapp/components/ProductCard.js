import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

const ProductCard = ({ image, name, price, description }) => {
  return (
    <View style={styles.card}>

      <Image
        source={{ uri: image }}
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.info}>

        <Text style={styles.name}>
          {name}
        </Text>

        <Text style={styles.description}>
          {description}
        </Text>

        <Text style={styles.price}>
          {price}
        </Text>

      </View>

    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    marginBottom: 15,
    overflow: 'hidden',
    elevation: 4,
  },

  image: {
    width: '100%',
    height: 180,
  },

  info: {
    padding: 15,
  },

  name: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#222222',
    marginBottom: 6,
  },

  description: {
    fontSize: 14,
    color: '#666666',
    lineHeight: 20,
    marginBottom: 10,
  },

  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#E53935',
  },
});

export default ProductCard;