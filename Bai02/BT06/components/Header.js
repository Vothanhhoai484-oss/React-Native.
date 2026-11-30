
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

export default function Header() {
  return (
    <View style={styles.header}>
      <Text style={styles.logo}>📅 ScheduleApp</Text>

      <Text style={styles.subtitle}>
        Quản lý lịch học thông minh
      </Text>

      <View style={styles.student}>
        <Text style={styles.studentText}>
          Sinh viên: Võ Thanh Hoài
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#2563eb',
    padding: 22,
    paddingTop: 35,
    borderBottomLeftRadius: 22,
    borderBottomRightRadius: 22,
  },
  logo: {
    color: 'white',
    fontSize: 25,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#dbeafe',
    fontSize: 14,
    marginTop: 7,
  },
  student: {
    backgroundColor: '#1d4ed8',
    padding: 11,
    borderRadius: 10,
    marginTop: 18,
  },
  studentText: {
    color: 'white',
    fontSize: 14,
  },
});
