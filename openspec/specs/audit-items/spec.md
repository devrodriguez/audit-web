## Purpose

Permite a un usuario `ADMIN` consultar y crear ítems reutilizables en las auditorías, clasificados por tipo de auditoría.

## Requirements

### Requirement: Listar ítems de auditoría
El sistema SHALL mostrar los ítems de auditoría ordenados por nombre ascendente con su tipo y nombre.

#### Scenario: Listado ordenado
- **WHEN** el ADMIN accede a `/audit-items`
- **THEN** el sistema muestra los ítems ordenados por nombre ascendente con su tipo y nombre

### Requirement: Crear ítem de auditoría
El sistema SHALL permitir crear un ítem de auditoría con tipo, nombre y descripción, y SHALL rechazar nombres duplicados.

#### Scenario: Creación válida
- **WHEN** el ADMIN completa tipo de auditoría, nombre y descripción y guarda
- **THEN** el sistema persiste el ítem, muestra el aviso "Ítem creado" y reinicia el formulario

#### Scenario: Campos obligatorios
- **WHEN** falta tipo de auditoría, nombre o descripción
- **THEN** el sistema no permite guardar el ítem

#### Scenario: Descripción limitada
- **WHEN** el ADMIN escribe la descripción del ítem
- **THEN** el sistema limita la descripción a 240 caracteres y muestra el contador

#### Scenario: Nombre duplicado
- **WHEN** el ADMIN intenta crear un ítem con un nombre ya existente
- **THEN** el sistema muestra el aviso "El ítem ya existe" y no crea el ítem
