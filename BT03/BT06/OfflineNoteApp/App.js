
import React, { useState, useEffect, useMemo, useRef } from 'react';

import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Alert,
  Keyboard,
  AppState,
  PanResponder,
  Animated,
  Platform,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Clipboard from 'expo-clipboard';

const NOTES_KEY = '@offline_notes';
const DRAFT_KEY = '@offline_note_draft';

const CATEGORIES = [
  'Tất cả',
  'Cá nhân',
  'Học tập',
  'Công việc',
  'Khác',
];

// =====================================
// COMPONENT: THẺ GHI CHÚ
// =====================================

function NoteCard({
  note,
  onEdit,
  onDelete,
  onToggleImportant,
  onCopy,
}) {
  const translateX = useRef(new Animated.Value(0)).current;

  const callbacks = useRef({
    onDelete,
    onToggleImportant,
  });

  useEffect(() => {
    callbacks.current = {
      onDelete,
      onToggleImportant,
    };
  }, [onDelete, onToggleImportant]);

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gesture) =>
        Math.abs(gesture.dx) > 12 &&
        Math.abs(gesture.dx) > Math.abs(gesture.dy),

      onPanResponderMove: (_, gesture) => {
        translateX.setValue(gesture.dx);
      },

      onPanResponderRelease: (_, gesture) => {
        Animated.spring(translateX, {
          toValue: 0,
          useNativeDriver: true,
        }).start();

        if (gesture.dx < -80) {
          callbacks.current.onDelete(note);
        } else if (gesture.dx > 80) {
          callbacks.current.onToggleImportant(note.id);
        }
      },

      onPanResponderTerminate: () => {
        Animated.spring(translateX, {
          toValue: 0,
          useNativeDriver: true,
        }).start();
      },
    })
  ).current;

  return (
    <Animated.View
      {...panResponder.panHandlers}
      style={[
        styles.noteCard,
        { transform: [{ translateX }] },
        note.important && styles.importantCard,
      ]}
    >
      <View style={styles.noteTop}>
        <Text style={styles.noteTitle}>
          {note.important ? '⭐ ' : ''}
          {note.title || 'Không có tiêu đề'}
        </Text>

        <Text style={styles.categoryTag}>
          {note.category}
        </Text>
      </View>

      <Text style={styles.noteContent} numberOfLines={3}>
        {note.content}
      </Text>

      <View style={styles.noteActions}>
        <TouchableOpacity
          style={styles.smallButton}
          onPress={() => onEdit(note)}
        >
          <Text style={styles.smallButtonText}>✏️ Sửa</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.smallButton}
          onPress={() => onCopy(note.content)}
        >
          <Text style={styles.smallButtonText}>📋 Sao chép</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.smallButton}
          onPress={() => onToggleImportant(note.id)}
        >
          <Text style={styles.smallButtonText}>
            {note.important ? '⭐ Bỏ sao' : '☆ Quan trọng'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => onDelete(note)}
        >
          <Text style={styles.deleteButtonText}>🗑 Xóa</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.swipeHint}>
        Vuốt trái: xóa · Vuốt phải: đánh dấu quan trọng
      </Text>
    </Animated.View>
  );
}

// =====================================
// COMPONENT CHÍNH
// =====================================

