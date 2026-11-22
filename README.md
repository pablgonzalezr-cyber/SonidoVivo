
# Sonido Vivo — Tienda de Instrumentos Musicales

Proyecto semestral de la asignatura **Desarrollo Full Stack II (DSY1104)** de Duoc UC.

- **Contexto:** Forma B — Tienda Sonido Vivo
- **Etapa:** Evaluación Parcial 3 (EP3)
- **Integrantes:** Pablo González y Gabriel Chodil
- **Arquitectura:** Aplicación Full Stack con React, Spring Boot y MariaDB

## 1. Descripción del proyecto

Sonido Vivo es una aplicación web para una tienda de instrumentos musicales y equipos de sonido.

Permite consultar productos, gestionar cuentas, administrar inventario, realizar pedidos y consultar reportes.

El sistema utiliza un frontend desarrollado con React que consume una API REST de Spring Boot. La información de usuarios, productos, pedidos y movimientos de inventario se almacena en MariaDB.

El proyecto continúa el frontend desarrollado durante EP2, incorporando persistencia real, autenticación JWT, autorización por roles e integración frontend–backend.

## 2. Tecnologías utilizadas

### Frontend

- React 19
- Vite 8
- JavaScript
- HTML5 y CSS3
- Bootstrap 5
- React Router 7
- Leaflet y OpenStreetMap
- Vitest
- React Testing Library
- localStorage para el carrito y la persistencia local de sesión

### Backend

- Java 21
- Spring Boot 4.1.2
- Spring Web MVC
- Spring Data JPA
- Spring Security
- JWT
- BCrypt para contraseñas
- Jakarta Validation
- Swagger/OpenAPI
- Maven
- JUnit 5
- Mockito
- MockMvc
- JaCoCo

### Base de datos

- MariaDB mediante XAMPP
- Conector JDBC de MariaDB
- Hibernate/JPA

### Herramientas

- Visual Studio Code
- Git y GitHub
- XAMPP
- Navegador web moderno

## 3. Arquitectura

La aplicación utiliza una arquitectura cliente-servidor.

```text
Navegador web
     |
     v
Frontend React + Vite
Puerto 5173
     |
     | API REST / JSON / JWT
     v
Backend Spring Boot
Puerto 8080
     |
     | Spring Data JPA / Hibernate
     v
MariaDB
Puerto configurado localmente
```

React se encarga de la interfaz y de enviar solicitudes HTTP.

Spring Boot recibe las solicitudes, valida los datos, comprueba permisos, ejecuta la lógica de negocio y accede a MariaDB mediante JPA.

La base de datos conserva la información de usuarios, productos, pedidos, detalles de compra y movimientos de inventario.

## 4. Funcionalidades principales

### Catálogo de productos

- Listado de instrumentos y equipos musicales.
- Detalles de productos.
- Búsqueda por nombre, marca o modelo.
- Filtros por categoría.
- Filtros por precio mínimo y máximo.
- Filtro por disponibilidad.
- Ordenamiento de resultados.
- Visualización de precios y existencias actualizados.

### Autenticación y usuarios

- Registro de cuentas CLIENTE.
- Inicio y cierre de sesión mediante JWT.
- Contraseñas protegidas con BCrypt.
- Recuperación de sesión al recargar la página.
- Tratamiento de sesiones expiradas o inválidas.
- Protección de rutas frontend y endpoints backend.
- Gestión administrativa de cuentas.
- Asignación de roles.
- Activación y desactivación de usuarios.

### Administración de productos

- Crear productos.
- Consultar productos.
- Modificar información.
- Eliminar productos.
- Administrar precios y stock.

### Inventario

- Actualización de existencias.
- Alertas de stock bajo.
- Identificación de productos agotados.
- Resumen general del inventario.
- Historial de movimientos de stock.
- Registro de ajustes manuales y movimientos por ventas.

### Carrito y pedidos

