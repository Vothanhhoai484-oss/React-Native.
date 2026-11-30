
import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function DestinationCard({
  item,
  onPress,
  isFavorite,
  onFavorite
}) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <Image
        source={{ uri: item.image }}
        style={styles.image}
      />

      <TouchableOpacity
        style={styles.heart}
        onPress={onFavorite}
      >
        <Ionicons
          name={isFavorite ? 'heart' : 'heart-outline'}
          size={25}
          color={isFavorite ? '#FF3366' : '#FFFFFF'}
        />
      </TouchableOpacity>

      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.location}>
          📍 {item.location}
        </Text>
        <Text style={styles.price}>{item.price}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    overflow: 'hidden',
    marginBottom: 15,
    elevation: 4
  },
  image: {
    width: '100%',
    height: 145
  },
  heart: {
    position: 'absolute',
    right: 10,
    top: 10,
    backgroundColor: '#5558',
    padding: 7,
    borderRadius: 25
  },
  info: {
    padding: 12
  },
  name: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#173B57'
  },
  location: {
    color: '#777',
    marginTop: 5
  },
  price: {
    color: '#1687D9',
    fontWeight: 'bold',
    marginTop: 8
  }
});
