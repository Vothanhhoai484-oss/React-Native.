
import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Keyboard,
  Alert,
  ScrollView
} from 'react-native';

import * as Clipboard from 'expo-clipboard';

export default function App() {
  const [content, setContent] = useState('');
  const [pastedContent, setPastedContent] = useState('');
  const [copiedContent, setCopiedContent] = useState('');

  // 1. SAO CHÉP NỘI DUNG
  const handleCopy = async () => {
    if (content.trim() === '') {
      Alert.alert(
        'Thông báo',
        'Vui lòng nhập nội dung trước khi sao chép!'
      );
      return;
    }

    try {
      await Clipboard.setStringAsync(content);

      // Lưu nội dung vừa sao chép để dự phòng
      setCopiedContent(content);

      Keyboard.dismiss();

      Alert.alert(
        'Thành công',
        'Đã sao chép nội dung vào Clipboard!'
      );

    } catch (error) {
      Alert.alert(
        'Lỗi',
        'Không thể sao chép nội dung!'
      );
    }
  };

  // 2. DÁN NỘI DUNG
  const handlePaste = async () => {
    try {
      // Đọc nội dung Clipboard của thiết bị
      const text = await Clipboard.getStringAsync();

      // Ưu tiên nội dung Clipboard nếu có
      // Nếu Clipboard trống thì lấy nội dung đã sao chép trong app
      const result =
        text && text.trim() !== ''
          ? text
          : copiedContent;

      if (!result || result.trim() === '') {
        Alert.alert(
          'Thông báo',
          'Clipboard hiện không có nội dung!'
        );
        return;
      }

      // Đưa nội dung vào ô nhập
      setContent(result);

      // Hiển thị nội dung đã dán
      setPastedContent(result);

      Keyboard.dismiss();

    } catch (error) {
      // Dự phòng khi trình duyệt không cho đọc Clipboard
      if (copiedContent.trim() !== '') {
        setContent(copiedContent);
        setPastedContent(copiedContent);
        Keyboard.dismiss();
      } else {
        Alert.alert(
          'Lỗi',
          'Không thể đọc nội dung Clipboard!'
        );
      }
    }
  };

  // 3. XÓA NỘI DUNG
  const handleClear = () => {
    setContent('');
    setPastedContent('');

    // Không xóa copiedContent để vẫn có thể Dán
    // nội dung đã sao chép trước đó

    Keyboard.dismiss();

    Alert.alert(
      'Thông báo',
      'Đã xóa nội dung!'
    );
  };

  return (
    <SafeAreaView style={styles.container}>

      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
      >

        {/* TIÊU ĐỀ */}
        <Text style={styles.title}>
          CLIPBOARD APP
        </Text>

        <Text style={styles.subtitle}>
          Ứng dụng sao chép và dán văn bản
        </Text>

        {/* KHU VỰC NHẬP VĂN BẢN */}
        <View style={styles.card}>

          <Text style={styles.label}>
            Nhập nội dung văn bản
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Nhập nội dung tại đây..."
            placeholderTextColor="#999"
            multiline={true}
            value={content}
            onChangeText={setContent}
            textAlignVertical="top"
          />

          {/* ĐẾM KÝ TỰ */}
          <Text style={styles.counter}>
            Số ký tự: {content.length}
          </Text>

          {/* CÁC NÚT CHỨC NĂNG */}
          <View style={styles.buttonContainer}>

            {/* NÚT SAO CHÉP */}
            <TouchableOpacity
              style={[styles.button, styles.copyButton]}
              onPress={handleCopy}
            >
              <Text style={styles.buttonText}>
                📋 Sao chép
              </Text>
            </TouchableOpacity>

            {/* NÚT DÁN */}
            <TouchableOpacity
              style={[styles.button, styles.pasteButton]}
              onPress={handlePaste}
            >
              <Text style={styles.buttonText}>
                📥 Dán
              </Text>
            </TouchableOpacity>

            {/* NÚT XÓA */}
            <TouchableOpacity
              style={[styles.button, styles.clearButton]}
              onPress={handleClear}
            >
              <Text style={styles.buttonText}>
                🗑 Xóa
              </Text>
            </TouchableOpacity>

          </View>
        </View>

        {/* KHU VỰC HIỂN THỊ CLIPBOARD */}
        <View style={styles.resultCard}>

          <Text style={styles.resultTitle}>
            Nội dung được dán từ Clipboard
          </Text>

          <View style={styles.resultBox}>

            <Text style={styles.resultText}>
              {pastedContent ||
                'Chưa có nội dung được dán.'}
            </Text>

          </View>

          {/* ĐẾM KÝ TỰ ĐÃ DÁN */}
          <Text style={styles.resultCounter}>
            Số ký tự đã dán: {pastedContent.length}
          </Text>

        </View>

        {/* FOOTER */}
        <Text style={styles.footer}>
          © 2026 - CLIPBOARD APP
        </Text>

      </ScrollView>
    </SafeAreaView>
  );
}

// ===================================
// THIẾT KẾ GIAO DIỆN
// ===================================

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#1E2225'
  },

  scroll: {
    flexGrow: 1,
    padding: 20
  },

  title: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#60A5FA',
    textAlign: 'center',
    marginTop: 25
  },

  subtitle: {
    fontSize: 14,
    color: '#CBD5E1',
    textAlign: 'center',
    marginBottom: 25,
    marginTop: 8
  },

  card: {
    backgroundColor: '#080A0C',
    padding: 18,
    borderRadius: 15,
    elevation: 4
  },

  label: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 12
  },

  input: {
    height: 150,
    borderWidth: 1,
    borderColor: '#666666',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    color: '#FFFFFF',
    backgroundColor: '#202124'
  },

  counter: {
    textAlign: 'right',
    marginTop: 10,
    color: '#818CF8',
    fontWeight: 'bold'
  },

  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    gap: 8
  },

  button: {
    flex: 1,
    paddingVertical: 13,
    borderRadius: 9,
    alignItems: 'center'
  },

  copyButton: {
    backgroundColor: '#2563EB'
  },

  pasteButton: {
    backgroundColor: '#16A34A'
  },

  clearButton: {
    backgroundColor: '#DC2626'
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 12
  },

  resultCard: {
    backgroundColor: '#080A0C',
    padding: 18,
    borderRadius: 15,
    marginTop: 22,
    elevation: 4
  },

  resultTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 12
  },

  resultBox: {
    minHeight: 100,
    padding: 12,
    backgroundColor: '#202832',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#475569'
  },

  resultText: {
    fontSize: 15,
    color: '#E2E8F0',
    lineHeight: 23
  },

  resultCounter: {
    textAlign: 'right',
    marginTop: 10,
    color: '#22C55E',
    fontWeight: 'bold'
  },

  footer: {
    textAlign: 'center',
    color: '#94A3B8',
    marginTop: 30,
    marginBottom: 15
  }

});
