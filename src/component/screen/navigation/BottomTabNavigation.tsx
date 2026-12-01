import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Discussions from '../screen/Discussions';
import Profile from '../screen/Profil';
import Network from '../screen/Network';
import Document from '../screen/Document';
import { Ionicons } from '../theme/Icone';
import { COLORS } from '../theme/theme';

export type BottomTabParamList = {
  Discussions: undefined;
  Profile: undefined;
  Network: undefined;
  Document: undefined;
};

const Tab = createBottomTabNavigator<BottomTabParamList>();

export default function BottomTabNavigation() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.muted,
        tabBarStyle: {
          backgroundColor: COLORS.background,
          borderTopColor: COLORS.borderLight,
        },
      }}
    >
      <Tab.Screen
        name="Discussions"
        component={Discussions}
        options={{
          // eslint-disable-next-line react/no-unstable-nested-components
          tabBarIcon: ({ color }) => (
            <Ionicons name="logo-wechat" size={24} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={Profile}
        options={{
          tabBarLabel: 'Profil',
          // eslint-disable-next-line react/no-unstable-nested-components
          tabBarIcon: ({ color }) => (
            <Ionicons name="person-sharp" size={24} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Network"
        component={Network}
        options={{
          tabBarLabel: 'Réseau',
          // eslint-disable-next-line react/no-unstable-nested-components
          tabBarIcon: ({ color }) => (
            <Ionicons name="wifi" size={24} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Document"
        component={Document}
        options={{
          // eslint-disable-next-line react/no-unstable-nested-components
          tabBarIcon: ({ color }) => (
            <Ionicons name="book" size={24} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
