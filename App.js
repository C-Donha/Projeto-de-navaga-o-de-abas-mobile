import React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { CartProvider } from './src/context/CartContext';

import HomeScreen from './src/screens/HomeScreen';
import MenuScreen from './src/screens/MenuScreen';
import OrdersScreen from './src/screens/OrdersScreen';

const Tab = createBottomTabNavigator();

const MyTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: '#fffaf0',
  },
};

export default function App() {
  return (
    <CartProvider>
      <NavigationContainer theme={MyTheme}>
        <Tab.Navigator
          screenOptions={{
            headerShown: false, 
            tabBarActiveTintColor: '#d32f2f',
            tabBarInactiveTintColor: '#999',
            tabBarStyle: { backgroundColor: '#fff0f0' },
          }}
        >
          <Tab.Screen name="Início" component={HomeScreen} />
          <Tab.Screen name="Cardápio" component={MenuScreen} />
          <Tab.Screen name="Pedidos" component={OrdersScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </CartProvider>
  );
}