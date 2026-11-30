import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const CourseCard = ({ icon, title, teacher, progress }) => {
  return (
    <View style={styles.card}>

      <View style={styles.iconBox}>
        <Text style={styles.icon}>
          {icon}
        </Text>
      </View>

      <View style={styles.content}>

        <Text style={styles.title}>
          {title}
        </Text>

        <Text style={styles.teacher}>
          Giảng viên: {teacher}
        </Text>

        <View style={styles.progressBackground}>
          <View
            style={[
              styles.progress,
              { width: `${progress}%` },
            ]}
          />
        </View>

        <Text style={styles.progressText}>
          Hoàn thành {progress}%
        </Text>

      </View>

    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 15,
    marginBottom: 12,
    elevation: 3,
  },

  iconBox: {
    width: 55,
    height: 55,
    borderRadius: 12,
    backgroundColor: '#E3F2FD',
    justifyContent: 'center',
    alignItems: 'center',
  },

  icon: {
    fontSize: 28,
  },

  content: {
    flex: 1,
    marginLeft: 12,
  },

  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222222',
  },

  teacher: {
    fontSize: 13,
    color: '#777777',
    marginTop: 5,
  },

  progressBackground: {
    height: 7,
    backgroundColor: '#E0E0E0',
    borderRadius: 10,
    marginTop: 10,
    overflow: 'hidden',
  },

  progress: {
    height: 7,
    backgroundColor: '#2196F3',
    borderRadius: 10,
  },

  progressText: {
    fontSize: 11,
    color: '#555555',
    marginTop: 5,
  },
});

export default CourseCard;