export default function App() {
  const [notes, setNotes] = useState([]);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Cá nhân');

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('Tất cả');

  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const [loaded, setLoaded] = useState(false);
  const [draftMessage, setDraftMessage] = useState('');

  const appState = useRef(AppState.currentState);

  const draftRef = useRef({
    title: '',
    content: '',
    category: 'Cá nhân',
    editingId: null,
  });

  // =====================================
  // CẬP NHẬT BẢN NHÁP MỚI NHẤT
  // =====================================

  useEffect(() => {
    draftRef.current = {
      title,
      content,
      category,
      editingId,
    };
  }, [title, content, category, editingId]);

  // =====================================
  // ĐỌC DỮ LIỆU KHI MỞ ỨNG DỤNG
  // =====================================

  useEffect(() => {
    const loadData = async () => {
      try {
        const savedNotes = await AsyncStorage.getItem(NOTES_KEY);
        const savedDraft = await AsyncStorage.getItem(DRAFT_KEY);

        if (savedNotes) {
          const parsedNotes = JSON.parse(savedNotes);

          if (Array.isArray(parsedNotes)) {
            setNotes(parsedNotes);
          }
        }

        if (savedDraft) {
          const draft = JSON.parse(savedDraft);

          setTitle(draft.title || '');
          setContent(draft.content || '');
          setCategory(draft.category || 'Cá nhân');
          setEditingId(draft.editingId || null);

          if (draft.title || draft.content) {
            setDraftMessage('Đã khôi phục bản nháp trước đó.');
          }
        }
      } catch (error) {
        console.log('Lỗi tải dữ liệu:', error);
      } finally {
        setLoaded(true);
      }
    };

    loadData();
  }, []);

  // =====================================
  // LƯU DANH SÁCH GHI CHÚ
  // =====================================

  useEffect(() => {
    if (!loaded) return;

    AsyncStorage.setItem(
      NOTES_KEY,
      JSON.stringify(notes)
    ).catch((error) => {
      console.log('Lỗi lưu ghi chú:', error);
    });
  }, [notes, loaded]);

  // =====================================
  // TỰ ĐỘNG LƯU BẢN NHÁP
  // =====================================

  useEffect(() => {
    if (!loaded) return;

    const saveDraft = async () => {
      try {
        await AsyncStorage.setItem(
          DRAFT_KEY,
          JSON.stringify(draftRef.current)
        );
      } catch (error) {
        console.log('Lỗi lưu bản nháp:', error);
      }
    };

    saveDraft();
  }, [title, content, category, editingId, loaded]);

  // =====================================
  // APPSTATE: LƯU KHI CHUYỂN BACKGROUND
  // =====================================

  useEffect(() => {
    const subscription = AppState.addEventListener(
      'change',
      async (nextState) => {
        if (
          appState.current === 'active' &&
          (nextState === 'inactive' ||
            nextState === 'background')
        ) {
          try {
            await AsyncStorage.setItem(
              DRAFT_KEY,
              JSON.stringify(draftRef.current)
            );

            await AsyncStorage.setItem(
              NOTES_KEY,
              JSON.stringify(notes)
            );
          } catch (error) {
            console.log('Lỗi lưu khi chuyển nền:', error);
          }

          Keyboard.dismiss();
        }

        if (nextState === 'active') {
          setDraftMessage('Ứng dụng đã hoạt động trở lại.');
        }

        appState.current = nextState;
      }
    );

    return () => subscription.remove();
  }, [notes]);

  // =====================================
  // TÌM KIẾM VÀ PHÂN LOẠI
  // =====================================

  const filteredNotes = useMemo(() => {
    return notes
      .filter((note) => {
        const keyword = search.trim().toLowerCase();

        const matchesSearch =
          (note.title || '').toLowerCase().includes(keyword) ||
          (note.content || '').toLowerCase().includes(keyword);

        const matchesCategory =
          filter === 'Tất cả' ||
          note.category === filter;

        return matchesSearch && matchesCategory;
      })
      .sort(
        (a, b) =>
          Number(b.important) - Number(a.important)
      );
  }, [notes, search, filter]);

  // =====================================
  // TẠO GHI CHÚ MỚI
  // =====================================

  const openNewNote = () => {
    setEditingId(null);
    setTitle('');
    setContent('');
    setCategory('Cá nhân');
    setShowForm(true);

    Keyboard.dismiss();
  };

  // =====================================
  // CHỈNH SỬA GHI CHÚ
  // =====================================

  const editNote = (note) => {
    setEditingId(note.id);
    setTitle(note.title);
    setContent(note.content);
    setCategory(note.category);
    setShowForm(true);
  };

  // =====================================
  // LƯU GHI CHÚ
  // =====================================

  const saveNote = async () => {
    if (!title.trim() && !content.trim()) {
      Alert.alert(
        'Thông báo',
        'Vui lòng nhập tiêu đề hoặc nội dung ghi chú.'
      );
      return;
    }

    const now = new Date().toISOString();

    let updatedNotes;

    if (editingId) {
      updatedNotes = notes.map((note) =>
        note.id === editingId
          ? {
              ...note,
              title: title.trim(),
              content: content.trim(),
              category,
              updatedAt: now,
            }
          : note
      );
    } else {
      const newNote = {
        id: Date.now().toString(),
        title: title.trim(),
        content: content.trim(),
        category,
        important: false,
        createdAt: now,
        updatedAt: now,
      };

      updatedNotes = [newNote, ...notes];
    }

    try {
      await AsyncStorage.setItem(
        NOTES_KEY,
        JSON.stringify(updatedNotes)
      );

      setNotes(updatedNotes);

      await AsyncStorage.removeItem(DRAFT_KEY);

      setTitle('');
      setContent('');
      setCategory('Cá nhân');
      setEditingId(null);
      setShowForm(false);

      Keyboard.dismiss();

      Alert.alert(
        'Thành công',
        editingId
          ? 'Đã cập nhật ghi chú.'
          : 'Đã thêm ghi chú mới.'
      );
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể lưu ghi chú.');
    }
  };

  // =====================================
  // XÓA GHI CHÚ VÀ LƯU NGAY
  // =====================================

  const deleteNote = async (note) => {
    const updatedNotes = notes.filter(
      (item) => item.id !== note.id
    );

    try {
      // Lưu danh sách mới trước khi cập nhật giao diện
      await AsyncStorage.setItem(
        NOTES_KEY,
        JSON.stringify(updatedNotes)
      );

      setNotes(updatedNotes);
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể xóa ghi chú.');
    }
  };

  // =====================================
  // XÁC NHẬN XÓA
  // =====================================

  const confirmDelete = (note) => {
    const message =
      `Bạn có chắc chắn muốn xóa ghi chú "${note.title || 'Không có tiêu đề'}" không?`;

    if (Platform.OS === 'web') {
      // Xác nhận khi chạy Expo Snack trên trình duyệt
      const confirmed =
        typeof window !== 'undefined' &&
        window.confirm(message);

      if (confirmed) {
        deleteNote(note);
      }
    } else {
      // Xác nhận khi chạy trên Android hoặc iOS
      Alert.alert(
        'Xác nhận xóa',
        message,
        [
          {
            text: 'Hủy',
            style: 'cancel',
          },
          {
            text: 'Xóa',
            style: 'destructive',
            onPress: () => deleteNote(note),
          },
        ]
      );
    }
  };

  // =====================================
  // ĐÁNH DẤU QUAN TRỌNG
  // =====================================

  const toggleImportant = async (id) => {
    const updatedNotes = notes.map((note) =>
      note.id === id
        ? {
            ...note,
            important: !note.important,
          }
        : note
    );

    try {
      await AsyncStorage.setItem(
        NOTES_KEY,
        JSON.stringify(updatedNotes)
      );

      setNotes(updatedNotes);
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể cập nhật ghi chú.');
    }
  };

  // =====================================
  // SAO CHÉP CLIPBOARD
  // =====================================

  const copyNote = async (text) => {
    try {
      await Clipboard.setStringAsync(text || '');

      Alert.alert(
        'Thành công',
        'Đã sao chép nội dung ghi chú.'
      );
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể sao chép nội dung.');
    }
  };

  // =====================================
  // DÁN CLIPBOARD
  // =====================================

  const pasteNote = async () => {
    try {
      const text = await Clipboard.getStringAsync();

      if (!text) {
        Alert.alert(
          'Thông báo',
          'Clipboard hiện không có nội dung.'
        );
        return;
      }

      setContent((previous) => previous + text);
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể đọc Clipboard.');
    }
  };

  // =====================================
  // XÓA BẢN NHÁP
  // =====================================

  const clearDraft = () => {
    const clear = async () => {
      setTitle('');
      setContent('');
      setCategory('Cá nhân');
      setEditingId(null);

      draftRef.current = {
        title: '',
        content: '',
        category: 'Cá nhân',
        editingId: null,
      };

      try {
        await AsyncStorage.removeItem(DRAFT_KEY);
      } catch (error) {
        console.log('Lỗi xóa bản nháp:', error);
      }
    };

    if (Platform.OS === 'web') {
      if (window.confirm('Bạn có muốn xóa nội dung đang soạn?')) {
        clear();
      }
    } else {
      Alert.alert(
        'Xóa bản nháp',
        'Bạn có chắc chắn muốn xóa nội dung đang soạn?',
        [
          { text: 'Hủy', style: 'cancel' },
          {
            text: 'Xóa',
            style: 'destructive',
            onPress: clear,
          },
        ]
      );
    }
  };

  // =====================================
  // GIAO DIỆN ĐANG TẢI
  // =====================================

  if (!loaded) {
    return (
      <SafeAreaView style={styles.loading}>
        <Text style={styles.loadingText}>
          Đang tải ghi chú...
        </Text>
      </SafeAreaView>
    );
  }

  // =====================================
  // GIAO DIỆN CHÍNH
  // =====================================

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F5F7FB"
      />

      <View style={styles.header}>
        <View>
          <Text style={styles.appTitle}>
            📝 OfflineNoteApp
          </Text>

          <Text style={styles.subtitle}>
            Ghi chú của bạn, mọi lúc mọi nơi
          </Text>
        </View>

        <View style={styles.countBox}>
          <Text style={styles.countNumber}>
            {notes.length}
          </Text>

          <Text style={styles.countLabel}>
            Ghi chú
          </Text>
        </View>
      </View>

      {draftMessage ? (
        <Text style={styles.statusMessage}>
          {draftMessage}
        </Text>
      ) : null}

      {/* TÌM KIẾM */}

      <View style={styles.searchBox}>
        <Text style={styles.searchIcon}>🔍</Text>

        <TextInput
          style={styles.searchInput}
          placeholder="Tìm kiếm ghi chú..."
          value={search}
          onChangeText={setSearch}
        />

        {search.length > 0 && (
          <TouchableOpacity
            onPress={() => setSearch('')}
          >
            <Text style={styles.clearSearch}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* PHÂN LOẠI */}

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoryScroll}
        contentContainerStyle={styles.categoryContainer}
      >
        {CATEGORIES.map((item) => (
          <TouchableOpacity
            key={item}
            onPress={() => setFilter(item)}
            style={[
              styles.categoryButton,
              filter === item && styles.categoryActive,
            ]}
          >
            <Text
              style={[
                styles.categoryText,
                filter === item && styles.categoryActiveText,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* FORM THÊM VÀ SỬA */}

      {showForm ? (
        <ScrollView
          style={styles.form}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.formTitle}>
            {editingId
              ? '✏️ Chỉnh sửa ghi chú'
              : '➕ Tạo ghi chú mới'}
          </Text>

          <Text style={styles.fieldLabel}>
            Tiêu đề
          </Text>

          <TextInput
            style={styles.titleInput}
            placeholder="Nhập tiêu đề ghi chú..."
            value={title}
            onChangeText={setTitle}
            maxLength={100}
          />

          <Text style={styles.fieldLabel}>
            Danh mục
          </Text>

          <View style={styles.formCategories}>
            {CATEGORIES.filter(
              (item) => item !== 'Tất cả'
            ).map((item) => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.formCategory,
                  category === item &&
                    styles.formCategoryActive,
                ]}
                onPress={() => setCategory(item)}
              >
                <Text
                  style={[
                    styles.formCategoryText,
                    category === item &&
                      styles.formCategoryActiveText,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.fieldLabel}>
            Nội dung
          </Text>

          <TextInput
            style={styles.contentInput}
            placeholder="Nhập nội dung ghi chú..."
            value={content}
            onChangeText={setContent}
            multiline
            textAlignVertical="top"
          />

          <View style={styles.clipboardRow}>
            <TouchableOpacity
              style={styles.clipboardButton}
              onPress={pasteNote}
            >
              <Text style={styles.clipboardText}>
                📥 Dán Clipboard
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.clipboardButton}
              onPress={() => copyNote(content)}
            >
              <Text style={styles.clipboardText}>
                📋 Sao chép
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.formActions}>
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => {
                setShowForm(false);
                Keyboard.dismiss();
              }}
            >
              <Text style={styles.cancelText}>
                Quay lại
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.saveButton}
              onPress={saveNote}
            >
              <Text style={styles.saveText}>
                💾 Lưu ghi chú
              </Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.clearDraftButton}
            onPress={clearDraft}
          >
            <Text style={styles.clearDraftText}>
              Xóa nội dung đang soạn
            </Text>
          </TouchableOpacity>
        </ScrollView>
      ) : (
        <>
          {/* DANH SÁCH GHI CHÚ */}

          <View style={styles.listHeading}>
            <Text style={styles.sectionTitle}>
              {filter === 'Tất cả'
                ? 'Tất cả ghi chú'
                : filter}
            </Text>

            <Text style={styles.resultCount}>
              {filteredNotes.length} kết quả
            </Text>
          </View>

          <ScrollView
            style={styles.noteList}
            contentContainerStyle={styles.noteListContent}
          >
            {filteredNotes.length === 0 ? (
              <View style={styles.emptyBox}>
                <Text style={styles.emptyIcon}>
                  📒
                </Text>

                <Text style={styles.emptyTitle}>
                  Chưa có ghi chú
                </Text>

                <Text style={styles.emptyText}>
                  Hãy nhấn nút bên dưới để tạo ghi chú đầu tiên.
                </Text>
              </View>
            ) : (
              filteredNotes.map((note) => (
                <NoteCard
                  key={note.id}
                  note={note}
                  onEdit={editNote}
                  onDelete={confirmDelete}
                  onToggleImportant={toggleImportant}
                  onCopy={copyNote}
                />
              ))
            )}
          </ScrollView>

          <TouchableOpacity
            style={styles.addButton}
            onPress={openNewNote}
          >
            <Text style={styles.addButtonText}>
              ＋ Tạo ghi chú mới
            </Text>
          </TouchableOpacity>
        </>
      )}

      <Text style={styles.footer}>
        OfflineNoteApp · Dữ liệu được lưu trên thiết bị
      </Text>
    </SafeAreaView>
  );
}

