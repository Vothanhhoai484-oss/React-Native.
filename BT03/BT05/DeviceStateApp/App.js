
import React, { useState, useEffect, useCallback } from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  AppState
} from 'react-native';

import NetInfo from '@react-native-community/netinfo';

import AppStateCard from './components/AppStateCard';
import NetworkCard from './components/NetworkCard';
import EventHistory from './components/EventHistory';

export default function App() {
  const [appState, setAppState] = useState(
    AppState.currentState || 'unknown'
  );

  const [network, setNetwork] = useState({
    isConnected: null,
    isInternetReachable: null,
    type: 'unknown'
  });

  const [events, setEvents] = useState([]);

  // Thêm sự kiện và chỉ giữ 5 sự kiện mới nhất
  const addEvent = useCallback((title, description) => {
    const newEvent = {
      id: `${Date.now()}-${Math.random()}`,
      title,
      description,
      time: new Date().toLocaleString('vi-VN')
    };

    setEvents(previous => [newEvent, ...previous].slice(0, 5));
  }, []);

  useEffect(() => {
    let mounted = true;

    // Kiểm tra trạng thái mạng ban đầu
    const getInitialNetwork = async () => {
      try {
        const state = await NetInfo.fetch();

        if (!mounted) return;

        setNetwork({
          isConnected: state.isConnected,
          isInternetReachable: state.isInternetReachable,
          type: state.type
        });
      } catch (error) {
        console.log('Lỗi kiểm tra mạng:', error);
      }
    };

    getInitialNetwork();

    addEvent(
      'Ứng dụng khởi động',
      `Trạng thái: ${AppState.currentState || 'unknown'}`
    );

    // Theo dõi trạng thái ứng dụng
    const appStateSubscription = AppState.addEventListener(
      'change',
      nextState => {
        if (!mounted) return;

        setAppState(nextState);

        if (nextState === 'background') {
          addEvent(
            'Chuyển sang Background',
            'Ứng dụng đã chuyển xuống chạy nền'
          );
        }

        if (nextState === 'active') {
          addEvent(
            'Quay lại Foreground',
            'Ứng dụng đã trở lại hoạt động'
          );
        }

        if (nextState === 'inactive') {
          addEvent(
            'Trạng thái Inactive',
            'Ứng dụng đang tạm thời không hoạt động'
          );
        }
      }
    );

    // Theo dõi thay đổi kết nối mạng tự động
    const unsubscribeNetInfo = NetInfo.addEventListener(state => {
      if (!mounted) return;

      setNetwork({
        isConnected: state.isConnected,
        isInternetReachable: state.isInternetReachable,
        type: state.type
      });

      addEvent(
        'Thay đổi kết nối mạng',
        state.isConnected
          ? `Đã kết nối bằng ${state.type}`
          : 'Đã mất kết nối mạng'
      );
    });

    // Hủy listener khi component unmount
    return () => {
      mounted = false;
      appStateSubscription.remove();
      unsubscribeNetInfo();
    };
  }, [addEvent]);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>

        <View style={styles.header}>
          <Text style={styles.headerTitle}>
            DEVICE STATE APP
          </Text>

          <Text style={styles.headerSubtitle}>
            Theo dõi trạng thái thiết bị
          </Text>
        </View>

        <AppStateCard appState={appState} />

        <NetworkCard network={network} />

        <EventHistory events={events} />

        <Text style={styles.footer}>
          © 2026 - DEVICE STATE APP
        </Text>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9'
  },
  content: {
    padding: 18,
    paddingBottom: 30
  },
  header: {
    backgroundColor: '#2563EB',
    padding: 25,
    borderRadius: 18,
    alignItems: 'center',
    marginBottom: 20
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold'
  },
  headerSubtitle: {
    color: '#DBEAFE',
    fontSize: 14,
    marginTop: 8
  },
  footer: {
    textAlign: 'center',
    color: '#64748B',
    marginTop: 25,
    fontSize: 12
  }
});
