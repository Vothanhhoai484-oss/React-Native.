
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView
} from 'react-native';

import { Provider, useDispatch, useSelector } from 'react-redux';
import { store } from './redux/store';

import {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart
} from './redux/cartSlice';

import ProductCard from './components/ProductCard';
import CartItem from './components/CartItem';
import CartBadge from './components/CartBadge';
import ProductDetail from './components/ProductDetail';
import CartSummary from './components/CartSummary';

// DANH SÁCH 8 SẢN PHẨM
const products = [
{
  id: 1,
  name: 'iPhone 16',
  price: 22000000,
  description: 'Điện thoại Apple với thiết kế hiện đại, camera chất lượng cao, hiệu năng mạnh mẽ và màn hình sắc nét.',
  image: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd'
},
  {
    id: '2',
    name: 'MacBook Air M3',
    price: 27000000,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500',
    description: 'Laptop mỏng nhẹ, phù hợp học tập và làm việc.'
  },
  {
    id: '3',
    name: 'AirPods Pro',
    price: 5500000,
    image: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=500',
    description: 'Tai nghe không dây với khả năng chống ồn chủ động.'
  },
  {
    id: '4',
    name: 'Apple Watch',
    price: 8500000,
    image: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=500',
    description: 'Đồng hồ thông minh theo dõi sức khỏe và vận động.'
  },
  {
    id: '5',
    name: 'iPad Air',
    price: 16000000,
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500',
    description: 'Máy tính bảng tiện lợi cho học tập và giải trí.'
  },
  {
    id: '6',
    name: 'Loa Bluetooth',
    price: 1200000,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500',
    description: 'Loa không dây nhỏ gọn, âm thanh sống động.'
  },
  {
    id: '7',
    name: 'Máy ảnh Canon',
    price: 14500000,
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500',
    description: 'Máy ảnh chất lượng cao dành cho người yêu nhiếp ảnh.'
  },
  {
    id: '8',
    name: 'Bàn phím cơ',
    price: 1800000,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500',
    description: 'Bàn phím cơ phù hợp học tập, làm việc và chơi game.'
  }
];

const money = value => value.toLocaleString('vi-VN') + ' đ';

