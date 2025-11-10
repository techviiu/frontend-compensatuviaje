# Compensa tu Viaje - Integración Backend

## 📋 Descripción

Este proyecto integra el frontend React con el backend Express + Prisma desarrollado por el equipo. El backend proporciona autenticación JWT, registro de empresas y gestión de onboarding.

## 🚀 Arquitectura

### Frontend (React)
- **Puerto:** 3000
- **Tecnologías:** React 18.3.1, React Router DOM 6, Axios
- **Ubicación:** `/client`

### Backend (Express)
- **Puerto:** 3001
- **Tecnologías:** Express, Prisma, PostgreSQL, JWT
- **Ubicación:** `/Compensatuviaje-Backend-main/backend`

## 🔧 Configuración

### 1. Backend Setup

```bash
cd Compensatuviaje-Backend-main/backend

# Instalar dependencias
npm install

# Configurar variables de entorno
# Crear archivo .env basado en .env.example
cp .env.example .env

# Configurar base de datos PostgreSQL en .env:
# DATABASE_URL="postgresql://user:password@localhost:5432/compensatuviaje"
# JWT_SECRET="tu-secreto-aqui"
# JWT_REFRESH_SECRET="tu-secreto-refresh-aqui"

# Ejecutar migraciones de Prisma
npx prisma migrate dev

# Iniciar servidor de desarrollo
npm run dev
```

El backend estará corriendo en `http://localhost:3001`

### 2. Frontend Setup

```bash
cd client

# Instalar dependencias
npm install

# Verificar archivo .env
# REACT_APP_API_URL=http://localhost:3001/api

# Iniciar servidor de desarrollo
npm start
```

El frontend estará corriendo en `http://localhost:3000`

## 📡 Endpoints del Backend

### Autenticación (`/api/auth`)

#### POST `/api/auth/login`
Login de usuario con email y password.

**Request:**
```json
{
  "email": "usuario@empresa.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "access_token": "eyJhbGc...",
  "refresh_token": "eyJhbGc...",
  "token_type": "Bearer",
  "expires_in": 900,
  "user_info": {
    "user_id": "123",
    "email": "usuario@empresa.com",
    "name": "Juan Pérez",
    "company_id": "456",
    "company_name": "Mi Empresa",
    "role": "company_admin",
    "permissions": ["read", "write"],
    "is_admin": false
  },
  "meta": {
    "login_time": "2024-01-15T10:30:00Z",
    "expires_at": "2024-01-15T10:45:00Z"
  }
}
```

**Códigos de Error:**
- `INVALID_CREDENTIALS` (401): Email o contraseña incorrectos
- `ACCOUNT_INACTIVE` (403): Cuenta inactiva
- `RATE_LIMIT_EXCEEDED` (429): Demasiados intentos
- `VALIDATION_ERROR` (400): Datos inválidos

#### POST `/api/auth/refresh`
Renovar access token usando refresh token.

**Request:**
```json
{
  "refresh_token": "eyJhbGc..."
}
```

**Response:**
```json
{
  "success": true,
  "access_token": "nuevo_token...",
  "refresh_token": "nuevo_refresh...",
  "expires_in": 900
}
```

#### POST `/api/auth/logout`
Cerrar sesión (requiere autenticación).

**Headers:**
```
Authorization: Bearer <access_token>
```

#### GET `/api/auth/me`
Obtener información del usuario actual (requiere autenticación).

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response:**
```json
{
  "success": true,
  "user_info": {
    "user_id": "123",
    "email": "usuario@empresa.com",
    "name": "Juan Pérez",
    "company_id": "456",
    "company_name": "Mi Empresa",
    "role": "company_admin"
  }
}
```

### Onboarding (`/api/onboard`)

#### POST `/api/onboard/companies` (Público)
Registrar nueva empresa con usuario administrador.

