
import React, { useState } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  View,
  Text,
  ScrollView,
} from 'react-native';

import Header from './components/Header';
import WeekCalendar from './components/WeekCalendar';
import ScheduleList from './components/ScheduleList';

// Lấy ngày đầu tuần (thứ Hai)
const today = new Date();
const monday = new Date(today);
const dayOfWeek = today.getDay();
monday.setDate(today.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1));

const weekDays = Array.from({ length: 7 }, (_, index) => {
  const date = new Date(monday);
  date.setDate(monday.getDate() + index);

  return {
    date: date,
    day: index,
    label: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'][index],
  };
});

// Dữ liệu lịch học mẫu
const schedules = [
  {
    id: '1',
    day: 0,
    subject: 'Lập trình React Native',
    room: 'Phòng A101',
    time: '07:00 - 09:00',
    teacher: 'Nguyễn Văn An',
    color: '#2563eb',
  },
  {
    id: '2',
    day: 0,
    subject: 'Cơ sở dữ liệu',
    room: 'Phòng B202',
    time: '09:30 - 11:30',
    teacher: 'Trần Thị Hoa',
    color: '#16a34a',
  },
  {
    id: '3',
    day: 1,
    subject: 'Thiết kế giao diện',
    room: 'Phòng A203',
    time: '07:00 - 09:00',
    teacher: 'Lê Văn Bình',
    color: '#9333ea',
  },
  {
    id: '4',
    day: 2,
    subject: 'Lập trình Web',
    room: 'Phòng C301',
    time: '13:00 - 15:00',
    teacher: 'Phạm Minh Tuấn',
    color: '#ea580c',
  },
  {
    id: '5',
    day: 3,
    subject: 'Phân tích thiết kế hệ thống',
    room: 'Phòng B105',
    time: '07:00 - 09:00',
    teacher: 'Nguyễn Thị Lan',
    color: '#0891b2',
  },
  {
    id: '6',
    day: 4,
    subject: 'Lập trình cơ bản',
    room: 'Phòng A102',
    time: '09:30 - 11:30',
    teacher: 'Hoàng Văn Nam',
    color: '#db2777',
  },
  {
    id: '7',
    day: 5,
    subject: 'Tiếng Anh chuyên ngành',
    room: 'Phòng C201',
    time: '07:00 - 09:00',
    teacher: 'Lê Thị Mai',
    color: '#ca8a04',
  },
];

export default function App() {
  const [selectedDay, setSelectedDay] = useState(
    dayOfWeek === 0 ? 6 : dayOfWeek - 1
  );

  const selectedDate = weekDays[selectedDay].date;

  const filteredSchedules = schedules.filter(
    (item) => item.day === selectedDay
  );

  return (
    <SafeAreaView style={styles.container}>
      <Header />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.heading}>
            Lịch học trong tuần 📚
          </Text>

          <Text style={styles.dateText}>
            {selectedDate.toLocaleDateString('vi-VN', {
              weekday: 'long',
              day: '2-digit',
              month: '2-digit',
              year: 'numeric',
            })}
          </Text>

          <WeekCalendar
            weekDays={weekDays}
            selectedDay={selectedDay}
            onSelectDay={setSelectedDay}
          />

          <ScheduleList schedules={filteredSchedules} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f5f9',
  },
  content: {
    padding: 18,
  },
  heading: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#1e293b',
    marginTop: 20,
  },
  dateText: {
    color: '#64748b',
    fontSize: 14,
    marginTop: 8,
    marginBottom: 20,
    textTransform: 'capitalize',
  },
});
