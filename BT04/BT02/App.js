
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Alert,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';

import * as FileSystem from 'expo-file-system/legacy';

// ==========================================
// CẤU HÌNH ỨNG DỤNG
// ==========================================

const NOTES_FILE = 'notes.json';
const BACKUP_FILE = 'notes_backup.json';

const WEB_NOTES_KEY = 'notebook_notes';
const WEB_BACKUP_KEY = 'notebook_backup';

const CATEGORIES = [
  'Tất cả',
  'Học tập',
  'Công việc',
  'Cá nhân',
  'Khác',
];

const NOTE_CATEGORIES = CATEGORIES.filter(
  (item) => item !== 'Tất cả'
);

// ==========================================
// HÀM HIỂN THỊ THÔNG BÁO
// ==========================================

const showMessage = (title, message) => {
  if (Platform.OS === 'web') {
    if (typeof window !== 'undefined') {
      window.alert(`${title}\n${message}`);
    }
  } else {
    Alert.alert(title, message);
  }
};

const confirmAction = (title, message, callback) => {
  if (Platform.OS === 'web') {
    if (
      typeof window !== 'undefined' &&
      window.confirm(`${title}\n${message}`)
    ) {
      callback();
    }
  } else {
    Alert.alert(title, message, [
      {
        text: 'Hủy',
        style: 'cancel',
      },
      {
        text: 'Đồng ý',
        style: 'destructive',
        onPress: callback,
      },
    ]);
  }
};

// ==========================================
// KIỂM TRA DỮ LIỆU
// ==========================================

const isValidNotes = (data) => {
  return (
    Array.isArray(data) &&
    data.every(
      (note) =>
        note &&
        typeof note.id === 'string' &&
        typeof note.title === 'string' &&
        typeof note.content === 'string' &&
        typeof note.category === 'string' &&
        typeof note.updatedAt === 'string'
    )
  );
};

// ==========================================
// ĐỊNH DẠNG NGÀY THÁNG
// ==========================================

const formatDate = (value) => {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return 'Không xác định';
  }

  return date.toLocaleString('vi-VN');
};

// ==========================================
// THÀNH PHẦN HIỂN THỊ MỘT GHI CHÚ
// ==========================================

function NoteItem({ item, onEdit, onDelete }) {
  return (
    <View style={styles.noteCard}>
      <View style={styles.noteHeader}>
        <Text style={styles.noteTitle}>
          {item.title}
        </Text>

        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            {item.category}
          </Text>
        </View>
      </View>

      <Text style={styles.noteContent}>
        {item.content}
      </Text>

      <Text style={styles.noteDate}>
        🕒 Cập nhật: {formatDate(item.updatedAt)}
      </Text>

      <Text style={styles.noteId}>
        Mã ghi chú: {item.id}
      </Text>

      <View style={styles.noteActions}>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => onEdit(item)}
        >
          <Text style={styles.buttonText}>
            ✏️ SỬA
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => onDelete(item.id)}
        >
          <Text style={styles.buttonText}>
            🗑 XÓA
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ==========================================
// ỨNG DỤNG NOTEBOOK
// ==========================================

