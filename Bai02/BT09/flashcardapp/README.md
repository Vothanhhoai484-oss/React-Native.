# BÀI 9: XÂY DỰNG GIAO DIỆN ỨNG DỤNG VỚI REACT NATIVE

## 1. Thông tin bài tập

- **Tên ứng dụng:** FlashCardApp
- **Môn học:** Xây dựng ứng dụng React Native
- **Sinh viên:** Võ Thanh Hoài
- **Lớp:** CĐ-CNTT18A14
- **Công cụ thực hiện:** Expo Snack
- **Ngôn ngữ:** JavaScript
- **Framework:** React Native

## 2. Giới thiệu ứng dụng

FlashCardApp là ứng dụng học từ vựng tiếng Anh bằng phương pháp Flashcard (thẻ ghi nhớ). Ứng dụng giúp người học ghi nhớ từ vựng tiếng Anh thông qua việc hiển thị từ tiếng Anh, nghĩa tiếng Việt và ví dụ minh họa.

Giao diện được thiết kế đơn giản, hiện đại, sử dụng màu sắc hài hòa, dễ nhìn và dễ thao tác.

## 3. Các chức năng chính

- Chọn bộ từ vựng muốn học.
- Hiển thị thẻ Flashcard gồm từ tiếng Anh và nghĩa tiếng Việt.
- Nhấn vào thẻ để lật mặt trước và mặt sau bằng hiệu ứng động.
- Có nút Tiếp theo và Quay lại để chuyển đổi thẻ.
- Hiển thị tiến độ học tập, ví dụ: 8/10 thẻ.
- Có nút Đã nhớ để đánh dấu từ vựng đã thuộc.
- Có nút Cần ôn tập để đánh dấu từ vựng cần học lại.
- Hiển thị kết quả tổng kết sau khi hoàn thành bộ từ vựng.
- Có chức năng học lại từ đầu và quay về màn hình chính.

## 4. Các Component được sử dụng

| Component | Chức năng |
|---|---|
| DeckCard | Hiển thị bộ từ vựng để lựa chọn |
| Flashcard | Hiển thị và lật thẻ từ vựng |
| ProgressBar | Hiển thị tiến độ học tập |
| StudyControls | Điều khiển quá trình học |
| ResultSummary | Tổng kết kết quả học tập |

## 5. Cấu trúc thư mục

```text
Bt09/
│
├── components/
│   ├── DeckCard.js
│   ├── Flashcard.js
│   ├── ProgressBar.js
│   ├── StudyControls.js
│   └── ResultSummary.js
│
├── data/
│   └── vocabulary.js
│
├── App.js
├── package.json
└── README.md
```

## 6. Công nghệ sử dụng

- React Native: Xây dựng giao diện ứng dụng.
- Expo Snack: Viết code và chạy thử ứng dụng trực tuyến.
- JavaScript: Xử lý dữ liệu và chức năng.
- React Hooks (useState): Quản lý trạng thái ứng dụng.
- Animated API: Tạo hiệu ứng chuyển động và lật thẻ Flashcard.

## 7. Link ứng dụng

- **Expo Snack:** Dán đường link ứng dụng FlashCardApp tại đây.
- **GitHub:** Dán đường link repository Bt09 tại đây
