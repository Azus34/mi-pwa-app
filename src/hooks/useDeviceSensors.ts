'use client';

import { useState, useEffect, useCallback } from 'react';

interface DeviceMotionData {
  acceleration: {
    x: number | null;
    y: number | null;
    z: number | null;
  };
  rotationRate: {
    alpha: number | null;
    beta: number | null;
    gamma: number | null;
  };
}

interface GeolocationData {
  latitude: number;
  longitude: number;
  accuracy: number;
  timestamp: number;
}

export function useDeviceSensors() {
  const [motionData, setMotionData] = useState<DeviceMotionData | null>(null);
  const [orientation, setOrientation] = useState<{ alpha: number | null; beta: number | null; gamma: number | null }>({ alpha: null, beta: null, gamma: null });
  const [location, setLocation] = useState<GeolocationData | null>(null);
  const [isMotionPermissionGranted, setIsMotionPermissionGranted] = useState(false);

  // Solicitar permisos para sensores de movimiento (iOS 13+)
  const requestMotionPermission = useCallback(async () => {
    if (typeof (DeviceMotionEvent as unknown as { requestPermission?: () => Promise<string> }).requestPermission === 'function') {
      try {
        const permission = await (DeviceMotionEvent as unknown as { requestPermission: () => Promise<string> }).requestPermission();
        setIsMotionPermissionGranted(permission === 'granted');
        return permission === 'granted';
      } catch (error) {
        console.error('Error solicitando permisos de movimiento:', error);
        return false;
      }
    }
    setIsMotionPermissionGranted(true);
    return true;
  }, []);

  // Obtener ubicación
  const requestLocation = useCallback(() => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
            timestamp: position.timestamp,
          });
        },
        (error) => {
          console.error('Error obteniendo ubicación:', error);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 60000,
        }
      );
    }
  }, []);

  useEffect(() => {
    if (!isMotionPermissionGranted) return;

    const handleDeviceMotion = (event: DeviceMotionEvent) => {
      setMotionData({
        acceleration: {
          x: event.acceleration?.x || null,
          y: event.acceleration?.y || null,
          z: event.acceleration?.z || null,
        },
        rotationRate: {
          alpha: event.rotationRate?.alpha || null,
          beta: event.rotationRate?.beta || null,
          gamma: event.rotationRate?.gamma || null,
        },
      });
    };

    const handleDeviceOrientation = (event: DeviceOrientationEvent) => {
      setOrientation({
        alpha: event.alpha,
        beta: event.beta,
        gamma: event.gamma,
      });
    };

    window.addEventListener('devicemotion', handleDeviceMotion);
    window.addEventListener('deviceorientation', handleDeviceOrientation);

    return () => {
      window.removeEventListener('devicemotion', handleDeviceMotion);
      window.removeEventListener('deviceorientation', handleDeviceOrientation);
    };
  }, [isMotionPermissionGranted]);

  return {
    motionData,
    orientation,
    location,
    requestMotionPermission,
    requestLocation,
    isMotionPermissionGranted,
  };
}