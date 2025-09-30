'use client';

import { useOffline } from '@/hooks/useOffline';

export default function OfflineIndicator() {
  const isOffline = useOffline();

  if (!isOffline) return null;

  return (
    <div className="fixed top-0 left-0 right-0 bg-red-600 text-white p-3 text-center text-sm font-medium z-50 shadow-lg">
      <span className="mr-2">🔴</span>
      Sin conexión - Los datos se sincronizarán cuando estés online
      <div className="text-xs mt-1 opacity-90">
        Trabajando en modo offline
      </div>
    </div>
  );
}