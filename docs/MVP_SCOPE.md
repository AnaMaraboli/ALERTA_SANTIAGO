# Alcance del MVP 0.1

## Usuario y cobertura
- Usuario principal: peatones.
- Cobertura objetivo: Santiago y Región Metropolitana.
- Interfaz inicial: web móvil instalable (PWA).

## Funciones implementadas
- Mapa Leaflet con cartografía OpenStreetMap.
- Solicitud de geolocalización mediante acción explícita del usuario.
- Seguimiento de ubicación mientras la página está activa.
- Geocercas ficticias para probar proximidad e ingreso.
- Preferencias de distancia y tipos de alerta.
- Aviso visible sobre la naturaleza demostrativa de los perímetros.

## No implementado
- Datos delictuales reales.
- Clasificación estadística de riesgo.
- Recomendación de rutas seguras.
- Alertas garantizadas en segundo plano.
- Servicio backend o base de datos.

## Principios de seguridad y datos
1. No atribuir peligrosidad a un barrio sin evidencia verificable y metodología publicada.
2. Mostrar fuente, fecha, período, cobertura y limitaciones de cada dato.
3. Diferenciar denuncias, victimización, incidentes reportados y datos modelados.
4. No presentar ausencia de reportes como ausencia de delito.
5. No almacenar ni transmitir ubicación personal en esta versión.
6. No prometer protección ni sustituir servicios de emergencia.

## Criterio para pasar a datos reales
Cada conjunto de datos debe contar con fuente identificable, licencia/condiciones de reutilización, fecha de actualización, granularidad espacial y temporal, definiciones comparables y evaluación de sesgos de denuncia.
