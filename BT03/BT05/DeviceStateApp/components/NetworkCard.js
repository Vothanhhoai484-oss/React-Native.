
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function NetworkCard({ network }) {
  const connected = network.isConnected === true;
  const checking = network.isConnected === null;

  const statusColor = checking
    ? '#64748B'
    : connected
      ? '#16A34A'
      : '#DC2626';

  const statusText = checking
    ? 'Đang kiểm tra kết nối'
    : connected
      ? 'Đang kết nối mạng'
      : 'Mất kết nối mạng';

  const networkTypes = {
    wifi: 'Wi-Fi',
    cellular: 'Dữ liệu di động',
    ethernet: 'Ethernet',
    bluetooth: 'Bluetooth',
    vpn: 'VPN',
    none: 'Không có mạng',
    unknown: 'Không xác định'
  };

  const internetText =
    network.isInternetReachable === null
      ? 'Chưa xác định'
      : network.isInternetReachable
        ? 'Có thể truy cập Internet'
        : 'Không thể truy cập Internet';

  return (
    <View style={styles.card}>
      <Text style={styles.heading}>
        🌐 TRẠNG THÁI KẾT NỐI MẠNG
      </Text>

      <View style={styles.statusRow}>
        <View
          style={[
            styles.dot,
            { backgroundColor: statusColor }
          ]}
        />

        <Text style={[styles.status, { color: statusColor }]}>
          {statusText}
        </Text>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.label}>Loại kết nối</Text>
        <Text style={styles.value}>
          {networkTypes[network.type] || network.type}
        </Text>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.label}>Trạng thái Internet</Text>
        <Text style={styles.value}>{internetText}</Text>
      </View>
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
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18
  },
  dot: {
    width: 13,
    height: 13,
    borderRadius: 7,
    marginRight: 10
  },
  status: {
    fontSize: 17,
    fontWeight: 'bold'
  },
  infoBox: {
    backgroundColor: '#F8FAFC',
    padding: 13,
    borderRadius: 10,
    marginTop: 8
  },
  label: {
    color: '#64748B',
    fontSize: 13
  },
  value: {
    color: '#1E293B',
    fontWeight: 'bold',
    fontSize: 15,
    marginTop: 5
  }
});
