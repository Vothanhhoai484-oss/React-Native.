
import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

export default function CartItem({
  item,
  onIncrease,
  onDecrease,
  onRemove
}) {
  return (
    <View style={styles.card}>
      <Image
        source={{ uri: item.image }}
        style={styles.image}
      />

      <View style={styles.info}>
        <Text style={styles.name}>
          {item.name}
        </Text>

        <Text style={styles.price}>
          {item.price.toLocaleString('vi-VN')} đ
        </Text>

        <View style={styles.quantityRow}>
          <TouchableOpacity
            style={styles.quantityButton}
            onPress={onDecrease}
          >
            <Text style={styles.quantityText}>−</Text>
          </TouchableOpacity>

          <Text style={styles.quantity}>
            {item.quantity}
          </Text>

          <TouchableOpacity
            style={styles.quantityButton}
            onPress={onIncrease}
          >
            <Text style={styles.quantityText}>+</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity onPress={onRemove}>
          <Text style={styles.remove}>
            🗑 Xóa sản phẩm
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 14,
    marginBottom: 12
  },
  image: {
    width: 95,
    height: 110,
    borderRadius: 10,
    resizeMode: 'cover'
  },
  info: {
    flex: 1,
    marginLeft: 12
  },
  name: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1E293B'
  },
  price: {
    color: '#EF4444',
    fontWeight: 'bold',
    marginVertical: 7
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8
  },
  quantityButton: {
    backgroundColor: '#DBEAFE',
    width: 30,
    height: 30,
    borderRadius: 7,
    justifyContent: 'center',
    alignItems: 'center'
  },
  quantityText: {
    color: '#1D4ED8',
    fontWeight: 'bold',
    fontSize: 20
  },
  quantity: {
    marginHorizontal: 15,
    fontWeight: 'bold'
  },
  remove: {
    color: '#DC2626',
    fontSize: 12,
    marginTop: 3
  }
});
