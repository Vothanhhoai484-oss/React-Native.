
import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  SafeAreaView,
  StatusBar
} from 'react-native';

// DANH SÁCH MÓN ĂN
const foods = [
  {
    id: '1',
    name: 'Cơm gà xối mỡ',
    price: 45000,
    category: 'Cơm',
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=700',
    description: 'Cơm nóng, gà giòn thơm ngon.'
  },
  {
    id: '2',
    name: 'Phở bò',
    price: 40000,
    category: 'Món nước',
    image: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=700',
    description: 'Phở bò truyền thống, nước dùng đậm đà.'
  },
  {
    id: '3',
    name: 'Bánh mì thịt',
    price: 25000,
    category: 'Bánh mì',
    image: 'https://images.unsplash.com/photo-1600454309261-3dc9b7597637?w=700',
    description: 'Bánh mì giòn, nhân thịt hấp dẫn.'
  },
  {
    id: '4',
    name: 'Hamburger',
    price: 55000,
    category: 'Đồ ăn nhanh',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700',
    description: 'Hamburger bò phô mai.'
  },
  {
    id: '5',
    name: 'Pizza',
    price: 99000,
    category: 'Đồ ăn nhanh',
    image: 'https://images.unsplash.com/photo-1579751626657-72bc17010498?w=700',
    description: 'Pizza phô mai thơm béo.'
  },
  {
    id: '6',
    name: 'Gà rán',
    price: 35000,
    category: 'Đồ ăn nhanh',
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=700',
    description: 'Gà rán vàng giòn.'
  },
  {
    id: '7',
    name: 'Trà sữa trân châu',
    price: 30000,
    category: 'Đồ uống',
    image: 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=700',
    description: 'Trà sữa trân châu thơm ngon.'
  },
  {
    id: '8',
    name: 'Nước cam',
    price: 20000,
    category: 'Đồ uống',
    image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=700',
    description: 'Nước cam tươi mát.'
  }
];

const categories = [
  'Tất cả',
  'Cơm',
  'Món nước',
  'Bánh mì',
  'Đồ ăn nhanh',
  'Đồ uống'
];

const formatPrice = (price) =>
  Number(price).toLocaleString('vi-VN') + 'đ';

