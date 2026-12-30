## Purpose

Permite a un usuario `ADMIN` consultar, filtrar y ordenar el registro de auditorías y previsualizar el reporte completo de una auditoría.

## Requirements

### Requirement: Tabla de reporte de auditorías
El sistema SHALL mostrar una tabla con las auditorías y sus columnas Empresa, Tipo de auditoría, Auditor, Estado, Fecha de creación y Fecha de finalización.

#### Scenario: Carga del reporte
- **WHEN** el ADMIN accede a `/audit-report`
- **THEN** el sistema muestra las auditorías con empresa, tipo, auditores asignados sin duplicados, estado traducido y fechas de creación y finalización

### Requirement: Filtrar y ordenar auditorías
El sistema SHALL permitir filtrar la tabla por estado, empresa, tipo o auditor y SHALL permitir ordenar por las columnas disponibles.

#### Scenario: Filtrar por texto
- **WHEN** el ADMIN escribe un texto en el filtro
- **THEN** el sistema muestra las auditorías cuyo estado, empresa, tipo o nombre de auditor contiene el texto sin distinguir mayúsculas

#### Scenario: Ordenar por columna
- **WHEN** el ADMIN selecciona el encabezado de una columna ordenable
- **THEN** el sistema ordena las filas por esa columna

### Requirement: Previsualizar reporte completo
El sistema SHALL permitir previsualizar el reporte completo de una auditoría con ítems en modo solo lectura.

#### Scenario: Abrir reporte completo
- **WHEN** el ADMIN elige Ver reporte completo en una auditoría con ítems
- **THEN** el sistema carga los reportes de todos los ítems de la auditoría y los muestra juntos en un diálogo de solo lectura

#### Scenario: Sin reportes guardados
- **WHEN** la auditoría no tiene reportes de ítems guardados
- **THEN** el sistema abre el diálogo de previsualización sin contenido

#### Scenario: Error al cargar reportes
- **WHEN** falla la carga de los reportes de la auditoría
- **THEN** el sistema no abre el diálogo y restablece el estado para reintentar
