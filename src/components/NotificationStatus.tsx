'use client';

import { useNotifications } from '@/hooks/useNotifications';

export default function NotificationStatus() {
  const { permission, isSupported } = useNotifications();

  if (!isSupported) {
    return (
      <div className="fixed top-20 right-4 bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded-lg shadow-lg z-40">
        <span className="text-sm font-medium">🔕 Notificaciones no soportadas</span>
      </div>
    );
  }

  if (permission === 'denied') {
    return (
      <div className="fixed top-20 right-4 bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded-lg shadow-lg z-40">
        <span className="text-sm font-medium">🔕 Notificaciones bloqueadas</span>
      </div>
    );
  }

  if (permission === 'granted') {
    return (
      <div className="fixed top-20 right-4 bg-green-100 border border-green-400 text-green-700 px-4 py-2 rounded-lg shadow-lg z-40">
        <span className="text-sm font-medium">🔔 Notificaciones activas</span>
      </div>
    );
  }

  return null;
}