export default function App() {
  const [screen, setScreen] = useState('home');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Tất cả');
  const [cart, setCart] = useState([]);
  const [showConfirm, setShowConfirm] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  // LỌC MÓN ĂN
  const filteredFoods = useMemo(() => {
    return foods.filter((food) => {
      const matchName = food.name
        .toLowerCase()
        .includes(search.trim().toLowerCase());

      const matchCategory =
        category === 'Tất cả' || food.category === category;

      return matchName && matchCategory;
    });
  }, [search, category]);

  // TÍNH TỔNG SỐ LƯỢNG
  const totalQuantity = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  // TÍNH TỔNG TIỀN
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // THÊM MÓN VÀO GIỎ HÀNG
  const addToCart = (food) => {
    setCart((oldCart) => {
      const found = oldCart.find((item) => item.id === food.id);

      if (found) {
        return oldCart.map((item) =>
          item.id === food.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...oldCart, { ...food, quantity: 1 }];
    });
  };

  // TĂNG HOẶC GIẢM SỐ LƯỢNG
  const changeQuantity = (id, amount) => {
    setCart((oldCart) =>
      oldCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // XÓA MÓN KHỎI GIỎ
  const removeItem = (id) => {
    setCart((oldCart) =>
      oldCart.filter((item) => item.id !== id)
    );
  };

  // XÓA TOÀN BỘ GIỎ HÀNG
  const clearCart = () => {
    setCart([]);
  };

  // BẮT ĐẦU ĐẶT HÀNG
  const checkout = () => {
    if (cart.length === 0) {
      return;
    }

    setShowConfirm(true);
  };

  // XÁC NHẬN ĐẶT HÀNG
  const confirmOrder = () => {
    if (cart.length === 0) {
      setShowConfirm(false);
      return;
    }

    setShowConfirm(false);
    setOrderSuccess(true);
  };

  // HOÀN TẤT ĐƠN HÀNG
  const finishOrder = () => {
    setOrderSuccess(false);
    clearCart();
    setScreen('home');
    setSearch('');
    setCategory('Tất cả');
  };

  // GIAO DIỆN MỘT MÓN ĂN
  const renderFood = (food) => (
    <View key={food.id} style={styles.foodCard}>
      <Image
        source={{ uri: food.image }}
        style={styles.foodImage}
        resizeMode="cover"
      />

      <View style={styles.foodInfo}>
        <Text style={styles.foodName}>{food.name}</Text>

        <Text style={styles.description}>
          {food.description}
        </Text>

        <Text style={styles.price}>
          {formatPrice(food.price)}
        </Text>

        <TouchableOpacity
          style={styles.addButton}
          onPress={() => addToCart(food)}
        >
          <Text style={styles.addButtonText}>
            + Thêm vào giỏ
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#EA580C"
      />

      {/* HEADER */}
      <View style={styles.header}>
        <View>
          <Text style={styles.logo}>🍔 FOOD ORDER</Text>
          <Text style={styles.subtitle}>
            Đặt món ngon - Giao tận nơi
          </Text>
        </View>

        <TouchableOpacity
          style={styles.cartHeader}
          onPress={() => setScreen('cart')}
        >
          <Text style={styles.cartIcon}>🛒</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>
              {totalQuantity}
            </Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* THANH ĐIỀU HƯỚNG */}
      <View style={styles.navigation}>
        <TouchableOpacity
          style={[
            styles.navButton,
            screen === 'home' && styles.navActive
          ]}
          onPress={() => setScreen('home')}
        >
          <Text style={styles.navText}>Trang chủ</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.navButton,
            screen === 'cart' && styles.navActive
          ]}
          onPress={() => setScreen('cart')}
        >
          <Text style={styles.navText}>
            Giỏ hàng ({totalQuantity})
          </Text>
        </TouchableOpacity>
      </View>

      {/* TRANG CHỦ */}
      {screen === 'home' && (
        <ScrollView
          style={styles.content}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.banner}>
            <View style={{ flex: 1 }}>
              <Text style={styles.bannerTitle}>
                Hôm nay ăn gì?
              </Text>
              <Text style={styles.bannerSubtitle}>
                Món ngon mỗi ngày dành cho bạn!
              </Text>
            </View>
            <Text style={{ fontSize: 48 }}>🍕</Text>
          </View>

          {/* TÌM KIẾM */}
          <TextInput
            style={styles.search}
            placeholder="🔍 Tìm kiếm món ăn..."
            value={search}
            onChangeText={setSearch}
          />

          {/* DANH MỤC */}
          <Text style={styles.sectionTitle}>
            Danh mục món ăn
          </Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryList}
          >
            {categories.map((item) => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.categoryButton,
                  category === item && styles.categorySelected
                ]}
                onPress={() => setCategory(item)}
              >
                <Text
                  style={[
                    styles.categoryText,
                    category === item && styles.categoryTextSelected
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* DANH SÁCH MÓN */}
          <Text style={styles.sectionTitle}>
            Thực đơn hôm nay
          </Text>

          {filteredFoods.length > 0 ? (
            filteredFoods.map(renderFood)
          ) : (
            <Text style={styles.emptyText}>
              Không tìm thấy món ăn!
            </Text>
          )}
        </ScrollView>
      )}

      {/* TRANG GIỎ HÀNG */}
      {screen === 'cart' && (
        <ScrollView
          style={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.sectionTitle}>
            🛒 Giỏ hàng của bạn
          </Text>

          {cart.length === 0 ? (
            <View style={styles.emptyCart}>
              <Text style={{ fontSize: 65 }}>🛍️</Text>
              <Text style={styles.emptyTitle}>
                Giỏ hàng đang trống
              </Text>
              <Text style={styles.emptyText}>
                Hãy chọn món ăn yêu thích nhé!
              </Text>

              <TouchableOpacity
                style={styles.primaryButton}
                onPress={() => setScreen('home')}
              >
                <Text style={styles.buttonText}>
                  XEM THỰC ĐƠN
                </Text>
              </TouchableOpacity>
            </View>
          ) : (
            <>
              {cart.map((item) => (
                <View key={item.id} style={styles.cartItem}>
                  <Image
                    source={{ uri: item.image }}
                    style={styles.cartImage}
                    resizeMode="cover"
                  />

                  <View style={styles.cartInfo}>
                    <Text style={styles.foodName}>
                      {item.name}
                    </Text>

                    <Text style={styles.price}>
                      {formatPrice(item.price * item.quantity)}
                    </Text>

                    <View style={styles.quantityRow}>
                      <TouchableOpacity
                        style={styles.quantityButton}
                        onPress={() =>
                          changeQuantity(item.id, -1)
                        }
                      >
                        <Text style={styles.quantityTextButton}>
                          −
                        </Text>
                      </TouchableOpacity>

                      <Text style={styles.quantityNumber}>
                        {item.quantity}
                      </Text>

                      <TouchableOpacity
                        style={styles.quantityButton}
                        onPress={() =>
                          changeQuantity(item.id, 1)
                        }
                      >
                        <Text style={styles.quantityTextButton}>
                          +
                        </Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        onPress={() => removeItem(item.id)}
                      >
                        <Text style={styles.removeText}>
                          Xóa
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              ))}

              {/* TỔNG TIỀN */}
              <View style={styles.summary}>
                <Text style={styles.summaryTitle}>
                  Chi tiết đơn hàng
                </Text>

                <View style={styles.summaryRow}>
                  <Text>Số lượng món:</Text>
                  <Text style={styles.summaryValue}>
                    {totalQuantity}
                  </Text>
                </View>

                <View style={styles.summaryRow}>
                  <Text>Tổng thanh toán:</Text>
                  <Text style={styles.totalPrice}>
                    {formatPrice(totalPrice)}
                  </Text>
                </View>

                <TouchableOpacity
                  style={styles.checkoutButton}
                  onPress={checkout}
                >
                  <Text style={styles.checkoutText}>
                    ĐẶT HÀNG NGAY
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.clearButton}
                  onPress={clearCart}
                >
                  <Text style={styles.clearText}>
                    XÓA TOÀN BỘ GIỎ HÀNG
                  </Text>
                </TouchableOpacity>
              </View>
            </>
          )}
        </ScrollView>
      )}

      {/* MÀN HÌNH XÁC NHẬN ĐẶT HÀNG */}
      {showConfirm && (
        <View style={styles.overlay}>
          <View style={styles.dialog}>
            <Text style={styles.dialogIcon}>📦</Text>

            <Text style={styles.dialogTitle}>
              Xác nhận đặt hàng
            </Text>

            <Text style={styles.dialogMessage}>
              Bạn có chắc chắn muốn đặt {totalQuantity} món ăn?
            </Text>

            <Text style={styles.confirmPrice}>
              Tổng tiền: {formatPrice(totalPrice)}
            </Text>

            <TouchableOpacity
              style={styles.checkoutButton}
              onPress={confirmOrder}
            >
              <Text style={styles.checkoutText}>
                XÁC NHẬN ĐẶT HÀNG
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => setShowConfirm(false)}
            >
              <Text style={styles.cancelText}>
                QUAY LẠI
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* THÔNG BÁO ĐẶT HÀNG THÀNH CÔNG */}
      {orderSuccess && (
        <View style={styles.overlay}>
          <View style={styles.dialog}>
            <Text style={styles.dialogIcon}>🎉</Text>

            <Text style={styles.successTitle}>
              ĐẶT HÀNG THÀNH CÔNG!
            </Text>

            <Text style={styles.dialogMessage}>
              Cảm ơn bạn đã đặt hàng.
              {'\n'}Đơn hàng của bạn đã được ghi nhận.
            </Text>

            <Text style={styles.confirmPrice}>
              Tổng thanh toán: {formatPrice(totalPrice)}
            </Text>

            <TouchableOpacity
              style={styles.checkoutButton}
              onPress={finishOrder}
            >
              <Text style={styles.checkoutText}>
                HOÀN TẤT
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* FOOTER */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          © 2026 - FOOD ORDERING APP
        </Text>
      </View>
    </SafeAreaView>
  );
}

