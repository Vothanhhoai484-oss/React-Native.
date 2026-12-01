
import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

const hobbyList = [
  'Đọc sách',
  'Nghe nhạc',
  'Du lịch',
  'Thể thao',
  'Lập trình',
  'Chơi game',
  'Nấu ăn',
  'Xem phim'
];

export default function HobbySelector({
  selectedHobbies,
  onChange
}) {
  const toggleHobby = (hobby) => {
    if (selectedHobbies.includes(hobby)) {
      onChange(
        selectedHobbies.filter(item => item !== hobby)
      );
    } else {
      onChange([...selectedHobbies, hobby]);
    }
  };

  return (
    <View style={styles.container}>
      {hobbyList.map((hobby) => {
        const selected = selectedHobbies.includes(hobby);

        return (
          <TouchableOpacity
            key={hobby}
            style={[
              styles.hobbyItem,
              selected && styles.selectedItem
            ]}
            onPress={() => toggleHobby(hobby)}
          >
            <Text
              style={[
                styles.hobbyText,
                selected && styles.selectedText
              ]}
            >
              {selected ? '✓ ' : ''}
              {hobby}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 5
  },

  hobbyItem: {
    backgroundColor: '#E2E8F0',
    paddingVertical: 10,
    paddingHorizontal: 13,
    borderRadius: 20
  },

  selectedItem: {
    backgroundColor: '#2563EB'
  },

  hobbyText: {
    color: '#334155',
    fontSize: 13
  },

  selectedText: {
    color: '#FFFFFF',
    fontWeight: 'bold'
  }
});
