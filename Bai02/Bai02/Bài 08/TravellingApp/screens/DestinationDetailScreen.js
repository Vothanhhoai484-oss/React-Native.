
import React, { useContext } from 'react';

import {
  View,
  Text,
  Image,
  Pressable,
  ScrollView,
  StyleSheet
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { TravelContext } from '../App';

export default function DestinationDetailScreen({ route }) {
  const { item } = route.params;

  const { favorites, toggleFavorite } = useContext(TravelContext);

  const isFavorite = favorites.some(
    f => f.id === item.id
  );

  return (
    <ScrollView style={styles.container}>
      <Image
        source={{ uri: item.image }}
        style={styles.image}
      />

      <View style={styles.content}>
        <Text style={styles.name}>{item.name}</Text>

        <Text style={styles.location}>
          <Ionicons name="location-outline" size={18} />
          {' '}{item.location}
        </Text>

        <Text style={styles.category}>
          Danh mục: {item.category}
        </Text>

        <Text style={styles.heading}>
          Giới thiệu địa điểm
        </Text>

        <Text style={styles.description}>
          {item.description}
        </Text>

        <Pressable
          style={styles.button}
          onPress={() => toggleFavorite(item)}
        >
          <Text style={styles.buttonText}>
            {isFavorite
              ? '♥ XÓA KHỎI YÊU THÍCH'
              : '♡ THÊM VÀO YÊU THÍCH'}
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF'
  },
  image: {
    width: '100%',
    height: 270
  },
  content: {
    padding: 20
  },
  name: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#1976D2'
  },
  location: {
    fontSize: 16,
    color: '#777',
    marginTop: 10
  },
  category: {
    fontSize: 15,
    color: '#1976D2',
    marginTop: 10
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 25,
    color: '#263238'
  },
  description: {
    fontSize: 16,
    lineHeight: 26,
    color: '#555',
    marginTop: 12
  },
  button: {
    backgroundColor: '#1976D2',
    padding: 16,
    borderRadius: 12,
    marginTop: 25
  },
  buttonText: {
    textAlign: 'center',
    color: '#FFFFFF',
    fontWeight: 'bold'
  }
});
