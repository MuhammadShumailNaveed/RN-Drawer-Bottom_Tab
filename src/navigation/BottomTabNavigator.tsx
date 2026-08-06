import React from 'react';

import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';

import Feed from '../screens/Feed';
import Explore from '../screens/Explore';
import Notifications from '../screens/Notifications';
import Ionicons from 'react-native-vector-icons/Ionicons';

import COLORS from '../constants/colors';
import ICONS from '../constants/icons';
const Tab = createBottomTabNavigator();

const BottomTabNavigator = () => {
  return (
<Tab.Navigator
  screenOptions={{
    headerShown: false,

    tabBarActiveTintColor: COLORS.primary,

    tabBarInactiveTintColor: COLORS.inactive,

    tabBarStyle: {
      height: 65,
      paddingBottom: 8,
      paddingTop: 5,
    },
  }}>
    <Tab.Screen
  name="Feed"
  component={Feed}
  options={{
    tabBarIcon: ({color, size}) => (
      <Ionicons
        name={ICONS.tabs.feed}
        color={color}
        size={size}
      />
    ),
  }}
/>
<Tab.Screen
  name="Explore"
  component={Explore}
  options={{
    tabBarIcon: ({color, size}) => (
      <Ionicons
        name={ICONS.tabs.explore}
        color={color}
        size={size}
      />
    ),
  }}
/>

<Tab.Screen
  name="Notifications"
  component={Notifications}
  options={{
    tabBarBadge: 5,

    tabBarIcon: ({color, size}) => (
      <Ionicons
        name={ICONS.tabs.notifications}
        color={color}
        size={size}
      />
    ),
  }}
/>

    </Tab.Navigator>
  );
};

export default BottomTabNavigator;