// STYLE GIAO DIỆN
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC'
  },

  header: {
    backgroundColor: '#EA580C',
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  logo: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold'
  },

  subtitle: {
    color: '#FFEDD5',
    marginTop: 4,
    fontSize: 12
  },

  cartHeader: {
    width: 48,
    height: 45,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center'
  },

  cartIcon: {
    fontSize: 23
  },

  badge: {
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: '#1E293B',
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center'
  },

  badgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold'
  },

  navigation: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    padding: 8
  },

  navButton: {
    flex: 1,
    padding: 12,
    alignItems: 'center',
    borderRadius: 9
  },

  navActive: {
    backgroundColor: '#FFEDD5'
  },

  navText: {
    color: '#C2410C',
    fontWeight: 'bold'
  },

  content: {
    flex: 1
  },

  banner: {
    margin: 15,
    padding: 18,
    borderRadius: 16,
    backgroundColor: '#FFEDD5',
    flexDirection: 'row',
    alignItems: 'center'
  },

  bannerTitle: {
    color: '#9A3412',
    fontSize: 23,
    fontWeight: 'bold'
  },

  bannerSubtitle: {
    color: '#9A3412',
    marginTop: 6
  },

  search: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 15,
    padding: 13,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    color: '#1E293B'
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#1E293B',
    marginHorizontal: 15,
    marginTop: 19,
    marginBottom: 12
  },

  categoryList: {
    paddingHorizontal: 15,
    paddingBottom: 5
  },

  categoryButton: {
    paddingVertical: 9,
    paddingHorizontal: 14,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0'
  },

  categorySelected: {
    backgroundColor: '#EA580C',
    borderColor: '#EA580C'
  },

  categoryText: {
    color: '#475569'
  },

  categoryTextSelected: {
    color: '#FFFFFF',
    fontWeight: 'bold'
  },

  foodCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 15,
    marginBottom: 13,
    borderRadius: 14,
    padding: 11,
    flexDirection: 'row',
    elevation: 2
  },

  foodImage: {
    width: 112,
    height: 120,
    borderRadius: 11,
    backgroundColor: '#E2E8F0'
  },

  foodInfo: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center'
  },

  foodName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E293B'
  },

  description: {
    color: '#64748B',
    fontSize: 12,
    marginTop: 5
  },

  price: {
    color: '#EA580C',
    fontWeight: 'bold',
    fontSize: 16,
    marginTop: 7
  },

  addButton: {
    backgroundColor: '#EA580C',
    paddingVertical: 9,
    paddingHorizontal: 11,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginTop: 8
  },

  addButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 12
  },

  emptyText: {
    textAlign: 'center',
    color: '#64748B',
    margin: 15
  },

  emptyCart: {
    alignItems: 'center',
    padding: 28,
    marginTop: 25
  },

  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B',
    marginTop: 12
  },

  primaryButton: {
    backgroundColor: '#EA580C',
    padding: 13,
    borderRadius: 9,
    marginTop: 12
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold'
  },

  cartItem: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 15,
    marginBottom: 12,
    padding: 12,
    borderRadius: 13,
    flexDirection: 'row',
    alignItems: 'center'
  },

  cartImage: {
    width: 78,
    height: 78,
    borderRadius: 10,
    backgroundColor: '#E2E8F0'
  },

  cartInfo: {
    flex: 1,
    marginLeft: 12
  },

  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 9
  },

  quantityButton: {
    width: 30,
    height: 30,
    borderRadius: 7,
    backgroundColor: '#FFEDD5',
    alignItems: 'center',
    justifyContent: 'center'
  },

  quantityTextButton: {
    color: '#C2410C',
    fontSize: 20,
    fontWeight: 'bold'
  },

  quantityNumber: {
    marginHorizontal: 12,
    fontWeight: 'bold',
    color: '#1E293B'
  },

  removeText: {
    color: '#DC2626',
    marginLeft: 17,
    fontWeight: '600'
  },

  summary: {
    backgroundColor: '#FFFFFF',
    margin: 15,
    padding: 17,
    borderRadius: 13
  },

  summaryTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 15
  },

  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12
  },

  summaryValue: {
    fontWeight: 'bold'
  },

  totalPrice: {
    color: '#EA580C',
    fontWeight: 'bold',
    fontSize: 17
  },

  checkoutButton: {
    backgroundColor: '#EA580C',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 12
  },

  checkoutText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14
  },

  clearButton: {
    padding: 12,
    alignItems: 'center'
  },

  clearText: {
    color: '#DC2626',
    fontWeight: 'bold'
  },

  footer: {
    padding: 11,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0'
  },

  footerText: {
    color: '#94A3B8',
    fontSize: 11
  },

  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 100,
    elevation: 20,
    backgroundColor: 'rgba(15,23,42,0.65)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 22
  },

  dialog: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center'
  },

  dialogIcon: {
    fontSize: 55,
    marginBottom: 12
  },

  dialogTitle: {
    color: '#C2410C',
    fontSize: 20,
    fontWeight: 'bold'
  },

  dialogMessage: {
    color: '#475569',
    fontSize: 14,
    lineHeight: 22,
    textAlign: 'center',
    marginTop: 12
  },

  confirmPrice: {
    color: '#EA580C',
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 15
  },

  successTitle: {
    color: '#16A34A',
    fontSize: 19,
    fontWeight: 'bold',
    textAlign: 'center'
  },

  cancelButton: {
    padding: 13,
    marginTop: 5
  },

  cancelText: {
    color: '#64748B',
    fontWeight: 'bold'
  }
});
