
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AppStateCard({ appState }) {
  const statusMap = {
    active: {
      title: 'Đang hoạt động',
      description: 'Ứng dụng đang hiển thị trên màn hình.',
      color: '#16A34A',
      icon: '🟢'
    },
    background: {
      title: 'Đang chạy nền',
      description: 'Ứng dụng đang ở chế độ Background.',
      color: '#DC2626',
      icon: '🔴'
    },
    inactive: {
      title: 'Tạm thời không hoạt động',
      description: 'Ứng dụng đang ở trạng thái Inactive.',
      color: '#D97706',
      icon: '🟡'
    }
  };

  const status = statusMap[appState] || {
    title: 'Không xác định',
    description: 'Chưa xác định trạng thái ứng dụng.',
    color: '#64748B',
    icon: '⚪'
  };

  return (
    <View style={styles.card}>
      <Text style={styles.heading}>
        📱 TRẠNG THÁI ỨNG DỤNG
      </Text>

      <View style={styles.statusBox}>
        <Text style={styles.icon}>{status.icon}</Text>

        <View style={styles.info}>
          <Text style={[styles.status, { color: status.color }]}>
            {status.title}
          </Text>

          <Text style={styles.description}>
            {status.description}
          </Text>
        </View>
      </View>

      <View style={styles.divider} />

      <Text style={styles.label}>
        AppState hiện tại:
      </Text>

      <Text style={styles.value}>
        {appState}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 15,
    marginBottom: 18,
    elevation: 3
  },
  heading: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 18
  },
  statusBox: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  icon: {
    fontSize: 35,
    marginRight: 15
  },
  info: {
    flex: 1
  },
  status: {
    fontSize: 18,
    fontWeight: 'bold'
  },
  description: {
    color: '#64748B',
    marginTop: 5,
    fontSize: 13
  },
  divider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 15
  },
  label: {
    color: '#64748B',
    fontSize: 13
  },
  value: {
    color: '#2563EB',
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 5
  }
});
