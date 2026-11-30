
import React, { useState } from 'react';

import {
  View,
  Text,
  Switch,
  StyleSheet
} from 'react-native';

export default function SettingsScreen() {
  const [notifications, setNotifications] = useState(true);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>CÀI ĐẶT</Text>

      <View style={styles.row}>
        <View>
          <Text style={styles.title}>
            Thông báo
          </Text>

          <Text style={styles.subtitle}>
            Nhận thông tin và cập nhật du lịch
          </Text>
        </View>

        <Switch
          value={notifications}
          onValueChange={setNotifications}
          trackColor={{ true: '#1976D2' }}
        />
      </View>

      <Text style={styles.status}>
        Trạng thái: {notifications ? 'Đang bật' : 'Đang tắt'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    padding: 20
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1976D2',
    marginBottom: 20
  },
  row: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  title: {
    fontSize: 17,
    fontWeight: 'bold'
  },
  subtitle: {
    color: '#777',
    marginTop: 6
  },
  status: {
    marginTop: 20,
    color: '#555'
  }
});
