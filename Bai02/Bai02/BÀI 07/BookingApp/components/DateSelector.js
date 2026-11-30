
import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

export default function DateSelector({ selectedDate, onSelect }) {
  const dates = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() + index + 1);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  });

  return (
    <View>
      <Text style={styles.title}>Chọn ngày đặt lịch</Text>

      <View style={styles.container}>
        {dates.map((date) => {
          const active = selectedDate === date;

          return (
            <Pressable
              key={date}
              onPress={() => onSelect(date)}
              style={[
                styles.date,
                active && styles.selected
              ]}
            >
              <Text style={[
                styles.dateText,
                active && styles.selectedText
              ]}>
                {date.slice(8, 10)}/{date.slice(5, 7)}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#795548',
  },
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  date: {
    padding: 12,
    backgroundColor: '#EEEEEE',
    borderRadius: 8,
  },
  selected: {
    backgroundColor: '#795548',
  },
  dateText: {
    color: '#333',
    fontWeight: 'bold',
  },
  selectedText: {
    color: '#FFFFFF',
  },
});
