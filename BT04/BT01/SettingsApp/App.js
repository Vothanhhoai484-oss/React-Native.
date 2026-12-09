
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Switch,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Alert,
  Platform,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@SettingsApp_config';

const DEFAULT_SETTINGS = {
  fullName: '',
  email: '',
  language: 'Tiếng Việt',
  fontSize: 'Vừa',
  darkMode: false,
  notifications: true,
};

const LANGUAGES = ['Tiếng Việt', 'English'];
const FONT_SIZES = ['Nhỏ', 'Vừa', 'Lớn'];

export default function App() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [loaded, setLoaded] = useState(false);
  const [message, setMessage] = useState('');

  // Tải cấu hình đã lưu khi mở ứng dụng
  useEffect(() => {
    const loadSettings = async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);

        if (saved) {
          const parsed = JSON.parse(saved);
          setSettings({
            ...DEFAULT_SETTINGS,
            ...parsed,
          });
        }
      } catch (error) {
        console.log('Lỗi tải cài đặt:', error);
      } finally {
        setLoaded(true);
      }
    };

    loadSettings();
  }, []);

  // Tự động lưu cấu hình mỗi khi có thay đổi
  useEffect(() => {
    if (!loaded) return;

    const saveSettings = async () => {
      try {
        await AsyncStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(settings)
        );
        setMessage('Đã lưu cài đặt');
      } catch (error) {
        console.log('Lỗi lưu cài đặt:', error);
        setMessage('Không thể lưu cài đặt');
      }
    };

    saveSettings();
  }, [settings, loaded]);

  // Cập nhật một thuộc tính cài đặt
  const updateSetting = (key, value) => {
    setSettings((previous) => ({
      ...previous,
      [key]: value,
    }));
  };

  // Khôi phục cài đặt mặc định
  const resetSettings = () => {
    const performReset = async () => {
      try {
        await AsyncStorage.removeItem(STORAGE_KEY);
        setSettings({ ...DEFAULT_SETTINGS });
        setMessage('Đã khôi phục cài đặt mặc định');
      } catch (error) {
        Alert.alert('Lỗi', 'Không thể khôi phục cài đặt.');
      }
    };

    if (Platform.OS === 'web') {
      if (
        typeof window !== 'undefined' &&
        window.confirm('Bạn có chắc chắn muốn khôi phục tất cả cài đặt mặc định?')
      ) {
        performReset();
      }
    } else {
      Alert.alert(
        'Khôi phục cài đặt',
        'Bạn có chắc chắn muốn đưa tất cả cài đặt về mặc định?',
        [
          {
            text: 'Hủy',
            style: 'cancel',
          },
          {
            text: 'Đồng ý',
            style: 'destructive',
            onPress: performReset,
          },
        ]
      );
    }
  };

  if (!loaded) {
    return (
      <View style={styles.loading}>
        <Text style={styles.loadingText}>Đang tải cài đặt...</Text>
      </View>
    );
  }

  const dark = settings.darkMode;

  const theme = {
    background: dark ? '#121826' : '#F2F5FA',
    card: dark ? '#202B3C' : '#FFFFFF',
    text: dark ? '#F5F7FA' : '#1B2A41',
    subText: dark ? '#B5C0D0' : '#758195',
    border: dark ? '#39465A' : '#E5EAF1',
    primary: '#2878D0',
    input: dark ? '#172233' : '#F7F9FC',
  };

  const fontSize =
    settings.fontSize === 'Nhỏ'
      ? 13
      : settings.fontSize === 'Lớn'
      ? 19
      : 16;

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      <StatusBar
        barStyle={dark ? 'light-content' : 'dark-content'}
        backgroundColor={theme.background}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* HEADER */}
        <View style={styles.header}>
          <View style={styles.headerIcon}>
            <Text style={{ fontSize: 34 }}>⚙️</Text>
          </View>

          <Text style={[styles.headerTitle, { color: theme.text }]}>
            SETTINGS APP
          </Text>

          <Text style={[styles.headerSubtitle, { color: theme.subText }]}>
            Cài đặt thông tin và tùy chỉnh ứng dụng
          </Text>
        </View>

        {/* THÔNG TIN CÁ NHÂN */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            👤 THÔNG TIN CÁ NHÂN
          </Text>

          <View style={[styles.card, { backgroundColor: theme.card }]}>
            <Text style={[styles.label, { color: theme.subText }]}>
              Họ và tên
            </Text>

            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: theme.input,
                  color: theme.text,
                  borderColor: theme.border,
                  fontSize,
                },
              ]}
              placeholder="Nhập họ và tên"
              placeholderTextColor={theme.subText}
              value={settings.fullName}
              onChangeText={(value) =>
                updateSetting('fullName', value)
              }
            />

            <Text style={[styles.label, { color: theme.subText }]}>
              Email
            </Text>

            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: theme.input,
                  color: theme.text,
                  borderColor: theme.border,
                  fontSize,
                },
              ]}
              placeholder="Nhập địa chỉ email"
              placeholderTextColor={theme.subText}
              value={settings.email}
              onChangeText={(value) =>
                updateSetting('email', value)
              }
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>
        </View>

        {/* NGÔN NGỮ */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            🌐 NGÔN NGỮ
          </Text>

          <View style={[styles.card, { backgroundColor: theme.card }]}>
            <Text style={[styles.description, { color: theme.subText }]}>
              Chọn ngôn ngữ sử dụng
            </Text>

            <View style={styles.optionRow}>
              {LANGUAGES.map((language) => {
                const selected = settings.language === language;

                return (
                  <TouchableOpacity
                    key={language}
                    style={[
                      styles.choiceButton,
                      {
                        backgroundColor: selected
                          ? theme.primary
                          : theme.input,
                        borderColor: theme.border,
                      },
                    ]}
                    onPress={() =>
                      updateSetting('language', language)
                    }
                  >
                    <Text
                      style={{
                        color: selected ? '#FFFFFF' : theme.text,
                        fontWeight: 'bold',
                      }}
                    >
                      {language === 'Tiếng Việt' ? '🇻🇳 ' : '🇬🇧 '}
                      {language}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </View>

        {/* CỠ CHỮ */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            🔠 CỠ CHỮ
          </Text>

          <View style={[styles.card, { backgroundColor: theme.card }]}>
            <Text style={[styles.description, { color: theme.subText }]}>
              Điều chỉnh kích thước chữ hiển thị
            </Text>

            <View style={styles.optionRow}>
              {FONT_SIZES.map((size) => {
                const selected = settings.fontSize === size;

                return (
                  <TouchableOpacity
                    key={size}
                    style={[
                      styles.choiceButton,
                      {
                        backgroundColor: selected
                          ? theme.primary
                          : theme.input,
                        borderColor: theme.border,
                      },
                    ]}
                    onPress={() =>
                      updateSetting('fontSize', size)
                    }
                  >
                    <Text
                      style={{
                        color: selected ? '#FFFFFF' : theme.text,
                        fontWeight: 'bold',
                        fontSize: size === 'Nhỏ' ? 12 : size === 'Lớn' ? 17 : 14,
                      }}
                    >
                      {size}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <View
              style={[
                styles.preview,
                { backgroundColor: theme.input, borderColor: theme.border },
              ]}
            >
              <Text style={{ color: theme.text, fontSize }}>
                Đây là nội dung xem trước cỡ chữ.
              </Text>
            </View>
          </View>
        </View>

        {/* GIAO DIỆN */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            🎨 GIAO DIỆN
          </Text>

          <View style={[styles.settingRow, { backgroundColor: theme.card }]}>
            <View style={styles.settingInfo}>
              <Text style={[styles.settingTitle, { color: theme.text }]}>
                {dark ? '🌙 Chế độ tối' : '☀️ Chế độ sáng'}
              </Text>
              <Text style={[styles.description, { color: theme.subText }]}>
                Chuyển đổi giao diện sáng và tối
              </Text>
            </View>

            <Switch
              value={settings.darkMode}
              onValueChange={(value) =>
                updateSetting('darkMode', value)
              }
              trackColor={{ false: '#B8C2CF', true: '#2878D0' }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>

        {/* THÔNG BÁO */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            🔔 THÔNG BÁO
          </Text>

          <View style={[styles.settingRow, { backgroundColor: theme.card }]}>
            <View style={styles.settingInfo}>
              <Text style={[styles.settingTitle, { color: theme.text }]}>
                Nhận thông báo
              </Text>
              <Text style={[styles.description, { color: theme.subText }]}>
                {settings.notifications
                  ? 'Thông báo đang được bật'
                  : 'Thông báo đang được tắt'}
              </Text>
            </View>

            <Switch
              value={settings.notifications}
              onValueChange={(value) =>
                updateSetting('notifications', value)
              }
              trackColor={{ false: '#B8C2CF', true: '#16A36A' }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>

        {/* KHÔI PHỤC */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            ♻️ KHÔI PHỤC CÀI ĐẶT
          </Text>

          <View style={[styles.card, { backgroundColor: theme.card }]}>
            <Text style={[styles.description, { color: theme.subText }]}>
              Đưa tất cả thông tin và tùy chọn về trạng thái mặc định.
            </Text>

            <TouchableOpacity
              style={styles.resetButton}
              onPress={resetSettings}
            >
              <Text style={styles.resetButtonText}>
                ↻ KHÔI PHỤC MẶC ĐỊNH
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* TRẠNG THÁI LƯU */}
        <Text style={[styles.saveMessage, { color: theme.subText }]}>
          💾 {message || 'Cấu hình được lưu trên thiết bị'}
        </Text>

        <Text style={[styles.footer, { color: theme.subText }]}>
          © 2026 - SETTINGS APP
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F2F5FA',
  },
  loadingText: {
    fontSize: 17,
    color: '#2878D0',
    fontWeight: 'bold',
  },
  header: {
    alignItems: 'center',
    paddingTop: 28,
    paddingBottom: 22,
  },
  headerIcon: {
    width: 65,
    height: 65,
    borderRadius: 22,
    backgroundColor: '#2878D022',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  headerTitle: {
    fontSize: 25,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  headerSubtitle: {
    fontSize: 13,
    marginTop: 7,
  },
  section: {
    marginHorizontal: 16,
    marginTop: 12,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  card: {
    borderRadius: 15,
    padding: 16,
    elevation: 2,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 7,
    marginTop: 5,
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 13,
    marginBottom: 13,
  },
  description: {
    fontSize: 12,
    lineHeight: 19,
  },
  optionRow: {
    flexDirection: 'row',
    gap: 9,
    marginTop: 13,
  },
  choiceButton: {
    flex: 1,
    minHeight: 43,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },
  preview: {
    borderWidth: 1,
    padding: 14,
    borderRadius: 10,
    marginTop: 14,
  },
  settingRow: {
    borderRadius: 15,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 2,
  },
  settingInfo: {
    flex: 1,
    paddingRight: 10,
  },
  settingTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  resetButton: {
    backgroundColor: '#DC4C4C',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 14,
  },
  resetButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: 'bold',
  },
  saveMessage: {
    textAlign: 'center',
    fontSize: 12,
    marginTop: 22,
  },
  footer: {
    textAlign: 'center',
    fontSize: 11,
    marginTop: 12,
    marginBottom: 25,
  },
});
