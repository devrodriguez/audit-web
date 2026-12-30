## Purpose

Permite a un auditor consultar las auditorías donde tiene ítems asignados, editar el reporte de cada ítem y gestionar archivos adjuntos.

## Requirements

### Requirement: Listar auditorías asignadas
El sistema SHALL mostrar al usuario solo las auditorías que contienen al menos un ítem asignado a su email y SHALL mostrar solo los ítems asignados a ese email.

#### Scenario: Filtrado por email del usuario
- **WHEN** el usuario accede a `/auditor-experience`
- **THEN** el sistema muestra las auditorías con al menos un ítem cuyo auditor tiene su email y muestra solo esos ítems

#### Scenario: Tarjeta de auditoría
- **WHEN** se lista una auditoría asignada
- **THEN** la tarjeta muestra empresa, fecha de creación y estado, y permite ver la auditoría

### Requirement: Ver detalle de auditoría asignada
El sistema SHALL permitir abrir una auditoría asignada y volver al listado.

#### Scenario: Abrir y cerrar detalle
- **WHEN** el usuario elige Ver auditoría y luego Cerrar
- **THEN** el sistema muestra el detalle de la auditoría con sus ítems y luego vuelve al listado

### Requirement: Editar reporte por ítem
El sistema SHALL permitir editar y guardar el reporte de cada ítem asignado mediante un editor de contenido enriquecido.

#### Scenario: Guardar reporte nuevo
- **WHEN** el usuario edita un ítem sin reporte previo y guarda
- **THEN** el sistema crea un reporte asociado a la auditoría y al ítem con fecha de creación y muestra el aviso "Reporte guardado"

#### Scenario: Actualizar reporte existente
- **WHEN** el usuario edita un ítem con reporte previo y guarda
- **THEN** el sistema actualiza el contenido del reporte y su fecha de actualización, y muestra el aviso "Reporte guardado"

#### Scenario: Error al guardar reporte
- **WHEN** falla la persistencia del reporte
- **THEN** el sistema muestra el aviso "No se pudo guardar el reporte"

### Requirement: Adjuntar archivos a un ítem
El sistema SHALL permitir adjuntar archivos a un ítem asignado, con límite de 10 MB y sin nombres duplicados en el mismo ítem.

#### Scenario: Adjuntar archivo válido
- **WHEN** el usuario adjunta un archivo de hasta 10 MB con un nombre no existente en el ítem
- **THEN** el sistema lo sube a almacenamiento, agrega el archivo al ítem, persiste la auditoría y muestra el aviso "Archivo adjuntado"

#### Scenario: Archivo demasiado grande
- **WHEN** el usuario adjunta un archivo mayor a 10 MB
- **THEN** el sistema muestra el aviso "El tamaño del archivo no debe ser mayor a 10 MB" y no lo adjunta

#### Scenario: Archivo duplicado
- **WHEN** el usuario adjunta un archivo con el nombre de otro ya adjunto en el mismo ítem
- **THEN** el sistema muestra el aviso "El archivo ya está adjunto en este ítem de auditoría" y no lo adjunta

#### Scenario: Error al adjuntar
- **WHEN** falla la subida o la persistencia del archivo
- **THEN** el sistema muestra el aviso "No se pudo adjuntar el archivo"

### Requirement: Eliminar archivos de un ítem
El sistema SHALL permitir eliminar archivos adjuntos de un ítem asignado.

#### Scenario: Eliminar archivo
- **WHEN** el usuario elimina un archivo adjunto de un ítem
- **THEN** el sistema borra el archivo del almacenamiento, lo quita del ítem, persiste la auditoría y muestra el aviso "Archivo eliminado"

#### Scenario: Error al eliminar
- **WHEN** falla la eliminación del archivo
- **THEN** el sistema muestra el aviso "No se pudo eliminar el archivo"
