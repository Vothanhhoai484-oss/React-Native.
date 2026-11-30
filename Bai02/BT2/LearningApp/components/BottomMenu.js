import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const BottomMenu = () => {
  return (
    <View style={styles.menu}>

      <View style={styles.item}>
        <Text style={styles.icon}>🏠</Text>
        <Text style={styles.active}>Trang chủ</Text>
      </View>

      <View style={styles.item}>
        <Text style={styles.icon}>📚</Text>
        <Text style={styles.text}>Khóa học</Text>
      </View>

      <View style={styles.item}>
        <Text style={styles.icon}>📊</Text>
        <Text style={styles.text}>Thống kê</Text>
      </View>

      <View style={styles.item}>
        <Text style={styles.icon}>👤</Text>
        <Text style={styles.text}>Cá nhân</Text>
      </View>

    </View>
  );
};

const styles = StyleSheet.create({
  menu: {
    height: 70,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
    elevation: 10,
  },

  item: {
    alignItems: 'center',
  },

  icon: {
    fontSize: 22,
  },

  active: {
    fontSize: 11,
    color: '#2196F3',
    fontWeight: 'bold',
    marginTop: 3,
  },

  text: {
    fontSize: 11,
    color: '#777777',
    marginTop: 3,
  },
});

export default BottomMenu;