
import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function ResultSummary({
  total,
  remembered,
  review,
  unmarked,
  onRestart,
  onHome,
}) {
  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>🏆</Text>

      <Text style={styles.title}>
        Chúc mừng!
      </Text>

      <Text style={styles.subtitle}>
        Bạn đã hoàn thành bộ từ vựng.
      </Text>

      <View style={styles.summary}>
        <View style={styles.item}>
          <Text style={styles.number}>{total}</Text>
          <Text style={styles.label}>Tổng số thẻ</Text>
        </View>

        <View style={styles.item}>
          <Text style={[styles.number, { color: '#16A34A' }]}>
            {remembered}
          </Text>
          <Text style={styles.label}>Đã nhớ</Text>
        </View>

        <View style={styles.item}>
          <Text style={[styles.number, { color: '#D97706' }]}>
            {review}
          </Text>
          <Text style={styles.label}>Ôn tập</Text>
        </View>
      </View>

      <Text style={styles.unmarked}>
        Chưa đánh dấu: {unmarked} thẻ
      </Text>

      <TouchableOpacity
        style={styles.restart}
        onPress={onRestart}
      >
        <Text style={styles.buttonText}>
          🔄 Học lại
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.home}
        onPress={onHome}
      >
        <Text style={styles.buttonText}>
          🏠 Về trang chủ
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    padding: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  emoji: {
    fontSize: 75,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#4F46E5',
    marginTop: 15,
  },
  subtitle: {
    color: '#64748B',
    marginTop: 10,
    textAlign: 'center',
  },
  summary: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    backgroundColor: '#F1F5F9',
    paddingVertical: 20,
    borderRadius: 18,
    marginVertical: 25,
  },
  item: {
    alignItems: 'center',
  },
  number: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#6366F1',
  },
  label: {
    fontSize: 12,
    color: '#475569',
    marginTop: 7,
  },
  unmarked: {
    color: '#64748B',
    marginBottom: 18,
  },
  restart: {
    backgroundColor: '#6366F1',
    width: '100%',
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginBottom: 12,
  },
  home: {
    backgroundColor: '#0F172A',
    width: '100%',
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