- Agregar y eliminar productos del carrito.
- Carrito separado por usuario.
- Conservación temporal del carrito en localStorage.
- Sincronización de precios y disponibilidad con el backend.
- Creación de pedidos en MariaDB.
- Despacho a domicilio o retiro en tienda.
- Validación de stock y precio al confirmar una compra.
- Descuento transaccional de inventario.
- Historial de pedidos del cliente.
- Gestión administrativa de estados de pedidos.

### Reportes

- Cantidad de pedidos registrados.
- Montos totales de pedidos.
- Unidades compradas.
- Ticket promedio.
- Pedidos por estado.
- Pedidos por método de entrega.
- Filtros por fecha.

Los montos corresponden a pedidos registrados. No representan pagos bancarios verificados.

### Otras secciones

- Página de inicio.
- Página de contacto demostrativa.
- Mapa de ubicaciones referenciales.

El formulario de contacto no envía correos ni guarda consultas en MariaDB.

Las ubicaciones del mapa son referenciales y no deben interpretarse como sucursales comerciales confirmadas.

## 5. Roles y permisos

| Funcionalidad | ADMIN | VENDEDOR | CLIENTE |
| --- | --- | --- | --- |
| Consultar catálogo | Sí | Sí | Sí |
| Crear y editar productos completos | Sí | No | No |
| Eliminar productos | Sí | No | No |
| Actualizar stock | Sí | Sí | No |
| Consultar inventario e historial | Sí | Sí | No |
| Gestionar usuarios | Sí | No | No |
| Crear pedidos | No | No | Sí |
| Consultar pedidos propios | No | No | Sí |
| Gestionar estados de pedidos | Sí | Sí | No |
| Consultar reportes administrativos | Sí | No | No |

Las restricciones existen en React y también se aplican en Spring Security.

El backend valida el JWT y consulta los permisos del usuario registrado en MariaDB.

## 6. Requisitos de instalación

Para ejecutar el proyecto localmente se necesita:

- JDK 21 o compatible con la compilación Java 21.
- Maven.
- Node.js compatible con Vite 8; se recomienda Node.js 22 actualizado o superior.
- npm.
- XAMPP con MariaDB.
- Git, si se clonará el repositorio.
- Conexión a internet para la instalación inicial de dependencias.

Comprobar herramientas desde una terminal:

```cmd
java -version
mvn -version
node -v
npm -v
git --version
```

El proyecto está preparado para ejecutarse localmente en Windows. Los comandos de configuración que siguen están escritos para CMD.

## 7. Obtener el proyecto

Clonar el repositorio público de GitHub desde su dirección oficial, o descargar el código fuente desde GitHub.

Una vez descargado, abrir la carpeta principal `SonidoVivo` en Visual Studio Code.

La estructura principal es:

```text
SonidoVivo/
├── backend/
│   ├── pom.xml
│   └── src/
│       ├── main/
│       │   ├── java/
│       │   └── resources/
│       └── test/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── tests/
│   │   └── utils/
│   ├── package.json
│   └── vite.config.js
├── documentacion/
└── README.md
```

El backend y el frontend se ejecutan en terminales distintas.

## 8. Preparar MariaDB con XAMPP

1. Abrir XAMPP Control Panel.
2. Iniciar el módulo MySQL/MariaDB.
3. Comprobar el puerto de MariaDB.
4. Si se usará phpMyAdmin, iniciar Apache.
5. Abrir phpMyAdmin desde XAMPP.
6. Crear una base de datos llamada `sonido_vivo`.

También puede crearse mediante SQL:

```sql
CREATE DATABASE IF NOT EXISTS sonido_vivo
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;
```

El proyecto utiliza la configuración de conexión:

```text
Base de datos: sonido_vivo
Servidor: localhost
Usuario por defecto: root
Puerto por defecto: 3306
```

El puerto puede cambiar según la instalación de XAMPP.

En el entorno utilizado para desarrollar Sonido Vivo se configuró MariaDB en el puerto **3307**.

Hibernate está configurado con `ddl-auto=update`, por lo que crea o actualiza las tablas necesarias al iniciar el backend.

