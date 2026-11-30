# BÀI 2 – XÂY DỰNG GIAO DIỆN ỨNG DỤNG VỚI REACT NATIVE

# TRAVELLING APP

## 1. Giới thiệu ứng dụng

TravellingApp là ứng dụng du lịch được xây dựng bằng React Native và Expo Snack. Ứng dụng giúp người dùng khám phá các địa điểm du lịch nổi tiếng, tìm kiếm địa điểm, xem thông tin chi tiết và lưu lại những địa điểm yêu thích.

Giao diện được thiết kế hiện đại, màu sắc hài hòa, dễ sử dụng và phù hợp với thiết bị di động.

## 2. Mục tiêu thực hiện

- Xây dựng ứng dụng React Native có nhiều màn hình chức năng.
- Tổ chức các component riêng biệt.
- Sử dụng các phương thức điều hướng Tab, Drawer và Stack Navigation.
- Thực hành FlatList để hiển thị danh sách địa điểm.
- Sử dụng Flexbox để bố trí giao diện.
- Quản lý danh sách địa điểm yêu thích.

## 3. Các chức năng chính

### 3.1. Trang chủ

- Hiển thị tiêu đề TravellingApp.
- Thiết kế banner du lịch nổi bật.
- Hiển thị hình ảnh các địa điểm du lịch.
- Có ô tìm kiếm địa điểm.
- Có danh mục du lịch: Biển, Núi, Văn hóa, Thiên nhiên.
- Hiển thị danh sách ít nhất 6 địa điểm du lịch.

### 3.2. Màn hình yêu thích

- Hiển thị danh sách địa điểm đã yêu thích.
- Cho phép thêm địa điểm vào danh sách yêu thích.
- Cho phép xóa địa điểm khỏi danh sách yêu thích.

### 3.3. Màn hình cá nhân

- Hiển thị thông tin cá nhân người dùng.
- Thiết kế giao diện hồ sơ cá nhân.
- Hiển thị các thông tin tài khoản.

### 3.4. Màn hình chi tiết địa điểm

- Hiển thị hình ảnh địa điểm.
- Hiển thị tên và vị trí.
- Cung cấp thông tin giới thiệu về địa điểm du lịch.

### 3.5. Menu Drawer

Bao gồm các chức năng:
- Giới thiệu: Thông tin về ứng dụng.
- Cài đặt: Các tùy chọn cài đặt.
- Liên hệ: Thông tin liên hệ.

## 4. Các Component được sử dụng

Ứng dụng xây dựng các component chính:

| Component | Chức năng |
|---|---|
| TravelHeader | Hiển thị tiêu đề ứng dụng |
| DestinationCard | Hiển thị thẻ địa điểm du lịch |
| CategoryList | Hiển thị danh mục du lịch |
| FavoriteCard | Hiển thị địa điểm yêu thích |
| ProfileInfo | Hiển thị thông tin cá nhân |

## 5. Công nghệ và kỹ thuật sử dụng

- React Native.
- JavaScript.
- Expo Snack.
- React Navigation.
- Tab Navigation.
- Drawer Navigation.
- Stack Navigation.
- FlatList.
- Flexbox.
- useState và useContext.

## 6. Cấu trúc thư mục dự án

```text
Bt08/
│
├── assets/
│
├── components/
│   ├── TravelHeader.js
│   ├── DestinationCard.js
│   ├── CategoryList.js
│   ├── FavoriteCard.js
│   └── ProfileInfo.js
│
├── data/
│   └── destinations.js
│
├── navigation/
│   ├── DrawerNavigator.js
│   └── TabNavigator.js
│
├── screens/
│   ├── HomeScreen.js
│   ├── FavoriteScreen.js
│   ├── ProfileScreen.js
│   ├── DestinationDetailScreen.js
│   ├── AboutScreen.js
│   ├── SettingsScreen.js
│   └── ContactScreen.js
│
├── App.js
├── package.json
└── README.md
```

## 7. Link ứng dụng Expo

**Tên ứng dụng:** TravellingApp

**Link ứng dụng Expo Snack:**

Dán đường dẫn chia sẻ Expo Snack tại đây.

## 8. Hình ảnh kết quả thực hiện

### Hình 1: Giao diện trang chủ

Chèn ảnh chụp màn hình trang chủ có banner du lịch, ô tìm kiếm, danh mục và danh sách địa điểm.

### Hình 2: Giao diện danh sách địa điểm

Chèn ảnh danh sách các địa điểm du lịch.

### Hình 3: Giao diện yêu thích

Chèn ảnh màn hình danh sách địa điểm yêu thích.

### Hình 4: Giao diện cá nhân

Chèn ảnh màn hình thông tin cá nhân.

### Hình 5: Giao diện chi tiết địa điểm

Chèn ảnh màn hình chi tiết khi nhấn vào một địa điểm du lịch.

### Hình 6: Giao diện Drawer Navigation

Chèn ảnh menu gồm Giới thiệu, Cài đặt và Liên hệ.

### Hình 7: Các Component

Chèn ảnh code các component TravelHeader, DestinationCard, CategoryList, FavoriteCard và ProfileInfo.

## 9. Kết quả đạt được

Sau khi hoàn thành bài thực hành, ứng dụng TravellingApp đã xây dựng được giao diện du lịch với nhiều khu vực chức năng.

Sinh viên vận dụng được kiến thức React Native để tạo component, hiển thị danh sách bằng FlatList, bố trí giao diện bằng Flexbox và kết hợp các phương thức điều hướng Tab Navigation, Drawer Navigation và Stack Navigation.

## 10. Kết luận

Qua bài thực hành, sinh viên hiểu rõ hơn cách xây dựng ứng dụng di động bằng React Native, biết cách tổ chức mã nguồn thành nhiều component và kết hợp các màn hình chức năng.

TravellingApp là sản phẩm thực hành giúp củng cố kiến thức lập trình giao diện và kỹ năng xây dựng ứng dụng di động.