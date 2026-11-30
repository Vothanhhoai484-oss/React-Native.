
import React from 'react';
import {
  View,
  Text,
  ImageBackground,
  ScrollView,
  StyleSheet
} from 'react-native';

import ServiceCard from '../components/ServiceCard';

const services = [
  {
    id: '1',
    name: 'Chăm sóc da mặt',
    duration: '60 phút',
    price: 250000,
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600',
    description: 'Chăm sóc và làm sạch da mặt chuyên sâu.'
  },
  {
    id: '2',
    name: 'Massage thư giãn',
    duration: '90 phút',
    price: 350000,
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600',
    description: 'Massage giúp cơ thể thư giãn và giảm căng thẳng.'
  },
  {
    id: '3',
    name: 'Gội đầu dưỡng sinh',
    duration: '45 phút',
    price: 150000,
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600',
    description: 'Gội đầu kết hợp thư giãn và chăm sóc tóc.'
  },
];

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView style={styles.container}>
      <ImageBackground
        source={{
          uri: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1000'
        }}
        style={styles.banner}
        imageStyle={{ borderRadius: 15 }}
      >
        <View style={styles.overlay}>
          <Text style={styles.bannerTitle}>BEAUTY BOOKING</Text>
          <Text style={styles.bannerText}>
            Đặt lịch chăm sóc bản thân ngay hôm nay!
          </Text>
        </View>
      </ImageBackground>

      <Text style={styles.heading}>DỊCH VỤ CỦA CHÚNG TÔI</Text>

      {services.map((service) => (
        <ServiceCard
          key={service.id}
          service={service}
          onPress={() =>
            navigation.navigate('ServiceDetail', { service })
          }
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F5F1',
    padding: 15,
  },
  banner: {
    height: 180,
    justifyContent: 'center',
    marginBottom: 25,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    padding: 20,
    borderRadius: 15,
  },
  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
  },
  bannerText: {
    color: '#FFFFFF',
    fontSize: 15,
    marginTop: 10,
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#795548',
    marginBottom: 15,
  },
});
