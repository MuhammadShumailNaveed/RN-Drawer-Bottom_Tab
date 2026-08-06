import React from 'react';

import {createDrawerNavigator} from '@react-navigation/drawer';

import Home from '../screens/Home';
import Profile from '../screens/Profile';
import Settings from '../screens/Settings';
import Help from '../screens/Help';

const Drawer = createDrawerNavigator();

const DrawerNavigator = () => {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: true,
      }}>
      <Drawer.Screen
        name="Home"
        component={Home}
      />

      <Drawer.Screen
        name="Profile"
        component={Profile}
      />

      <Drawer.Screen
        name="Settings"
        component={Settings}
      />

      <Drawer.Screen
        name="Help"
        component={Help}
      />
    </Drawer.Navigator>
  );
};

export default DrawerNavigator;