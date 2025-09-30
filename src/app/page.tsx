'use client';

import { useState, useEffect } from 'react';
import SplashScreen from '@/components/SplashScreen';
import { useNotifications } from '@/hooks/useNotifications';
import { useDeviceSensors } from '@/hooks/useDeviceSensors';
import { useOffline } from '@/hooks/useOffline';
import { offlineStorage } from '@/utils/offlineStorage';

interface ApiData {
  id: number;
  name: string;
  price: number;
  category: string;
  timestamp: string;
  inStock: boolean;
  rating: string;
}

interface LocalDataEntry {
  id?: number;
  type?: string;
  message?: string;
  data?: unknown;
  timestamp?: number;
  deviceInfo?: {
    userAgent: string;
    language: string;
    online: boolean;
  };
}

export default function Home() {
  const [showSplash, setShowSplash] = useState(true);
  const [data, setData] = useState<ApiData[]>([]);
  const [localData, setLocalData] = useState<LocalDataEntry[]>([]);
  
  const { permission, requestPermission, showNotification, isSupported } = useNotifications();
  const { motionData, orientation, location, requestMotionPermission, requestLocation } = useDeviceSensors();
  const isOffline = useOffline();

  useEffect(() => {
    // Inicializar almacenamiento offline
    offlineStorage.init();
    
    // Cargar datos locales
    loadLocalData();
  }, []);

  const loadLocalData = async () => {
    try {
      const savedData = await offlineStorage.getData('data', 10);
      setLocalData(savedData as LocalDataEntry[]);
    } catch (error) {
      console.error('Error cargando datos locales:', error);
    }
  };

  const fetchRemoteData = async () => {
    try {
      if (isOffline) {
        showNotification('Sin conexión', { body: 'Los datos se cargarán cuando estés online' });
        return;
      }

      const response = await fetch('/api/data');
      const newData = await response.json();
      setData(newData);
      
      // Guardar en almacenamiento local
      await offlineStorage.saveData('data', { type: 'remote', data: newData });
      await loadLocalData();
      
      showNotification('Datos actualizados', { body: 'Se han cargado nuevos datos del servidor' });
    } catch (error) {
      console.error('Error fetching data:', error);
      showNotification('Error', { body: 'No se pudieron cargar los datos del servidor' });
    }
  };

  const saveLocalData = async () => {
    const newEntry = {
      type: 'manual',
      message: `Datos guardados a las ${new Date().toLocaleTimeString()}`,
      deviceInfo: {
        userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : 'N/A',
        language: typeof navigator !== 'undefined' ? navigator.language : 'N/A',
        online: typeof navigator !== 'undefined' ? navigator.onLine : false,
      }
    };

    try {
      await offlineStorage.saveData('data', newEntry);
      await loadLocalData();
      showNotification('Guardado', { body: 'Datos guardados localmente' });
    } catch (error) {
      console.error('Error guardando datos:', error);
    }
  };

  if (showSplash) {
    return <SplashScreen onComplete={() => setShowSplash(false)} />;
  }

  return (
    <div className="container mx-auto p-6 space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-white-900 mb-2">
          🏠 Página Principal
        </h1>
        <p className="text-white-700 text-lg">
          Aplicación Web Progresiva con funcionalidades completas
        </p>
        {isOffline && (
          <div className="mt-4 p-3 bg-yellow-100 border border-yellow-400 rounded-lg">
            <span className="text-yellow-800 font-medium">⚠️ Modo offline activo</span>
          </div>
        )}
      </div>

      {/* Controles PWA */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Notificaciones */}
        <div className="bg-white p-6 rounded-lg shadow-md border">
          <h3 className="text-xl font-semibold mb-4 flex text-black items-center">
            🔔 Notificaciones
          </h3>
          <div className="space-y-3">
            {!isSupported && (
              <div className="text-red-600 text-sm font-medium">
                ❌ Tu navegador no soporta notificaciones
              </div>
            )}
            {isSupported && (
              <>
                <p className="text-sm text-gray-800 font-medium">
                  Estado: <span className="font-bold text-blue-600">{permission}</span>
                </p>
                {permission === 'default' && (
                  <button
                    onClick={requestPermission}
                    className="w-full bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-colors font-medium"
                  >
                    Solicitar Permisos
                  </button>
                )}
                {permission === 'granted' && (
                  <div className="space-y-2">
                    <button
                      onClick={() => showNotification('✅ Notificación de Prueba', { 
                        body: 'Esta es una notificación de prueba exitosa. ¡Funciona perfectamente!',
                        icon: '/icons/icon.svg'
                      })}
                      className="w-full bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 transition-colors font-medium"
                    >
                      Enviar Notificación
                    </button>
                    <button
                      onClick={() => showNotification('🎉 PWA Activa', { 
                        body: 'Tu aplicación PWA está funcionando correctamente con todas las características habilitadas',
                        icon: '/icons/icon.svg'
                      })}
                      className="w-full bg-purple-500 text-white px-4 py-2 rounded-md hover:bg-purple-600 transition-colors font-medium text-sm"
                    >
                      Notificación Personalizada
                    </button>
                  </div>
                )}
                {permission === 'denied' && (
                  <div className="space-y-2">
                    <div className="text-red-600 text-sm font-medium">
                      ❌ Permisos denegados. Para habilitar:
                    </div>
                    <div className="text-xs text-gray-700 bg-gray-50 p-2 rounded">
                      1. Haz clic en el ícono de candado en la barra de direcciones<br/>
                      2. Selecciona &quot;Permitir&quot; para notificaciones<br/>
                      3. Recarga la página
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* Sensores del Dispositivo */}
        <div className="bg-white p-6 rounded-lg shadow-md border">
          <h3 className="text-xl font-semibold text-black mb-4 flex items-center">
            📱 Sensores
          </h3>
          <div className="space-y-3">
            <button
              onClick={requestMotionPermission}
              className="w-full bg-purple-500 text-white px-4 py-2 rounded-md hover:bg-purple-600 transition-colors text-sm"
            >
              Activar Sensores
            </button>
            <button
              onClick={requestLocation}
              className="w-full bg-indigo-500 text-white px-4 py-2 rounded-md hover:bg-indigo-600 transition-colors text-sm"
            >
              Obtener Ubicación
            </button>
            {location && (
              <div className="text-sm text-gray-800 p-2 bg-green-50 rounded border">
                📍 Lat: {location.latitude.toFixed(4)}, Lng: {location.longitude.toFixed(4)}
              </div>
            )}
          </div>
        </div>

        {/* Gestión de Datos */}
        <div className="bg-white p-6 rounded-lg shadow-md border">
          <h3 className="text-xl font-semibold mb-4 text-black flex items-center">
            💾 Datos
          </h3>
          <div className="space-y-3">
            <button
              onClick={fetchRemoteData}
              disabled={isOffline}
              className={`w-full px-4 py-2 rounded-md transition-colors text-sm ${
                isOffline 
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                  : 'bg-blue-500 text-white hover:bg-blue-600'
              }`}
            >
              Cargar Datos Remotos
            </button>
            <button
              onClick={saveLocalData}
              className="w-full bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 transition-colors text-sm"
            >
              Guardar Datos Locales
            </button>
          </div>
        </div>
      </div>

      {/* Datos del dispositivo en tiempo real */}
      {(motionData || orientation) && (
        <div className="bg-white p-6 rounded-lg shadow-md border">
          <h3 className="text-xl font-semibold text-black mb-4">📊 Datos del Dispositivo en Tiempo Real</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {motionData && (
              <div>
                <h4 className="font-medium mb-2 text-gray-900">Aceleración:</h4>
                <div className="text-sm space-y-1 text-gray-800">
                  <p><strong>X:</strong> {motionData.acceleration.x?.toFixed(2) || 'N/A'}</p>
                  <p><strong>Y:</strong> {motionData.acceleration.y?.toFixed(2) || 'N/A'}</p>
                  <p><strong>Z:</strong> {motionData.acceleration.z?.toFixed(2) || 'N/A'}</p>
                </div>
              </div>
            )}
            {orientation && (
              <div>
                <h4 className="font-medium mb-2 text-gray-900">Orientación:</h4>
                <div className="text-sm space-y-1 text-gray-800">
                  <p><strong>Alpha:</strong> {orientation.alpha?.toFixed(2) || 'N/A'}°</p>
                  <p><strong>Beta:</strong> {orientation.beta?.toFixed(2) || 'N/A'}°</p>
                  <p><strong>Gamma:</strong> {orientation.gamma?.toFixed(2) || 'N/A'}°</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Datos locales guardados */}
      {localData.length > 0 && (
        <div className="bg-white p-6 rounded-lg shadow-md border">
          <h3 className="text-xl text-black font-semibold mb-4">💾 Datos Locales Guardados</h3>
          <div className="space-y-2 max-h-60 overflow-y-auto">
            {localData.slice(-5).reverse().map((item, index) => (
              <div key={index} className="p-3 bg-gray-50 rounded-md border text-sm">
                <p className="font-medium text-gray-900">{item.type}</p>
                <p className="text-gray-800">{item.message || JSON.stringify(item.data).substring(0, 100)}...</p>
                <p className="text-xs text-gray-600 mt-1">
                  {item.timestamp ? new Date(item.timestamp).toLocaleString() : 'Sin fecha'}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Datos remotos */}
      {data.length > 0 && (
        <div className="bg-white p-6 rounded-lg shadow-md border">
          <h3 className="text-xl text-black font-semibold mb-4">🌐 Datos Remotos</h3>
          <div className="space-y-2">
            {data.map((item, index) => (
              <div key={index} className="p-3 bg-blue-50 text-black rounded-md border text-sm">
                <p>{JSON.stringify(item)}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
