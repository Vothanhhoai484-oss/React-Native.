import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';

import Header from './components/Header';
import StatCard from './components/StatCard';
import CourseCard from './components/CourseCard';
import BottomMenu from './components/BottomMenu';

const App = () => {
  return (
    <View style={styles.container}>

      <Header />

      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
      >

        <Text style={styles.welcome}>
          Xin chào, Võ Thanh Hoài! 👋
        </Text>

        <Text style={styles.description}>
          Chào mừng bạn quay trở lại LearningApp.
        </Text>

        <Text style={styles.sectionTitle}>
          Thống kê học tập
        </Text>

        <View style={styles.stats}>
          <StatCard
            icon="📚"
            number="12"
            title="Khóa học"
          />

          <StatCard
            icon="📝"
            number="35"
            title="Bài học"
          />

          <StatCard
            icon="🏆"
            number="8"
            title="Chứng chỉ"
          />
        </View>

        <Text style={styles.sectionTitle}>
          Danh sách môn học
        </Text>

        <CourseCard
          icon="⚛️"
          title="React Native"
          teacher="Nguyễn Văn A"
          progress={80}
        />

        <CourseCard
          icon="💻"
          title="JavaScript"
          teacher="Trần Văn B"
          progress={65}
        />

        <CourseCard
          icon="🌐"
          title="Thiết kế Web"
          teacher="Lê Văn C"
          progress={45}
        />

        <CourseCard
          icon="🐍"
          title="Lập trình Python"
          teacher="Phạm Văn D"
          progress={30}
        />

      </ScrollView>

      <BottomMenu />

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },

  content: {
    flex: 1,
    padding: 15,
  },

  welcome: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#222222',
    marginTop: 10,
  },

  description: {
    fontSize: 14,
    color: '#777777',
    marginTop: 5,
    marginBottom: 20,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222222',
    marginBottom: 12,
    marginTop: 5,
  },

  stats: {
    flexDirection: 'row',
    marginBottom: 20,
  },
});

export default App;