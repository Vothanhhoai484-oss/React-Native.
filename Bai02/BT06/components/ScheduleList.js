
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

export default function ScheduleList({ schedules }) {
  return (
    <View>
      <Text style={styles.heading}>
        Danh sách môn học
      </Text>

      {schedules.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>📭</Text>

          <Text style={styles.emptyTitle}>
            Hôm nay không có lịch học
          </Text>

          <Text style={styles.emptyText}>
            Bạn có thể nghỉ ngơi hoặc tự học nhé!
          </Text>
        </View>
      ) : (
        schedules.map((item) => (
          <View
            key={item.id}
            style={[
              styles.card,
              { borderLeftColor: item.color },
            ]}
          >
            <Text style={styles.subject}>
              {item.subject}
            </Text>

            <View style={styles.info}>
              <Text style={styles.infoText}>
                🕒 {item.time}
              </Text>

              <Text style={styles.infoText}>
                📍 {item.room}
              </Text>

              <Text style={styles.infoText}>
                👨‍🏫 {item.teacher}
              </Text>
            </View>

            <View
              style={[
                styles.colorTag,
                { backgroundColor: item.color },
              ]}
            />
          </View>
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  heading: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 15,
  },
  card: {
    backgroundColor: 'white',
    padding: 17,
    borderRadius: 13,
    marginBottom: 13,
    borderLeftWidth: 5,
    elevation: 2,
  },
  subject: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 12,
  },
  info: {
    gap: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#64748b',
  },
  colorTag: {
    width: 35,
    height: 5,
    borderRadius: 5,
    marginTop: 12,
  },
  empty: {
    backgroundColor: 'white',
    padding: 30,
    borderRadius: 15,
    alignItems: 'center',
    elevation: 2,
  },
  emptyIcon: {
    fontSize: 45,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#334155',
    marginTop: 12,
    textAlign: 'center',
  },
  emptyText: {
    color: '#64748b',
    fontSize: 14,
    marginTop: 8,
    textAlign: 'center',
  },
});
