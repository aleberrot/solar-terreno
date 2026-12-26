# SolarTerreno — M2: preparación de puesta en marcha

## Qué entregamos en este incremento
Pantalla local de identificación y checklist previo a configurar equipos.
No envía comandos, no usa credenciales, no promete configurar un inversor.
Los datos **no se guardan** al cerrar la pantalla.

## Qué debe revisar el usuario
- [ ] Abrir la app y entrar a **Preparar configuración de equipos**.
- [ ] Comprobar que el estado inicial sea *Ficha incompleta*.
- [ ] Completar instalación y modelo exacto.
- [ ] Marcar y desmarcar las cuatro verificaciones.
- [ ] Confirmar el estado *Ficha lista para revisión* únicamente con todo completo.
- [ ] Revisar colores, contraste, teclado y navegación en Android e iOS.
- [ ] Ejecutar `npx tsc --noEmit` y `npm run lint`.

## Por qué importa
Una automatización segura requiere conocer fabricante, modelo, firmware,
permiso del responsable, país/normativa, parámetros autorizados y método
de conexión antes de escribir nada. Un checklist es un paso preparatorio, **no
un control de seguridad suficiente**.

## Ruta de producto (hipótesis por validar)
1. **M1:** inclinómetro: completar pruebas físicas en dispositivos, referencias
   a 0° / 30° / 45°, dos orientaciones, tolerancia objetivo ±2°. No usar como
   instrumento de certificación mientras no esté validado.
2. **M2:** ficha de instalación, equipos, checklist, almacenamiento local y
   exportación de informe. Este PR es solo la primera pantalla de M2.
3. **M3:** biblioteca versionada de procedimientos por fabricante/modelo,
   pasos guiados, verificación y evidencia de puesta en marcha.
4. **M4:** adaptador de lectura *read-only* para equipos autorizados y
   compatibles, con registros de errores y auditoría.
5. **M5:** configuración asistida y luego automatizada **solo** con interfaces
   oficialmente documentadas, permisos explícitos, validaciones, respaldo de
   configuración, confirmación humana, límites de parámetros y pruebas en
   banco. Nunca escribir ajustes de red/protecciones sin autorización técnica.

## Investigación de integraciones
- Huawei FusionSolar SmartPVMS ofrece **Northbound APIs** administradas por
  cuentas autorizadas para datos de plantas y equipos. La existencia de una API
  de consulta **no demuestra** que permita puesta en marcha o escribir ajustes
  del inversor. Documentación oficial del fabricante:
  https://info.support.huawei.com/Energy/info/en_US/solar/docView/EDOC1100612098
- Revisar interfaces de configuración locales y permisos específicos por modelo
  con documentación oficial vigente. No depender de ingeniería inversa o
  credenciales compartidas de una empresa.
- Cualquier piloto empresarial requiere autorización expresa sobre datos,
  equipos, pruebas y propiedad intelectual.

## Hipótesis de comercialización
Usuario inicial: técnico o equipo de instalación fotovoltaica residencial.
Problema: pasos repetitivos, errores documentales y dificultad de registrar
parámetros y evidencia. Propuesta inicial: ficha/checklist/informe repetible
y offline. Valor a validar: minutos ahorrados por instalación y reducción
de omisiones, medidos en 5–10 instalaciones con permiso.

## Criterios antes de cobrar
- Flujo offline funcional con almacenamiento y exportación.
- Datos verificables, procedimientos revisados por técnico competente.
- Pruebas en Android/iOS y condiciones de campo.
- Política de privacidad, respaldo y manejo de información del cliente.
- Un piloto con técnicos reales y disposición a pagar comprobada.
