## Purpose

Permite a un usuario `ADMIN` crear, consultar, editar y completar auditorías, asignando auditores a cada ítem y manteniendo trazabilidad de las reasignaciones.

## Requirements

### Requirement: Crear auditoría mediante flujo por pasos
El sistema SHALL permitir crear una auditoría mediante un flujo de pasos con empresa, tipo de auditoría, ítems a auditar y confirmación.

#### Scenario: Creación válida
- **WHEN** el ADMIN selecciona una empresa, un tipo de auditoría con ítems y confirma la creación
- **THEN** el sistema crea la auditoría con estado `pending`, registra `createdAt`, muestra el aviso "Auditoría creada" y reinicia el flujo

#### Scenario: Empresa obligatoria
- **WHEN** el ADMIN intenta crear una auditoría sin seleccionar una empresa de la lista
- **THEN** el sistema muestra el aviso "La empresa es obligatoria" y no crea la auditoría

#### Scenario: Tipo de auditoría obligatorio
- **WHEN** el ADMIN intenta crear una auditoría sin seleccionar un tipo de auditoría
- **THEN** el sistema muestra el aviso "El tipo de auditoría es obligatorio" y no crea la auditoría

#### Scenario: Al menos un ítem
- **WHEN** el ADMIN intenta crear una auditoría sin ítems cargados
- **THEN** el sistema muestra el aviso "La auditoría debe tener al menos un ítem" y no crea la auditoría

#### Scenario: Auditoría pendiente duplicada
- **WHEN** el ADMIN intenta crear una auditoría para una empresa que ya tiene una auditoría en estado `pending`
- **THEN** el sistema muestra el aviso "Ya existe una auditoría pendiente de la empresa <nombre>" y no crea la auditoría

#### Scenario: Error al crear
- **WHEN** falla la persistencia de la auditoría
- **THEN** el sistema muestra el aviso "No se pudo crear la auditoría" y permite reintentar

#### Scenario: Carga de ítems por tipo
- **WHEN** el ADMIN selecciona un tipo de auditoría
- **THEN** el sistema carga los ítems asociados a ese tipo como ítems a auditar

#### Scenario: Asignación de auditor durante la creación
- **WHEN** el ADMIN asigna un auditor a un ítem durante la creación
- **THEN** el sistema registra el auditor en el ítem candidato sin solicitar motivo de cambio

### Requirement: Listar auditorías
El sistema SHALL mostrar la lista de auditorías con empresa, tipo, fecha de creación y estado, y SHALL deshabilitar las acciones de edición y completado en auditorías completadas.

#### Scenario: Listado de auditorías
- **WHEN** el ADMIN accede a `/audit`
- **THEN** el sistema muestra las auditorías con empresa, tipo, fecha de creación y estado traducido

#### Scenario: Auditoría completada sin acciones
- **WHEN** una auditoría está en estado `completed`
- **THEN** el sistema deshabilita el menú de acciones de esa auditoría

### Requirement: Consultar detalle de auditorías
El sistema SHALL permitir a un ADMIN consultar el detalle de cada auditoría con sus ítems y auditores asignados.

#### Scenario: Detalle expandible
- **WHEN** el ADMIN accede a `/audits` y expande una auditoría con ítems
- **THEN** el sistema muestra los ítems de la auditoría y el auditor asignado a cada uno en modo solo lectura

### Requirement: Editar auditoría pendiente
El sistema SHALL permitir editar una auditoría en estado `pending` y SHALL impedir la edición de auditorías completadas.

#### Scenario: Abrir edición
- **WHEN** el ADMIN elige Editar en una auditoría pendiente
- **THEN** el sistema muestra el detalle editable de la auditoría con sus ítems

#### Scenario: Auditoría completada no editable
- **WHEN** se intenta editar una auditoría en estado `completed`
- **THEN** el sistema no aplica cambios sobre la auditoría

#### Scenario: Cerrar edición
- **WHEN** el ADMIN elige Cerrar durante la edición
- **THEN** el sistema vuelve a la lista de auditorías

### Requirement: Agregar ítems no incluidos
El sistema SHALL mostrar los ítems del mismo tipo que no pertenecen a la auditoría y SHALL permitir agregarlos sin duplicados.

#### Scenario: Agregar ítem disponible
- **WHEN** el ADMIN agrega un ítem no incluido a una auditoría pendiente
- **THEN** el sistema lo incorpora a la auditoría, lo quita de la lista de no incluidos y muestra el aviso "Ítem agregado"

#### Scenario: Ítem duplicado
- **WHEN** el ADMIN intenta agregar un ítem que ya pertenece a la auditoría
- **THEN** el sistema muestra el error "El ítem ya existe" y no lo agrega

### Requirement: Reasignar auditor con motivo y trazabilidad
El sistema SHALL exigir un motivo de al menos 3 caracteres al cambiar el auditor de un ítem en una auditoría existente y SHALL registrar la reasignación en el historial de la auditoría.

#### Scenario: Reasignación válida
- **WHEN** el ADMIN cambia el auditor de un ítem e ingresa un motivo de al menos 3 caracteres
- **THEN** el sistema actualiza la foto actual del auditor en el ítem, agrega una entrada al historial con auditor anterior, auditor nuevo, ítem, auditoría, email de quien cambia, fecha y motivo, y muestra el aviso "Auditor actualizado"

#### Scenario: Motivo cancelado o inválido
- **WHEN** el ADMIN cancela el diálogo de motivo o ingresa un motivo vacío o menor a 3 caracteres
- **THEN** el sistema revierte la selección al auditor anterior y no modifica la auditoría

#### Scenario: El maestro de auditores no cambia
- **WHEN** el ADMIN reasigna el auditor de un ítem
- **THEN** el sistema conserva intacto el documento maestro del auditor y solo cambia la referencia embebida en la auditoría

#### Scenario: Error al reasignar
- **WHEN** falla la persistencia de la reasignación
- **THEN** el sistema revierte la foto actual del auditor, descarta la entrada del historial y muestra el aviso "No se pudo actualizar el auditor"

### Requirement: Completar auditoría
El sistema SHALL permitir completar una auditoría solo cuando todos sus ítems tienen un auditor asignado.

#### Scenario: Completar auditoría válida
- **WHEN** el ADMIN confirma completar una auditoría con todos los ítems asignados
- **THEN** el sistema cambia el estado a `completed`, registra `completedAt`, persiste la auditoría y muestra el aviso "Auditoría completada"

#### Scenario: Ítems sin auditor
- **WHEN** el ADMIN intenta completar una auditoría con al menos un ítem sin auditor
- **THEN** el sistema muestra el aviso "Todos los ítems deben tener un auditor asignado" y no completa la auditoría

#### Scenario: Confirmación cancelada
- **WHEN** el ADMIN cancela la confirmación de completar la auditoría
- **THEN** el sistema no modifica la auditoría

#### Scenario: Error al completar
- **WHEN** falla la persistencia al completar la auditoría
- **THEN** el sistema muestra el aviso "No se pudo completar la auditoría"
