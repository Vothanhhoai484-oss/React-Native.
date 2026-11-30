
import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

const timeSlots = [
  '08:00',
  '09:00',
  '10:00',
  '13:00',
  '14:00',
  '15:00',
  '16:00',
  '17:00',
];

export default function TimeSlot({ selectedTime, onSelect }) {
  return (
    <View>
      <Text style={styles.title}>Chọn giờ đặt lịch</Text>

      <View style={styles.container}>
        {timeSlots.map((time) => (
          <Pressable
            key={time}
            onPress={() => onSelect(time)}
            style={[
              styles.slot,
              selectedTime === time && styles.selected
            ]}
          >
            <Text style={[
              styles.text,
              selectedTime === time && styles.selectedText
            ]}>
              {time}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 12,
    marginTop: 20,
    color: '#795548',
  },
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  slot: {
    width: '22%',
    paddingVertical: 12,
    backgroundColor: '#EEEEEE',
    borderRadius: 8,
    alignItems: 'center',
  },
  selected: {
    backgroundColor: '#795548',
  },
  text: {
    color: '#333',
    fontWeight: 'bold',
  },
  selectedText: {
    color: '#FFFFFF',
  },
});
