# Bienvenido a Solar Terreno 👋

Una app móvil que puedas usar de principio a fin en una instalación fotovoltaica residencial.

## Como ejecutarla

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```


## M1 · Validación física pendiente

En cada teléfono, usa referencias verificadas y un apoyo sin desnivel por la cámara. Espera 5 segundos por posición y anota la lectura antes y después de girar 90° sobre el mismo plano. Comprueba ambos temas. Cada lectura debe cumplir |lectura − referencia| ≤ 2°.

| Modelo | 0° inicial / giro | 30° inicial / giro | 45° inicial / giro | Error máximo |
| --- | --- | --- | --- | --- |
| iPhone | — | — | — | — |
| Android | — | — | — | — |

## M2 · Preparación de equipos (en desarrollo)

- Ruta `/configuracion`: identificador de instalación/modelo y lista de verificaciones.
- No configura físicamente equipos, no persiste datos todavía y requiere revisión de seguridad.
- Detalles en [M2-COMMISSIONING.md](docs/M2-COMMISSIONING.md).

## M3 · Inicio y boceto de rieles L (PR de revisión)

### Cambios

- `/` es ahora el panel de acceso a las herramientas.
- `/inclinometro`: se trasladó aquí el sensor, sin iniciarlo en Home.
- `AngleDisplay`: protege eventos sin `accelerationIncludingGravity`, verifica disponibilidad/permisos y muestra el estado del sensor. Soluciona la causa más probable del error `Cannot read property 'x' of undefined`; hace falta reproducir y verificar en teléfonos.
- `/rieles`: formulario de longitud total, tramos unidos, paneles, orientación, número de patas L y retiro de extremos.
- `railLayout.ts`: cálculo geométrico puro y posiciones contadas **desde el extremo izquierdo hasta el centro del anclaje**.

### Alcance y límites

La pantalla de rieles solo calcula **puntos idealizados igualmente espaciados** de un conjunto continuo de rieles. No prescribe dónde perforar ni verifica que cada punto coincida con una viga, cumpla la capacidad del anclaje o respete las reglas del fabricante sobre uniones, luces, voladizos, dilatación térmica, cargas de viento y nieve.

Por ahora la orientación y número de paneles se registran, pero **no** influyen en la separación: faltan dimensiones de los módulos, disposición de sus zonas de sujeción, separación entre filas, tipo/modelo de riel y fijación, cargas y estructura del techo. Además, la entrada `tramos` supone segmentos iguales; no modela longitudes distintas.

Ejemplo ilustrativo: 14,1 m / 3 segmentos / 9 patas / 40 cm de retiro desde cada extremo. Separación uniforme `(14,1 - 2 × 0,4) / (9 - 1) = 1,6625 m`; segmentos 3/3/3. **No utilizar como plano de fijaciones**.

La elección de las posiciones estructurales y el número de soportes debe basarse en el proyecto y en los manuales aplicables. Como referencia de los factores a revisar, consulta el [manual de instalación Unirac SolarMount](https://unirac.com/wp-content/uploads/bsk-pdf-manager/2025/09/SM-Installation-Guide_-20250808_R.pdf). No extrapolar sus valores a otros sistemas.

### Pruebas de aceptación pendientes

1. `npx tsc --noEmit` y `npm run lint`.
2. Probar en Android e iOS: sin permisos, sin sensor, datos de gravedad faltantes y lectura normal.
3. Comprobar en Home los tres accesos rápidos y el regreso desde cada herramienta.
4. Validar entradas del calculador: longitudes/cantidades inválidas, cero patas, retiros negativos y longitudes razonables.
5. Contrastar salidas numéricas con cálculos independientes.
6. Verificar contraste/teclado/scroll en modo oscuro.
7. No usar el inclinómetro para certificación sin completar las pruebas físicas M1.

### Protocolo de commits

Un cambio lógico por commit; crear rama por milestone y Pull Request en borrador. No hacer merge ni liberar a usuarios sin revisión funcional y de seguridad.

## M3 hotfix · Permisos de inclinómetro y contraste

- **Sensor**: lectura iniciada mediante botón del usuario, en lugar de pedir permiso al montar la pantalla. Esto permite al navegador solicitar permiso tras una interacción y evita la solicitud sorpresa. Incluye estados de permiso denegado, no disponible, error y botón para abrir ajustes en móvil.
- **Ciclo de vida**: se elimina la suscripción al salir y se evita crearla tras desmontar el componente.
- **Modo oscuro**: `/rieles` y `/configuracion` utilizan colores de primer plano, fondo y bordes derivados del tema; botones de orientación son `Pressable` con estado accesible. Las advertencias mantienen contraste legible.
- Los datos de rieles siguen siendo **solo geometría**, sin aprobación estructural.

### Validación pendiente

1. Ejecutar `npx tsc --noEmit` y `npm run lint` y corregir cualquier error.
2. Probar inclinómetro en dispositivo físico, incluyendo permiso inicialmente denegado y permiso autorizado.
3. Si no aparece diálogo de permiso, comprobar versión de Expo Go/build, ajustes del sistema y navegador; no asumir que la falta de diálogo significa un bug de UI.
4. Probar los formularios en modo oscuro y claro, Android e iOS, con teclado y texto grande.
5. Confirmar visualmente contraste de campos, chips de posiciones, botones vertical/horizontal y advertencias.
