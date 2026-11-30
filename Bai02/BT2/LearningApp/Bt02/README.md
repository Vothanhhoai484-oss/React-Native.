# LearningApp

## 1. Thông tin bài thực hành

**Tên bài:** Bài 2 - Thiết kế trang Home React Native

**Tên ứng dụng:** LearningApp

**Họ và tên:** Nguyễn Thành Phước

**Mã học viên:** JS1929

---

## 2. Link ứng dụng Expo

Link ứng dụng LearningApp:

**Dán link Expo Snack của bài vào đây**

Ví dụ:

https://snack.expo.dev/xxxxxxxx

---

## 3. Link GitHub

Repository:

**Dán link GitHub Bt02 vào đây**

Ví dụ:

https://github.com/TEN-GITHUB/React-Native/tree/main/Bai02/Bt02

---

## 4. Cấu trúc chương trình

```text
Bt02/
│
├── components/
│   ├── Header.js
│   ├── StatCard.js
│   ├── CourseCard.js
│   └── BottomMenu.js
│
├── App.js
└── README.md
```

---

## 5. Các component

### Header

Component `Header` dùng để hiển thị tên ứng dụng và thông tin giới thiệu.

Các thuộc tính giao diện đã sử dụng:

- `backgroundColor`
- `padding`
- `fontSize`
- `fontWeight`
- `textAlign`

Ảnh giao diện:

![Header](images/header.png)

---

### StatCard

Component `StatCard` dùng để hiển thị thống kê học tập.

Các thông tin:

- 12 khóa học
- 35 bài học
- 8 chứng chỉ

Ảnh giao diện:

![StatCard](images/statcard.png)

---

### CourseCard

Component `CourseCard` dùng để hiển thị danh sách môn học.

Mỗi CourseCard gồm:

- Icon
- Tên môn học
- Giảng viên
- Thanh tiến độ
- Phần trăm hoàn thành

Ảnh giao diện:

![CourseCard](images/coursecard.png)

---

### BottomMenu

Component `BottomMenu` tạo thanh menu giả lập ở cuối màn hình.

Các mục:

- Trang chủ
- Khóa học
- Thống kê
- Cá nhân

Ảnh giao diện:

![BottomMenu](images/bottommenu.png)

---

## 6. Giao diện hoàn chỉnh

Ảnh giao diện LearningApp:

![LearningApp](images/home.png)

---

## 7. Hình ảnh sự thay đổi giao diện

### Header

Ảnh trước:

![Header Before](images/header-before.png)

Ảnh sau:

![Header After](images/header-after.png)

### StatCard

Ảnh trước:

![StatCard Before](images/statcard-before.png)

Ảnh sau:

![StatCard After](images/statcard-after.png)

### CourseCard

Ảnh trước:

![CourseCard Before](images/coursecard-before.png)

Ảnh sau:

![CourseCard After](images/coursecard-after.png)

### BottomMenu

Ảnh trước:

![BottomMenu Before](images/bottommenu-before.png)

Ảnh sau:

![BottomMenu After](images/bottommenu-after.png)

---

## 8. Kết luận

Ứng dụng LearningApp được xây dựng bằng React Native.

Ứng dụng có trang Home gồm lời chào, thông tin sinh viên, thống kê khóa học, danh sách môn học và thanh menu giả lập.

Các thành phần giao diện được tách thành 4 component:

- Header
- StatCard
- CourseCard
- BottomMenu