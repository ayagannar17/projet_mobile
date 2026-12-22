import { View, Text } from 'react-native'
import React from 'react'
import Auth from './Screens/Auth'
import NewAccount from './Screens/NewAccount'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import Home from './Screens/Home'
import Chat from './Screens/Chat'
import Setting from './Screens/Home/Setting'
import GlobalProvider from './Context'

const Stack = createNativeStackNavigator();
export default function App() {
  return <GlobalProvider>
    <NavigationContainer>
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen component={Auth} name='Auth'></Stack.Screen>
      <Stack.Screen 
        component={NewAccount} 
        name='NewAccount' 
        options={{headerShown: true}}
      ></Stack.Screen>
      <Stack.Screen component={Home} name='Home'></Stack.Screen>
      <Stack.Screen component={Chat} name='Chat'></Stack.Screen>
      <Stack.Screen component={Setting} name='Setting'></Stack.Screen>
    </Stack.Navigator>
  </NavigationContainer></GlobalProvider  > ;
}