El proyecto incorpora datos iniciales de productos, que se cargan cuando la tabla de productos está vacía.

No se debe borrar la base de datos existente para reiniciar la aplicación.

## 9. Configurar el backend

Abrir una terminal CMD en la carpeta principal y ejecutar:

```cmd
cd backend
```

### 9.1 Puerto de MariaDB

Si MariaDB utiliza el puerto 3307:

```cmd
set "DB_PORT=3307"
```

Si utiliza el puerto 3306:

```cmd
set "DB_PORT=3306"
```

### 9.2 Credenciales de base de datos

La aplicación utiliza estas variables opcionales:

```text
DB_USER
DB_PASSWORD
DB_PORT
```

Los valores predeterminados son:

```text
DB_USER=root
DB_PASSWORD=vacía
DB_PORT=3306
```

Si la instalación local tiene otras credenciales, configurarlas en CMD.

Por ejemplo:

```cmd
set "DB_USER=root"
```

La contraseña debe configurarse únicamente cuando el usuario de MariaDB tenga una asignada.

### 9.3 Clave JWT obligatoria

La aplicación requiere una variable llamada `JWT_SECRET`.

Debe contener una clave aleatoria codificada en Base64, de al menos 32 bytes.

En CMD se puede generar una clave de desarrollo mediante:

```cmd
for /f "delims=" %K in ('powershell -NoProfile -Command "$b=New-Object byte[] 32; $r=[System.Security.Cryptography.RandomNumberGenerator]::Create(); $r.GetBytes($b); $r.Dispose(); [Convert]::ToBase64String($b)"') do @set "JWT_SECRET=%K"
```

La clave queda configurada en la terminal actual.

No se deben subir claves JWT reales a GitHub.

Generar una clave diferente invalidará los JWT emitidos con la clave anterior. Los usuarios y sus contraseñas almacenados en MariaDB no se eliminan.

### 9.4 Crear el primer administrador

Si todavía no existe ningún administrador activo, se puede preparar una cuenta administrativa inicial mediante:

```cmd
set "ADMIN_BOOTSTRAP_EMAIL=admin@sonidovivo.cl"
set "ADMIN_BOOTSTRAP_PASSWORD=REEMPLAZAR_POR_CLAVE_PRIVADA"
```

Se debe reemplazar el segundo valor por una contraseña privada de entre 8 y 72 caracteres.

Al iniciar Spring Boot, el sistema creará automáticamente la cuenta ADMIN inicial si todavía no existe un administrador activo.

La contraseña se guarda utilizando BCrypt.

Si ya existe un administrador activo, no será necesario configurar nuevamente estas variables.

Las credenciales reales no deben incorporarse al repositorio, documentación pública, capturas ni video.

## 10. Iniciar el backend

Desde la misma terminal CMD donde se configuraron las variables:

```cmd
mvn spring-boot:run
```

Esperar a que Spring Boot termine de iniciar.

El servidor utilizará:

http://localhost:8080

Direcciones para comprobar el funcionamiento:

- Salud: http://localhost:8080/api/salud
- Catálogo: http://localhost:8080/api/productos
- Swagger: http://localhost:8080/swagger-ui.html

Si la conexión a MariaDB falla, revisar XAMPP, el puerto y las credenciales.

No cerrar esta terminal mientras se utiliza la aplicación.

## 11. Configurar e iniciar el frontend

Abrir una segunda terminal CMD en la carpeta principal.

Ejecutar:

```cmd
cd frontend
npm install
```

Para iniciar React:

```cmd
npm run dev
```

Abrir en el navegador:

http://localhost:5173

La dirección del backend se puede configurar mediante la variable `VITE_API_URL`.

Existe un archivo de referencia:

```text
frontend/.env.example
```

Su contenido esperado es:

```env
VITE_API_URL=http://localhost:8080
```

Si se necesita otra dirección, crear un archivo `.env.local` dentro de `frontend` con el valor correspondiente.

No incluir información secreta en variables `VITE_`, porque esas variables forman parte del código disponible para el navegador.

