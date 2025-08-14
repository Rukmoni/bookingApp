import React from 'react';
import { TamaguiProvider, Theme } from '@tamagui/core';
import { useColorScheme } from 'react-native';
import config from '../tamagui.config';

interface ThemeProviderProps {
  children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const colorScheme = useColorScheme();

  return (
    <TamaguiProvider config={config}>
      <Theme name={colorScheme === 'dark' ? 'dark' : 'light'}>
        {children}
      </Theme>
    </TamaguiProvider>
  );
};

export default ThemeProvider;