function ShoppingApp() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  const [screen, setScreen] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [message, setMessage] = useState('');
  const [ordered, setOrdered] = useState(false);

  const totalQuantity = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const goHome = () => {
    setScreen('home');
    setSelectedProduct(null);
    setOrdered(false);
    setMessage('');
  };

  const openDetail = product => {
    setSelectedProduct(product);
    setScreen('detail');
    setMessage('');
  };

  const handleAdd = product => {
    dispatch(addToCart(product));
    setMessage('Đã thêm ' + product.name + ' vào giỏ hàng!');
  };

  const checkout = () => {
    if (cartItems.length === 0) {
      setMessage('Giỏ hàng đang trống!');
      return;
    }

    setScreen('checkout');
    setMessage('');
  };

  const confirmOrder = () => {
    dispatch(clearCart());
    setOrdered(true);
    setMessage('');
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={goHome}>
          <Text style={styles.logo}>🛍️ TECH STORE</Text>
          <Text style={styles.subtitle}>
            Công nghệ trong tầm tay
          </Text>
        </TouchableOpacity>

        <CartBadge
          count={totalQuantity}
          onPress={() => {
            setScreen('cart');
            setOrdered(false);
            setMessage('');
          }}
        />
      </View>

      {/* THÔNG BÁO */}
      {message !== '' && (
        <TouchableOpacity
          style={styles.messageBox}
          onPress={() => setMessage('')}
        >
          <Text style={styles.messageText}>
            {message} ✕
          </Text>
        </TouchableOpacity>
      )}

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* TRANG CHỦ */}
        {screen === 'home' && (
          <View style={styles.content}>
            <View style={styles.banner}>
              <Text style={styles.bannerTitle}>
                Chào mừng đến TECH STORE
              </Text>

              <Text style={styles.bannerText}>
                Khám phá sản phẩm công nghệ mới nhất!
              </Text>

              <Text style={styles.bannerEmoji}>
                📱 💻 🎧 ⌚
              </Text>
            </View>

            <Text style={styles.heading}>
              ⭐ Sản phẩm nổi bật
            </Text>

            <Text style={styles.description}>
              Lựa chọn sản phẩm yêu thích của bạn.
            </Text>

            <View style={styles.productList}>
              {products.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onPress={() => openDetail(product)}
                />
              ))}
            </View>
          </View>
        )}

        {/* CHI TIẾT SẢN PHẨM */}
        {screen === 'detail' && selectedProduct && (
          <View style={styles.content}>
            <ProductDetail
              product={selectedProduct}
              onBack={goHome}
              onAdd={() => handleAdd(selectedProduct)}
            />
          </View>
        )}

        {/* GIỎ HÀNG */}
        {screen === 'cart' && (
          <View style={styles.content}>
            <TouchableOpacity onPress={goHome}>
              <Text style={styles.back}>
                ← Tiếp tục mua sắm
              </Text>
            </TouchableOpacity>

            <Text style={styles.heading}>
              🛒 Giỏ hàng của bạn
            </Text>

            {cartItems.length === 0 ? (
              <View style={styles.emptyBox}>
                <Text style={styles.emptyIcon}>🛍️</Text>

                <Text style={styles.empty}>
                  Giỏ hàng đang trống!
                </Text>

                <Text style={styles.description}>
                  Hãy chọn sản phẩm để mua sắm nhé.
                </Text>
              </View>
            ) : (
              <>
                {cartItems.map(item => (
                  <CartItem
                    key={item.id}
                    item={item}
                    onIncrease={() =>
                      dispatch(increaseQuantity(item.id))
                    }
                    onDecrease={() =>
                      dispatch(decreaseQuantity(item.id))
                    }
                    onRemove={() =>
                      dispatch(removeFromCart(item.id))
                    }
                  />
                ))}

                <CartSummary
                  totalQuantity={totalQuantity}
                  totalPrice={totalPrice}
                  onCheckout={checkout}
                />
              </>
            )}
          </View>
        )}

        {/* THANH TOÁN */}
        {screen === 'checkout' && (
          <View style={styles.content}>
            {ordered ? (
              <View style={styles.success}>
                <Text style={styles.successIcon}>🎉</Text>

                <Text style={styles.successTitle}>
                  ĐẶT HÀNG THÀNH CÔNG!
                </Text>

                <Text style={styles.successText}>
                  Cảm ơn bạn đã mua hàng tại TECH STORE.
                </Text>

                <Text style={styles.successText}>
                  Đơn hàng của bạn đã được ghi nhận.
                </Text>

                <TouchableOpacity
                  style={styles.button}
                  onPress={goHome}
                >
                  <Text style={styles.buttonText}>
                    Về trang chủ
                  </Text>
                </TouchableOpacity>
              </View>
            ) : (
              <>
                <TouchableOpacity
                  onPress={() => setScreen('cart')}
                >
                  <Text style={styles.back}>
                    ← Quay lại giỏ hàng
                  </Text>
                </TouchableOpacity>

                <Text style={styles.heading}>
                  💳 Thanh toán đơn hàng
                </Text>

                <View style={styles.summaryBox}>
                  <Text style={styles.summaryTitle}>
                    📦 Thông tin đơn hàng
                  </Text>

                  <View style={styles.line}>
                    <Text style={styles.label}>
                      Tổng số lượng:
                    </Text>
                    <Text style={styles.value}>
                      {totalQuantity} sản phẩm
                    </Text>
                  </View>

                  <View style={styles.line}>
                    <Text style={styles.label}>
                      Phương thức:
                    </Text>
                    <Text style={styles.value}>
                      Thanh toán COD
                    </Text>
                  </View>

                  <View style={styles.divider} />

                  <Text style={styles.total}>
                    Tổng tiền: {money(totalPrice)}
                  </Text>
                </View>

                <TouchableOpacity
                  style={styles.button}
                  onPress={confirmOrder}
                >
                  <Text style={styles.buttonText}>
                    XÁC NHẬN ĐẶT HÀNG
                  </Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        )}
      </ScrollView>

      {/* FOOTER */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          © 2026 - SHOPPING APP
        </Text>

        <Text style={styles.footerSub}>
          TECH STORE - Mua sắm thông minh
        </Text>
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <ShoppingApp />
    </Provider>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F1F5F9'
  },
  header: {
    backgroundColor: '#2563EB',
    padding: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  logo: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: 'bold'
  },
  subtitle: {
    color: '#DBEAFE',
    fontSize: 12,
    marginTop: 5
  },
  scroll: {
    flexGrow: 1,
    paddingBottom: 20
  },
  content: {
    padding: 16
  },
  banner: {
    backgroundColor: '#DBEAFE',
    padding: 20,
    borderRadius: 18,
    marginBottom: 22
  },
  bannerTitle: {
    color: '#1D4ED8',
    fontSize: 20,
    fontWeight: 'bold'
  },
  bannerText: {
    color: '#475569',
    marginTop: 8,
    fontSize: 14
  },
  bannerEmoji: {
    fontSize: 30,
    marginTop: 15
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 8
  },
  description: {
    color: '#64748B',
    fontSize: 14,
    marginBottom: 18,
    lineHeight: 21
  },
  productList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between'
  },
  back: {
    color: '#2563EB',
    fontWeight: 'bold',
    marginBottom: 18,
    fontSize: 15
  },
  messageBox: {
    backgroundColor: '#DCFCE7',
    padding: 12,
    marginHorizontal: 16,
    marginTop: 10,
    borderRadius: 10
  },
  messageText: {
    color: '#166534',
    fontWeight: 'bold'
  },
  emptyBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 25,
    alignItems: 'center',
    marginTop: 25
  },
  emptyIcon: {
    fontSize: 55,
    marginBottom: 15
  },
  empty: {
    textAlign: 'center',
    color: '#64748B',
    fontSize: 17,
    fontWeight: 'bold'
  },
  summaryBox: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    marginTop: 20
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 18,
    color: '#1E293B'
  },
  line: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15
  },
  label: {
    color: '#64748B',
    fontSize: 14
  },
  value: {
    color: '#1E293B',
    fontWeight: 'bold'
  },
  divider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 12
  },
  total: {
    fontSize: 19,
    color: '#EF4444',
    fontWeight: 'bold',
    marginVertical: 10
  },
  button: {
    backgroundColor: '#2563EB',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16
  },
  success: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 25,
    marginTop: 40
  },
  successIcon: {
    fontSize: 65,
    marginBottom: 15
  },
  successTitle: {
    color: '#16A34A',
    fontWeight: 'bold',
    fontSize: 21,
    textAlign: 'center',
    marginBottom: 15
  },
  successText: {
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 8,
    lineHeight: 22
  },
  footer: {
    backgroundColor: '#1E293B',
    padding: 14,
    alignItems: 'center'
  },
  footerText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold'
  },
  footerSub: {
    color: '#CBD5E1',
    fontSize: 10,
    marginTop: 5
  }
});
