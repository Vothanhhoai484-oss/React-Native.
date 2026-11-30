import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
} from 'react-native';

import ProductCard from './components/ProductCard';

const products = [
  {
    id: '1',
    name: 'iPhone 16',
    price: '22.990.000đ',
    description:
      'Điện thoại Apple thiết kế hiện đại, hiệu năng mạnh mẽ và camera chất lượng cao.',
    image:
      'https://images.unsplash.com/photo-1592286927505-2fd5c2f9e3c6?auto=format&fit=crop&w=800&q=80',
  },

  {
    id: '2',
    name: 'MacBook Air M3',
    price: '24.990.000đ',
    description:
      'Laptop mỏng nhẹ, hiệu năng cao, phù hợp học tập, lập trình và làm việc.',
    image:
      'https://images.unsplash.com/photo-1517336714739-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
  },

  {
    id: '3',
    name: 'AirPods Pro',
    price: '5.990.000đ',
    description:
      'Tai nghe không dây với khả năng chống ồn và chất lượng âm thanh tốt.',
    image:
      'https://images.unsplash.com/photo-1600294037681-c4345787a8f4?auto=format&fit=crop&w=800&q=80',
  },

  {
    id: '4',
    name: 'Apple Watch',
    price: '8.490.000đ',
    description:
      'Đồng hồ thông minh hỗ trợ theo dõi sức khỏe và kết nối điện thoại.',
    image:
      'https://images.unsplash.com/photo-1546868871-7041f2a55e5a?auto=format&fit=crop&w=800&q=80',
  },

  {
    id: '5',
    name: 'iPad Pro',
    price: '27.990.000đ',
    description:
      'Máy tính bảng cao cấp, màn hình sắc nét, phù hợp học tập và giải trí.',
    image:
      'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=800&q=80',
  },

  {
    id: '6',
    name: 'Bàn phím cơ',
    price: '1.490.000đ',
    description:
      'Bàn phím cơ thiết kế hiện đại, cảm giác gõ tốt, phù hợp học tập và chơi game.',
    image:
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80',
  },
];

const App = () => {
  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>
          TECH STORE
        </Text>

        <Text style={styles.subtitle}>
          CỬA HÀNG THIẾT BỊ CÔNG NGHỆ
        </Text>
      </View>

      {/* NỘI DUNG */}
      <View style={styles.content}>

        <Text style={styles.heading}>
          Sản phẩm nổi bật
        </Text>

        <Text style={styles.total}>
          Có {products.length} sản phẩm
        </Text>

        {/* FLATLIST */}
        <FlatList
          data={products}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ProductCard
              image={item.image}
              name={item.name}
              price={item.price}
              description={item.description}
            />
          )}
          showsVerticalScrollIndicator={false}
        />

      </View>

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },

  header: {
    backgroundColor: '#1565C0',
    paddingTop: 45,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  subtitle: {
    color: '#E3F2FD',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 6,
  },

  content: {
    flex: 1,
    padding: 15,
  },

  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#222222',
    marginBottom: 4,
  },

  total: {
    fontSize: 14,
    color: '#777777',
    marginBottom: 15,
  },
});

export default App;