
import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  ActivityIndicator,
  Modal,
  TouchableOpacity
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

import ProfileForm from './components/ProfileForm';
import ProfileInfo from './components/ProfileInfo';

const STORAGE_KEY = '@ProfileApp_student';

export default function App() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);

  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [message, setMessage] = useState('');

  // Đọc hồ sơ đã lưu khi mở ứng dụng
  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const savedData = await AsyncStorage.getItem(STORAGE_KEY);

      if (savedData !== null) {
        setProfile(JSON.parse(savedData));
      }
    } catch (error) {
      setMessage('Không thể đọc dữ liệu đã lưu.');
    } finally {
      setLoading(false);
    }
  };

  // Lưu hoặc cập nhật hồ sơ
  const saveProfile = async (data) => {
    try {
      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(data)
      );

      setProfile(data);
      setEditing(false);
      setMessage('Lưu hồ sơ thành công!');
    } catch (error) {
      setMessage('Lỗi khi lưu hồ sơ: ' + error.message);
    }
  };

  // Mở hộp thoại xác nhận xóa
  const deleteProfile = () => {
    setShowDeleteConfirm(true);
  };

  // Xác nhận xóa hồ sơ
  const confirmDelete = async () => {
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);

      setProfile(null);
      setEditing(false);
      setShowDeleteConfirm(false);
      setMessage('Đã xóa hồ sơ sinh viên thành công!');
    } catch (error) {
      setShowDeleteConfirm(false);
      setMessage('Không thể xóa hồ sơ: ' + error.message);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2563EB" />
        <Text style={styles.loadingText}>
          Đang tải dữ liệu...
        </Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* Tiêu đề */}
        <View style={styles.header}>
          <Text style={styles.headerIcon}>🎓</Text>

          <Text style={styles.headerTitle}>
            PROFILE APP
          </Text>

          <Text style={styles.headerSubtitle}>
            QUẢN LÝ HỒ SƠ SINH VIÊN
          </Text>
        </View>

        {/* Thông báo */}
        {message !== '' && (
          <View style={styles.messageBox}>
            <Text style={styles.messageText}>
              {message}
            </Text>

            <TouchableOpacity onPress={() => setMessage('')}>
              <Text style={styles.closeMessage}>✕</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Hiển thị hồ sơ hoặc biểu mẫu */}
        {profile && !editing ? (
          <ProfileInfo
            profile={profile}
            onEdit={() => {
              setMessage('');
              setEditing(true);
            }}
            onDelete={deleteProfile}
          />
        ) : (
          <ProfileForm
            initialData={editing ? profile : null}
            onSave={saveProfile}
            onCancel={() => {
              setEditing(false);
              setMessage('');
            }}
            isEditing={editing}
          />
        )}

        {/* Chân trang */}
        <Text style={styles.footer}>
          © 2026 - PROFILE APP
        </Text>
      </ScrollView>

      {/* Hộp thoại xác nhận xóa */}
      <Modal
        visible={showDeleteConfirm}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowDeleteConfirm(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalIcon}>⚠️</Text>

            <Text style={styles.modalTitle}>
              XÁC NHẬN XÓA
            </Text>

            <Text style={styles.modalMessage}>
              Bạn có chắc chắn muốn xóa hồ sơ sinh viên này không?
              {'\n\n'}
              Dữ liệu đã lưu sẽ bị xóa khỏi thiết bị.
            </Text>

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setShowDeleteConfirm(false)}
              >
                <Text style={styles.buttonText}>
                  HỦY
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.confirmButton}
                onPress={confirmDelete}
              >
                <Text style={styles.buttonText}>
                  XÓA
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9'
  },

  scrollContent: {
    flexGrow: 1,
    padding: 20
  },

  header: {
    alignItems: 'center',
    backgroundColor: '#2563EB',
    padding: 25,
    borderRadius: 18,
    marginBottom: 20
  },

  headerIcon: {
    fontSize: 45,
    marginBottom: 8
  },

  headerTitle: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: 'bold'
  },

  headerSubtitle: {
    color: '#DBEAFE',
    fontSize: 13,
    marginTop: 6,
    letterSpacing: 1
  },

  messageBox: {
    backgroundColor: '#DCFCE7',
    borderColor: '#86EFAC',
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  messageText: {
    color: '#166534',
    flex: 1,
    fontWeight: '600'
  },

  closeMessage: {
    color: '#166534',
    fontSize: 18,
    paddingLeft: 10
  },

  footer: {
    textAlign: 'center',
    color: '#64748B',
    marginTop: 25,
    marginBottom: 15,
    fontSize: 12
  },

  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F1F5F9'
  },

  loadingText: {
    marginTop: 12,
    color: '#475569'
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25
  },

  modalBox: {
    backgroundColor: '#FFFFFF',
    width: '100%',
    borderRadius: 18,
    padding: 25,
    alignItems: 'center',
    elevation: 10
  },

  modalIcon: {
    fontSize: 45,
    marginBottom: 12
  },

  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#DC2626',
    marginBottom: 12
  },

  modalMessage: {
    fontSize: 15,
    color: '#475569',
    textAlign: 'center',
    lineHeight: 23,
    marginBottom: 25
  },

  modalButtons: {
    flexDirection: 'row',
    width: '100%',
    gap: 12
  },

  cancelButton: {
    flex: 1,
    backgroundColor: '#64748B',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center'
  },

  confirmButton: {
    flex: 1,
    backgroundColor: '#DC2626',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center'
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold'
  }
});
