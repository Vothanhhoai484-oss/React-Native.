
# BÀI 3 - SCREENAPP

## 1. Giới thiệu

ScreenApp là ứng dụng được xây dựng bằng React Native
và Expo Snack.

Ứng dụng hiển thị thông tin kích thước màn hình,
xác định hướng màn hình và tự động thay đổi bố cục
danh sách sản phẩm theo kích thước cửa sổ.

## 2. Link ứng dụng Expo

Tên ứng dụng: ScreenApp

Link Expo Snack:
[Dán link Expo Snack tại đây]

## 3. Cấu trúc thư mục

```text
Bt03/
├── App.js
├── components/
│   └── ProductCard.js
├── images/
│   ├── screen-1-column.png
│   ├── screen-2-columns.png
│   └── screen-3-columns.png
└── Readme.md
```

## 4. Các chức năng

- Hiển thị chiều rộng vùng hiển thị.
- Hiển thị chiều cao vùng hiển thị.
- Xác định hướng màn hình ngang hoặc dọc.
- Hiển thị danh sách 6 sản phẩm.
- Màn hình hẹp hiển thị 1 cột.
- Màn hình rộng vừa hiển thị 2 cột.
- Màn hình rộng hiển thị 3 cột.
- Tự động cập nhật khi kích thước cửa sổ thay đổi.
- Tách ProductCard thành Component riêng.

## 5. Các dòng code quan trọng

### 5.1. Lấy kích thước màn hình

```javascript
const { width, height } = useWindowDimensions();
```

### 5.2. Xác định hướng màn hình

```javascript
const orientation = width > height ? 'Ngang' : 'Dọc';
```

### 5.3. Xác định số cột

```javascript
let numColumns = 1;

if (width >= 900) {
  numColumns = 3;
} else if (width >= 600) {
  numColumns = 2;
}
```

### 5.4. Hiển thị danh sách sản phẩm

```javascript
<FlatList
  key={numColumns}
  data={products}
  numColumns={numColumns}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => (
    <ProductCard product={item} />
  )}
/>
```

## 6. Hình ảnh kết quả

### 6.1. Giao diện một cột

![Một cột](images/screen-1-column.png)

### 6.2. Giao diện hai cột

![Hai cột](images/screen-2-columns.png)

### 6.3. Giao diện ba cột

![Ba cột](images/screen-3-columns.png)

## 7. Kết luận

Qua bài thực hành, em đã xây dựng ứng dụng ScreenApp
bằng React Native. Ứng dụng có khả năng hiển thị
kích thước màn hình, xác định hướng màn hình và
tự động thay đổi bố cục sản phẩm.

Bài thực hành giúp em hiểu cách sử dụng
useWindowDimensions, FlatList và Component
trong React Native.
