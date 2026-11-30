
import React, { useRef, useEffect, useState } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  StyleSheet,
} from 'react-native';

export default function Flashcard({ word }) {
  const animatedValue = useRef(
    new Animated.Value(0)
  ).current;

  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    animatedValue.stopAnimation();
    animatedValue.setValue(0);
    setFlipped(false);
  }, [word, animatedValue]);

  const flipCard = () => {
    const nextValue = !flipped;

    setFlipped(nextValue);

    Animated.timing(animatedValue, {
      toValue: nextValue ? 1 : 0,
      duration: 500,
      useNativeDriver: true,
    }).start();
  };

  const frontRotate = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  const backRotate = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['180deg', '360deg'],
  });

  return (
    <TouchableOpacity
      activeOpacity={1}
      onPress={flipCard}
      style={styles.container}
    >
      <Animated.View
        style={[
          styles.card,
          {
            transform: [
              { perspective: 1000 },
              { rotateY: frontRotate },
            ],
          },
        ]}
      >
        <Text style={styles.label}>🇬🇧 ENGLISH</Text>

        <Text style={styles.word}>{word.en}</Text>

        <Text style={styles.hint}>
          Nhấn vào thẻ để xem nghĩa
        </Text>

        <Text style={styles.tap}>
          👆 Chạm để lật thẻ
        </Text>
      </Animated.View>

      <Animated.View
        style={[
          styles.card,
          styles.back,
          {
            transform: [
              { perspective: 1000 },
              { rotateY: backRotate },
            ],
          },
        ]}
      >
        <Text style={styles.label}>🇻🇳 TIẾNG VIỆT</Text>

        <Text style={styles.meaning}>{word.vi}</Text>

        <Text style={styles.example}>
          Ví dụ: {word.example}
        </Text>

        <Text style={styles.tap}>
          👆 Chạm để xem lại
        </Text>
      </Animated.View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 290,
    marginVertical: 25,
  },
  card: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
    backfaceVisibility: 'hidden',
    elevation: 8,
  },
  back: {
    backgroundColor: '#EEF2FF',
  },
  label: {
    color: '#6366F1',
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  word: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#1E293B',
    marginVertical: 25,
    textAlign: 'center',
  },
  meaning: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#4F46E5',
    marginVertical: 25,
    textAlign: 'center',
  },
  hint: {
    color: '#64748B',
    fontSize: 15,
    textAlign: 'center',
  },
  example: {
    color: '#475569',
    fontSize: 16,
    fontStyle: 'italic',
    textAlign: 'center',
  },
  tap: {
    position: 'absolute',
    bottom: 20,
    color: '#94A3B8',
    fontSize: 13,
  },
});
