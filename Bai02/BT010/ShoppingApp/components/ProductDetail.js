
import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

export default function ProductDetail({
  product,
  onBack,
  onAdd
}) {
  if (!product) {
    return (
      <View style={styles.container}>
        <Text>Không tìm thấy sản phẩm!</Text>
        <TouchableOpacity onPress={onBack}>
          <Text>← Quay lại</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onBack}>
        <Text style={styles.back}>← Quay lại</Text>
      </TouchableOpacity>

      <Image
        source={{ uri: product.image }}
        style={styles.image}
        resizeMode="contain"
      />

      <Text style={styles.name}>
        {product.name}
      </Text>

      <Text style={styles.price}>
        {product.price.toLocaleString('vi-VN')} đ
      </Text>

      <Text style={styles.label}>
        Mô tả sản phẩm
      </Text>

      <Text style={styles.description}>
        {product.description}
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={onAdd}
      >
        <Text style={styles.buttonText}>
          🛒 THÊM VÀO GIỎ HÀNG
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 18,
    marginBottom: 20
  },
  back: {
    color: '#2563EB',
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 15
  },
  image: {
    width: '100%',
    height: 250,
    borderRadius: 12,
    backgroundColor: '#F8FAFC'
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E293B',
    marginTop: 18
  },
  price: {
    fontSize: 22,
    color: '#EF4444',
    fontWeight: 'bold',
    marginVertical: 12
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8
  },
  description: {
    color: '#64748B',
    fontSize: 15,
    lineHeight: 23
  },
  button: {
    backgroundColor: '#2563EB',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 25
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold'
  }
});
