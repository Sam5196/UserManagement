import React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Login from '../screens/auth/Login';
import Register from '../screens/auth/Register';
import UserListScreen from '../screens/home/UserListScreen';
import UserDetailScreen from '../screens/home/UserDetailScreen';
import UserFormScreen from '../screens/home/UserFormScreen';


export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  Users: undefined;
  UserDetail: { user: any };
  UserForm: { mode: 'add', onSuccess?: () => void } | { mode: 'edit'; user: any, onSuccess: () => void };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const navTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: '#F9FAFB',
  },
};

export default function AppNavigator() {
  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerShadowVisible: false,
          headerTitleAlign: 'center',
        }}
      >
        <Stack.Screen
          name="Login"
          component={Login}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Register"
          component={Register}
          options={{ title: 'Register', headerShown: false }}
        />
        <Stack.Screen
          name="Users"
          component={UserListScreen}
          options={{ title: 'Users' }}
        />
        <Stack.Screen
          name="UserDetail"
          component={UserDetailScreen}
          options={{ title: 'User Details' }}
        />
        <Stack.Screen
          name="UserForm"
          component={UserFormScreen}
          options={({ route }) => ({
            title: route.params.mode === 'add' ? 'Add User' : 'Edit User',
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
