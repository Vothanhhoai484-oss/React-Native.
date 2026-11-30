
import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  Alert,
  StyleSheet
} from 'react-native';

import DateSelector from '../components/DateSelector';
import TimeSlot from '../components/TimeSlot';

export default function BookingScreen({ route, navigation }) {
  const { service } = route.params;

  const [customerName, setCustomerName] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');

  const handleConfirm = () => {
    if (!customerName.trim()) {
      Alert.alert('Thông báo', 'Vui lòng nhập tên khách hàng!');
      return;
    }

    if (!selectedDate || !selectedTime) {
      Alert.alert('Thông báo', 'Vui lòng chọn ngày và giờ!');
      return;
    }

    const booking = {
      customerName: customerName.trim(),
      service,
      date: selectedDate,
      time: selectedTime,
    };

    navigation.navigate('Confirmation', { booking });
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>ĐẶT LỊCH DỊCH VỤ</Text>

      <Text style={styles.service}>
        Dịch vụ: {service.name}
      </Text>

      <Text style={styles.label}>Họ và tên khách hàng</Text>

      <TextInput
        style={styles.input}
        placeholder="Nhập tên của bạn"
        value={customerName}
        onChangeText={setCustomerName}
      />

      <DateSelector
        selectedDate={selectedDate}
        onSelect={setSelectedDate}
      />

      <TimeSlot
        selectedTime={selectedTime}
        onSelect={setSelectedTime}
      />

      <Pressable
        style={styles.button}
        onPress={handleConfirm}
      >
        <Text style={styles.buttonText}>XÁC NHẬN ĐẶT LỊCH</Text>
      </Pressable>

      <Pressable
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backText}>← Quay lại</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 20,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#795548',
    marginBottom: 15,
  },
  service: {
    fontSize: 17,
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#BBBBBB',
    borderRadius: 10,
    padding: 14,
    marginBottom: 25,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#795548',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 25,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  backButton: {
    padding: 15,
    alignItems: 'center',
  },
  backText: {
    color: '#795548',
    fontSize: 16,
  },
});
