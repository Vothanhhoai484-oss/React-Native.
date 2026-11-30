
import React from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';

export default function ServiceCard({ service, onPress }) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Image source={{ uri: service.image }} style={styles.image} />

      <View style={styles.info}>
        <Text style={styles.name}>{service.name}</Text>
        <Text style={styles.duration}>Thời lượng: {service.duration}</Text>
        <Text style={styles.price}>
          Giá: {service.price.toLocaleString('vi-VN')}đ
        </Text>
        <Text style={styles.detail}>Xem chi tiết →</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    marginBottom: 15,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 3,
  },
  image: {
    width: 115,
    height: 125,
  },
  info: {
    flex: 1,
    padding: 12,
    justifyContent: 'center',
  },
  name: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#795548',
  },
  duration: {
    fontSize: 14,
    marginTop: 7,
    color: '#555',
  },
  price: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#D2691E',
    marginTop: 5,
  },
  detail: {
    color: '#795548',
    marginTop: 7,
    fontWeight: 'bold',
  },
});
