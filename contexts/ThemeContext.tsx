import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Theme mode options
export type ThemeMode = 'light' | 'dark' | 'system';

// Color definitions for the app
export interface ThemeColors {
  primary: string;
  primaryDark: string;
  primaryLight: string;
  secondary: string;
  accent: string;
  gold: string;
  background: string;
  backgroundSecondary: string;
  surface: string;
  surfaceElevated: string;
  text: string;
  textSecondary: string;
  textMuted: string;
  textInverse: string;
  border: string;
  borderLight: string;
  success: string;
  error: string;
  warning: string;
  info: string;
  headerBackground: string;
  headerText: string;
  tabBarBackground: string;
  tabBarActive: string;
  tabBarInactive: string;
  cardBackground: string;
  cardBorder: string;
  inputBackground: string;
  inputBorder: string;
  inputText: string;
  placeholder: string;
  overlay: string;
  statusBar: 'light' | 'dark';
  // Google Pay / Material Design 3 colors
  gradientStart: string;
  gradientEnd: string;
  gradientCard1Start: string;
  gradientCard1End: string;
  gradientCard2Start: string;
  gradientCard2End: string;
  chipBackground: string;
  chipActiveBackground: string;
  chipText: string;
  chipActiveText: string;
  pillIndicator: string;
  shadowColor: string;
}

// Light theme colors - Google Pay / Material Design 3
const lightColors: ThemeColors = {
  primary: '#1a73e8',
  primaryDark: '#1557b0',
  primaryLight: '#4285f4',
  secondary: '#34a853',
  accent: '#fbbc04',
  gold: '#fbbc04',
  background: '#f8f9fa',
  backgroundSecondary: '#f1f3f4',
  surface: '#ffffff',
  surfaceElevated: '#ffffff',
  text: '#202124',
  textSecondary: '#5f6368',
  textMuted: '#9aa0a6',
  textInverse: '#ffffff',
  border: '#e8eaed',
  borderLight: '#f1f3f4',
  success: '#34a853',
  error: '#ea4335',
  warning: '#fbbc04',
  info: '#4285f4',
  headerBackground: '#ffffff',
  headerText: '#202124',
  tabBarBackground: '#ffffff',
  tabBarActive: '#1a73e8',
  tabBarInactive: '#9aa0a6',
  cardBackground: '#ffffff',
  cardBorder: '#e8eaed',
  inputBackground: '#ffffff',
  inputBorder: '#dadce0',
  inputText: '#202124',
  placeholder: '#9aa0a6',
  overlay: 'rgba(0, 0, 0, 0.5)',
  statusBar: 'dark',
  // Google Pay specific colors
  gradientStart: '#1a73e8',
  gradientEnd: '#4285f4',
  gradientCard1Start: '#1a73e8',
  gradientCard1End: '#4285f4',
  gradientCard2Start: '#34a853',
  gradientCard2End: '#5bb974',
  chipBackground: '#e8f0fe',
  chipActiveBackground: '#1a73e8',
  chipText: '#1a73e8',
  chipActiveText: '#ffffff',
  pillIndicator: '#e8f0fe',
  shadowColor: '#000000',
};

// Dark theme colors - Google Pay / Material Design 3
const darkColors: ThemeColors = {
  primary: '#8ab4f8',
  primaryDark: '#4285f4',
  primaryLight: '#aecbfa',
  secondary: '#81c995',
  accent: '#fdd663',
  gold: '#fdd663',
  background: '#202124',
  backgroundSecondary: '#292a2d',
  surface: '#292a2d',
  surfaceElevated: '#3c4043',
  text: '#e8eaed',
  textSecondary: '#bdc1c6',
  textMuted: '#9aa0a6',
  textInverse: '#202124',
  border: '#5f6368',
  borderLight: '#3c4043',
  success: '#81c995',
  error: '#f28b82',
  warning: '#fdd663',
  info: '#8ab4f8',
  headerBackground: '#292a2d',
  headerText: '#e8eaed',
  tabBarBackground: '#292a2d',
  tabBarActive: '#8ab4f8',
  tabBarInactive: '#9aa0a6',
  cardBackground: '#292a2d',
  cardBorder: '#5f6368',
  inputBackground: '#3c4043',
  inputBorder: '#5f6368',
  inputText: '#e8eaed',
  placeholder: '#9aa0a6',
  overlay: 'rgba(0, 0, 0, 0.7)',
  statusBar: 'light',
  // Google Pay specific colors
  gradientStart: '#4285f4',
  gradientEnd: '#8ab4f8',
  gradientCard1Start: '#4285f4',
  gradientCard1End: '#8ab4f8',
  gradientCard2Start: '#34a853',
  gradientCard2End: '#81c995',
  chipBackground: '#3c4043',
  chipActiveBackground: '#8ab4f8',
  chipText: '#8ab4f8',
  chipActiveText: '#202124',
  pillIndicator: '#3c4043',
  shadowColor: '#000000',
};

interface ThemeContextType {
  colors: ThemeColors;
  isDark: boolean;
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);
const THEME_STORAGE_KEY = '@smartbachat_theme_mode';

interface ThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const systemColorScheme = useColorScheme();
  const [themeMode, setThemeModeState] = useState<ThemeMode>('system');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    loadThemePreference();
  }, []);

  const loadThemePreference = async () => {
    try {
      const savedTheme = await AsyncStorage.getItem(THEME_STORAGE_KEY);
      if (savedTheme && ['light', 'dark', 'system'].includes(savedTheme)) {
        setThemeModeState(savedTheme as ThemeMode);
      }
    } catch (error) {
      // Silent fail - use default
    } finally {
      setIsLoaded(true);
    }
  };

  const setThemeMode = async (mode: ThemeMode) => {
    setThemeModeState(mode);
    try {
      await AsyncStorage.setItem(THEME_STORAGE_KEY, mode);
    } catch (error) {
      // Silent fail
    }
  };

  const isDark = themeMode === 'system'
    ? systemColorScheme === 'dark'
    : themeMode === 'dark';

  const colors = isDark ? darkColors : lightColors;

  if (!isLoaded) {
    return null;
  }

  return (
    <ThemeContext.Provider value={{ colors, isDark, themeMode, setThemeMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

export { lightColors, darkColors };
