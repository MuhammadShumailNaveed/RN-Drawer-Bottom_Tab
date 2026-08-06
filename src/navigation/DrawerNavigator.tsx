import React from 'react';

import {createDrawerNavigator} from '@react-navigation/drawer';

import Home from '../screens/Home';
import Profile from '../screens/Profile';
import Settings from '../screens/Settings';
import Help from '../screens/Help';
import Ionicons from 'react-native-vector-icons/Ionicons';

import COLORS from '../constants/colors';
import ICONS from '../constants/icons';
const Drawer = createDrawerNavigator();

const DrawerNavigator = () => {
  return (
    <Drawer.Navigator
  screenOptions={{
    headerStyle: {
      backgroundColor: COLORS.primary,
    },

    headerTintColor: COLORS.white,

    drawerActiveTintColor: COLORS.primary,

    drawerInactiveTintColor: COLORS.inactive,

    drawerActiveBackgroundColor: '#E8F0FE',

    drawerLabelStyle: {
      fontSize: 16,
      fontWeight: '600',
    },
  }}>

     <Drawer.Screen
  name="Home"
  component={Home}
  options={{
    drawerIcon: ({color, size}) => (
      <Ionicons
        name={ICONS.drawer.home}
        color={color}
        size={size}
      />
    ),
  }}
/>
<Drawer.Screen
  name="Profile"
  component={Profile}
  options={{
    drawerIcon: ({color, size}) => (
      <Ionicons
        name={ICONS.drawer.profile}
        color={color}
        size={size}
      />
    ),
  }}
/>

<Drawer.Screen
  name="Settings"
  component={Settings}
  options={{
    drawerIcon: ({color, size}) => (
      <Ionicons
        name={ICONS.drawer.settings}
        color={color}
        size={size}
      />
    ),
  }}
/><Drawer.Screen
  name="Help"
  component={Help}
  options={{
    drawerIcon: ({color, size}) => (
      <Ionicons
        name={ICONS.drawer.help}
        color={color}
        size={size}
      />
    ),
  }}
/>
    </Drawer.Navigator>
  );
};

export default DrawerNavigator;