**Request:**
```json
{
  "razonSocial": "Mi Empresa SPA",
  "rut": "12345678-9",
  "tipoEmpresa": "SPA",
  "nombreComercial": "Mi Empresa",
  "sitioWeb": "https://miempresa.com",
  "representanteLegal": {
    "nombre": "Juan Pérez",
    "rut": "11111111-1"
  },
  "datosContacto": {
    "email": "contacto@miempresa.com",
    "telefono": "+56912345678",
    "region": "Metropolitana",
    "ciudad": "Santiago",
    "direccion": "Av. Principal 123"
  },
  "datosOperacionales": {
    "industria": "Tecnología",
    "numeroEmpleados": 50,
    "ingresosAnuales": 500000000,
    "descripcion": "Empresa de desarrollo de software",
    "areasInteres": ["Reducción de emisiones", "Compensación de CO2"]
  },
  "adminUser": {
    "nombre": "Juan Pérez",
    "email": "juan.perez@miempresa.com",
    "password": "Password123!"
  }
}
```

**Response:**
```json
{
  "success": true,
  "message": "Empresa registrada exitosamente",
  "data": {
    "company": {
      "id": "123",
      "razonSocial": "Mi Empresa SPA",
      "rut": "12345678-9",
      "slugPublico": "pending",
      "createAt": "2024-01-15T10:30:00Z"
    },
    "user": {
      "id": "456",
      "email": "juan.perez@miempresa.com",
      "name": "Juan Pérez"
    },
    "nextSteps": [
      "Verificar email de bienvenida",
      "Completar documentación legal",
      "Verificar dominio corporativo",
      "Esperar aprobación de equipo"
    ]
  }
}
```

**Códigos de Error:**
- `RUT inválido` (400): RUT con formato incorrecto
- `ya existe` (409): Empresa o usuario ya registrado

#### GET `/api/onboard/companies/:id` (Protegido)
Obtener información de una empresa.

**Headers:**
```
Authorization: Bearer <access_token>
```

#### PUT `/api/onboard/companies/:id` (Protegido)
Actualizar información de una empresa.

**Headers:**
```
Authorization: Bearer <access_token>
```

## 🔐 Autenticación

El sistema usa JWT con dos tokens:

1. **Access Token**: Expira en 15 minutos, se envía en el header `Authorization: Bearer <token>`
2. **Refresh Token**: Se usa para renovar el access token cuando expira

### Flow de Autenticación

```
1. Login → Recibir access_token + refresh_token
2. Guardar ambos tokens en localStorage
3. Usar access_token en cada request (header Authorization)
4. Si response es 401 → Usar refresh_token para obtener nuevo access_token
5. Reintentar request original con nuevo token
6. Si refresh falla → Limpiar tokens y redirigir a /login
```

### Implementación en el Frontend

El interceptor de axios (en `/client/src/services/api.js`) maneja automáticamente:
- Agregar el token en cada request
- Renovar el token cuando expira (401)
- Redirigir al login si falla la renovación

## 📁 Estructura de Archivos Clave

### Frontend

```
client/
├── src/
│   ├── components/
│   │   ├── auth/
│   │   │   ├── Login.js              # Login con backend real
│   │   │   └── RegisterWizard.js     # Registro de empresa
│   │   ├── admin/
│   │   │   ├── AdminDashboard.js     # Dashboard admin
│   │   │   ├── VerificationPanel.js  # Verificación (mock)
│   │   │   └── BatchUpload.js        # Carga masiva (mock)
│   │   └── dashboard/
│   │       └── Dashboard.js          # Dashboard usuario
│   ├── context/
│   │   └── AuthContext.js            # Contexto de autenticación
│   ├── services/
│   │   ├── api.js                    # Configuración axios
│   │   ├── authService.js            # Servicios de auth
│   │   └── onboardingService.js      # Servicios de onboarding
│   ├── utils/
│   │   └── errorHandler.js           # Manejo de errores
│   └── .env                          # Variables de entorno
```

### Backend

```
Compensatuviaje-Backend-main/backend/
├── src/
│   ├── modules/
│   │   ├── auth/
│   │   │   ├── controllers/
│   │   │   │   └── authController.js
│   │   │   └── routes/
│   │   │       └── authRoutes.js
│   │   └── onboard/
│   │       ├── controllers/
│   │       │   └── companyController.js
│   │       └── routes/
│   │           └── onboardRoutes.js
│   └── middleware/
│       └── authMiddleware.js          # Verificación JWT
├── prisma/
│   └── schema.prisma                  # Modelo de datos
└── server.js                          # Entry point
```

## 🧪 Testing

### Probar Login

