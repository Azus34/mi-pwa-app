'use client';

import { useState, useEffect } from 'react';

interface SplashScreenProps {
  onComplete: () => void;
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-purple-600 to-blue-600 flex flex-col items-center justify-center text-white z-50">
      <div className="text-center">
        {/* Logo animado */}
        <div className="mb-8 relative">
          <div className="w-32 h-32 mx-auto border-4 border-white/20 rounded-full flex items-center justify-center">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center">
              <div 
                className="w-12 h-12 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full transform transition-transform duration-1000"
                style={{ transform: `rotate(${progress * 3.6}deg)` }}
              />
            </div>
          </div>
        </div>

        {/* Título */}
        <h1 className="text-4xl font-bold mb-4 animate-pulse">
          Mi PWA
        </h1>
        
        <p className="text-xl mb-8 opacity-90">
          Aplicación Web Progresiva
        </p>

        {/* Barra de progreso */}
        <div className="w-64 h-2 bg-white/20 rounded-full overflow-hidden">
          <div 
            className="h-full bg-white transition-all duration-100 ease-out rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
        
        <div className="mt-4 text-sm opacity-75">
          Cargando... {Math.round(progress)}%
        </div>
      </div>

      {/* Animación de fondo */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-4 -left-4 w-72 h-72 bg-purple-500/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute -bottom-8 -right-8 w-96 h-96 bg-blue-500/20 rounded-full blur-xl animate-pulse delay-700"></div>
      </div>
    </div>
  );
}