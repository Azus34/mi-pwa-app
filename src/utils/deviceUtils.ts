// Utilidades para obtener información del dispositivo de forma segura (SSR compatible)

export const getDeviceInfoSafely = () => {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return {
      userAgent: 'Server-Side Rendering',
      language: 'unknown',
      platform: 'unknown',
      online: false,
      screenWidth: 0,
      screenHeight: 0,
    };
  }

  return {
    userAgent: navigator.userAgent || 'N/A',
    language: navigator.language || 'N/A',
    platform: navigator.platform || 'N/A',
    online: navigator.onLine || false,
    screenWidth: window.screen?.width || 0,
    screenHeight: window.screen?.height || 0,
  };
};

export const isClientSide = () => typeof window !== 'undefined';

export const formatTimestamp = (timestamp?: number) => {
  if (!timestamp) return 'Sin fecha';
  
  try {
    return new Date(timestamp).toLocaleString();
  } catch {
    return 'Fecha inválida';
  }
};

export const vibrateSafely = (pattern: number | number[]) => {
  if (typeof navigator !== 'undefined' && navigator.vibrate) {
    navigator.vibrate(pattern);
  }
};