import React from 'react';
import { Provider as PaperProvider } from 'react-native-paper';
import MaterialCommunityIcons from '@react-native-vector-icons/material-icons';
import AppNavigator from './src/navigation/AppNavigator';
import { theme } from './src/theme/theme';

export default function App() {
  return (
    <PaperProvider
      theme={theme}
      settings={{
        icon: props => <MaterialCommunityIcons {...props} />,
      }}
    >
      <AppNavigator />
    </PaperProvider>
  );
}