export default function App() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Học tập');

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('Tất cả');

  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const [message, setMessage] = useState(
    'Đang tải dữ liệu...'
  );

  // ========================================
  // XÁC ĐỊNH ĐƯỜNG DẪN TỆP
  // ========================================

  const getFilePath = (fileName) => {
    if (!FileSystem.documentDirectory) {
      throw new Error(
        'Không tìm thấy thư mục lưu trữ của ứng dụng.'
      );
    }

    return FileSystem.documentDirectory + fileName;
  };

  // ========================================
  // ĐỌC DỮ LIỆU
  // ========================================

  const readData = async (fileName) => {
    if (Platform.OS === 'web') {
      const key =
        fileName === NOTES_FILE
          ? WEB_NOTES_KEY
          : WEB_BACKUP_KEY;

      const value = localStorage.getItem(key);

      if (value === null) {
        return null;
      }

      try {
        return JSON.parse(value);
      } catch {
        throw new Error(
          `Dữ liệu trong ${fileName} không hợp lệ.`
        );
      }
    }

    const path = getFilePath(fileName);

    const info = await FileSystem.getInfoAsync(path);

    if (!info.exists) {
      return null;
    }

    const value =
      await FileSystem.readAsStringAsync(path);

    if (!value.trim()) {
      return null;
    }

    try {
      return JSON.parse(value);
    } catch {
      throw new Error(
        `Dữ liệu trong ${fileName} không hợp lệ.`
      );
    }
  };

  // ========================================
  // GHI DỮ LIỆU
  // ========================================

  const writeData = async (fileName, data) => {
    const json = JSON.stringify(data, null, 2);

    if (Platform.OS === 'web') {
      const key =
        fileName === NOTES_FILE
          ? WEB_NOTES_KEY
          : WEB_BACKUP_KEY;

      localStorage.setItem(key, json);
      return;
    }

    const path = getFilePath(fileName);

    await FileSystem.writeAsStringAsync(
      path,
      json
    );
  };

  // ========================================
  // TẢI DỮ LIỆU KHI MỞ ỨNG DỤNG
  // ========================================

  useEffect(() => {
    let isMounted = true;

    const initializeApp = async () => {
      try {
        const data = await readData(NOTES_FILE);

        if (data === null) {
          await writeData(NOTES_FILE, []);

          if (isMounted) {
            setNotes([]);
            setMessage(
              'Chưa có ghi chú. Hãy tạo ghi chú đầu tiên!'
            );
          }
        } else if (isValidNotes(data)) {
          if (isMounted) {
            setNotes(data);
            setMessage('Đã tải dữ liệu thành công.');
          }
        } else {
          throw new Error(
            'Cấu trúc dữ liệu trong notes.json không hợp lệ.'
          );
        }
      } catch (error) {
        console.log('Lỗi tải dữ liệu:', error);

        if (isMounted) {
          setNotes([]);
          setMessage(error.message);

          showMessage(
            'Lỗi đọc dữ liệu',
            error.message
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    initializeApp();

    return () => {
      isMounted = false;
    };
  }, []);

  // ========================================
  // LƯU DANH SÁCH GHI CHÚ
  // ========================================

  const persistNotes = async (newNotes) => {
    try {
      await writeData(NOTES_FILE, newNotes);

      setNotes(newNotes);
      setMessage('Đã lưu dữ liệu thành công.');

      return true;
    } catch (error) {
      console.log('Lỗi lưu dữ liệu:', error);

      showMessage(
        'Không lưu được dữ liệu',
        error.message
      );

      return false;
    }
  };

  // ========================================
  // ĐẶT LẠI BIỂU MẪU
  // ========================================

  const clearForm = () => {
    setTitle('');
    setContent('');
    setCategory('Học tập');
    setEditingId(null);
    setShowForm(false);
  };

  const openNewForm = () => {
    setTitle('');
    setContent('');
    setCategory('Học tập');
    setEditingId(null);
    setShowForm(true);
  };

  // ========================================
  // THÊM VÀ CẬP NHẬT GHI CHÚ
  // ========================================

  const saveNote = async () => {
    if (!title.trim()) {
      showMessage(
        'Thiếu tiêu đề',
        'Vui lòng nhập tiêu đề ghi chú.'
      );
      return;
    }

    if (!content.trim()) {
      showMessage(
        'Thiếu nội dung',
        'Vui lòng nhập nội dung ghi chú.'
      );
      return;
    }

    let newNotes;

    if (editingId) {
      newNotes = notes.map((note) =>
        note.id === editingId
          ? {
              ...note,
              title: title.trim(),
              content: content.trim(),
              category,
              updatedAt: new Date().toISOString(),
            }
          : note
      );
    } else {
      const newNote = {
        id:
          Date.now().toString() +
          Math.random().toString(36).slice(2, 8),

        title: title.trim(),
        content: content.trim(),
        category,
        updatedAt: new Date().toISOString(),
      };

      newNotes = [newNote, ...notes];
    }

    const wasEditing = Boolean(editingId);

    const success = await persistNotes(newNotes);

    if (success) {
      clearForm();

      showMessage(
        'Thành công',
        wasEditing
          ? 'Đã cập nhật ghi chú.'
          : 'Đã thêm ghi chú mới.'
      );
    }
  };

  // ========================================
  // SỬA GHI CHÚ
  // ========================================

  const editNote = (note) => {
    setTitle(note.title);
    setContent(note.content);

    setCategory(
      NOTE_CATEGORIES.includes(note.category)
        ? note.category
        : 'Khác'
    );

    setEditingId(note.id);
    setShowForm(true);
  };

  // ========================================
  // XÓA MỘT GHI CHÚ
  // ========================================

  const deleteNote = (id) => {
    confirmAction(
      'Xóa ghi chú',
      'Bạn có chắc chắn muốn xóa ghi chú này?',
      async () => {
        const newNotes = notes.filter(
          (note) => note.id !== id
        );

        const success = await persistNotes(newNotes);

        if (success) {
          showMessage(
            'Thành công',
            'Đã xóa ghi chú.'
          );
        }
      }
    );
  };

  // ========================================
  // SAO LƯU DỮ LIỆU
  // ========================================

  const backupNotes = async () => {
    try {
      const currentNotes = await readData(NOTES_FILE);

      const dataToBackup =
        currentNotes === null ? [] : currentNotes;

      if (!isValidNotes(dataToBackup)) {
        throw new Error(
          'Dữ liệu hiện tại không hợp lệ.'
        );
      }

      await writeData(BACKUP_FILE, dataToBackup);

      setMessage('Đã sao lưu dữ liệu.');

      showMessage(
        'Sao lưu thành công',
        `Đã sao lưu ${dataToBackup.length} ghi chú.`
      );
    } catch (error) {
      showMessage(
        'Lỗi sao lưu',
        error.message
      );
    }
  };

  // ========================================
  // KHÔI PHỤC DỮ LIỆU
  // ========================================

  const restoreNotes = async () => {
    try {
      const backupData =
        await readData(BACKUP_FILE);

      if (backupData === null) {
        showMessage(
          'Không tìm thấy bản sao lưu',
          'Vui lòng sao lưu dữ liệu trước.'
        );
        return;
      }

      if (!isValidNotes(backupData)) {
        throw new Error(
          'Tệp sao lưu có dữ liệu không hợp lệ.'
        );
      }

      const success = await persistNotes(backupData);

      if (success) {
        clearForm();

        showMessage(
          'Khôi phục thành công',
          `Đã khôi phục ${backupData.length} ghi chú.`
        );
      }
    } catch (error) {
      showMessage(
        'Lỗi khôi phục',
        error.message
      );
    }
  };

  // ========================================
  // XÓA TOÀN BỘ GHI CHÚ
  // ========================================

  const clearAllNotes = () => {
    if (notes.length === 0) {
      showMessage(
        'Thông báo',
        'Danh sách ghi chú đang trống.'
      );
      return;
    }

    confirmAction(
      'Xóa toàn bộ ghi chú',
      'Bạn có chắc chắn muốn xóa tất cả ghi chú? Bản sao lưu vẫn được giữ lại.',
      async () => {
        const success = await persistNotes([]);

        if (success) {
          clearForm();

          showMessage(
            'Thành công',
            'Đã xóa toàn bộ ghi chú. Bạn có thể khôi phục dữ liệu từ bản sao lưu.'
          );
        }
      }
    );
  };

  // ========================================
  // TÌM KIẾM VÀ LỌC GHI CHÚ
  // ========================================

  const keyword = search.trim().toLocaleLowerCase('vi');

  const filteredNotes = notes.filter((note) => {
    const matchesSearch =
      note.title.toLocaleLowerCase('vi').includes(keyword) ||
      note.content.toLocaleLowerCase('vi').includes(keyword) ||
      note.category.toLocaleLowerCase('vi').includes(keyword);

    const matchesCategory =
      filter === 'Tất cả' ||
      note.category === filter;

    return matchesSearch && matchesCategory;
  });

  // ========================================
  // THỐNG KÊ GHI CHÚ THEO DANH MỤC
  // ========================================

  const countByCategory = (name) => {
    if (name === 'Tất cả') {
      return notes.length;
    }

    return notes.filter(
      (note) => note.category === name
    ).length;
  };

  // ========================================
  // GIAO DIỆN ĐẦU TRANG
  // ========================================

  const renderHeader = () => (
    <View>
      <View style={styles.header}>
        <Text style={styles.headerIcon}>📒</Text>

        <Text style={styles.headerTitle}>
          SỔ TAY GHI CHÚ
        </Text>

        <Text style={styles.headerSubtitle}>
          Ứng dụng quản lý ghi chú cá nhân
        </Text>

        <Text style={styles.totalText}>
          Tổng số ghi chú: {notes.length}
        </Text>
      </View>

      {/* TÌM KIẾM */}

      <View style={styles.searchBox}>
        <TextInput
          style={styles.searchInput}
          placeholder="🔍 Nhập từ khóa để tìm ghi chú..."
          placeholderTextColor="#8996A7"
          value={search}
          onChangeText={setSearch}
          returnKeyType="search"
        />
      </View>

      {/* DANH MỤC */}

      <Text style={styles.sectionTitle}>
        📂 CÁC DANH MỤC GHI CHÚ
      </Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoryScroll}
      >
        {CATEGORIES.map((item) => {
          const selected = filter === item;

          return (
            <TouchableOpacity
              key={item}
              style={[
                styles.filterButton,
                selected && styles.filterSelected,
              ]}
              onPress={() => setFilter(item)}
            >
              <Text
                style={[
                  styles.filterText,
                  selected && styles.filterTextSelected,
                ]}
              >
                {item} ({countByCategory(item)})
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* THỐNG KÊ */}

      <Text style={styles.sectionTitle}>
        📊 THỐNG KÊ GHI CHÚ THEO DANH MỤC
      </Text>

      <View style={styles.statsContainer}>
        {NOTE_CATEGORIES.map((item) => (
          <View key={item} style={styles.statCard}>
            <Text style={styles.statNumber}>
              {countByCategory(item)}
            </Text>

            <Text style={styles.statLabel}>
              {item}
            </Text>
          </View>
        ))}
      </View>

      {/* BIỂU MẪU THÊM VÀ SỬA */}

      {showForm && (
        <View style={styles.formCard}>
          <Text style={styles.formTitle}>
            {editingId
              ? '✏️ SỬA GHI CHÚ'
              : '➕ THÊM GHI CHÚ'}
          </Text>

          <Text style={styles.label}>
            Tiêu đề
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Nhập tiêu đề ghi chú..."
            value={title}
            onChangeText={setTitle}
            maxLength={100}
          />

          <Text style={styles.label}>
            Nội dung
          </Text>

          <TextInput
            style={[
              styles.input,
              styles.contentInput,
            ]}
            placeholder="Nhập nội dung chi tiết của ghi chú..."
            value={content}
            onChangeText={setContent}
            multiline
            textAlignVertical="top"
          />

          <Text style={styles.label}>
            Danh mục
          </Text>

          <View style={styles.categoryChoices}>
            {NOTE_CATEGORIES.map((item) => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.categoryChoice,
                  category === item &&
                    styles.categoryChoiceSelected,
                ]}
                onPress={() => setCategory(item)}
              >
                <Text
                  style={[
                    styles.categoryChoiceText,
                    category === item &&
                      styles.categoryChoiceTextSelected,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity
            style={styles.saveButton}
            onPress={saveNote}
          >
            <Text style={styles.buttonText}>
              💾 {editingId
                ? 'CẬP NHẬT GHI CHÚ'
                : 'LƯU GHI CHÚ'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cancelButton}
            onPress={clearForm}
          >
            <Text style={styles.buttonText}>
              HỦY
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {/* SAO LƯU VÀ KHÔI PHỤC */}

      <Text style={styles.sectionTitle}>
        🗂️ SAO LƯU VÀ KHÔI PHỤC DỮ LIỆU
      </Text>

      <View style={styles.dataActions}>
        <TouchableOpacity
          style={styles.addButton}
          onPress={openNewForm}
        >
          <Text style={styles.buttonText}>
            ➕ THÊM GHI CHÚ
          </Text>
        </TouchableOpacity>

        <View style={styles.actionRow}>
          <TouchableOpacity
            style={styles.backupButton}
            onPress={backupNotes}
          >
            <Text style={styles.buttonText}>
              📦 SAO LƯU
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.restoreButton}
            onPress={() =>
              confirmAction(
                'Khôi phục dữ liệu',
                'Dữ liệu hiện tại sẽ được thay thế bằng bản sao lưu. Bạn có chắc chắn?',
                restoreNotes
              )
            }
          >
            <Text style={styles.buttonText}>
              ♻️ KHÔI PHỤC
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.clearButton}
          onPress={clearAllNotes}
        >
          <Text style={styles.buttonText}>
            🗑 XÓA TOÀN BỘ DỮ LIỆU
          </Text>
        </TouchableOpacity>

        <Text style={styles.fileInfo}>
          📄 Tệp dữ liệu: notes.json
        </Text>

        <Text style={styles.message}>
          {message}
        </Text>
      </View>

      {/* DANH SÁCH GHI CHÚ */}

      <Text style={styles.sectionTitle}>
        📝 DANH SÁCH CÁC GHI CHÚ ({filteredNotes.length})
      </Text>
    </View>
  );

  // ========================================
  // MÀN HÌNH ĐANG TẢI DỮ LIỆU
  // ========================================

  if (loading) {
    return (
      <SafeAreaView style={styles.loading}>
        <StatusBar
          barStyle="light-content"
          backgroundColor="#123C69"
        />

        <Text style={styles.loadingText}>
          Đang tải dữ liệu...
        </Text>
      </SafeAreaView>
    );
  }

  // ========================================
  // GIAO DIỆN CHÍNH
  // ========================================

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#123C69"
      />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={
          Platform.OS === 'ios'
            ? 'padding'
            : undefined
        }
      >
        <FlatList
          data={filteredNotes}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <NoteItem
              item={item}
              onEdit={editNote}
              onDelete={deleteNote}
            />
          )}
          ListHeaderComponent={renderHeader}
          ListEmptyComponent={
            <View style={styles.emptyBox}>
              <Text style={styles.emptyIcon}>
                📭
              </Text>

              <Text style={styles.emptyText}>
                {search || filter !== 'Tất cả'
                  ? 'Không tìm thấy ghi chú phù hợp.'
                  : 'Chưa có ghi chú. Hãy thêm ghi chú đầu tiên!'}
              </Text>
            </View>
          }
          ListFooterComponent={
            <Text style={styles.footer}>
              © 2026 - ỨNG DỤNG QUẢN LÝ GHI CHÚ
            </Text>
          }
          contentContainerStyle={styles.listContent}
          keyboardShouldPersistTaps="handled"
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// ==========================================
// ĐỊNH DẠNG GIAO DIỆN
// ==========================================

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },

  container: {
    flex: 1,
    backgroundColor: '#F1F5FA',
  },

  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F1F5FA',
  },

  loadingText: {
    fontSize: 17,
    color: '#123C69',
    fontWeight: 'bold',
  },

  listContent: {
    paddingBottom: 20,
  },

  header: {
    backgroundColor: '#123C69',
    paddingTop: 28,
    paddingBottom: 25,
    alignItems: 'center',
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },

  headerIcon: {
    fontSize: 42,
  },

  headerTitle: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginTop: 7,
    textAlign: 'center',
  },

  headerSubtitle: {
    color: '#D7E8F8',
    fontSize: 13,
    marginTop: 7,
  },

  totalText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginTop: 13,
    backgroundColor: '#FFFFFF22',
    paddingHorizontal: 15,
    paddingVertical: 7,
    borderRadius: 20,
  },

  searchBox: {
    margin: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 12,
    elevation: 2,
  },

  searchInput: {
    height: 48,
    color: '#26384B',
    fontSize: 14,
  },

  sectionTitle: {
    color: '#123C69',
    fontWeight: 'bold',
    fontSize: 15,
    marginHorizontal: 16,
    marginTop: 13,
    marginBottom: 10,
  },

  categoryScroll: {
    paddingLeft: 16,
    paddingRight: 10,
  },

  filterButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#DCE4EF',
  },

  filterSelected: {
    backgroundColor: '#2878C8',
    borderColor: '#2878C8',
  },

  filterText: {
    color: '#43546A',
    fontSize: 12,
    fontWeight: '600',
  },

  filterTextSelected: {
    color: '#FFFFFF',
  },

  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginHorizontal: 16,
    gap: 8,
  },

  statCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 13,
    alignItems: 'center',
    elevation: 1,
  },

  statNumber: {
    fontSize: 23,
    color: '#2878C8',
    fontWeight: 'bold',
  },

  statLabel: {
    color: '#64748B',
    fontSize: 12,
    marginTop: 4,
  },

  formCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginTop: 15,
    padding: 16,
    borderRadius: 15,
    elevation: 2,
  },

  formTitle: {
    color: '#123C69',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
  },

  label: {
    color: '#526579',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 7,
  },

  input: {
    backgroundColor: '#F5F7FA',
    borderWidth: 1,
    borderColor: '#DCE4EF',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 11,
    marginBottom: 13,
    color: '#26384B',
    fontSize: 14,
  },

  contentInput: {
    height: 100,
  },

  categoryChoices: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
    marginBottom: 15,
  },

  categoryChoice: {
    borderWidth: 1,
    borderColor: '#DCE4EF',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },

  categoryChoiceSelected: {
    backgroundColor: '#2878C8',
    borderColor: '#2878C8',
  },

  categoryChoiceText: {
    color: '#526579',
    fontSize: 12,
  },

  categoryChoiceTextSelected: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  saveButton: {
    backgroundColor: '#16A36A',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },

  cancelButton: {
    backgroundColor: '#758195',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 8,
  },

  dataActions: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    padding: 14,
    borderRadius: 14,
    elevation: 2,
  },

  addButton: {
    backgroundColor: '#2878C8',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },

  actionRow: {
    flexDirection: 'row',
    gap: 9,
    marginTop: 9,
  },

  backupButton: {
    flex: 1,
    backgroundColor: '#16A36A',
    padding: 13,
    borderRadius: 9,
    alignItems: 'center',
  },

  restoreButton: {
    flex: 1,
    backgroundColor: '#E59A24',
    padding: 13,
    borderRadius: 9,
    alignItems: 'center',
  },

  clearButton: {
    backgroundColor: '#D64545',
    padding: 13,
    borderRadius: 9,
    alignItems: 'center',
    marginTop: 9,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },

  fileInfo: {
    color: '#64748B',
    fontSize: 12,
    marginTop: 12,
    textAlign: 'center',
  },

  message: {
    color: '#16A36A',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 7,
  },

  noteCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 15,
    borderRadius: 14,
    elevation: 2,
  },

  noteHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 8,
  },

  noteTitle: {
    color: '#123C69',
    fontSize: 16,
    fontWeight: 'bold',
    flex: 1,
  },

  badge: {
    backgroundColor: '#E5F1FF',
    borderRadius: 15,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },

  badgeText: {
    color: '#2878C8',
    fontSize: 11,
    fontWeight: 'bold',
  },

  noteContent: {
    color: '#526579',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 12,
  },

  noteDate: {
    color: '#8492A3',
    fontSize: 11,
    marginTop: 12,
  },

  noteId: {
    color: '#8492A3',
    fontSize: 10,
    marginTop: 5,
  },

  noteActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 13,
  },

  editButton: {
    flex: 1,
    backgroundColor: '#2878C8',
    padding: 11,
    borderRadius: 8,
    alignItems: 'center',
  },

  deleteButton: {
    flex: 1,
    backgroundColor: '#D64545',
    padding: 11,
    borderRadius: 8,
    alignItems: 'center',
  },

  emptyBox: {
    marginHorizontal: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 25,
    alignItems: 'center',
  },

  emptyIcon: {
    fontSize: 36,
    marginBottom: 10,
  },

  emptyText: {
    color: '#8492A3',
    textAlign: 'center',
    fontSize: 13,
  },

  footer: {
    textAlign: 'center',
    color: '#94A2B2',
    fontSize: 11,
    marginTop: 20,
    marginBottom: 15,
  },
});
