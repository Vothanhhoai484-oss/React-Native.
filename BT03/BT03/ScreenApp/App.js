
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  FlatList,
  SafeAreaView,
  useWindowDimensions
} from 'react-native';

import ProductCard from './components/ProductCard';

// Danh sách 6 sản phẩm
const products = [
  {
    id: '1',
    name: 'iPhone 16',
    description: 'Điện thoại Apple',
    price: 22000000,
    image: '📱'
  },
  {
    id: '2',
    name: 'MacBook Air',
    description: 'Laptop mỏng nhẹ',
    price: 28000000,
    image: '💻'
  },
  {
    id: '3',
    name: 'AirPods Pro',
    description: 'Tai nghe không dây',
    price: 5500000,
    image: '🎧'
  },
  {
    id: '4',
    name: 'Apple Watch',
    description: 'Đồng hồ thông minh',
    price: 8500000,
    image: '⌚'
  },
  {
    id: '5',
    name: 'iPad Air',
    description: 'Máy tính bảng',
    price: 16000000,
    image: '📲'
  },
  {
    id: '6',
    name: 'Loa Bluetooth',
    description: 'Loa nghe nhạc',
    price: 1200000,
    image: '🔊'
  }
];

export default function App() {
  // Lấy kích thước vùng hiển thị
  const { width, height } = useWindowDimensions();

  // Xác định hướng màn hình
  const orientation = width > height ? 'Ngang' : 'Dọc';

  // Tự động xác định số cột
  let numColumns = 1;

  if (width >= 900) {
    numColumns = 3;
  } else if (width >= 600) {
    numColumns = 2;
  }

  return (
    <SafeAreaView style={styles.container}>

      {/* Tiêu đề ứng dụng */}
      <View style={styles.header}>
        <Text style={styles.title}>
          SCREEN APP
        </Text>

        <Text style={styles.subtitle}>
          Responsive Product App
        </Text>
      </View>

      {/* Thông tin màn hình */}
      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>
          THÔNG TIN MÀN HÌNH
        </Text>

        <Text style={styles.infoText}>
          Chiều rộng: {Math.round(width)} px
        </Text>

        <Text style={styles.infoText}>
          Chiều cao: {Math.round(height)} px
        </Text>

        <Text style={styles.infoText}>
          Hướng màn hình: {orientation}
        </Text>

        <Text style={styles.infoText}>
          Số cột sản phẩm: {numColumns}
        </Text>
      </View>

      {/* Danh sách sản phẩm */}
      <Text style={styles.sectionTitle}>
        DANH SÁCH 6 SẢN PHẨM
      </Text>

      <FlatList
        key={numColumns}
        data={products}
        numColumns={numColumns}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProductCard product={item} />
        )}
        contentContainerStyle={styles.list}
      />

      {/* Chân trang */}
      <Text style={styles.footer}>
        © 2026 - SCREEN APP
      </Text>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F5FA',
  },

  header: {
    backgroundColor: '#1565C0',
    padding: 20,
    alignItems: 'center',
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  subtitle: {
    fontSize: 13,
    color: '#E3F2FD',
    marginTop: 5,
  },

  infoBox: {
    backgroundColor: '#FFFFFF',
    margin: 12,
    padding: 14,
    borderRadius: 12,
    elevation: 2,
  },

  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1565C0',
    marginBottom: 8,
  },

  infoText: {
    fontSize: 14,
    color: '#333333',
    marginVertical: 3,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1565C0',
    marginHorizontal: 15,
    marginBottom: 5,
  },

  list: {
    paddingHorizontal: 7,
    paddingBottom: 10,
  },

  footer: {
    textAlign: 'center',
    padding: 12,
    backgroundColor: '#FFFFFF',
    color: '#777777',
    fontSize: 12,
  },
});
