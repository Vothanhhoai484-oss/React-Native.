
import React from 'react';

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from '../screens/HomeScreen';
import FavoriteScreen from '../screens/FavoriteScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarActiveTintColor: '#1976D2',
        tabBarInactiveTintColor: '#999',

        tabBarStyle: {
          height: 62,
          paddingBottom: 8,
          paddingTop: 5
        },

        tabBarIcon: ({ color, size }) => {
          const icons = {
            Home: 'home',
            Favorites: 'heart',
            Profile: 'person'
          };

          return (
            <Ionicons
              name={icons[route.name]}
              size={size}
              color={color}
            />
          );
        }
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'Trang chủ' }}
      />

      <Tab.Screen
        name="Favorites"
        component={FavoriteScreen}
        options={{ title: 'Yêu thích' }}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: 'Cá nhân' }}
      />
    </Tab.Navigator>
  );
}
