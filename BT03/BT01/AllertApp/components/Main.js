
import React, { useState } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal
} from 'react-native';

export default function Main() {
  const [result, setResult] = useState(
    'Chưa có thao tác nào.'
  );

  const [visible, setVisible] = useState(false);
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [action, setAction] = useState('');

  // Hiển thị hộp thoại
  const showDialog = (dialogTitle, dialogMessage, type) => {
    setTitle(dialogTitle);
    setMessage(dialogMessage);
    setAction(type);
    setVisible(true);
  };

  // Lưu thông tin
  const handleSave = () => {
    setResult('Bạn đã lưu thông tin thành công!');

    showDialog(
      'Thông báo',
      'Lưu thông tin thành công!',
      'save'
    );
  };

  // Xóa dữ liệu
  const handleDelete = () => {
    showDialog(
      'Xác nhận xóa',
      'Bạn có chắc chắn muốn xóa dữ liệu không?',
      'delete'
    );
  };

  // Thoát
  const handleExit = () => {
    showDialog(
      'Xác nhận thoát',
      'Bạn có muốn kết thúc phiên làm việc không?',
      'exit'
    );
  };

  // Đồng ý
  const handleConfirm = () => {
    if (action === 'delete') {
      setResult('Bạn đã đồng ý xóa dữ liệu.');
    } else if (action === 'exit') {
      setResult('Bạn đã xác nhận kết thúc phiên làm việc.');
    }

    setVisible(false);
  };

  // Hủy bỏ
  const handleCancel = () => {
    if (action === 'delete') {
      setResult('Bạn đã hủy thao tác xóa.');
    } else if (action === 'exit') {
      setResult('Bạn đã hủy thao tác thoát.');
    }

    setVisible(false);
  };

  return (
    <View style={styles.container}>

      <Text style={styles.heading}>
        QUẢN LÝ THÔNG TIN
      </Text>

      <TouchableOpacity
        style={[styles.button, styles.save]}
        onPress={handleSave}
      >
        <Text style={styles.buttonText}>
          Lưu thông tin
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.delete]}
        onPress={handleDelete}
      >
        <Text style={styles.buttonText}>
          Xóa dữ liệu
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.exit]}
        onPress={handleExit}
      >
        <Text style={styles.buttonText}>
          Thoát
        </Text>
      </TouchableOpacity>

      <View style={styles.resultBox}>
        <Text style={styles.resultTitle}>
          KẾT QUẢ LỰA CHỌN
        </Text>

        <Text style={styles.result}>
          {result}
        </Text>
      </View>

      {/* Hộp thoại xác nhận */}
      <Modal
        transparent={true}
        animationType="fade"
        visible={visible}
        onRequestClose={handleCancel}
      >
        <View style={styles.overlay}>
          <View style={styles.dialog}>

            <Text style={styles.dialogTitle}>
              {title}
            </Text>

            <Text style={styles.dialogMessage}>
              {message}
            </Text>

            <View style={styles.dialogButtons}>

              {action !== 'save' && (
                <TouchableOpacity
                  style={[styles.dialogButton, styles.cancel]}
                  onPress={handleCancel}
                >
                  <Text style={styles.buttonText}>
                    Hủy bỏ
                  </Text>
                </TouchableOpacity>
              )}

              <TouchableOpacity
                style={[styles.dialogButton, styles.confirm]}
                onPress={action === 'save'
                  ? () => setVisible(false)
                  : handleConfirm}
              >
                <Text style={styles.buttonText}>
                  {action === 'save' ? 'Đóng' : 'Đồng ý'}
                </Text>
              </TouchableOpacity>

            </View>
          </View>
        </View>
      </Modal>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 22,
    justifyContent: 'center',
  },

  heading: {
    fontSize: 21,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#263238',
  },

  button: {
    padding: 16,
    borderRadius: 10,
    marginBottom: 16,
    alignItems: 'center',
  },

  save: {
    backgroundColor: '#2E7D32',
  },

  delete: {
    backgroundColor: '#E53935',
  },

  exit: {
    backgroundColor: '#546E7A',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  resultBox: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    marginTop: 25,
    borderRadius: 12,
    borderLeftWidth: 5,
    borderLeftColor: '#1976D2',
  },

  resultTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1976D2',
    marginBottom: 12,
  },

  result: {
    fontSize: 15,
    color: '#333333',
    lineHeight: 23,
  },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  dialog: {
    backgroundColor: '#FFFFFF',
    width: '100%',
    maxWidth: 400,
    borderRadius: 15,
    padding: 24,
    elevation: 10,
  },

  dialogTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#1976D2',
    marginBottom: 15,
  },

  dialogMessage: {
    fontSize: 16,
    color: '#333333',
    lineHeight: 24,
    marginBottom: 25,
  },

  dialogButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
  },

  dialogButton: {
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 8,
  },

  cancel: {
    backgroundColor: '#757575',
  },

  confirm: {
    backgroundColor: '#1976D2',
  },
});
