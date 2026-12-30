## Purpose

Muestra a `ADMIN` y `AUDITOR` un resumen del estado de las auditorías con indicadores de pendientes y completadas recientes.

## Requirements

### Requirement: Indicadores de auditorías
El sistema SHALL mostrar la cantidad de auditorías en estado `pending` y la cantidad de auditorías `completed` finalizadas en los últimos 30 días.

#### Scenario: Conteo de pendientes
- **WHEN** el dashboard carga las auditorías
- **THEN** el sistema cuenta como pendientes las auditorías con estado `pending` sin distinguir mayúsculas y muestra el total

#### Scenario: Conteo de completadas recientes
- **WHEN** el dashboard carga las auditorías
- **THEN** el sistema cuenta como completadas recientes las auditorías con estado `completed` cuyo `completedAt` está dentro de los últimos 30 días y muestra el total

#### Scenario: Gráfico de estado
- **WHEN** el dashboard calcula los indicadores
- **THEN** el gráfico de dona muestra los valores de pendientes y completadas de los últimos 30 días

### Requirement: Lista de auditorías pendientes
El sistema SHALL mostrar las auditorías pendientes ordenadas por fecha de creación descendente.

#### Scenario: Pendientes ordenadas
- **WHEN** existen varias auditorías pendientes
- **THEN** el sistema las muestra de la más reciente a la más antigua según `createdAt`
