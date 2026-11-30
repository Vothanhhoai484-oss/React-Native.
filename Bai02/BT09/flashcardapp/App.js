
import React, { useState } from 'react';

import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';

// IMPORT 5 COMPONENT
import DeckCard from './components/DeckCard';
import Flashcard from './components/Flashcard';
import ProgressBar from './components/ProgressBar';
import StudyControls from './components/StudyControls';
import ResultSummary from './components/ResultSummary';

// DỮ LIỆU TỪ VỰNG
const decks = [
  {
    id: 1,
    name: 'Tiếng Anh cơ bản',
    icon: '📚',
    description: '10 từ vựng thông dụng',
    color: '#6366F1',
    words: [
      { en: 'Apple', vi: 'Quả táo', example: 'I eat an apple.' },
      { en: 'Book', vi: 'Quyển sách', example: 'This is my book.' },
      { en: 'Beautiful', vi: 'Xinh đẹp', example: 'She is beautiful.' },
      { en: 'Friend', vi: 'Bạn bè', example: 'He is my friend.' },
      { en: 'School', vi: 'Trường học', example: 'I go to school.' },
      { en: 'Family', vi: 'Gia đình', example: 'I love my family.' },
      { en: 'Happy', vi: 'Hạnh phúc', example: 'I am happy.' },
      { en: 'Water', vi: 'Nước', example: 'I drink water.' },
      { en: 'Computer', vi: 'Máy tính', example: 'I use a computer.' },
      { en: 'Knowledge', vi: 'Kiến thức', example: 'Knowledge is important.' },
    ],
  },
  {
    id: 2,
    name: 'Giao tiếp hằng ngày',
    icon: '💬',
    description: '10 từ vựng giao tiếp',
    color: '#0EA5E9',
    words: [
      { en: 'Hello', vi: 'Xin chào', example: 'Hello, how are you?' },
      { en: 'Goodbye', vi: 'Tạm biệt', example: 'Goodbye, see you!' },
      { en: 'Thank you', vi: 'Cảm ơn', example: 'Thank you very much.' },
      { en: 'Sorry', vi: 'Xin lỗi', example: 'I am sorry.' },
      { en: 'Please', vi: 'Làm ơn', example: 'Please help me.' },
      { en: 'Welcome', vi: 'Chào mừng', example: 'Welcome to my home.' },
      { en: 'Morning', vi: 'Buổi sáng', example: 'Good morning!' },
      { en: 'Evening', vi: 'Buổi tối', example: 'Good evening!' },
      { en: 'Wonderful', vi: 'Tuyệt vời', example: 'Have a wonderful day.' },
      { en: 'Friendship', vi: 'Tình bạn', example: 'Friendship is valuable.' },
    ],
  },
];

export default function App() {
  const [selectedDeck, setSelectedDeck] = useState(null);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});

  // Chọn bộ từ vựng
  const startDeck = (deck) => {
    setSelectedDeck(deck);
    setIndex(0);
    setAnswers({});
  };

  // Đánh dấu đã nhớ hoặc cần ôn tập
  const markAnswer = (value) => {
    setAnswers((prev) => ({
      ...prev,
      [index]: value,
    }));
  };

  // Chuyển sang thẻ tiếp theo
  const nextCard = () => {
    if (index < selectedDeck.words.length - 1) {
      setIndex(index + 1);
    } else {
      setIndex(selectedDeck.words.length);
    }
  };

  // Quay lại thẻ trước
  const previousCard = () => {
    if (index > 0) {
      setIndex(index - 1);
    }
  };

  // Học lại từ đầu
  const restart = () => {
    setIndex(0);
    setAnswers({});
  };

  // Quay về trang chủ
  const goHome = () => {
    setSelectedDeck(null);
    setIndex(0);
    setAnswers({});
  };

  // Thống kê kết quả
  const remembered = Object.values(answers).filter(
    (value) => value === 'remember'
  ).length;

  const review = Object.values(answers).filter(
    (value) => value === 'review'
  ).length;

  const total = selectedDeck
    ? selectedDeck.words.length
    : 0;

  const unmarked = total - remembered - review;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.logo}>
            🎓 FlashCardApp
          </Text>

          <Text style={styles.headerSubtitle}>
            Học từ vựng - Ghi nhớ mỗi ngày
          </Text>
        </View>

        {/* MÀN HÌNH CHỌN BỘ TỪ */}
        {!selectedDeck ? (
          <View style={styles.content}>
            <Text style={styles.heading}>
              Xin chào! 👋
            </Text>

            <Text style={styles.description}>
              Hãy chọn bộ từ vựng bạn muốn học hôm nay.
            </Text>

            {decks.map((deck) => (
              <DeckCard
                key={deck.id}
                deck={deck}
                onPress={() => startDeck(deck)}
              />
            ))}

            <View style={styles.tip}>
              <Text style={styles.tipText}>
                💡 Hãy học mỗi ngày để ghi nhớ từ vựng tốt hơn nhé!
              </Text>
            </View>
          </View>
        ) : index < selectedDeck.words.length ? (

          /* MÀN HÌNH HỌC TỪ VỰNG */
          <View style={styles.content}>
            <TouchableOpacity onPress={goHome}>
              <Text style={styles.backHome}>
                ← Chọn bộ từ vựng
              </Text>
            </TouchableOpacity>

            <Text style={styles.heading}>
              {selectedDeck.name}
            </Text>

            {/* THANH TIẾN ĐỘ */}
            <ProgressBar
              current={index + 1}
              total={selectedDeck.words.length}
            />

            {/* FLASHCARD */}
            <Flashcard
              key={selectedDeck.id + '-' + index}
              word={selectedDeck.words[index]}
            />

            {/* NÚT ĐIỀU KHIỂN */}
            <StudyControls
              onRemember={() => markAnswer('remember')}
              onReview={() => markAnswer('review')}
              onNext={nextCard}
              onPrevious={previousCard}
              status={answers[index]}
              isFirst={index === 0}
            />
          </View>

        ) : (

          /* MÀN HÌNH HOÀN THÀNH */
          <View style={styles.content}>
            <ResultSummary
              total={total}
              remembered={remembered}
              review={review}
              unmarked={unmarked}
              onRestart={restart}
              onHome={goHome}
            />
          </View>
        )}

        {/* FOOTER */}
        <Text style={styles.footer}>
          © 2026 - FLASHCARD LEARNING APP
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

// GIAO DIỆN
const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#4F46E5',
  },

  scroll: {
    flexGrow: 1,
    paddingBottom: 20,
  },

  header: {
    padding: 25,
    paddingTop: 35,
  },

  logo: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: 'bold',
  },

  headerSubtitle: {
    color: '#DDD6FE',
    marginTop: 8,
    fontSize: 14,
  },

  content: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 22,
    minHeight: 570,
  },

  heading: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#1E293B',
    marginTop: 10,
  },

  description: {
    fontSize: 15,
    color: '#64748B',
    marginVertical: 20,
  },

  backHome: {
    color: '#6366F1',
    fontWeight: 'bold',
    fontSize: 15,
    marginBottom: 10,
  },

  tip: {
    backgroundColor: '#E0E7FF',
    padding: 16,
    borderRadius: 15,
    marginTop: 5,
  },

  tipText: {
    color: '#4338CA',
    fontSize: 14,
    lineHeight: 21,
  },

  footer: {
    textAlign: 'center',
    color: '#DDD6FE',
    fontSize: 11,
    marginTop: 20,
  },
});
