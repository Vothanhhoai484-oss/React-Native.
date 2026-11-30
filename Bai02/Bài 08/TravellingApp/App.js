
import 'react-native-gesture-handler';

import React, { createContext, useState } from 'react';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import DrawerNavigator from './navigation/DrawerNavigator';
import DestinationDetailScreen from './screens/DestinationDetailScreen';

// Context dùng chung cho toàn bộ ứng dụng
export const TravelContext = createContext();

const Stack = createNativeStackNavigator();

export default function App() {
  const [favorites, setFavorites] = useState([]);

  // Thêm hoặc xóa địa điểm yêu thích
  const toggleFavorite = (item) => {
    setFavorites(current => {
      const exists = current.some(
        favorite => favorite.id === item.id
      );

      if (exists) {
        return current.filter(
          favorite => favorite.id !== item.id
        );
      }

      return [...current, item];
    });
  };

  return (
    <TravelContext.Provider
      value={{
        favorites,
        toggleFavorite
      }}
    >
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerStyle: {
              backgroundColor: '#1976D2'
            },
            headerTintColor: '#FFFFFF',
            headerTitleStyle: {
              fontWeight: 'bold'
            },
            contentStyle: {
              backgroundColor: '#F5F7FA'
            }
          }}
        >
          <Stack.Screen
            name="Main"
            component={DrawerNavigator}
            options={{
              headerShown: false
            }}
          />

          <Stack.Screen
            name="Detail"
            component={DestinationDetailScreen}
            options={{
              title: 'CHI TIẾT ĐỊA ĐIỂM'
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </TravelContext.Provider>
  );
}
