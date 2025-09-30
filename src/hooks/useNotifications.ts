'use client';

import { useState, useCallback, useEffect } from 'react';

export function useNotifications() {
  const [permission, setPermission] = useState<NotificationPermission>('default');
  const [isSupported, setIsSupported] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      setPermission(Notification.permission);
      setIsSupported(true);
    }
  }, []);

  const requestPermission = useCallback(async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      console.log('Este navegador no soporta notificaciones');
      return 'denied';
    }

    try {
      const permission = await Notification.requestPermission();
      setPermission(permission);
      
      if (permission === 'granted') {
        console.log('Permisos de notificación concedidos');
        // Mostrar notificación de confirmación
        new Notification('¡Permisos concedidos!', {
          body: 'Ahora puedes recibir notificaciones de esta aplicación',
          icon: '/icons/icon.svg',
        });
      } else {
        console.log('Permisos de notificación denegados');
      }
      
      return permission;
    } catch (error) {
      console.error('Error al solicitar permisos:', error);
      return 'denied';
    }
  }, []);

  const showNotification = useCallback((title: string, options?: NotificationOptions) => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      console.log('Notificaciones no soportadas');
      return;
    }

    if (permission !== 'granted') {
      console.log('Permisos de notificación no concedidos');
      return;
    }

    try {
      const notificationOptions: NotificationOptions = {
        icon: '/icons/icon.svg',
        badge: '/icons/icon.svg',
        tag: 'mi-pwa-notification',
        requireInteraction: false,
        ...options,
      };
      
      const notification = new Notification(title, notificationOptions);
      
      // Vibrar si está disponible
      if (navigator.vibrate) {
        navigator.vibrate([100, 50, 100]);
      }

      // Auto-cerrar después de 5 segundos
      setTimeout(() => {
        notification.close();
      }, 5000);

      notification.onclick = () => {
        console.log('Notificación clickeada');
        notification.close();
        window.focus();
      };

      notification.onerror = (error) => {
        console.error('Error en la notificación:', error);
      };

    } catch (error) {
      console.error('Error al mostrar notificación:', error);
    }
  }, [permission]);

  return {
    permission,
    requestPermission,
    showNotification,
    isSupported,
  };
}