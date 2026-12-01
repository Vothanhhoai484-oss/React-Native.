
import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

export default function ProfileInfo({
  profile,
  onEdit,
  onDelete
}) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>
        👤 THÔNG TIN SINH VIÊN
      </Text>

      <View style={styles.avatar}>
        <Text style={styles.avatarText}>🎓</Text>
      </View>

      <View style={styles.infoRow}>
        <Text style={styles.label}>Mã sinh viên:</Text>
        <Text style={styles.value}>{profile.masv}</Text>
      </View>

      <View style={styles.infoRow}>
        <Text style={styles.label}>Họ và tên:</Text>
        <Text style={styles.value}>{profile.hoten}</Text>
      </View>

      <View style={styles.infoRow}>
        <Text style={styles.label}>Lớp:</Text>
        <Text style={styles.value}>{profile.lop}</Text>
      </View>

      <View style={styles.infoRow}>
        <Text style={styles.label}>Email:</Text>
        <Text style={styles.value}>{profile.email}</Text>
      </View>

      <Text style={styles.labelHobby}>Sở thích:</Text>

      <View style={styles.hobbyContainer}>
        {profile.hobbies.map((hobby, index) => (
          <View key={index} style={styles.hobbyTag}>
            <Text style={styles.hobbyText}>
              {hobby}
            </Text>
          </View>
        ))}
      </View>

      <TouchableOpacity
        style={styles.editButton}
        onPress={onEdit}
      >
        <Text style={styles.buttonText}>
          ✏️ CẬP NHẬT HỒ SƠ
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.deleteButton}
        onPress={onDelete}
      >
        <Text style={styles.buttonText}>
          🗑️ XÓA HỒ SƠ
        </Text>
      </TouchableOpacity>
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

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#DBEAFE',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20
  },

  avatarText: {
    fontSize: 45
  },

  infoRow: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0'
  },

  label: {
    color: '#64748B',
    fontSize: 13,
    marginBottom: 5,
    fontWeight: '600'
  },

  value: {
    color: '#0F172A',
    fontSize: 16,
    fontWeight: 'bold'
  },

  labelHobby: {
    color: '#64748B',
    fontWeight: 'bold',
    marginTop: 18,
    marginBottom: 10
  },

  hobbyContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8
  },

  hobbyTag: {
    backgroundColor: '#DBEAFE',
    padding: 9,
    borderRadius: 20
  },

  hobbyText: {
    color: '#1D4ED8',
    fontSize: 13
  },

  editButton: {
    backgroundColor: '#2563EB',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 25
  },

  deleteButton: {
    backgroundColor: '#DC2626',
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
