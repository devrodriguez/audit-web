## Purpose

Permite a los usuarios autenticarse con email y contraseña, protege las rutas según autenticación y rol, y filtra las opciones de navegación disponibles para cada rol.

## Requirements

### Requirement: Inicio de sesión con email y contraseña
El sistema SHALL permitir iniciar sesión con email y contraseña válidos y SHALL redirigir al dashboard al completar el inicio de sesión.

#### Scenario: Inicio de sesión exitoso
- **WHEN** el usuario ingresa email y contraseña válidos y envía el formulario
- **THEN** el sistema inicia sesión con persistencia de sesión del navegador y redirige a `/dashboard`

#### Scenario: Credenciales inválidas
- **WHEN** el usuario envía credenciales rechazadas por el servicio de autenticación
- **THEN** el sistema muestra el aviso "Correo electrónico o contraseña incorrectos" y permanece en `/login`

#### Scenario: Formulario inválido
- **WHEN** el email o la contraseña no cumplen las validaciones del formulario
- **THEN** el sistema no intenta iniciar sesión

### Requirement: Protección de rutas por autenticación
El sistema SHALL redirigir a `/login` cuando un usuario sin sesión intenta acceder a una ruta protegida.

#### Scenario: Usuario sin sesión
- **WHEN** un usuario no autenticado navega a una ruta protegida
- **THEN** el sistema lo redirige a `/login`

### Requirement: Autorización de rutas por rol
El sistema SHALL restringir cada ruta protegida a los roles declarados en su configuración y SHALL redirigir a `/dashboard` cuando el rol del usuario no está permitido.

#### Scenario: Acceso permitido por rol
- **WHEN** un usuario autenticado con rol `ADMIN` navega a `/auditor`
- **THEN** el sistema permite el acceso

#### Scenario: Acceso denegado por rol
- **WHEN** un usuario autenticado con rol `AUDITOR` navega a una ruta exclusiva de `ADMIN`
- **THEN** el sistema lo redirige a `/dashboard`

#### Scenario: Dashboard disponible para ambos roles
- **WHEN** un usuario autenticado con rol `ADMIN` o `AUDITOR` navega a `/dashboard`
- **THEN** el sistema permite el acceso

### Requirement: Navegación filtrada por rol
El sistema SHALL mostrar en la barra de navegación solo las opciones permitidas para el rol del usuario.

#### Scenario: Opciones de ADMIN
- **WHEN** un usuario con rol `ADMIN` inicia sesión
- **THEN** la barra de navegación muestra Auditoría, Auditorías, Auditores, Mis auditorías, Ítems y Reporte

#### Scenario: Opciones de AUDITOR
- **WHEN** un usuario con rol `AUDITOR` inicia sesión
- **THEN** la barra de navegación muestra solo Mis auditorías

### Requirement: Cierre de sesión
El sistema SHALL permitir cerrar la sesión y SHALL redirigir a `/login` al finalizar.

#### Scenario: Cerrar sesión
- **WHEN** el usuario autenticado elige cerrar sesión
- **THEN** el sistema cierra la sesión y redirige a `/login`
