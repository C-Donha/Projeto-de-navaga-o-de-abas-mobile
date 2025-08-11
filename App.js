import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/homescreen'
import Details from './screens/detailsscreen'


export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screens name="Home" component={HomeScreen}/>
        <Stack.Screens name="Details" component={DetailsScreen}/>
      </Stack.Navigator>
    </NavigationContainer>

)
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
