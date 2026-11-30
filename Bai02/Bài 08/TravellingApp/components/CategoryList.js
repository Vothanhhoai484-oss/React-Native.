
import React from 'react';
import {
  View,
  Text,
  Pressable,
  ScrollView,
  StyleSheet
} from 'react-native';

export default function CategoryList({
  selected,
  onSelect
}) {
  const categories = [
    'Tất cả',
    'Biển',
    'Núi',
    'Văn hóa',
    'Thiên nhiên'
  ];

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
    >
      <View style={styles.container}>
        {categories.map(category => (
          <Pressable
            key={category}
            onPress={() => onSelect(category)}
            style={[
              styles.button,
              selected === category && styles.active
            ]}
          >
            <Text style={[
              styles.text,
              selected === category && styles.activeText
            ]}>
              {category}
            </Text>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginVertical: 10
  },
  button: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 17,
    paddingVertical: 10,
    borderRadius: 22,
    marginRight: 9
  },
  active: {
    backgroundColor: '#1976D2'
  },
  text: {
    color: '#333333'
  },
  activeText: {
    color: '#FFFFFF',
    fontWeight: 'bold'
  }
});
