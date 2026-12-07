
import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Alert,
  AppState,
  Platform,
} from 'react-native';

import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Clipboard from 'expo-clipboard';

const HISTORY_KEY = '@GPSApp_history';
const ACTIVE_KEY = '@GPSApp_active_trip';

// Tính khoảng cách giữa hai tọa độ (đơn vị mét)
const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const toRad = (value) => (value * Math.PI) / 180;
  const R = 6371000;

  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
};

// Hiển thị khoảng cách
const formatDistance = (meters) => {
  if (meters < 1000) {
    return `${meters.toFixed(1)} m`;
  }
  return `${(meters / 1000).toFixed(2)} km`;
};

// Định dạng thời gian
const formatTime = (date) => {
  return new Date(date).toLocaleString('vi-VN');
};

// Hiển thị thông báo xác nhận
const showConfirm = (title, message, onConfirm) => {
  if (Platform.OS === 'web') {
    if (typeof window !== 'undefined' && window.confirm(message)) {
      onConfirm();
    }
  } else {
    Alert.alert(title, message, [
      { text: 'Hủy', style: 'cancel' },
      {
        text: 'Đồng ý',
        style: 'destructive',
        onPress: onConfirm,
      },
    ]);
  }
};

// Thành phần hiển thị thông tin
function InfoCard({ title, value, icon }) {
  return (
    <View style={styles.infoCard}>
      <Text style={styles.infoIcon}>{icon}</Text>
      <Text style={styles.infoTitle}>{title}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

// Thành phần hiển thị một hành trình
function HistoryItem({ item, onCopy, onDelete }) {
  return (
    <View style={styles.historyCard}>
      <View style={styles.historyTop}>
        <Text style={styles.historyTitle}>🚗 Hành trình</Text>
        <Text style={styles.historyDate}>
          {formatTime(item.startTime)}
        </Text>
      </View>

      <Text style={styles.historyText}>
        📍 Quãng đường: {formatDistance(item.distance)}
      </Text>

      <Text style={styles.historyText}>
        🕒 Bắt đầu: {formatTime(item.startTime)}
      </Text>

      <Text style={styles.historyText}>
        🏁 Kết thúc: {formatTime(item.endTime)}
      </Text>

      <Text style={styles.historyText}>
        📌 Số điểm GPS: {item.points?.length || 0}
      </Text>

      <View style={styles.historyActions}>
        <TouchableOpacity
          style={styles.smallButton}
          onPress={() => onCopy(item)}
        >
          <Text style={styles.smallButtonText}>📋 Sao chép</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.smallButton, styles.deleteButton]}
          onPress={() => onDelete(item.id)}
        >
          <Text style={styles.smallButtonText}>🗑 Xóa</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function App() {
  const [currentLocation, setCurrentLocation] = useState(null);
  const [history, setHistory] = useState([]);
  const [trip, setTrip] = useState(null);
  const [isTracking, setIsTracking] = useState(false);
  const [hasPermission, setHasPermission] = useState(null);
  const [loading, setLoading] = useState(true);
  const [appState, setAppState] = useState(AppState.currentState);

  const watcherRef = useRef(null);
  const tripRef = useRef(null);
  const trackingRef = useRef(false);

  // Cập nhật hành trình và ref đồng thời
  const updateTrip = (value) => {
    const next =
      typeof value === 'function' ? value(tripRef.current) : value;

    tripRef.current = next;
    setTrip(next);
    return next;
  };

  // Lưu hành trình đang thực hiện
  const saveActiveTrip = async (value) => {
    try {
      if (value) {
        await AsyncStorage.setItem(
          ACTIVE_KEY,
          JSON.stringify(value)
        );
      } else {
        await AsyncStorage.removeItem(ACTIVE_KEY);
      }
    } catch (error) {
      console.log('Lỗi lưu hành trình:', error);
    }
  };

  // Dừng theo dõi GPS
  const stopWatcher = async () => {
    if (watcherRef.current) {
      watcherRef.current.remove();
      watcherRef.current = null;
    }
  };

  // Nhận vị trí mới
  const handleNewLocation = async (position) => {
    const coords = {
      latitude: position.coords.latitude,
      longitude: position.coords.longitude,
      accuracy: position.coords.accuracy,
      timestamp: position.timestamp || Date.now(),
    };

    setCurrentLocation(coords);

    const oldTrip = tripRef.current;

    if (!oldTrip || !trackingRef.current) {
      return;
    }

    const points = oldTrip.points || [];
    let addedDistance = 0;

    if (points.length > 0) {
      const lastPoint = points[points.length - 1];

      addedDistance = calculateDistance(
        lastPoint.latitude,
        lastPoint.longitude,
        coords.latitude,
        coords.longitude
      );
    }

    // Bỏ qua sai số GPS nhỏ hơn 3 mét
    if (points.length > 0 && addedDistance < 3) {
      return;
    }

    const newTrip = {
      ...oldTrip,
      distance: oldTrip.distance + addedDistance,
      points: [...points, coords],
    };

    updateTrip(newTrip);
    await saveActiveTrip(newTrip);
  };

  // Bắt đầu theo dõi vị trí
  const startWatcher = async () => {
    if (watcherRef.current || !trackingRef.current) {
      return;
    }

    try {
      const permission =
        await Location.getForegroundPermissionsAsync();

      if (!permission.granted) {
        setHasPermission(false);
        trackingRef.current = false;
        setIsTracking(false);
        return;
      }

      setHasPermission(true);

      watcherRef.current = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.Balanced,
          timeInterval: 3000,
          distanceInterval: 3,
        },
        handleNewLocation
      );
    } catch (error) {
      console.log('Lỗi theo dõi vị trí:', error);
      Alert.alert('Lỗi GPS', 'Không thể theo dõi vị trí hiện tại.');
    }
  };

  // Tải dữ liệu đã lưu khi mở ứng dụng
  useEffect(() => {
    const loadData = async () => {
      try {
        const savedHistory = await AsyncStorage.getItem(HISTORY_KEY);
        const savedTrip = await AsyncStorage.getItem(ACTIVE_KEY);

        if (savedHistory) {
          setHistory(JSON.parse(savedHistory));
        }

        if (savedTrip) {
          const restoredTrip = JSON.parse(savedTrip);
          updateTrip(restoredTrip);
          trackingRef.current = true;
          setIsTracking(true);
        }
      } catch (error) {
        console.log('Lỗi tải dữ liệu:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Lắng nghe trạng thái ứng dụng
  useEffect(() => {
    if (loading) return;

    const subscription = AppState.addEventListener(
      'change',
      async (nextState) => {
        setAppState(nextState);

        if (
          nextState === 'background' ||
          nextState === 'inactive'
        ) {
          await stopWatcher();

          if (tripRef.current) {
            await saveActiveTrip(tripRef.current);
          }
        }

        if (nextState === 'active' && trackingRef.current) {
          await startWatcher();
        }
      }
    );

    // Khôi phục theo dõi nếu ứng dụng mở lại
    if (trackingRef.current) {
      startWatcher();
    }

    return () => {
      subscription.remove();
      stopWatcher();
    };
  }, [loading]);

  // Lấy vị trí hiện tại
  const getCurrentLocation = async () => {
    try {
      const permission =
        await Location.requestForegroundPermissionsAsync();

      if (!permission.granted) {
        setHasPermission(false);

        Alert.alert(
          'Chưa được cấp quyền',
          permission.canAskAgain
            ? 'Bạn cần cho phép truy cập vị trí để sử dụng GPSApp.'
            : 'Quyền vị trí đã bị từ chối. Hãy mở cài đặt thiết bị và cấp quyền vị trí cho ứng dụng.'
        );

        return null;
      }

      setHasPermission(true);

      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      await handleNewLocation(position);

      return position;
    } catch (error) {
      Alert.alert(
        'Lỗi vị trí',
        'Không thể lấy vị trí. Hãy kiểm tra GPS và thử lại.'
      );
      return null;
    }
  };

  // Bắt đầu hành trình
  const startTrip = async () => {
    if (trackingRef.current) {
      Alert.alert('Thông báo', 'Hành trình đang được theo dõi.');
      return;
    }

    try {
      const permission =
        await Location.requestForegroundPermissionsAsync();

      if (!permission.granted) {
        setHasPermission(false);

        Alert.alert(
          'Không có quyền vị trí',
          permission.canAskAgain
            ? 'Vui lòng cấp quyền vị trí để bắt đầu hành trình.'
            : 'Hãy vào Cài đặt thiết bị để cấp quyền vị trí cho GPSApp.'
        );
        return;
      }

      setHasPermission(true);

      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      const firstPoint = {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        accuracy: position.coords.accuracy,
        timestamp: position.timestamp || Date.now(),
      };

      const newTrip = {
        id: Date.now().toString(),
        startTime: new Date().toISOString(),
        endTime: null,
        distance: 0,
        points: [firstPoint],
      };

      updateTrip(newTrip);
      setCurrentLocation(firstPoint);

      trackingRef.current = true;
      setIsTracking(true);

      await saveActiveTrip(newTrip);
      await startWatcher();

      Alert.alert(
        'Bắt đầu hành trình',
        'GPSApp đang ghi nhận vị trí của bạn.'
      );
    } catch (error) {
      Alert.alert(
        'Lỗi GPS',
        'Không thể bắt đầu hành trình. Vui lòng thử lại.'
      );
    }
  };

  // Kết thúc hành trình
  const finishTrip = async () => {
    const oldTrip = tripRef.current;

    if (!oldTrip) return;

    trackingRef.current = false;
    setIsTracking(false);

    await stopWatcher();

    const completedTrip = {
      ...oldTrip,
      endTime: new Date().toISOString(),
    };

    try {
      const newHistory = [completedTrip, ...history];

      await AsyncStorage.setItem(
        HISTORY_KEY,
        JSON.stringify(newHistory)
      );

      await AsyncStorage.removeItem(ACTIVE_KEY);

      setHistory(newHistory);
      updateTrip(null);

      Alert.alert(
        'Hoàn thành',
        `Đã lưu hành trình.\nQuãng đường: ${formatDistance(
          completedTrip.distance
        )}`
      );
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể lưu lịch sử hành trình.');
    }
  };

  // Sao chép thông tin hành trình
  const copyTrip = async (item) => {
    const content = [
      'GPSApp - THÔNG TIN HÀNH TRÌNH',
      `Bắt đầu: ${formatTime(item.startTime)}`,
      `Kết thúc: ${formatTime(item.endTime)}`,
      `Quãng đường: ${formatDistance(item.distance)}`,
      `Số điểm GPS: ${item.points?.length || 0}`,
      '',
      'Danh sách tọa độ:',
      ...(item.points || []).map(
        (point, index) =>
          `${index + 1}. ${point.latitude}, ${point.longitude}`
      ),
    ].join('\n');

    try {
      await Clipboard.setStringAsync(content);
      Alert.alert('Thành công', 'Đã sao chép thông tin hành trình.');
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể sao chép thông tin.');
    }
  };

  // Sao chép tọa độ hiện tại
  const copyCurrentLocation = async () => {
    if (!currentLocation) {
      Alert.alert('Thông báo', 'Chưa có dữ liệu vị trí.');
      return;
    }

    const content =
      `Vĩ độ: ${currentLocation.latitude}\n` +
      `Kinh độ: ${currentLocation.longitude}\n` +
      `Độ chính xác: ${currentLocation.accuracy ?? 'Không rõ'} m\n` +
      `Thời gian: ${formatTime(currentLocation.timestamp)}`;

    await Clipboard.setStringAsync(content);
    Alert.alert('Thành công', 'Đã sao chép tọa độ hiện tại.');
  };

  // Xóa lịch sử
  const deleteHistory = (id) => {
    showConfirm(
      'Xóa hành trình',
      'Bạn có chắc chắn muốn xóa hành trình này?',
      async () => {
        const newHistory = history.filter((item) => item.id !== id);

        try {
          await AsyncStorage.setItem(
            HISTORY_KEY,
            JSON.stringify(newHistory)
          );
          setHistory(newHistory);
        } catch (error) {
          Alert.alert('Lỗi', 'Không thể xóa hành trình.');
        }
      }
    );
  };

  // Xóa toàn bộ lịch sử
  const clearHistory = () => {
    if (history.length === 0) return;

    showConfirm(
      'Xóa lịch sử',
      'Bạn có chắc chắn muốn xóa tất cả lịch sử hành trình?',
      async () => {
        try {
          await AsyncStorage.removeItem(HISTORY_KEY);
          setHistory([]);
        } catch (error) {
          Alert.alert('Lỗi', 'Không thể xóa lịch sử.');
        }
      }
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.center}>
        <Text style={styles.loadingText}>Đang tải GPSApp...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#123C69" />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.headerIcon}>📍</Text>
          <Text style={styles.headerTitle}>GPS TRACKER</Text>
          <Text style={styles.headerSubtitle}>
            Theo dõi hành trình của bạn
          </Text>
          <View style={styles.statusBadge}>
            <View
              style={[
                styles.statusDot,
                { backgroundColor: isTracking ? '#39D98A' : '#FFCC66' },
              ]}
            />
            <Text style={styles.statusText}>
              {isTracking ? 'ĐANG THEO DÕI' : 'CHƯA BẮT ĐẦU'}
            </Text>
          </View>
        </View>

        {/* TRẠNG THÁI QUYỀN */}
        <View style={styles.permissionBox}>
          <Text style={styles.permissionText}>
            {hasPermission === true
              ? '✅ Đã cấp quyền truy cập vị trí'
              : hasPermission === false
              ? '⚠️ Chưa được cấp quyền vị trí'
              : '📡 Chưa kiểm tra quyền vị trí'}
          </Text>
        </View>

        {/* VỊ TRÍ HIỆN TẠI */}
        <Text style={styles.sectionTitle}>📡 VỊ TRÍ HIỆN TẠI</Text>

        <View style={styles.locationBox}>
          {currentLocation ? (
            <>
              <InfoCard
                icon="🌐"
                title="Vĩ độ (Latitude)"
                value={currentLocation.latitude.toFixed(6)}
              />
              <InfoCard
                icon="🌐"
                title="Kinh độ (Longitude)"
                value={currentLocation.longitude.toFixed(6)}
              />
              <InfoCard
                icon="🎯"
                title="Độ chính xác"
                value={
                  currentLocation.accuracy != null
                    ? `${currentLocation.accuracy.toFixed(1)} mét`
                    : 'Không xác định'
                }
              />
              <InfoCard
                icon="🕒"
                title="Thời gian ghi nhận"
                value={formatTime(currentLocation.timestamp)}
              />
            </>
          ) : (
            <Text style={styles.emptyText}>
              Chưa có dữ liệu vị trí. Nhấn nút bên dưới để lấy GPS.
            </Text>
          )}

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={getCurrentLocation}
          >
            <Text style={styles.secondaryButtonText}>
              📍 LẤY VỊ TRÍ HIỆN TẠI
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.copyLocationButton}
            onPress={copyCurrentLocation}
          >
            <Text style={styles.secondaryButtonText}>
              📋 SAO CHÉP TỌA ĐỘ
            </Text>
          </TouchableOpacity>
        </View>

        {/* HÀNH TRÌNH */}
        <Text style={styles.sectionTitle}>🚗 HÀNH TRÌNH</Text>

        <View style={styles.tripBox}>
          <View style={styles.distanceCircle}>
            <Text style={styles.distanceLabel}>TỔNG QUÃNG ĐƯỜNG</Text>
            <Text style={styles.distanceValue}>
              {formatDistance(trip?.distance || 0)}
            </Text>
          </View>

          <View style={styles.tripDetails}>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Số điểm GPS</Text>
              <Text style={styles.detailValue}>
                {trip?.points?.length || 0}
              </Text>
            </View>

            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Trạng thái ứng dụng</Text>
              <Text style={styles.detailValue}>
                {appState === 'active' ? 'Đang hoạt động' : appState}
              </Text>
            </View>
          </View>

          {trip && (
            <Text style={styles.startTimeText}>
              Bắt đầu: {formatTime(trip.startTime)}
            </Text>
          )}

          {!isTracking ? (
            <TouchableOpacity
              style={styles.startButton}
              onPress={startTrip}
            >
              <Text style={styles.buttonText}>
                ▶ BẮT ĐẦU HÀNH TRÌNH
              </Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={styles.stopButton}
              onPress={() =>
                showConfirm(
                  'Kết thúc hành trình',
                  'Bạn có muốn kết thúc và lưu hành trình hiện tại?',
                  finishTrip
                )
              }
            >
              <Text style={styles.buttonText}>
                ■ KẾT THÚC HÀNH TRÌNH
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {/* LỊCH SỬ */}
        <View style={styles.historyHeading}>
          <Text style={styles.sectionTitle}>
            📚 LỊCH SỬ HÀNH TRÌNH ({history.length})
          </Text>

          {history.length > 0 && (
            <TouchableOpacity onPress={clearHistory}>
              <Text style={styles.clearText}>Xóa tất cả</Text>
            </TouchableOpacity>
          )}
        </View>

        {history.length === 0 ? (
          <View style={styles.emptyHistory}>
            <Text style={styles.emptyHistoryIcon}>🗺️</Text>
            <Text style={styles.emptyText}>
              Chưa có lịch sử hành trình.
            </Text>
          </View>
        ) : (
          history.map((item) => (
            <HistoryItem
              key={item.id}
              item={item}
              onCopy={copyTrip}
              onDelete={deleteHistory}
            />
          ))
        )}

        <Text style={styles.footer}>
          © 2026 - GPS TRACKER APP
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5FA',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F1F5FA',
  },
  loadingText: {
    fontSize: 18,
    color: '#123C69',
    fontWeight: 'bold',
  },
  header: {
    backgroundColor: '#123C69',
    paddingTop: 30,
    paddingBottom: 28,
    paddingHorizontal: 20,
    alignItems: 'center',
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  headerIcon: {
    fontSize: 42,
    marginBottom: 8,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  headerSubtitle: {
    color: '#D7E8F8',
    fontSize: 14,
    marginTop: 7,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF22',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 16,
  },
  statusDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    marginRight: 8,
  },
  statusText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 12,
  },
  permissionBox: {
    margin: 16,
    padding: 13,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
  },
  permissionText: {
    color: '#34495E',
    fontSize: 13,
    fontWeight: '600',
  },
  sectionTitle: {
    color: '#123C69',
    fontSize: 16,
    fontWeight: 'bold',
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 10,
  },
  locationBox: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    padding: 15,
    borderRadius: 16,
    elevation: 2,
  },
  infoCard: {
    backgroundColor: '#F3F7FC',
    padding: 13,
    borderRadius: 10,
    marginBottom: 9,
  },
  infoIcon: {
    fontSize: 19,
    marginBottom: 4,
  },
  infoTitle: {
    color: '#738096',
    fontSize: 12,
  },
  infoValue: {
    color: '#123C69',
    fontWeight: 'bold',
    fontSize: 16,
    marginTop: 4,
  },
  emptyText: {
    color: '#7F8C9A',
    textAlign: 'center',
    padding: 15,
    fontSize: 13,
  },
  secondaryButton: {
    backgroundColor: '#2878C8',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 8,
  },
  copyLocationButton: {
    backgroundColor: '#526579',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 8,
  },
  secondaryButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 13,
  },
  tripBox: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    padding: 17,
    borderRadius: 16,
    elevation: 2,
  },
  distanceCircle: {
    alignItems: 'center',
    backgroundColor: '#EAF3FC',
    borderRadius: 14,
    padding: 20,
  },
  distanceLabel: {
    color: '#62758A',
    fontSize: 12,
    fontWeight: 'bold',
  },
  distanceValue: {
    color: '#123C69',
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 8,
  },
  tripDetails: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 18,
    marginBottom: 12,
  },
  detailItem: {
    alignItems: 'center',
    flex: 1,
  },
  detailLabel: {
    color: '#78889A',
    fontSize: 11,
  },
  detailValue: {
    color: '#123C69',
    fontSize: 15,
    fontWeight: 'bold',
    marginTop: 5,
  },
  startTimeText: {
    color: '#78889A',
    fontSize: 12,
    marginBottom: 12,
    textAlign: 'center',
  },
  startButton: {
    backgroundColor: '#16A36A',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  stopButton: {
    backgroundColor: '#DC4C4C',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  historyHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginRight: 16,
  },
  clearText: {
    color: '#D64545',
    fontSize: 12,
    fontWeight: 'bold',
  },
  historyCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 15,
    borderRadius: 14,
    elevation: 2,
  },
  historyTop: {
    marginBottom: 10,
  },
  historyTitle: {
    color: '#123C69',
    fontSize: 16,
    fontWeight: 'bold',
  },
  historyDate: {
    color: '#8492A3',
    fontSize: 11,
    marginTop: 4,
  },
  historyText: {
    color: '#4B5B6B',
    fontSize: 13,
    marginTop: 7,
  },
  historyActions: {
    flexDirection: 'row',
    marginTop: 14,
    gap: 10,
  },
  smallButton: {
    flex: 1,
    backgroundColor: '#2878C8',
    padding: 11,
    borderRadius: 8,
    alignItems: 'center',
  },
  deleteButton: {
    backgroundColor: '#D64545',
  },
  smallButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 12,
  },
  emptyHistory: {
    marginHorizontal: 16,
    padding: 25,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    alignItems: 'center',
  },
  emptyHistoryIcon: {
    fontSize: 35,
    marginBottom: 8,
  },
  footer: {
    textAlign: 'center',
    color: '#94A2B2',
    fontSize: 11,
    marginTop: 22,
    marginBottom: 25,
  },
});
