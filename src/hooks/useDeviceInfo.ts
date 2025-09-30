'use client';

import { useState, useEffect } from 'react';

interface DeviceInfo {
  language: string;
  platform: string;
  online: boolean;
  screenWidth: number;
  screenHeight: number;
  viewportWidth: number;
  viewportHeight: number;
}

export function useDeviceInfo() {
  const [deviceInfo, setDeviceInfo] = useState<DeviceInfo | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    
    const updateDeviceInfo = () => {
      if (typeof window !== 'undefined' && typeof navigator !== 'undefined') {
        setDeviceInfo({
          language: navigator.language || 'N/A',
          platform: navigator.platform || 'N/A',
          online: navigator.onLine || false,
          screenWidth: window.screen?.width || 0,
          screenHeight: window.screen?.height || 0,
          viewportWidth: window.innerWidth || 0,
          viewportHeight: window.innerHeight || 0,
        });
      }
    };

    updateDeviceInfo();

    // Actualizar en cambios de viewport
    const handleResize = () => {
      updateDeviceInfo();
    };

    // Actualizar en cambios de conexión
    const handleOnline = () => {
      updateDeviceInfo();
    };

    const handleOffline = () => {
      updateDeviceInfo();
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return { deviceInfo, isClient };
}