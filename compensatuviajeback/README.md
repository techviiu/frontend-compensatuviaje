# Compensa tu Viaje - Backend

Backend de la aplicación Compensa tu Viaje desarrollado en Node.js con Express y Prisma ORM.

## 🚀 Tecnologías

- **Node.js**: Runtime de JavaScript
- **Express.js**: Framework web
- **Prisma**: ORM para PostgreSQL
- **PostgreSQL**: Base de datos relacional
- **JWT**: Autenticación con JSON Web Tokens
- **Bcrypt**: Hashing de contraseñas
- **Winston**: Logging
- **Redis**: Rate limiting y caché
- **Multer**: Upload de archivos

## 📁 Estructura del Proyecto

```
compensatuviajeback/
├── prisma/
│   ├── schema.prisma          # Modelo de datos Prisma
│   └── migrations/            # Migraciones de base de datos
├── src/
│   ├── config/                # Configuraciones
│   │   ├── jwt.js            # Configuración JWT
│   │   ├── redisClient.js    # Cliente Redis
│   │   └── security.js       # Configuración de seguridad
│   ├── modules/              # Módulos de la aplicación
│   │   ├── auth/            # Módulo de autenticación
│   │   │   ├── controllers/
│   │   │   │   ├── authController.js
│   │   │   │   └── userController.js
│   │   │   ├── middleware/
│   │   │   │   ├── auth.js           # Middleware de autenticación JWT
│   │   │   │   ├── rateLimiter.js    # Rate limiting
│   │   │   │   └── rbac.js           # Role-based access control
│   │   │   ├── routes/
│   │   │   │   └── authRoutes.js
│   │   │   ├── services/
│   │   │   │   ├── authService.js
│   │   │   │   ├── tokenService.js
│   │   │   │   ├── userService.js
│   │   │   │   └── auditService.js
│   │   │   └── validators/
│   │   │       └── authValidators.js
│   │   └── onboard/         # Módulo de onboarding
│   │       ├── controllers/
│   │       │   ├── companyController.js
│   │       │   ├── documentController.js
│   │       │   ├── verificationController.js
│   │       │   └── dashboardController.js
│   │       ├── middleware/
│   │       │   └── companyAccess.js
│   │       ├── routes/
│   │       │   ├── onboardRoutes.js
│   │       │   ├── companyRoutes.js
│   │       │   ├── documentRoutes.js
│   │       │   ├── verificationRoutes.js
│   │       │   └── dashboardRoutes.js
│   │       ├── services/
│   │       │   ├── companyService.js
│   │       │   ├── documentService.js
│   │       │   ├── emailService.js
│   │       │   └── verificationService.js
│   │       └── validators/
│   │           ├── onboardValidator.js
│   │           ├── documentValidator.js
│   │           └── rutValidator.js
│   ├── scripts/              # Scripts de utilidad
│   │   └── create-first-super-admin.ts
│   └── utils/               # Utilidades
│       └── logger.js        # Logger Winston
├── .env                      # Variables de entorno (no subir a git)
├── .env.example             # Ejemplo de variables de entorno
├── .gitignore
├── package.json
└── server.js                # Entry point
```

## 🔧 Instalación

```bash
# Instalar dependencias
npm install

# Copiar variables de entorno
cp .env.example .env

# Configurar base de datos en .env
# DATABASE_URL="postgresql://user:password@localhost:5432/compensatuviaje"

# Ejecutar migraciones
npx prisma migrate dev

# Generar cliente Prisma
npx prisma generate
```

## 🏃 Ejecución

```bash
# Modo desarrollo (puerto 3001)
npm run dev

# Modo producción
npm start

# Ver logs
npm run logs
```

## 🌐 Variables de Entorno

```env
# Server
PORT=3001
NODE_ENV=development

# Database
DATABASE_URL="postgresql://user:password@localhost:5432/compensatuviaje"

# JWT
JWT_SECRET="tu-secreto-super-seguro"
JWT_REFRESH_SECRET="tu-secreto-refresh-super-seguro"
JWT_EXPIRES_IN="15m"
JWT_REFRESH_EXPIRES_IN="7d"

# Redis
REDIS_URL="redis://localhost:6379"

# Email (para notificaciones)
SMTP_HOST="smtp.gmail.com"
SMTP_PORT=587
SMTP_USER="tu-email@gmail.com"
SMTP_PASSWORD="tu-password"
EMAIL_FROM="noreply@compensatuviaje.com"

# Upload
UPLOAD_PATH="./uploads"
MAX_FILE_SIZE="10485760"  # 10MB en bytes

# CORS
CORS_ORIGIN="http://localhost:3000"
```

## 📡 Endpoints de la API

### Autenticación (`/api/auth`)

#### POST `/api/auth/login`
Login de usuario.

**Body:**
```json
{
  "email": "usuario@empresa.com",
  "password": "Password123!"
}
```

**Response (200):**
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