## 12. Preparar cuentas de prueba

Una vez iniciado el sistema:

1. Iniciar sesión con el primer ADMIN.
2. Entrar a Gestión de usuarios.
3. Crear una cuenta con rol VENDEDOR.
4. Crear una cuenta CLIENTE o utilizar el formulario público de Registro.

El registro público solo permite crear clientes.

Los administradores y vendedores se gestionan desde la API administrativa utilizando una cuenta ADMIN autorizada.

No existen contraseñas fijas de demostración incluidas en el proyecto.

## 13. API REST

El backend expone los siguientes grupos principales de endpoints.

### Salud

| Método | Ruta |
| --- | --- |
| GET | `/api/salud` |

### Autenticación

| Método | Ruta |
| --- | --- |
| POST | `/api/auth/registro` |
| POST | `/api/auth/login` |
| GET | `/api/auth/me` |

### Productos

| Método | Ruta |
| --- | --- |
| GET | `/api/productos` |
| GET | `/api/productos/categorias` |
| GET | `/api/productos/{codigo}` |
| POST | `/api/productos` |
| PUT | `/api/productos/{codigo}` |
| PUT | `/api/productos/{codigo}/stock` |
| DELETE | `/api/productos/{codigo}` |

La consulta de productos admite parámetros de búsqueda y filtrado, como texto, categoría, precios, disponibilidad y ordenamiento.

### Usuarios administrativos

| Método | Ruta |
| --- | --- |
| GET | `/api/admin/usuarios` |
| POST | `/api/admin/usuarios` |
| PUT | `/api/admin/usuarios/{id}` |
| PUT | `/api/admin/usuarios/{id}/estado` |

### Pedidos

| Método | Ruta |
| --- | --- |
| POST | `/api/pedidos` |
| GET | `/api/pedidos/mis` |
| GET | `/api/pedidos` |
| PUT | `/api/pedidos/{id}/estado` |

### Inventario

| Método | Ruta |
| --- | --- |
| GET | `/api/vendedor/inventario/resumen` |
| GET | `/api/vendedor/inventario/movimientos` |

La especificación completa de los endpoints, sus parámetros y los modelos de solicitud/respuesta está disponible en Swagger.

## 14. Autenticación y seguridad

La autenticación funciona mediante JWT.

El flujo es:

1. El usuario envía sus credenciales al backend.
2. Spring Boot verifica el correo y la contraseña.
3. La contraseña se compara mediante BCrypt.
4. El backend genera un JWT.
5. React conserva la sesión para permitir su recuperación después de recargar.
6. Las operaciones protegidas envían el token en la cabecera HTTP:

```http
Authorization: Bearer TOKEN_JWT
```

7. Spring Security valida la firma, expiración y permisos.
8. Si la sesión deja de ser válida, el frontend restringe el acceso a páginas protegidas.

Los permisos efectivos se verifican en el backend; ocultar botones en React no constituye una medida suficiente de seguridad.

Los JWT tienen una duración configurada de 60 minutos.

## 15. Flujo de compra

El proceso de compra es:

1. El CLIENTE inicia sesión.
2. Consulta el catálogo.
3. Agrega productos al carrito.
4. React consulta precios y existencias actuales.
5. El cliente selecciona despacho o retiro.
6. React envía la solicitud de pedido al backend.
7. Spring Boot valida usuario, cantidades, precios y stock.
8. El backend guarda el pedido y sus detalles en MariaDB.
9. El inventario se descuenta dentro de la transacción.
10. Se registra el movimiento correspondiente.
11. React muestra el número del pedido confirmado.
12. El cliente consulta el historial desde Mis pedidos.

Una operación rechazada no debe generar descuentos parciales de stock.

Los pedidos registrados no equivalen a pagos bancarios realizados.

No existe integración con una pasarela de pago real.

## 16. Pruebas automatizadas

### Frontend — Vitest

En la carpeta `frontend`:

```cmd
npm test
```

Para generar cobertura:

```cmd
npm run test:coverage
```

El informe HTML se genera en:

```text
frontend/coverage/index.html
```

Para comprobar la compilación:

```cmd
npm run build
```

Para ejecutar el análisis estático:

```cmd
npm run lint
```

Las pruebas cubren servicios, formularios, componentes, autenticación, carrito, productos, pedidos, inventario y reportes.

### Backend — JUnit, Mockito y MockMvc

En la carpeta `backend`:

```cmd
mvn clean test
```

Para ejecutar las pruebas y generar cobertura JaCoCo:

```cmd
mvn clean verify
```

El informe se genera en:

```text
backend/target/site/jacoco/index.html
```

Las pruebas incluyen reglas de autenticación, servicios de negocio, permisos, productos, pedidos, inventario y peticiones HTTP mediante MockMvc.

La cobertura obtenida debe interpretarse como una medida de código ejecutado por las pruebas, no como una garantía de ausencia de errores.

### Pruebas manuales de integración

También se han realizado comprobaciones con Swagger, React y MariaDB para verificar:

- Registro e inicio de sesión.
- Persistencia de sesión después de F5.
- Rechazo de operaciones sin JWT.
- Respuestas HTTP 401 y 403.
- Desactivación de usuarios y pérdida de acceso.
- CRUD administrativo de productos.
- Actualización de stock por VENDEDOR.
- Compras y descuento de stock.
- Historial y cambios de estado de pedidos.
- Reportes e historial de movimientos de inventario.

## 17. Problemas frecuentes

### El backend no inicia

Verificar:

- JDK compatible.
- Maven instalado.
- MariaDB iniciado.
- Base de datos `sonido_vivo` existente.
- Puerto `DB_PORT` correcto.
- Usuario y contraseña de MariaDB.
- Variable `JWT_SECRET` configurada correctamente.

### Error al conectarse a MariaDB

Revisar que el puerto configurado en CMD coincida con el utilizado por XAMPP.

### Error de JWT_SECRET

La variable debe contener una clave Base64 válida de al menos 32 bytes.

No escribir una contraseña corta como sustituto de la clave JWT.

### React no puede consultar productos

Comprobar:

- Spring Boot ejecutándose en el puerto 8080.
- Dirección `VITE_API_URL` correcta.
- Frontend iniciado en el puerto 5173.
- Ausencia de errores de conexión o CORS.

### Error 401

La solicitud no tiene una autenticación válida, o la sesión ha expirado o ha sido invalidada.

### Error 403

El usuario está autenticado, pero su rol no permite la operación solicitada.

### No aparece el primer ADMIN

Comprobar que se configuraron las variables de creación inicial antes de iniciar Spring Boot, y revisar si ya existe algún administrador activo en la base de datos.

## 18. Limitaciones del proyecto

Sonido Vivo es un proyecto académico ejecutado en entorno local.

- No dispone de pagos reales.
- No se ha desplegado como servicio productivo.
- La página de contacto es demostrativa.
- Las ubicaciones del mapa son referenciales.
- El carrito utiliza almacenamiento local temporal.
- Las operaciones de negocio principales utilizan el backend y MariaDB.

## 19. Trabajo colaborativo

El desarrollo se realiza mediante un repositorio GitHub compartido.

El historial de commits permite identificar aportes individuales.

El proyecto evolucionó desde un frontend React con datos simulados en EP2 hasta una aplicación Full Stack integrada durante EP3.

## 20. Documentación de entrega

La entrega EP3 contempla documentación complementaria:

- **Manual de usuario:** instrucciones y capturas para operar el sistema según cada rol.
- **Documento de integración:** explicación técnica de la arquitectura, comunicación REST, persistencia, seguridad y configuración.
- **Evidencias de testing:** resultados de pruebas y cobertura.
- **Video demostrativo:** presentación funcional del sistema.

Estos documentos complementan el README y no sustituyen el código fuente.

## 21. Integrantes

**Pablo González**  
**Gabriel Chodil**

Duoc UC — Desarrollo Full Stack II — DSY1104  
Evaluación Parcial 3 — 2026
