import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import AccueilScreen from '../screens/AccueilScreen';
import HistoriqueScreen from '../screens/HistoriqueScreen';
import MesCoursScreen from '../screens/MesCoursScreen';
import CompteScreen from '../screens/CompteScreen';

export type TabParamList = {
  Accueil: undefined;
  Historique: undefined;
  MesCours: undefined;
  Compte: undefined;
};

const Tab = createBottomTabNavigator<TabParamList>();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#0a2a66',
        tabBarInactiveTintColor: '#555',
        tabBarStyle: { paddingBottom: 5, height: 60 },
        tabBarIcon: ({ color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = 'home';

          if (route.name === 'Accueil') iconName = 'home';
          else if (route.name === 'Historique') iconName = 'time';
          else if (route.name === 'MesCours') iconName = 'book';
          else if (route.name === 'Compte') iconName = 'person';

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Accueil" component={AccueilScreen} />
      <Tab.Screen name="Historique" component={HistoriqueScreen} />
      <Tab.Screen name="MesCours" component={MesCoursScreen} />
      <Tab.Screen name="Compte" component={CompteScreen} />
    </Tab.Navigator>
  );
}
