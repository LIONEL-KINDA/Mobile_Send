import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import {
  createNativeStackNavigator,
  NativeStackNavigationProp,
} from '@react-navigation/native-stack';
import Onboarding from '../Onbroarding';
import Formulaire from '../screen/Formulaire';
import Accueil from '../screen/Accueil';
import Notifications from '../screen/Notifications';
import HorsLigne from '../screen/HorsLigne';
import AnciensSujets from '../screen/AnciensSujets';
import Corriges from '../screen/Corriges';
import Cours from '../screen/Cours';
import TD from '../screen/TD';
import Bibliotheque from '../screen/Bibliotheque';
import Discussions from '../screen/Discussions';
import Profile from '../screen/Profil';
import Network from '../screen/Network';
import Document from '../screen/Document';
import BottomTabNavigation from './BottomTabNavigation';

export type RootStackParamList = {
  Onboarding: undefined;
  Formulaire: undefined;
  ProfileSetup: undefined;
  BottomTabNavigation: undefined;
  Accueil: undefined;
  Notifications: undefined;
  HorsLigne: undefined;
  AnciensSujets: undefined;
  Corriges: undefined;
  Cours: undefined;
  TD: undefined;
  Bibliotheque: undefined;
  Discussions: undefined;
  Profile: undefined;
  Network: undefined;
  Document: undefined;
};

export type RootNavigationProp = NativeStackNavigationProp<RootStackParamList>;

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Onboarding"
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="Onboarding" component={Onboarding} />
      <Stack.Screen name="Formulaire" component={Formulaire} />
      <Stack.Screen
        name="ProfileSetup"
        component={Formulaire}
        options={{ headerShown: true, title: 'Salut' }}
      />
      <Stack.Screen
        name="BottomTabNavigation"
        component={BottomTabNavigation}
        options={{ headerShown: false }}
      />
      <Stack.Screen name="Accueil" component={Accueil} />
      <Stack.Screen name="Notifications" component={Notifications} />
      <Stack.Screen name="HorsLigne" component={HorsLigne} />
      <Stack.Screen name="AnciensSujets" component={AnciensSujets} />
      <Stack.Screen name="Corriges" component={Corriges} />
      <Stack.Screen name="Cours" component={Cours} />
      <Stack.Screen name="TD" component={TD} />
      <Stack.Screen name="Bibliotheque" component={Bibliotheque} />
      <Stack.Screen name="Discussions" component={Discussions} />
      <Stack.Screen name="Profile" component={Profile} />
      <Stack.Screen name="Network" component={Network} />
      <Stack.Screen name="Document" component={Document} />
    </Stack.Navigator>
  );
}

export default function RootNavigation() {
  return (
    <NavigationContainer>
      <RootNavigator />
    </NavigationContainer>
  );
}

export { RootNavigation as ROOTNAVIGATION };
