import 'react-native-gesture-handler';
import 'react-native-reanimated'; // Toujours avant NavigationContainer
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import DrawerNavigator from './navigation/DrawerNavigator';

// --- App principale avec Drawer ---

export default function App() {
  return (
    <NavigationContainer>
      <DrawerNavigator />
    </NavigationContainer>
  );
}
