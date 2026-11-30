
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        XIN CHÀO REACT NATIVE!
      </Text>

      <Text style={styles.emoji}>👋🎉</Text>

      <Text style={styles.name}>
        Mình là Võ Thanh Hoài
      </Text>

      <Text style={styles.info}>
        Sinh viên lớp CĐ-CNTT18A14
      </Text>

      <Text style={styles.school}>
        Trường Cao đẳng Kỹ thuật Công nghệ Nha Trang
      </Text>

      <Text style={styles.message}>
        Rất vui được làm quen với React Native!
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#38BDF8',
    textAlign: 'center',
    marginBottom: 25,
  },
  emoji: {
    fontSize: 55,
    marginBottom: 20,
  },
  name: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#FACC15',
    marginBottom: 15,
  },
  info: {
    fontSize: 19,
    color: '#FFFFFF',
    marginBottom: 12,
  },
  school: {
    fontSize: 17,
    color: '#A5F3FC',
    textAlign: 'center',
    marginBottom: 20,
  },
  message: {
    fontSize: 17,
    color: '#4ADE80',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});
