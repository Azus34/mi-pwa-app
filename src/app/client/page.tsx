'use client';

import { useState, useEffect } from 'react';
import { useNotifications } from '@/hooks/useNotifications';
import { useDeviceSensors } from '@/hooks/useDeviceSensors';
import { useOffline } from '@/hooks/useOffline';
import { useDeviceInfo } from '@/hooks/useDeviceInfo';

interface GeolocationData {
  latitude: number;
  longitude: number;
  accuracy: number;
  timestamp: number;
}

interface ClientData {
  id: number;
  type: string;
  data: {
    timestamp: string;
    randomValue?: number;
    userAgent?: string;
    language?: string;
    screenSize?: {
      width: number;
      height: number;
    };
    viewport?: {
      width: number;
      height: number;
    };
    location?: GeolocationData | null;
    online?: boolean;
    features?: string[];
    support?: {
      vibration: boolean;
      geolocation: boolean;
      notifications: boolean;
      serviceWorker: boolean;
      mediaDevices: boolean;
    };
  };
}

export default function ClientPage() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [clientData, setClientData] = useState<ClientData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  
  const { showNotification } = useNotifications();
  const { motionData, orientation, location, requestLocation } = useDeviceSensors();
  const isOffline = useOffline();
  const { deviceInfo, isClient } = useDeviceInfo();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const generateClientData = () => {
    setIsLoading(true);
    
    // Simular carga de datos del lado del cliente
    setTimeout(() => {
      const newData = {
        id: Date.now(),
        type: 'client-generated',
        data: {
          timestamp: new Date().toISOString(),
          randomValue: Math.floor(Math.random() * 1000),
          userAgent: deviceInfo ? (typeof navigator !== 'undefined' ? navigator.userAgent : 'N/A') : 'N/A',
          language: deviceInfo ? deviceInfo.language : 'N/A',
          screenSize: deviceInfo ? {
            width: deviceInfo.screenWidth,
            height: deviceInfo.screenHeight,
          } : { width: 0, height: 0 },
          viewport: deviceInfo ? {
            width: deviceInfo.viewportWidth,
            height: deviceInfo.viewportHeight,
          } : { width: 0, height: 0 },
          location: location || null,
          online: !isOffline,
        }
      };
      
      setClientData(prev => [newData, ...prev.slice(0, 9)]);
      setIsLoading(false);
      
      showNotification('Datos generados', { 
        body: 'Nuevos datos generados del lado del cliente' 
      });
    }, 1000);
  };

  const testDeviceFeatures = async () => {
    const features = [];
    
    // Test vibración
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate([200, 100, 200]);
      features.push('Vibración: ✅');
    } else {
      features.push('Vibración: ❌');
    }
    
    // Test geolocalización
    if (typeof navigator !== 'undefined' && 'geolocation' in navigator) {
      features.push('Geolocalización: ✅');
      requestLocation();
    } else {
      features.push('Geolocalización: ❌');
    }
    
    // Test notificaciones
    if (typeof window !== 'undefined' && 'Notification' in window) {
      features.push('Notificaciones: ✅');
    } else {
      features.push('Notificaciones: ❌');
    }
    
    // Test Service Worker
    if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
      features.push('Service Worker: ✅');
    } else {
      features.push('Service Worker: ❌');
    }
    
    // Test cámara/media
    if (typeof navigator !== 'undefined' && navigator.mediaDevices) {
      features.push('Media/Cámara: ✅');
    } else {
      features.push('Media/Cámara: ❌');
    }
    
    showNotification('Test de características', { 
      body: `${features.length} características probadas` 
    });
    
    const testData = {
      id: Date.now(),
      type: 'device-test',
      data: {
        timestamp: new Date().toISOString(),
        features: features,
        support: {
          vibration: typeof navigator !== 'undefined' && !!navigator.vibrate,
          geolocation: typeof navigator !== 'undefined' && 'geolocation' in navigator,
          notifications: typeof window !== 'undefined' && 'Notification' in window,
          serviceWorker: typeof navigator !== 'undefined' && 'serviceWorker' in navigator,
          mediaDevices: typeof navigator !== 'undefined' && !!navigator.mediaDevices,
        }
      }
    };
    
    setClientData(prev => [testData, ...prev.slice(0, 9)]);
  };

  return (
    <div className="container mx-auto p-6 space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-white-900 mb-2">
          💻 Vista del Cliente (CSR)
        </h1>
        <p className="text-white-700 text-lg">
          Renderizado del lado del cliente con funcionalidades interactivas
        </p>
        <div className="mt-4 p-3 bg-blue-100 border border-blue-400 rounded-lg">
          <span className="text-blue-800 font-medium">🕒 {currentTime.toLocaleString()}</span>
        </div>
      </div>

      {/* Estado de conexión */}
      <div className="text-center">
        <div className={`inline-block px-4 py-2 rounded-full ${
          isOffline ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
        }`}>
          {isOffline ? '🔴 Offline' : '🟢 Online'}
        </div>
      </div>

      {/* Controles interactivos */}
      <div className="grid md:grid-cols-2 gap-6">
        
        {/* Generación de datos del cliente */}
        <div className="bg-white p-6 rounded-lg shadow-md border">
          <h3 className="text-xl text-black font-semibold mb-4">
            📊 Generación de Datos del Cliente
          </h3>
          <button
            onClick={generateClientData}
            disabled={isLoading}
            className={`w-full px-4 py-2 rounded-md transition-colors ${
              isLoading 
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                : 'bg-blue-500 text-white hover:bg-blue-600'
            }`}
          >
            {isLoading ? 'Generando...' : 'Generar Datos del Cliente'}
          </button>
        </div>

        {/* Test de características del dispositivo */}
        <div className="bg-white p-6 rounded-lg shadow-md border">
          <h3 className="text-xl text-black font-semibold mb-4">
            🔧 Test de Características
          </h3>
          <button
            onClick={testDeviceFeatures}
            className="w-full bg-purple-500 text-white px-4 py-2 rounded-md hover:bg-purple-600 transition-colors"
          >
            Probar Características del Dispositivo
          </button>
        </div>
      </div>

      {/* Información del dispositivo en tiempo real */}
      <div className="grid md:grid-cols-3 gap-6">
        
        {/* Información básica */}
        <div className="bg-white p-6 rounded-lg shadow-md border">
          <h4 className="font-semibold mb-3 text-gray-900">📱 Información del Dispositivo</h4>
          <div className="text-sm space-y-2 text-gray-800">
            {isClient && deviceInfo ? (
              <>
                <p><strong>Idioma:</strong> {deviceInfo.language}</p>
                <p><strong>Plataforma:</strong> {deviceInfo.platform}</p>
                <p><strong>Online:</strong> {deviceInfo.online ? 'Sí' : 'No'}</p>
                <p><strong>Pantalla:</strong> {deviceInfo.screenWidth}x{deviceInfo.screenHeight}</p>
                <p><strong>Viewport:</strong> {deviceInfo.viewportWidth}x{deviceInfo.viewportHeight}</p>
              </>
            ) : (
              <div className="text-gray-500">
                <p>Cargando información del dispositivo...</p>
              </div>
            )}
          </div>
        </div>

        {/* Datos de sensores */}
        {(motionData || orientation) && (
          <div className="bg-white p-6 rounded-lg shadow-md border">
            <h4 className="font-semibold mb-3 text-gray-900">📊 Sensores en Tiempo Real</h4>
            <div className="text-sm space-y-1 text-gray-800">
              {orientation && (
                <>
                  <p><strong>Alpha:</strong> {orientation.alpha?.toFixed(1) || 'N/A'}°</p>
                  <p><strong>Beta:</strong> {orientation.beta?.toFixed(1) || 'N/A'}°</p>
                  <p><strong>Gamma:</strong> {orientation.gamma?.toFixed(1) || 'N/A'}°</p>
                </>
              )}
              {motionData && (
                <>
                  <p><strong>Accel X:</strong> {motionData.acceleration.x?.toFixed(2) || 'N/A'}</p>
                  <p><strong>Accel Y:</strong> {motionData.acceleration.y?.toFixed(2) || 'N/A'}</p>
                  <p><strong>Accel Z:</strong> {motionData.acceleration.z?.toFixed(2) || 'N/A'}</p>
                </>
              )}
            </div>
          </div>
        )}

        {/* Ubicación */}
        {location && (
          <div className="bg-white p-6 rounded-lg shadow-md border">
            <h4 className="font-semibold mb-3 text-gray-900">📍 Ubicación</h4>
            <div className="text-sm space-y-1 text-gray-800">
              <p><strong>Latitud:</strong> {location.latitude.toFixed(6)}</p>
              <p><strong>Longitud:</strong> {location.longitude.toFixed(6)}</p>
              <p><strong>Precisión:</strong> {location.accuracy.toFixed(0)}m</p>
              <p><strong>Timestamp:</strong> {new Date(location.timestamp).toLocaleTimeString()}</p>
            </div>
          </div>
        )}
      </div>

      {/* Datos generados del cliente */}
      {clientData.length > 0 && (
        <div className="bg-white p-6 rounded-lg shadow-md border">
          <h3 className="text-xl text-black font-semibold mb-4">📊 Datos Generados del Cliente</h3>
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {clientData.map((item) => (
              <div key={item.id} className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-sm font-medium text-purple-600">{item.type}</span>
                  <span className="text-xs text-gray-500">
                    {new Date(item.data.timestamp).toLocaleString()}
                  </span>
                </div>
                
                {item.type === 'device-test' ? (
                  <div className="space-y-1 text-sm text-black">
                    {item.data.features?.map((feature: string, index: number) => (
                      <p key={index} className="text-sm">{feature}</p>
                    ))}
                  </div>
                ) : (
                  <div className="text-sm text-black space-y-1">
                    <p><strong>Valor aleatorio:</strong> {item.data.randomValue}</p>
                    <p><strong>Pantalla:</strong> {item.data.screenSize?.width}x{item.data.screenSize?.height}</p>
                    <p><strong>Viewport:</strong> {item.data.viewport?.width}x{item.data.viewport?.height}</p>
                    <p><strong>Online:</strong> {item.data.online ? 'Sí' : 'No'}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}