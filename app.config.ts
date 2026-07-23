import type { ExpoConfig, ConfigContext } from 'expo/config';
export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: 'SafeChild AI', slug: 'safechild-ai', scheme: 'safechildai', version: '1.0.0', orientation: 'portrait', userInterfaceStyle: 'automatic',
  icon: './assets/icon.png',
  android: { package: 'com.safechildai.guardian', adaptiveIcon: { foregroundImage: './assets/adaptive-icon.png', backgroundColor: '#2563EB' }, permissions: ['POST_NOTIFICATIONS','ACCESS_COARSE_LOCATION','ACCESS_FINE_LOCATION'] },
  ios: { bundleIdentifier: 'com.safechildai.guardian', supportsTablet: false, infoPlist: { NSFaceIDUsageDescription: 'Use Face ID to unlock SafeChild AI.', NSLocationWhenInUseUsageDescription: 'Location is used only for guardian-side map features.' } },
  plugins: ['expo-router','expo-secure-store','expo-local-authentication',['expo-notifications',{icon:'./assets/notification-icon.png',color:'#2563EB'}],['expo-image-picker',{photosPermission:'Allow SafeChild AI to select a child profile image.'}]],
  experiments: { typedRoutes: true }, extra: { eas: { projectId: process.env.EXPO_PUBLIC_EAS_PROJECT_ID || 'replace-with-eas-project-id' } }
});