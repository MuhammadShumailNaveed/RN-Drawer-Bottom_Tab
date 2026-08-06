import React from 'react';

import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';

import Feed from '../screens/Feed';
import Explore from '../screens/Explore';
import Notifications from '../screens/Notifications';

const Tab = createBottomTabNavigator();

const BottomTabNavigator = () => {
  return (
    <Tab.Navigator>

      <Tab.Screen
        name="Feed"
        component={Feed}
      />

      <Tab.Screen
        name="Explore"
        component={Explore}
      />

      <Tab.Screen
        name="Notifications"
        component={Notifications}
      />

    </Tab.Navigator>
  );
};

export default BottomTabNavigator;