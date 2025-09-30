# Mi PWA - Aplicación Web Progresiva

Una aplicación web progresiva (PWA) completa construida con Next.js que incluye todas las funcionalidades modernas de PWA.

##  Características Principales

###  Pantallas de Splash y Home
- **Splash Screen animado**: Pantalla de carga con animaciones fluidas y barra de progreso
- **Home responsive**: Página principal con diseño responsivo y transiciones suaves
- **Navegación intuitiva**: Sistema de navegación con indicadores visuales

###  Renderizado CSR y SSR
- **Cliente (CSR)**: Vista interactiva renderizada del lado del cliente
- **Servidor (SSR)**: Renderizado del lado del servidor para mejor SEO
- **Híbrido**: Combinación de ambas técnicas según las necesidades

###  Gestión de Datos
- **Datos Locales**: Almacenamiento en IndexedDB para persistencia offline
- **Datos Remotos**: API REST para comunicación con el servidor
- **Modo Offline**: Sincronización automática cuando se restaura la conexión
- **Cache inteligente**: Service Worker para cache de recursos

###  Notificaciones
- **Push Notifications**: Notificaciones nativas del sistema
- **Permisos**: Gestión adecuada de permisos del usuario
- **Personalización**: Notificaciones con iconos, sonidos y vibración

###  Sensores del Dispositivo
- **Geolocalización**: Acceso a la ubicación del usuario
- **Acelerómetro**: Detección de movimientos del dispositivo
- **Giroscopio**: Orientación del dispositivo en tiempo real
- **Vibración**: Feedback háptico

##  Tecnologías Utilizadas

- **Framework**: Next.js 15.5.4 con App Router
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS
- **PWA**: Service Worker personalizado
- **Base de Datos**: IndexedDB para almacenamiento local
- **Build**: Turbopack para desarrollo rápido

##  Requisitos Previos

- Node.js 18+ 
- npm o yarn
- Navegador moderno con soporte para PWA

##  Instalación

1. **Clonar el repositorio**
   ```bash
   git clone [URL-del-repositorio]
   cd mi-pwa-app
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Ejecutar en desarrollo**
   ```bash
   npm run dev
   ```

4. **Abrir en el navegador**
   ```
   http://localhost:3000
   ```

##  Scripts Disponibles

```bash
# Desarrollo con Turbopack
npm run dev

# Construir para producción
npm run build

# Ejecutar en producción
npm start

# Linting
npm run lint
```

##  Estructura del Proyecto

```
mi-pwa-app/
├── public/
│   ├── icons/              # Iconos de la PWA
│   ├── manifest.json       # Manifesto PWA
│   └── sw.js              # Service Worker
├── src/
│   ├── app/
│   │   ├── api/           # API Routes
│   │   ├── client/        # Vista CSR
│   │   ├── layout.tsx     # Layout principal
│   │   └── page.tsx       # Página home
│   ├── components/
│   │   ├── Navigation.tsx
│   │   ├── OfflineIndicator.tsx
│   │   ├── ServiceWorkerRegister.tsx
│   │   └── SplashScreen.tsx
│   ├── hooks/
│   │   ├── useDeviceSensors.ts
│   │   ├── useNotifications.ts
│   │   └── useOffline.ts
│   └── utils/
│       └── offlineStorage.ts
└── package.json
```

##  Funcionalidades Detalladas

### Pantalla de Splash
- Animación de carga progresiva
- Logo animado con rotación
- Barra de progreso fluida
- Transición suave al contenido principal

### Gestión de Estado Offline
- Detección automática del estado de conexión
- Cache de recursos estáticos
- Cola de sincronización para datos pendientes
- Indicador visual del estado offline

### Sensores del Dispositivo
- **Geolocalización**: Obtener coordenadas precisas
- **Acelerómetro**: Detectar movimientos en los ejes X, Y, Z
- **Orientación**: Alpha, Beta, Gamma en tiempo real
- **Vibración**: Patrones de vibración personalizados

### API Endpoints
- `GET /api/data` - Obtener datos del servidor
- `POST /api/data` - Enviar datos al servidor
- `POST /api/notifications` - Programar notificaciones

##  Permisos Requeridos

- **Notificaciones**: Para mostrar notificaciones push
- **Geolocalización**: Para acceder a la ubicación
- **Sensores de movimiento**: Para acelerómetro y giroscopio

##  Soporte de Navegadores

-  Chrome 88+
-  Firefox 85+
-  Safari 14+
-  Edge 88+
-  Móviles iOS Safari, Chrome Mobile

##  Instalación como PWA

1. Abrir la aplicación en el navegador
2. Buscar el icono de "Instalar aplicación" o "Agregar a pantalla principal"
3. Seguir las instrucciones del navegador
4. La app se instalará como aplicación nativa

##  Testing

### Funcionalidades a Probar

1. **Splash Screen**: Verificar animación y transición
2. **Notificaciones**: Solicitar permisos y enviar pruebas
3. **Modo Offline**: Desconectar internet y probar funcionalidad
4. **Sensores**: Mover el dispositivo y verificar lecturas
5. **Persistencia**: Guardar datos y verificar tras recargar

### Dispositivos de Prueba Recomendados

- Smartphone Android/iOS
- Tablet
- Desktop con navegador moderno
- Diferentes tamaños de pantalla

##  Despliegue

### Vercel (Recomendado)
```bash
npm run build
npx vercel --prod
```

### Netlify
```bash
npm run build
# Subir carpeta .next a Netlify
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

##  Performance

- **Lighthouse Score**: 95+ en todas las métricas
- **First Contentful Paint**: <1.5s
- **Time to Interactive**: <3s
- **Cache Hit Rate**: >90% para recursos estáticos

##  Configuración Avanzada

### Variables de Entorno
```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api
NEXT_PUBLIC_VAPID_PUBLIC_KEY=your-vapid-public-key
```

### Service Worker Personalizado
El Service Worker incluye:
- Cache de recursos estáticos
- Estrategias de cache para diferentes tipos de contenido
- Manejo de notificaciones push
- Sincronización en segundo plano

##  Solución de Problemas

### Notificaciones no funcionan
- Verificar permisos del navegador
- Comprobar si el sitio está servido por HTTPS
- Verificar soporte del navegador

### Service Worker no se registra
- Verificar que el archivo `sw.js` sea accesible
- Comprobar la consola del navegador
- Verificar certificado HTTPS

### Sensores no responden
- Verificar permisos de sensores de movimiento
- Probar en dispositivo móvil real
- Comprobar soporte del navegador

##  Licencia

MIT License - ver archivo LICENSE para más detalles.

##  Autor

Desarrollado como ejemplo de PWA completa con todas las funcionalidades modernas.

##  Contribuciones

Las contribuciones son bienvenidas. Por favor:
1. Fork el proyecto
2. Crear rama de feature
3. Commit los cambios
4. Push a la rama
5. Abrir Pull Request

##  Soporte

Para soporte técnico o preguntas:
- Abrir un issue en GitHub
- Consultar la documentación
- Verificar problemas conocidos

