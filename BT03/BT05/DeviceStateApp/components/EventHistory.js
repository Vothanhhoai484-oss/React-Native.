
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function EventHistory({ events }) {
  return (
    <View style={styles.card}>
      <Text style={styles.heading}>
        📋 LỊCH SỬ SỰ KIỆN
      </Text>

      <Text style={styles.subtitle}>
        5 sự kiện gần nhất
      </Text>

      {events.length === 0 ? (
        <Text style={styles.empty}>
          Chưa có sự kiện nào.
        </Text>
      ) : (
        events.map((event, index) => (
          <View key={event.id} style={styles.event}>
            <View style={styles.number}>
              <Text style={styles.numberText}>
                {index + 1}
              </Text>
            </View>

            <View style={styles.eventInfo}>
              <Text style={styles.title}>
                {event.title}
              </Text>

              <Text style={styles.description}>
                {event.description}
              </Text>

              <Text style={styles.time}>
                🕒 {event.time}
              </Text>
            </View>
          </View>
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 15,
    elevation: 3
  },
  heading: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E293B'
  },
  subtitle: {
    color: '#64748B',
    fontSize: 12,
    marginTop: 5,
    marginBottom: 15
  },
  empty: {
    color: '#94A3B8',
    textAlign: 'center',
    padding: 20
  },
  event: {
    flexDirection: 'row',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0'
  },
  number: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12
  },
  numberText: {
    color: '#2563EB',
    fontWeight: 'bold'
  },
  eventInfo: {
    flex: 1
  },
  title: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1E293B'
  },
  description: {
    fontSize: 13,
    color: '#475569',
    marginTop: 4
  },
  time: {
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 5
  }
});