// =====================================
// STYLE GIAO DIỆN
// =====================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
    paddingHorizontal: 16,
  },

  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F7FB',
  },

  loadingText: {
    fontSize: 17,
    color: '#53627C',
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 16,
    paddingBottom: 14,
  },

  appTitle: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#25365B',
  },

  subtitle: {
    color: '#7B879B',
    marginTop: 5,
    fontSize: 13,
  },

  countBox: {
    backgroundColor: '#E8EDFF',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 9,
    alignItems: 'center',
  },

  countNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#5269C9',
  },

  countLabel: {
    color: '#64739B',
    fontSize: 11,
  },

  statusMessage: {
    color: '#27845B',
    backgroundColor: '#E5F7ED',
    padding: 8,
    borderRadius: 8,
    marginBottom: 9,
    fontSize: 12,
  },

  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    paddingHorizontal: 13,
    borderWidth: 1,
    borderColor: '#E6EAF2',
  },

  searchIcon: {
    fontSize: 17,
  },

  searchInput: {
    flex: 1,
    paddingVertical: 13,
    paddingHorizontal: 9,
    fontSize: 14,
    color: '#263653',
  },

  clearSearch: {
    color: '#8B95A8',
    fontSize: 18,
    padding: 5,
  },

  categoryScroll: {
    maxHeight: 52,
    marginTop: 12,
  },

  categoryContainer: {
    alignItems: 'center',
    gap: 8,
    paddingRight: 5,
  },

  categoryButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 9,
    borderWidth: 1,
    borderColor: '#E5E9F2',
  },

  categoryActive: {
    backgroundColor: '#536DCE',
    borderColor: '#536DCE',
  },

  categoryText: {
    color: '#65728B',
    fontSize: 12,
    fontWeight: '600',
  },

  categoryActiveText: {
    color: '#FFFFFF',
  },

  listHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 17,
    marginBottom: 10,
  },

  sectionTitle: {
    color: '#263653',
    fontSize: 18,
    fontWeight: 'bold',
  },

  resultCount: {
    color: '#8B95A8',
    fontSize: 12,
  },

  noteList: {
    flex: 1,
  },

  noteListContent: {
    paddingBottom: 15,
  },

  noteCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E9EDF5',
    elevation: 2,
  },

  importantCard: {
    borderColor: '#EBCB68',
    backgroundColor: '#FFFCF1',
  },

  noteTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },

  noteTitle: {
    color: '#263653',
    fontSize: 16,
    fontWeight: 'bold',
    flex: 1,
  },

  categoryTag: {
    color: '#536DCE',
    backgroundColor: '#EDF0FF',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 10,
    fontSize: 10,
  },

  noteContent: {
    color: '#68758B',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 10,
  },

  noteActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
    marginTop: 13,
  },

  smallButton: {
    backgroundColor: '#F0F3FA',
    paddingHorizontal: 9,
    paddingVertical: 7,
    borderRadius: 8,
  },

  smallButtonText: {
    color: '#52617D',
    fontSize: 11,
    fontWeight: '600',
  },

  deleteButton: {
    backgroundColor: '#FFF0F0',
    paddingHorizontal: 9,
    paddingVertical: 7,
    borderRadius: 8,
  },

  deleteButtonText: {
    color: '#D64D4D',
    fontSize: 11,
    fontWeight: '600',
  },

  swipeHint: {
    color: '#A0A8B6',
    fontSize: 10,
    marginTop: 10,
    fontStyle: 'italic',
  },

  emptyBox: {
    alignItems: 'center',
    paddingVertical: 65,
  },

  emptyIcon: {
    fontSize: 48,
  },

  emptyTitle: {
    color: '#354564',
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 12,
  },

  emptyText: {
    color: '#929BAD',
    textAlign: 'center',
    fontSize: 12,
    marginTop: 7,
    lineHeight: 19,
  },

  addButton: {
    backgroundColor: '#536DCE',
    borderRadius: 14,
    padding: 15,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 10,
    elevation: 3,
  },

  addButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },

  footer: {
    textAlign: 'center',
    color: '#9AA4B5',
    fontSize: 10,
    paddingBottom: 7,
  },

  form: {
    flex: 1,
    marginTop: 15,
  },

  formTitle: {
    color: '#263653',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 18,
  },

  fieldLabel: {
    color: '#465675',
    fontSize: 13,
    fontWeight: 'bold',
    marginBottom: 8,
    marginTop: 12,
  },

  titleInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E3E8F1',
    borderRadius: 11,
    padding: 13,
    color: '#263653',
    fontSize: 14,
  },

  formCategories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
  },

  formCategory: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E0E5EF',
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#FFFFFF',
  },

  formCategoryActive: {
    backgroundColor: '#536DCE',
    borderColor: '#536DCE',
  },

  formCategoryText: {
    color: '#69758B',
    fontSize: 11,
  },

  formCategoryActiveText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  contentInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E3E8F1',
    borderRadius: 11,
    padding: 13,
    color: '#263653',
    fontSize: 14,
    minHeight: 150,
  },

  clipboardRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 12,
  },

  clipboardButton: {
    flex: 1,
    backgroundColor: '#E9EDFF',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
  },

  clipboardText: {
    color: '#536DCE',
    fontWeight: 'bold',
    fontSize: 12,
  },

  formActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 20,
  },

  cancelButton: {
    flex: 1,
    backgroundColor: '#E9EDF4',
    padding: 14,
    borderRadius: 11,
    alignItems: 'center',
  },

  cancelText: {
    color: '#5F6C83',
    fontWeight: 'bold',
  },

  saveButton: {
    flex: 1.5,
    backgroundColor: '#536DCE',
    padding: 14,
    borderRadius: 11,
    alignItems: 'center',
  },

  saveText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  clearDraftButton: {
    alignItems: 'center',
    padding: 15,
    marginBottom: 20,
  },

  clearDraftText: {
    color: '#D64D4D',
    fontSize: 12,
  },
});
