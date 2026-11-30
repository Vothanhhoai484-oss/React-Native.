
import React from 'react';
import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet
} from 'react-native';

export default function ServiceDetailScreen({ route, navigation }) {
  const { service } = route.params;

  return (
    <View style={styles.container}>
      <Image source={{ uri: service.image }} style={styles.image} />

      <Text style={styles.name}>{service.name}</Text>

      <Text style={styles.description}>
        {service.description}
      </Text>

      <Text style={styles.info}>
        Thời lượng: {service.duration}
      </Text>

      <Text style={styles.price}>
        Giá: {service.price.toLocaleString('vi-VN')}đ
      </Text>

      <Pressable
        style={styles.button}
        onPress={() =>
          navigation.navigate('Booking', { service })
        }
      >
        <Text style={styles.buttonText}>ĐẶT LỊCH NGAY</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 20,
  },
  image: {
    width: '100%',
    height: 230,
    borderRadius: 15,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#795548',
    marginTop: 20,
  },
  description: {
    fontSize: 16,
    marginVertical: 15,
    color: '#555',
  },
  info: {
    fontSize: 17,
    marginVertical: 8,
  },
  price: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#D2691E',
    marginVertical: 10,
  },
  button: {
    backgroundColor: '#795548',
    padding: 16,
    borderRadius: 10,
    marginTop: 20,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },
});
