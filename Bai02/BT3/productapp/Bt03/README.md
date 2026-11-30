# PRODUCT APP

## 1. Thông tin bài thực hành

**Tên bài:** Bài 03 - Xây dựng giao diện ứng dụng bán sản phẩm

**Tên ứng dụng:** ProductApp

**Họ và tên:** Nguyễn Thành Phước

**Mã học viên:** JS1929

---

## 2. Nội dung bài

Xây dựng ứng dụng bán thiết bị công nghệ bằng React Native.

Ứng dụng hiển thị danh sách sản phẩm gồm:

- Tên sản phẩm
- Hình ảnh sản phẩm
- Giá sản phẩm
- Mô tả sản phẩm

Ứng dụng có 6 sản phẩm:

1. iPhone 16
2. MacBook Air M3
3. AirPods Pro
4. Apple Watch
5. iPad Pro
6. Bàn phím cơ

---

## 3. Link ứng dụng Expo

**Tên bài nộp: ProductApp**

Link Expo:

DÁN LINK EXPO CỦA BẠN VÀO ĐÂY

Ví dụ:

https://snack.expo.dev/xxxxxxxx

---

## 4. Link GitHub

DÁN LINK GITHUB Bt03 CỦA BẠN VÀO ĐÂY

Ví dụ:

https://github.com/TEN-GITHUB/React-Native/tree/main/Bai02/Bt03

---

## 5. Cấu trúc chương trình

```text
Bt03/
│
├── components/
│   └── ProductCard.js
│
├── images/
│   ├── productcard.png
│   └── productapp.png
│
├── App.js
└── README.md
```

---

## 6. Component ProductCard

Component `ProductCard` được tạo để hiển thị thông tin của từng sản phẩm.

Component nhận dữ liệu thông qua Props:

```javascript
const ProductCard = ({
  image,
  name,
  price,
  description
}) => {
```

Các Props gồm:

- `image`: hình ảnh sản phẩm
- `name`: tên sản phẩm
- `price`: giá sản phẩm
- `description`: mô tả sản phẩm

---

## 7. Hiển thị danh sách sản phẩm

Ứng dụng sử dụng `FlatList` để hiển thị danh sách:

```javascript
<FlatList
  data={products}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => (
    <ProductCard
      image={item.image}
      name={item.name}
      price={item.price}
      description={item.description}
    />
  )}
/>
```

Dữ liệu được truyền từ `products` vào component `ProductCard`.

---

## 8. Dữ liệu sản phẩm

### iPhone 16

**Giá:** 22.990.000đ

**Mô tả:** Điện thoại Apple thiết kế hiện đại, hiệu năng mạnh mẽ và camera chất lượng cao.

### MacBook Air M3

**Giá:** 24.990.000đ

**Mô tả:** Laptop mỏng nhẹ, hiệu năng cao, phù hợp học tập, lập trình và làm việc.

### AirPods Pro

**Giá:** 5.990.000đ

**Mô tả:** Tai nghe không dây với khả năng chống ồn và chất lượng âm thanh tốt.

### Apple Watch

**Giá:** 8.490.000đ

**Mô tả:** Đồng hồ thông minh hỗ trợ theo dõi sức khỏe và kết nối điện thoại.

### iPad Pro

**Giá:** 27.990.000đ

**Mô tả:** Máy tính bảng cao cấp, màn hình sắc nét, phù hợp học tập và giải trí.

### Bàn phím cơ

**Giá:** 1.490.000đ

**Mô tả:** Bàn phím cơ thiết kế hiện đại, cảm giác gõ tốt, phù hợp học tập và chơi game.

---

## 9. Hình ảnh thay đổi giao diện

### ProductCard

Ảnh component ProductCard:

![ProductCard](images/productcard.png)

---

### Giao diện ProductApp

Ảnh giao diện hoàn chỉnh:

![ProductApp](images/productapp.png)

---

## 10. Kết quả

Ứng dụng ProductApp đã đáp ứng các yêu cầu:

- Tạo giao diện bán thiết bị công nghệ.
- Hiển thị ít nhất 6 sản phẩm.
- Mỗi sản phẩm có tên, hình ảnh, giá và mô tả.
- Tạo component `ProductCard`.
- `ProductCard` nhận dữ liệu thông qua Props.
- Sử dụng `FlatList` để hiển thị danh sách sản phẩm.

---

## 11. Kết luận

Bài thực hành sử dụng React Native để xây dựng giao diện ứng dụng bán thiết bị công nghệ.

Component `ProductCard` giúp tái sử dụng giao diện và dữ liệu được truyền thông qua Props.