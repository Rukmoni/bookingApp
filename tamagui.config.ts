import { config } from '@tamagui/config/v3'
import { createTamagui } from '@tamagui/core'

const appConfig = createTamagui({
  ...config,
  themes: {
    ...config.themes,
    light: {
      ...config.themes.light,
      background: '#ffffff',
      backgroundHover: '#f5f5f5',
      backgroundPress: '#eeeeee',
      backgroundFocus: '#f0f0f0',
      color: '#000000',
      colorHover: '#333333',
      colorPress: '#666666',
      colorFocus: '#000000',
      borderColor: '#e0e0e0',
      borderColorHover: '#cccccc',
      borderColorPress: '#999999',
      borderColorFocus: '#0066cc',
      placeholderColor: '#999999',
      primary: '#0066cc',
      primaryHover: '#0052a3',
      primaryPress: '#003d7a',
      primaryFocus: '#0066cc',
      secondary: '#6c757d',
      secondaryHover: '#5a6268',
      secondaryPress: '#494f54',
      secondaryFocus: '#6c757d',
      success: '#28a745',
      warning: '#ffc107',
      error: '#dc3545',
      info: '#17a2b8',
    },
    dark: {
      ...config.themes.dark,
      background: '#121212',
      backgroundHover: '#1e1e1e',
      backgroundPress: '#2a2a2a',
      backgroundFocus: '#1a1a1a',
      color: '#ffffff',
      colorHover: '#e0e0e0',
      colorPress: '#cccccc',
      colorFocus: '#ffffff',
      borderColor: '#333333',
      borderColorHover: '#444444',
      borderColorPress: '#555555',
      borderColorFocus: '#0088ff',
      placeholderColor: '#888888',
      primary: '#0088ff',
      primaryHover: '#0077dd',
      primaryPress: '#0066bb',
      primaryFocus: '#0088ff',
      secondary: '#6c757d',
      secondaryHover: '#7a8288',
      secondaryPress: '#8a9096',
      secondaryFocus: '#6c757d',
      success: '#20c997',
      warning: '#ffc107',
      error: '#dc3545',
      info: '#17a2b8',
    },
  },
})

export default appConfig

export type Conf = typeof appConfig

declare module '@tamagui/core' {
  interface TamaguiCustomConfig extends Conf {}
}

