# Plan de implementación para la aplicación de portero virtual QR

## Objetivo
Construir una aplicación web responsiva en Angular 20 que permita a los visitantes escanear un código QR y acceder a un portero virtual con botones para llamar a departamentos específicos.

## Alcance inicial
- **Interfaz web**: panel con 4 pisos y 4 departamentos por piso (A-D), optimizado para móviles.
- **Configuración dinámica**: los números telefónicos estarán definidos en un backend ligero y se obtendrán mediante un token asociado al QR.
- **Acción de llamada**: en móviles, abrir el marcador mediante enlaces `tel:`.
- **Seguridad**: uso de tokens de un solo uso o con expiración para evitar llamadas no autorizadas.

## Arquitectura propuesta
1. **Frontend Angular 20**
   - SPA servida desde un CDN o hosting estático.
   - `IntercomModule` con componentes reutilizables (`floor-selector`, `apartment-button`).
   - `ConfigService` para obtener la configuración de pisos y números desde la API.
   - Manejo de estado ligero con `signal`s o `RxJS` según necesidad.

2. **Backend (Node + NestJS o Firebase Functions)**
   - Endpoint `GET /config/:token` que devuelve la matriz de departamentos y sus números.
   - Validación de token (expiración, límite de usos, desactivación manual).
   - Registro de eventos de llamada opcional (`POST /events`).

3. **Base de datos**
   - Tabla/colección `intercom_configs` con estructura:
     ```json
     {
       "token": "abc123",
       "expiresAt": "2024-12-31T23:59:59Z",
       "floors": [
         {
           "number": 1,
           "units": {
             "A": "+541112345678",
             "B": "+541112345679",
             "C": "+541112345680",
             "D": "+541112345681"
           }
         }
       ]
     }
     ```

## Flujo del usuario
1. Visita escanea el QR -> abre URL `https://app.timbre.com/?token=abc123`.
2. `AppComponent` lee el parámetro `token` y solicita la configuración al backend.
3. Se renderiza el panel con pisos/departamentos disponibles.
4. Al presionar un botón, se ejecuta `window.location.href = 'tel:' + numero`.
5. Se puede registrar el evento en backend para auditoría.

## Roadmap sugerido
1. **Fase 1 - MVP**
   - Generar proyecto Angular 20 con lazy loading para módulo del intercom.
   - Implementar layout móvil con CSS Grid/Flex.
   - Integrar servicio que consuma configuración mock (archivo JSON local).
   - Añadir lógica `tel:` para botones.

2. **Fase 2 - Backend básico**
   - Desplegar API simple (NestJS/Firebase) con endpoint de configuración.
   - Migrar frontend a consumir la API real.
   - Implementar verificación de token y expiración.

3. **Fase 3 - Seguridad y monitoreo**
   - Tokens con firma (JWT) o tabla de sesiones.
   - Registro de eventos, panel admin para actualizar números.
   - Opcional: autenticación para residentes y notificaciones push/SMS.

## Próximos pasos inmediatos
- Generar el repositorio Angular (`ng new timbre-app`).
- Configurar soporte para entornos (`environment.ts`) con URL de API.
- Crear componentes base (`intercom-panel`, `floor-column`, `unit-button`).
- Preparar pruebas unitarias para el `ConfigService` y para componentes de UI.

