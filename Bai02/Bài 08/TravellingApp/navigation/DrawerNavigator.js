
import React from 'react';

import { createDrawerNavigator } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';

import TabNavigator from './TabNavigator';

import AboutScreen from '../screens/AboutScreen';
import SettingsScreen from '../screens/SettingsScreen';
import ContactScreen from '../screens/ContactScreen';

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#1976D2'
        },
        headerTintColor: '#FFFFFF',
        drawerActiveTintColor: '#1976D2',
        drawerLabelStyle: {
          fontSize: 15
        }
      }}
    >
      <Drawer.Screen
        name="Trang chủ"
        component={TabNavigator}
        options={{
          headerTitle: 'TRAVELLING APP',
          drawerIcon: ({ color }) => (
            <Ionicons name="home-outline" size={22} color={color} />
          )
        }}
      />

      <Drawer.Screen
        name="Giới thiệu"
        component={AboutScreen}
        options={{
          drawerIcon: ({ color }) => (
            <Ionicons
              name="information-circle-outline"
              size={22}
              color={color}
            />
          )
        }}
      />

      <Drawer.Screen
        name="Cài đặt"
        component={SettingsScreen}
        options={{
          drawerIcon: ({ color }) => (
            <Ionicons
              name="settings-outline"
              size={22}
              color={color}
            />
          )
        }}
      />

      <Drawer.Screen
        name="Liên hệ"
        component={ContactScreen}
        options={{
          drawerIcon: ({ color }) => (
            <Ionicons
              name="call-outline"
              size={22}
              color={color}
            />
          )
        }}
      />
    </Drawer.Navigator>
  );
}
