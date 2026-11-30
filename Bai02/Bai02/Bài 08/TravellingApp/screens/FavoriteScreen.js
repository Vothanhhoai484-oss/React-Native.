
import React, { useContext } from 'react';

import {
  View,
  Text,
  FlatList,
  StyleSheet
} from 'react-native';

import FavoriteCard from '../components/FavoriteCard';
import { TravelContext } from '../App';

export default function FavoriteScreen({ navigation }) {
  const { favorites, toggleFavorite } = useContext(TravelContext);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        ĐỊA ĐIỂM YÊU THÍCH
      </Text>

      {favorites.length === 0 ? (
        <Text style={styles.empty}>
          Bạn chưa có địa điểm yêu thích nào.
        </Text>
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <FavoriteCard
              item={item}
              onPress={() =>
                navigation.navigate('Detail', { item })
              }
              onRemove={() => toggleFavorite(item)}
            />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    padding: 15
  },
  heading: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#1976D2',
    marginVertical: 15
  },
  empty: {
    textAlign: 'center',
    color: '#888',
    fontSize: 16,
    marginTop: 40
  }
});
