
import React, { useState, useContext } from 'react';

import {
  View,
  Text,
  Image,
  TextInput,
  FlatList,
  StyleSheet
} from 'react-native';

import TravelHeader from '../components/TravelHeader';
import DestinationCard from '../components/DestinationCardNew';
import CategoryList from '../components/CategoryList';

import destinations from '../data/destinations';
import { TravelContext } from '../App';

export default function HomeScreen({ navigation }) {
  const { favorites, toggleFavorite } = useContext(TravelContext);

  const [category, setCategory] = useState('Tất cả');
  const [keyword, setKeyword] = useState('');

  const filtered = destinations.filter(item => {
    const matchCategory =
      category === 'Tất cả' || item.category === category;

    const matchKeyword =
      item.name.toLowerCase().includes(keyword.toLowerCase());

    return matchCategory && matchKeyword;
  });

  return (
    <View style={styles.container}>
      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <DestinationCard
            item={item}
            onPress={() =>
              navigation.navigate('Detail', { item })
            }
            isFavorite={favorites.some(f => f.id === item.id)}
            onFavorite={() => toggleFavorite(item)}
          />
        )}
        ListHeaderComponent={
          <View>
            <TravelHeader />

            <Image
              source={{
                uri: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1000'
              }}
              style={styles.banner}
            />

            <Text style={styles.bannerTitle}>
              KHÁM PHÁ THẾ GIỚI
            </Text>

            <Text style={styles.bannerSubtitle}>
              Những chuyến đi tuyệt vời đang chờ bạn!
            </Text>

            <Text style={styles.heading}>
              Bạn muốn đi đâu?
            </Text>

            <TextInput
              style={styles.search}
              placeholder="Tìm kiếm địa điểm..."
              value={keyword}
              onChangeText={setKeyword}
            />

            <Text style={styles.heading}>
              Danh mục du lịch
            </Text>

            <CategoryList
              selected={category}
              onSelect={setCategory}
            />

            <Text style={styles.heading}>
              Địa điểm nổi bật
            </Text>
          </View>
        }
        ListEmptyComponent={
          <Text style={styles.empty}>
            Không tìm thấy địa điểm.
          </Text>
        }
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    paddingHorizontal: 15
  },
  banner: {
    width: '100%',
    height: 190,
    borderRadius: 15
  },
  bannerTitle: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#1976D2',
    marginTop: 12
  },
  bannerSubtitle: {
    color: '#777',
    marginTop: 5
  },
  heading: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#263238',
    marginVertical: 15
  },
  search: {
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#DDDDDD',
    fontSize: 15
  },
  empty: {
    textAlign: 'center',
    color: '#888',
    marginTop: 30
  }
});
