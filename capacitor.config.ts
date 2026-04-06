import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.tanya.clueday',
  appName: 'ClueDay',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
  plugins: {
    SplashScreen: {
      launchAutoHide: true,
      autoHideDelay: 1500,
      backgroundColor: '#EDE6DB',
      showSpinner: false,
      launchFadeOutDuration: 300,
      androidScaleType: 'CENTER_CROP',
    },
    StatusBar: {
      style: 'LIGHT',
      backgroundColor: '#EDE6DB',
    },
  },
};

export default config;