1. Crear un usuario en la base de datos (o usar el backend para registrarlo)
2. Ir a `http://localhost:3000/login`
3. Ingresar email y password
4. Verificar que redirija a `/dashboard` y muestre los datos del usuario

### Probar Registro

1. Ir a `http://localhost:3000/register`
2. Completar los 4 pasos del wizard
3. Enviar formulario
4. Verificar mensaje de éxito con próximos pasos
5. Redirigir a `/login`
6. Hacer login con el usuario creado

### Probar Token Refresh

1. Hacer login
2. Esperar 15 minutos (o cambiar `expires_in` en backend a 1 minuto)
3. Hacer cualquier request protegido
4. Verificar que el token se renueva automáticamente
5. El usuario no debe ser redirigido al login

## 📊 Estado de Integración

### ✅ Completado

- [x] Configuración de axios con interceptors
- [x] AuthService conectado al backend
- [x] OnboardingService para endpoints de empresa
- [x] AuthContext actualizado para manejar respuestas del backend
- [x] Login integrado con POST /api/auth/login
- [x] Registro integrado con POST /api/onboard/companies
- [x] Logout integrado con POST /api/auth/logout
- [x] Renovación automática de tokens (refresh token)
- [x] Manejo de errores del backend
- [x] Variables de entorno configuradas (.env)

### ⏳ Pendiente

- [ ] Conectar VerificationPanel con endpoints reales (si existen)
- [ ] Conectar BatchUpload con endpoints reales (si existen)
- [ ] Implementar carga de documentos en Dashboard
- [ ] Testing completo del flujo de autenticación
- [ ] Testing del flujo de registro
- [ ] Manejo de errores en formularios (mostrar errores por campo)

### ❓ Por Confirmar con Backend

- [ ] ¿Existe endpoint para verificación de empresas? (MOD-VERIFY)
- [ ] ¿Existe endpoint para carga masiva de viajes? (MOD-UPLOAD)
- [ ] ¿Existe endpoint para cargar documentos de empresa?
- [ ] ¿Cómo se manejan los documentos? (Multer en backend)

## 🐛 Solución de Problemas

### Error: "Network Error" o CORS

**Problema:** El frontend no puede conectarse al backend.

**Solución:**
1. Verificar que el backend esté corriendo en puerto 3001
2. Verificar que el backend tenga CORS configurado para `http://localhost:3000`
3. Verificar el archivo `.env` del frontend: `REACT_APP_API_URL=http://localhost:3001/api`

### Error: "Invalid Credentials"

**Problema:** El login falla aunque el email y password sean correctos.

**Solución:**
1. Verificar que el usuario exista en la base de datos
2. Verificar que la contraseña esté hasheada con bcrypt
3. Verificar logs del backend para más detalles

### Error: "Token Expired"

**Problema:** El token expira y no se renueva.

**Solución:**
1. Verificar que el refresh_token esté guardado en localStorage
2. Verificar que el endpoint `/api/auth/refresh` funcione
3. Verificar los logs de la consola del navegador

### Error: "Company Not Found" después del registro

**Problema:** El usuario se registra pero no puede acceder a su empresa.

**Solución:**
1. Verificar que el registro cree tanto la empresa como el usuario
2. Verificar que el usuario tenga `company_id` asignado
3. Verificar la relación entre User y Company en Prisma

## 📝 Notas Importantes

1. **Tokens en localStorage**: Los tokens se guardan en localStorage. En producción considerar usar httpOnly cookies.

2. **Rate Limiting**: El backend tiene rate limiting:
   - 100 requests por 15 minutos (general)
   - 10 registros por hora

3. **Validación**: El backend usa express-validator + Joi para validación de datos.

4. **Seguridad**: El backend usa helmet, cors, y bcrypt para seguridad.

5. **Logging**: El backend usa winston para logging de eventos importantes.

## 👥 Equipo

- **Frontend**: Desarrollo de componentes React y UI/UX
- **Backend**: API REST con Express + Prisma + PostgreSQL

## 📞 Soporte

Para problemas o dudas:
1. Revisar logs del backend (`npm run dev`)
2. Revisar consola del navegador (frontend)
3. Verificar estado de PostgreSQL
4. Contactar al equipo de desarrollo
