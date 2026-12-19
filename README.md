# ALERTA SANTIAGO

Aplicación preventiva para peatones en Santiago de Chile.

## Estado
MVP inicial: interfaz web instalable, mapa, geolocalización en primer plano y geocercas de demostración.

**Importante:** las zonas incluidas inicialmente son completamente ficticias y sirven solo para probar el funcionamiento. No representan estadísticas ni niveles reales de criminalidad. No utilizar esta versión para decidir rutas ni evaluar la seguridad de un sector.

## Ejecutar localmente
Desde la carpeta del repositorio, inicia un servidor HTTP local (por ejemplo, la extensión Live Server de VS Code) y abre `frontend/index.html`. La geolocalización requiere HTTPS o localhost.

## Alcance y limitaciones
- El GPS se consulta mientras la aplicación permanece abierta y el navegador permite la ubicación.
- Esta versión no garantiza seguimiento ni alertas con la pantalla apagada o la aplicación en segundo plano.
- Los datos reales se incorporarán únicamente después de identificar fuentes, cobertura geográfica, fechas, metodología y restricciones de uso.
- El mapa utiliza OpenStreetMap mediante Leaflet. Respeta la atribución y las políticas de uso de los servidores de mapas.

## Próximas etapas
1. Validar interfaz y geolocalización.
2. Diseñar un modelo reproducible de riesgo territorial con datos públicos.
3. Incorporar datos reales y trazabilidad de fuentes.
4. Evaluar aplicación Android nativa/híbrida para alertas en segundo plano.
