
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Header() {
  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.greeting}>
          Xin chào, sinh viên! 👋
        </Text>
        <Text style={styles.name}>
          Nguyễn Văn A
        </Text>
        <Text style={styles.info}>
          MSSV: 18A00001
        </Text>
        <Text style={styles.info}>
          Ngành: Công nghệ thông tin
        </Text>
      </View>

      <View style={styles.avatar}>
        <Text style={styles.avatarText}>A</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#2563EB',
    padding: 22,
    paddingTop: 35,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greeting: {
    color: '#DBEAFE',
    fontSize: 15,
  },
  name: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: 'bold',
    marginTop: 8,
  },
  info: {
    color: '#DBEAFE',
    fontSize: 13,
    marginTop: 5,
  },
  avatar: {
    width: 55,
    height: 55,
    borderRadius: 30,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#2563EB',
    fontSize: 25,
    fontWeight: 'bold',
  },
});

