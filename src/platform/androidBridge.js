/**
 * Lightweight native Android (Capacitor) bridge with zero bundler requirements.
 * In Capacitor Android WebView, installed native plugins are automatically
 * registered on `window.Capacitor.Plugins`. In desktop browsers or Node tests,
 * every helper safely degrades to a no-op.
 */

function getCapacitor() {
  if (typeof window === 'undefined') return null;
  return window.Capacitor || null;
}

function getPlugin(name) {
  const cap = getCapacitor();
  return cap?.Plugins?.[name] || null;
}

export function isNativePlatform() {
  const cap = getCapacitor();
  if (!cap) return false;
  try {
    if (typeof cap.isNativePlatform === 'function') {
      return Boolean(cap.isNativePlatform());
    }
    return cap.getPlatform?.() === 'android' || cap.getPlatform?.() === 'ios';
  } catch {
    return false;
  }
}

export function getPlatformName() {
  const cap = getCapacitor();
  try {
    return cap?.getPlatform?.() || 'web';
  } catch {
    return 'web';
  }
}

export async function initAndroidChrome({ onBackButton, onAppStateChange } = {}) {
  if (typeof document !== 'undefined' && isNativePlatform()) {
    document.body.classList.add('is-native');
    document.body.dataset.platform = getPlatformName();
  }

  // Configure StatusBar for edge-to-edge dark ink aesthetic
  const StatusBar = getPlugin('StatusBar');
  if (StatusBar) {
    try {
      await StatusBar.setStyle?.({ style: 'DARK' });
      await StatusBar.setBackgroundColor?.({ color: '#1E1B18' });
    } catch {
      // Safe to ignore on Android 15+ where system bars are edge-to-edge transparent
    }
  }

  // Wire Capacitor App lifecycle & Android hardware back button
  const App = getPlugin('App');
  if (App && typeof App.addListener === 'function') {
    if (typeof onBackButton === 'function') {
      try {
        App.addListener('backButton', (event) => {
          onBackButton(event);
        });
      } catch {
        // Ignore if listener registration fails
      }
    }

    if (typeof onAppStateChange === 'function') {
      try {
        App.addListener('appStateChange', ({ isActive }) => {
          onAppStateChange(Boolean(isActive));
        });
      } catch {
        // Ignore
      }
    }
  }

  // Also observe standard Page Visibility API (works in WebView + browser)
  if (typeof document !== 'undefined' && typeof onAppStateChange === 'function') {
    document.addEventListener('visibilitychange', () => {
      onAppStateChange(!document.hidden);
    });
  }
}

export async function hideSplashScreen() {
  const SplashScreen = getPlugin('SplashScreen');
  if (!SplashScreen || typeof SplashScreen.hide !== 'function') return;
  try {
    await SplashScreen.hide({ fadeOutDuration: 220 });
  } catch {
    // Ignore
  }
}

export function exitApp() {
  const App = getPlugin('App');
  if (App && typeof App.exitApp === 'function') {
    try {
      App.exitApp();
    } catch {
      // Ignore
    }
  }
}

function triggerHapticImpact(style) {
  const Haptics = getPlugin('Haptics');
  if (Haptics && typeof Haptics.impact === 'function') {
    Haptics.impact({ style }).catch(() => {});
    return;
  }
  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function' && isNativePlatform()) {
    navigator.vibrate(style === 'HEAVY' ? 24 : style === 'MEDIUM' ? 14 : 8);
  }
}

function triggerHapticNotification(type) {
  const Haptics = getPlugin('Haptics');
  if (Haptics && typeof Haptics.notification === 'function') {
    Haptics.notification({ type }).catch(() => {});
    return;
  }
  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function' && isNativePlatform()) {
    navigator.vibrate(type === 'ERROR' ? [25, 35, 25] : [14, 24, 18]);
  }
}

export function hapticTap() {
  triggerHapticImpact('LIGHT');
}

export function hapticSwipeTick() {
  triggerHapticImpact('LIGHT');
}

export function hapticCommit() {
  triggerHapticImpact('MEDIUM');
}

export function hapticWarning() {
  triggerHapticNotification('ERROR');
}

export function hapticSuccess() {
  triggerHapticNotification('SUCCESS');
}
