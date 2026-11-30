
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function WeekCalendar({
  weekDays,
  selectedDay,
  onSelectDay,
}) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Chọn ngày học
      </Text>

      <View style={styles.days}>
        {weekDays.map((item) => {
          const active = selectedDay === item.day;

          return (
            <TouchableOpacity
              key={item.day}
              style={[
                styles.dayItem,
                active && styles.activeDay,
              ]}
              onPress={() => onSelectDay(item.day)}
            >
              <Text
                style={[
                  styles.dayLabel,
                  active && styles.activeText,
                ]}
              >
                {item.label}
              </Text>

              <Text
                style={[
                  styles.dayNumber,
                  active && styles.activeText,
                ]}
              >
                {item.date.getDate()}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 15,
    elevation: 3,
    marginBottom: 22,
  },
  title: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 15,
  },
  days: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dayItem: {
    alignItems: 'center',
    paddingVertical: 11,
    paddingHorizontal: 6,
    borderRadius: 12,
    minWidth: 39,
  },
  activeDay: {
    backgroundColor: '#2563eb',
  },
  dayLabel: {
    fontSize: 12,
    color: '#64748b',
    marginBottom: 8,
  },
  dayNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  activeText: {
    color: 'white',
  },
});
