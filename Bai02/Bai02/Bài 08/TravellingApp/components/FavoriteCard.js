
import React from 'react';
import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

export default function FavoriteCard({
  item,
  onPress,
  onRemove
}) {
  return (
    <View style={styles.card}>
      <Pressable
        style={styles.content}
        onPress={onPress}
      >
        <Image
          source={{ uri: item.image }}
          style={styles.image}
        />

        <View style={{ flex: 1 }}>
          <Text style={styles.name}>
            {item.name}
          </Text>

          <Text style={styles.location}>
            {item.location}
          </Text>
        </View>
      </Pressable>

      <Pressable
        onPress={onRemove}
        hitSlop={10}
      >
        <Ionicons
          name="heart"
          size={26}
          color="#E53935"
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 9,
    marginVertical: 8,
    elevation: 2
  },
  content: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center'
  },
  image: {
    width: 90,
    height: 85,
    borderRadius: 10,
    marginRight: 12
  },
  name: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#263238'
  },
  location: {
    color: '#777',
    marginTop: 7
  }
});
