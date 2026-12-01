
import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert
} from 'react-native';

import HobbySelector from './HobbySelector';

export default function ProfileForm({
  initialData,
  onSave,
  onCancel,
  isEditing
}) {
  const [masv, setMasv] = useState('');
  const [hoten, setHoten] = useState('');
  const [lop, setLop] = useState('');
  const [email, setEmail] = useState('');
  const [hobbies, setHobbies] = useState([]);

  const [error, setError] = useState('');

  // Điền dữ liệu cũ khi cập nhật
  useEffect(() => {
    if (initialData) {
      setMasv(initialData.masv || '');
      setHoten(initialData.hoten || '');
      setLop(initialData.lop || '');
      setEmail(initialData.email || '');
      setHobbies(initialData.hobbies || []);
    } else {
      setMasv('');
      setHoten('');
      setLop('');
      setEmail('');
      setHobbies([]);
    }
  }, [initialData]);

  const handleSave = () => {
    if (
      !masv.trim() ||
      !hoten.trim() ||
      !lop.trim() ||
      !email.trim()
    ) {
      setError('Vui lòng nhập đầy đủ các thông tin bắt buộc!');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
      setError('Email không đúng định dạng!');
      return;
    }

    if (hobbies.length === 0) {
      setError('Vui lòng chọn ít nhất một sở thích!');
      return;
    }

    setError('');

    const data = {
      masv: masv.trim(),
      hoten: hoten.trim(),
      lop: lop.trim(),
      email: email.trim(),
      hobbies
    };

    onSave(data);
  };

  return (
    <View style={styles.card}>
      <Text style={styles.title}>
        {isEditing ? '✏️ CẬP NHẬT HỒ SƠ' : '📝 NHẬP HỒ SƠ SINH VIÊN'}
      </Text>

      {error !== '' && (
        <Text style={styles.error}>{error}</Text>
      )}

      <Text style={styles.label}>Mã sinh viên *</Text>
      <TextInput
        style={styles.input}
        placeholder="Nhập mã sinh viên"
        value={masv}
        onChangeText={setMasv}
      />

      <Text style={styles.label}>Họ và tên *</Text>
      <TextInput
        style={styles.input}
        placeholder="Nhập họ và tên"
        value={hoten}
        onChangeText={setHoten}
      />

      <Text style={styles.label}>Lớp *</Text>
      <TextInput
        style={styles.input}
        placeholder="Nhập lớp"
        value={lop}
        onChangeText={setLop}
      />

      <Text style={styles.label}>Email *</Text>
      <TextInput
        style={styles.input}
        placeholder="example@gmail.com"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <Text style={styles.label}>Sở thích *</Text>

      <HobbySelector
        selectedHobbies={hobbies}
        onChange={setHobbies}
      />

      <TouchableOpacity
        style={styles.saveButton}
        onPress={handleSave}
      >
        <Text style={styles.buttonText}>
          {isEditing ? '💾 CẬP NHẬT' : '💾 LƯU HỒ SƠ'}
        </Text>
      </TouchableOpacity>

      {isEditing && (
        <TouchableOpacity
          style={styles.cancelButton}
          onPress={onCancel}
        >
          <Text style={styles.buttonText}>
            HỦY CẬP NHẬT
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    elevation: 3
  },

  title: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#1D4ED8',
    textAlign: 'center',
    marginBottom: 20
  },

  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#334155',
    marginBottom: 7,
    marginTop: 12
  },

  input: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 9,
    padding: 12,
    fontSize: 15
  },

  error: {
    color: '#DC2626',
    backgroundColor: '#FEE2E2',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10
  },

  saveButton: {
    backgroundColor: '#2563EB',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 25
  },

  cancelButton: {
    backgroundColor: '#64748B',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14
  }
});