**Errores:**
- `401 INVALID_CREDENTIALS`: Email o contraseña incorrectos
- `403 ACCOUNT_INACTIVE`: Cuenta inactiva
- `429 RATE_LIMIT_EXCEEDED`: Demasiados intentos

#### POST `/api/auth/refresh`
Renovar access token.

**Body:**
```json
{
  "refresh_token": "eyJhbGc..."
}
```

#### POST `/api/auth/logout`
Cerrar sesión (requiere token).

**Headers:**
```
Authorization: Bearer <access_token>
```

#### GET `/api/auth/me`
Obtener usuario actual (requiere token).

**Headers:**
```
Authorization: Bearer <access_token>
```

### Onboarding (`/api/onboard`)

#### POST `/api/onboard/companies` (Público)
Registrar nueva empresa con usuario administrador.

**Body:**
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

**Response (201):**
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

#### GET `/api/onboard/companies/:id` (Protegido)
Obtener información de empresa.

#### PUT `/api/onboard/companies/:id` (Protegido)
Actualizar información de empresa.

#### POST `/api/onboard/companies/:id/documents` (Protegido)
Subir documentos de empresa.

**Content-Type:** `multipart/form-data`

**Body:**
```
documentType: string (required)
file: File (required)
```

## 🔐 Autenticación y Seguridad

### JWT Tokens

El sistema usa dos tipos de tokens:

1. **Access Token**: 
   - Expira en 15 minutos
   - Se envía en el header `Authorization: Bearer <token>`
   - Contiene información del usuario (id, email, role, permissions)

2. **Refresh Token**:
   - Expira en 7 días
   - Se usa para obtener un nuevo access token
   - Se guarda en base de datos para control

### Middleware de Autenticación

```javascript
// Proteger una ruta
router.get('/protected', authenticate, async (req, res) => {
  // req.user contiene la información del usuario
  const userId = req.user.user_id;
});

// Proteger con roles
router.post('/admin-only', authenticate, requireRole('admin'), async (req, res) => {
  // Solo usuarios con role 'admin'
});
```

### Rate Limiting

- **General**: 100 requests por 15 minutos
- **Login**: 5 intentos por 15 minutos
- **Registro**: 10 registros por hora

### Hashing de Contraseñas

- Se usa bcrypt con factor de costo 12
- Las contraseñas nunca se almacenan en texto plano
- Se requiere mínimo 8 caracteres, mayúsculas, minúsculas y números

## 📊 Base de Datos (Prisma)

### Modelos Principales

```prisma
model User {
  id            String    @id @default(cuid())
  email         String    @unique
  nombre        String
  password      String
  role          String
  companyId     String?
  company       Company?  @relation(fields: [companyId], references: [id])
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
}

model Company {
  id              String   @id @default(cuid())
  razonSocial     String
  rut             String   @unique
  tipoEmpresa     String
  nombreComercial String
  status          String   @default("pending")
  users           User[]
  documents       Document[]
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
}

model Document {
  id          String   @id @default(cuid())
  companyId   String
  company     Company  @relation(fields: [companyId], references: [id])
  type        String
  filename    String
  path        String
  status      String   @default("pending")
  uploadedAt  DateTime @default(now())
}
```

### Migraciones

```bash
# Crear migración
npx prisma migrate dev --name nombre_migracion

# Aplicar migraciones en producción
npx prisma migrate deploy

# Ver estado de migraciones
npx prisma migrate status

# Resetear base de datos (¡CUIDADO!)
npx prisma migrate reset
```

### Prisma Studio

```bash
# Abrir interfaz gráfica de Prisma
npx prisma studio
```

## 🔧 Scripts de Utilidad

### Crear Super Admin

```bash
# Crear primer usuario super admin
npm run create-super-admin
```

## 📝 Logging

El sistema usa Winston para logging:

- **Levels**: error, warn, info, debug
- **Formato**: JSON con timestamp
- **Archivos**:
  - `logs/combined.log`: Todos los logs
  - `logs/error.log`: Solo errores
  - Consola: Modo desarrollo

```javascript
import logger from './utils/logger';

logger.info('Mensaje informativo');
logger.warn('Advertencia');
logger.error('Error', { error: error.message });
```

## 🧪 Testing

```bash
# Ejecutar tests
npm test

# Coverage
npm run test:coverage
```

## 🐛 Troubleshooting

### Error: "Cannot connect to database"
1. Verificar que PostgreSQL esté corriendo
2. Verificar DATABASE_URL en .env
3. Verificar credenciales de base de datos

### Error: "Redis connection failed"
1. Verificar que Redis esté corriendo: `redis-cli ping`
2. Verificar REDIS_URL en .env

### Error: "Token expired"
- Normal, el frontend debe usar refresh token automáticamente
- Verificar que refresh token esté habilitado

## 📞 Soporte

Para dudas o problemas:
1. Revisar logs en `/logs`
2. Ver estado de la base de datos: `npx prisma studio`
3. Verificar que todos los servicios estén corriendo (PostgreSQL, Redis)
