
import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function StudyControls({
  onRemember,
  onReview,
  onNext,
  onPrevious,
  status,
  isFirst,
}) {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <TouchableOpacity
          style={[
            styles.statusButton,
            styles.review,
            status === 'review' && styles.selectedReview,
          ]}
          onPress={onReview}
        >
          <Text style={styles.buttonText}>
            🔄 Cần ôn tập
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.statusButton,
            styles.remember,
            status === 'remember' && styles.selectedRemember,
          ]}
          onPress={onRemember}
        >
          <Text style={styles.buttonText}>
            ✓ Đã nhớ
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.row}>
        <TouchableOpacity
          style={[
            styles.navigation,
            isFirst && styles.disabled,
          ]}
          onPress={onPrevious}
          disabled={isFirst}
        >
          <Text style={styles.navText}>
            ← Quay lại
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.navigation, styles.next]}
          onPress={onNext}
        >
          <Text style={styles.navText}>
            Tiếp theo →
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  statusButton: {
    flex: 1,
    padding: 15,
    borderRadius: 14,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  review: {
    backgroundColor: '#FDE68A',
  },
  remember: {
    backgroundColor: '#BBF7D0',
  },
  selectedReview: {
    borderWidth: 3,
    borderColor: '#D97706',
  },
  selectedRemember: {
    borderWidth: 3,
    borderColor: '#16A34A',
  },
  buttonText: {
    fontWeight: 'bold',
    color: '#334155',
  },
  navigation: {
    flex: 1,
    backgroundColor: '#475569',
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  next: {
    backgroundColor: '#6366F1',
  },
  disabled: {
    opacity: 0.35,
  },
  navText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});
