# BÀI TẬP 06 – SCHEDULE APP

## 1. Thông tin bài tập

- Tên bài: ScheduleApp
- Chủ đề: Ứng dụng quản lý lịch học
- Công nghệ: React Native và Expo
- Sinh viên: Trần Huỳnh Vũ

## 2. Link ứng dụng Expo

[ DÁN LINK EXPO SNACK TẠI ĐÂY ]

## 3. Các chức năng chính

- Hiển thị tên ứng dụng và tên sinh viên.
- Hiển thị 7 ngày trong tuần theo hàng ngang.
- Cho phép chọn ngày để xem lịch học.
- Hiển thị tên môn học, phòng học, giờ học và giảng viên.
- Sử dụng màu sắc riêng để phân biệt các môn học.
- Hiển thị thông báo khi ngày được chọn không có lịch học.

## 4. Các Component sử dụng

### Header.js
Hiển thị tên ứng dụng ScheduleApp và thông tin sinh viên.

### WeekCalendar.js
Hiển thị 7 ngày trong tuần, cho phép người dùng chọn ngày cần xem.

### ScheduleList.js
Hiển thị danh sách môn học theo ngày được chọn. Nếu không có lịch học, hiển thị thông báo.

### App.js
Quản lý dữ liệu lịch học, trạng thái ngày được chọn và kết nối các Component.

## 5. Cấu trúc thư mục

```text
Bt06/
├── App.js
├── components/
│   ├── Header.js
│   ├── WeekCalendar.js
│   └── ScheduleList.js
└── README.md
```

## 6. Hình ảnh kết quả thực hiện

### Hình 1: Giao diện Header
Chèn ảnh tên ứng dụng và tên sinh viên.

### Hình 2: Giao diện lịch 7 ngày
Chèn ảnh hàng ngang hiển thị 7 ngày trong tuần.

### Hình 3: Giao diện danh sách lịch học
Chèn ảnh các môn học, phòng học, giờ học và giảng viên.

### Hình 4: Giao diện khi chọn ngày không có lịch
Chèn ảnh thông báo không có lịch học.

## 7. Kết luận

Đã hoàn thành ứng dụng ScheduleApp với giao diện quản lý lịch học theo tuần. Ứng dụng cho phép chọn ngày, cập nhật danh sách môn học tương ứng và thông báo khi không có lịch học.