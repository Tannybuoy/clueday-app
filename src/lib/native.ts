import { Capacitor } from '@capacitor/core';

export async function initNativePlatform() {
  if (!Capacitor.isNativePlatform()) return;

  const { SplashScreen } = await import('@capacitor/splash-screen');
  const { StatusBar, Style } = await import('@capacitor/status-bar');

  await StatusBar.setBackgroundColor({ color: '#EDE6DB' });
  await StatusBar.setStyle({ style: Style.Light });
  await SplashScreen.hide();
}

export async function updateStatusBarForTheme(isDark: boolean) {
  if (!Capacitor.isNativePlatform()) return;

  const { StatusBar, Style } = await import('@capacitor/status-bar');

  if (isDark) {
    await StatusBar.setBackgroundColor({ color: '#141414' });
    await StatusBar.setStyle({ style: Style.Dark });
  } else {
    await StatusBar.setBackgroundColor({ color: '#EDE6DB' });
    await StatusBar.setStyle({ style: Style.Light });
  }
}
