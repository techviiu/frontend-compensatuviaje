# 📁 Estructura del Proyecto - Compensa tu Viaje

## 🎯 Vista General

```
compensatuviajelanding/
│
├── 🎨 compensatuviajefront/          # FRONTEND REACT
│   ├── public/
│   │   ├── images/
│   │   │   ├── brand/
│   │   │   │   ├── avion-logo.svg
│   │   │   │   └── logocompensatuviaje.png
│   │   │   ├── payment-logos/
│   │   │   │   ├── visa.png
│   │   │   │   ├── paypal-logo.png
│   │   │   │   └── ...
│   │   │   ├── hero-background.jpg
│   │   │   ├── mountain-landscape.jpg
│   │   │   └── rice-terraces.jpg
│   │   ├── index.html
│   │   ├── manifest.json
│   │   └── robots.txt
│   │
│   ├── src/
│   │   ├── components/
│   │   │   │
│   │   │   ├── 👤 auth/                # MÓDULO DE AUTENTICACIÓN
│   │   │   │   ├── Login.js
│   │   │   │   ├── Login.css
│   │   │   │   ├── Register.js
│   │   │   │   ├── Register.css
│   │   │   │   ├── RegisterWizard.js      # Wizard de 4 pasos
│   │   │   │   ├── Dashboard.js           # Dashboard usuario
│   │   │   │   ├── Dashboard.css
│   │   │   │   ├── ForgotPassword.js
│   │   │   │   ├── ForgotPassword.css
│   │   │   │   ├── PrivateRoute.js        # HOC rutas protegidas
│   │   │   │   └── PublicRoute.js         # HOC rutas públicas
│   │   │   │
│   │   │   ├── 🏢 onboarding/          # MÓDULO DE ONBOARDING
│   │   │   │   ├── CompanyOnboardingWizard.js
│   │   │   │   ├── CompanyOnboardingWizard.css
│   │   │   │   ├── OnboardingEdit.js      # Editar empresa
│   │   │   │   ├── OnboardingStatus.js    # Estado del proceso
│   │   │   │   └── OnboardingStatus.css
│   │   │   │
│   │   │   ├── 🛡️ admin/                # MÓDULO DE ADMINISTRACIÓN
│   │   │   │   ├── AdminDashboard.js
│   │   │   │   ├── AdminDashboard.css
│   │   │   │   ├── VerificationPanel.js   # MOD-VERIFY
│   │   │   │   ├── VerificationPanel.css
│   │   │   │   ├── BatchUpload.js         # MOD-UPLOAD
│   │   │   │   └── BatchUpload.css
│   │   │   │
│   │   │   ├── 🏠 Landing Page Components
│   │   │   │   ├── Header.js
│   │   │   │   ├── Header.css
│   │   │   │   ├── Hero.js
│   │   │   │   ├── Hero.css
│   │   │   │   ├── Features.js
│   │   │   │   ├── Features.css
│   │   │   │   ├── Testimonials.js
│   │   │   │   ├── Testimonials.css
│   │   │   │   ├── FAQ.js
│   │   │   │   ├── FAQ.css
│   │   │   │   ├── Footer.js
│   │   │   │   ├── Footer.css
│   │   │   │   ├── Compensation.js
│   │   │   │   ├── Compensation.css
│   │   │   │   ├── CarbonCalculatorModal.js
│   │   │   │   └── CarbonCalculatorModal.css
│   │   │
│   │   ├── context/
│   │   │   └── AuthContext.js           # Context de autenticación
│   │   │
│   │   ├── services/
│   │   │   ├── api.js                   # Cliente Axios configurado
│   │   │   ├── authService.js           # Servicios de auth
│   │   │   └── onboardingService.js     # Servicios de onboarding
│   │   │
│   │   ├── utils/
│   │   │   ├── errorHandler.js          # Manejo de errores
│   │   │   └── helpers.js               # Funciones auxiliares
│   │   │
│   │   ├── assets/
│   │   │   └── images/
│   │   │
│   │   ├── App.js                       # Componente principal
│   │   ├── App.css
│   │   ├── App.test.js
│   │   ├── index.js                     # Entry point
│   │   ├── index.css
│   │   └── setupTests.js
│   │
│   ├── .env                             # Variables de entorno (no git)
│   ├── .env.example                     # Ejemplo de .env
│   ├── .gitignore
│   ├── package.json
│   ├── package-lock.json
│   └── README.md                        # 📖 Docs del frontend
│
├── ⚙️ compensatuviajeback/             # BACKEND EXPRESS
│   │
│   ├── prisma/
│   │   ├── schema.prisma                # Modelo de datos Prisma
│   │   └── migrations/                  # Migraciones de BD
│   │       ├── 20250904021100_init/
│   │       ├── 20251013151313_complete_restructure/
│   │       ├── 20251026203257_add_user_global_roles/
│   │       ├── fix_company_admin_permissions.sql
│   │       └── migration_lock.toml
│   │
│   ├── src/
│   │   │
│   │   ├── config/                      # Configuraciones
│   │   │   ├── jwt.js                   # Config JWT
│   │   │   ├── redisClient.js           # Cliente Redis
│   │   │   └── security.js              # Config seguridad
│   │   │
│   │   ├── modules/
│   │   │   │
│   │   │   ├── 🔐 auth/                # MÓDULO DE AUTENTICACIÓN
│   │   │   │   ├── controllers/
│   │   │   │   │   ├── authController.js
│   │   │   │   │   └── userController.js
│   │   │   │   │
│   │   │   │   ├── middleware/
│   │   │   │   │   ├── auth.js          # Middleware JWT
│   │   │   │   │   ├── rateLimiter.js   # Rate limiting
│   │   │   │   │   └── rbac.js          # Role-based access control
│   │   │   │   │
│   │   │   │   ├── routes/
│   │   │   │   │   └── authRoutes.js
│   │   │   │   │
│   │   │   │   ├── services/
│   │   │   │   │   ├── authService.js
│   │   │   │   │   ├── tokenService.js
│   │   │   │   │   ├── userService.js
│   │   │   │   │   └── auditService.js
│   │   │   │   │
│   │   │   │   └── validators/
│   │   │   │       └── authValidators.js
│   │   │   │
│   │   │   └── 🏢 onboard/             # MÓDULO DE ONBOARDING
│   │   │       ├── controllers/
│   │   │       │   ├── companyController.js
│   │   │       │   ├── documentController.js
│   │   │       │   ├── verificationController.js
│   │   │       │   └── dashboardController.js
│   │   │       │
│   │   │       ├── middleware/
│   │   │       │   └── companyAccess.js
│   │   │       │
│   │   │       ├── routes/
│   │   │       │   ├── onboardRoutes.js
│   │   │       │   ├── companyRoutes.js
│   │   │       │   ├── documentRoutes.js
│   │   │       │   ├── verificationRoutes.js
│   │   │       │   └── dashboardRoutes.js
│   │   │       │
│   │   │       ├── services/
│   │   │       │   ├── companyService.js
│   │   │       │   ├── documentService.js
│   │   │       │   ├── emailService.js
│   │   │       │   └── verificationService.js
│   │   │       │
│   │   │       └── validators/
│   │   │           ├── onboardValidator.js
│   │   │           ├── documentValidator.js
│   │   │           └── rutValidator.js
│   │   │
│   │   ├── scripts/
│   │   │   └── create-first-super-admin.ts
│   │   │
│   │   └── utils/
│   │       └── logger.js                # Winston logger
│   │
│   ├── .env                             # Variables de entorno (no git)
│   ├── .env.example                     # Ejemplo de .env
│   ├── .gitignore
│   ├── package.json
│   ├── package-lock.json
│   ├── server.js                        # 🚀 Entry point
│   └── README.md                        # 📖 Docs del backend
│
├── 📚 Documentación
│   ├── README.md                        # 📖 Docs principal
│   ├── INTEGRACION_BACKEND.md          # Guía de integración
│   ├── GUIA_MIGRACION.md               # Guía de migración
│   └── ESTRUCTURA.md                    # Este archivo
│
├── 🛠️ Scripts y Configuración
│   ├── .gitignore                       # Git ignore global
│   ├── .git/                            # Repositorio Git
│   └── start-dev.ps1                    # Script inicio dev
│
└── ❌ Carpetas Viejas (ELIMINAR)
    ├── client/                          # ❌ VIEJO - Usar compensatuviajefront/
    ├── server/                          # ❌ VIEJO - Ya eliminado
    └── Compensatuviaje-Backend-main/    # ❌ VIEJO - Usar compensatuviajeback/
```

## 🎨 Frontend - Componentes por Módulo

### MOD-AUTH (Autenticación)
```
📦 /src/components/auth/
├── Login.js + Login.css                  → Formulario de login
├── Register.js + Register.css            → Registro simple (no usado)
├── RegisterWizard.js                     → Registro empresas (4 pasos) ⭐
├── Dashboard.js + Dashboard.css          → Dashboard del usuario ⭐
├── ForgotPassword.js + .css             → Recuperar contraseña
├── PrivateRoute.js                       → Proteger rutas
└── PublicRoute.js                        → Rutas solo para no autenticados
```

### MOD-ONBOARD (Onboarding Empresarial)
```
📦 /src/components/onboarding/
├── CompanyOnboardingWizard.js + .css    → Wizard alternativo
├── OnboardingEdit.js                    → Editar info empresa ⭐
└── OnboardingStatus.js + .css           → Estado del proceso ⭐
```

### MOD-ADMIN (Administración)
```
📦 /src/components/admin/
├── AdminDashboard.js + .css             → Hub administrativo ⭐
├── VerificationPanel.js + .css          → Verificar empresas ⭐
└── BatchUpload.js + .css                → Carga masiva viajes ⭐
```

### Landing Page
```
📦 /src/components/
├── Header.js + .css                     → Navegación principal
├── Hero.js + .css                       → Sección hero con CTA
├── Features.js + .css                   → Características del servicio
├── Testimonials.js + .css               → Testimonios de clientes
├── FAQ.js + .css                        → Preguntas frecuentes
├── Footer.js + .css                     → Footer con links
├── Compensation.js + .css               → Cómo funciona la compensación
└── CarbonCalculatorModal.js + .css      → Calculadora de CO₂
```

## ⚙️ Backend - Estructura de Módulos

### MOD-AUTH (Autenticación y Usuarios)
```
📦 /src/modules/auth/
├── controllers/
│   ├── authController.js                → Login, refresh, logout ⭐
│   └── userController.js                → CRUD usuarios
├── middleware/
│   ├── auth.js                          → Verificar JWT ⭐
│   ├── rateLimiter.js                   → Limitar requests ⭐
│   └── rbac.js                          → Control de roles
├── routes/
│   └── authRoutes.js                    → Rutas de auth ⭐
├── services/
│   ├── authService.js                   → Lógica de autenticación ⭐
│   ├── tokenService.js                  → Generar/verificar JWT ⭐
│   ├── userService.js                   → Lógica de usuarios
│   └── auditService.js                  → Auditoría de eventos
└── validators/
    └── authValidators.js                → Validar inputs de auth
```

### MOD-ONBOARD (Onboarding Empresarial)
```
📦 /src/modules/onboard/
├── controllers/
│   ├── companyController.js             → CRUD empresas ⭐
│   ├── documentController.js            → Upload documentos
│   ├── verificationController.js        → Verificar empresas
│   └── dashboardController.js           → Stats y dashboard
├── middleware/
│   └── companyAccess.js                 → Control acceso a empresa
├── routes/
│   ├── onboardRoutes.js                 → Rutas principales ⭐
│   ├── companyRoutes.js                 → Rutas de empresas
│   ├── documentRoutes.js                → Rutas de documentos
│   ├── verificationRoutes.js            → Rutas de verificación
│   └── dashboardRoutes.js               → Rutas de dashboard
├── services/
│   ├── companyService.js                → Lógica de empresas ⭐
│   ├── documentService.js               → Lógica de documentos
│   ├── emailService.js                  → Envío de emails
│   └── verificationService.js           → Lógica de verificación
└── validators/
    ├── onboardValidator.js              → Validar datos empresa ⭐
    ├── documentValidator.js             → Validar uploads
    └── rutValidator.js                  → Validar RUT chileno
```

## 🔗 Flujo de Datos

### Registro de Empresa
```
Frontend (RegisterWizard)
    ↓ 4 pasos completados
    ↓ POST /api/onboard/companies
    ↓
Backend (companyController.registerCompany)
    ↓ Validar datos (onboardValidator)
    ↓ Crear empresa (companyService)
    ↓ Crear usuario admin (userService)
    ↓ Enviar email bienvenida (emailService)
    ↓
Database (Prisma)
    ↓ Company + User creados
    ↓
Response → Frontend
    ↓ Mostrar éxito
    ↓ Redirigir a /login
```

### Login de Usuario
```
Frontend (Login)
    ↓ email + password
    ↓ POST /api/auth/login
    ↓
Backend (authController.login)
    ↓ Validar credenciales (authService)
    ↓ Generar tokens (tokenService)
    ↓ Registrar evento (auditService)
    ↓
Response → Frontend
    ↓ Guardar access_token + refresh_token
    ↓ Guardar user_info
    ↓ Redirigir a /dashboard
```

### Request Protegido
```
Frontend
    ↓ Request con Authorization: Bearer <token>
    ↓
Backend (middleware auth.js)
    ↓ Verificar JWT
    ↓ Decodificar payload
    ↓ Agregar req.user
    ↓
Controller
    ↓ Usar req.user.user_id
    ↓ Ejecutar lógica
    ↓
Response → Frontend
```

## 📊 Base de Datos (PostgreSQL + Prisma)

### Modelos Principales
```
User ──────< Company ──────< Document
  │                           │
  │                           │
  └─── Roles                  └─── Status (pending/approved/rejected)
       Permissions
       CompanyAdmin
```

### Relaciones
- **User → Company**: Un usuario pertenece a una empresa (many-to-one)
- **Company → Users**: Una empresa tiene muchos usuarios (one-to-many)
- **Company → Documents**: Una empresa tiene muchos documentos (one-to-many)

## 🔐 Seguridad

### Capas de Seguridad
```
1. Rate Limiting (Redis)
   ├── 100 requests / 15 min (general)
   ├── 5 intentos login / 15 min
   └── 10 registros / hora

2. Autenticación (JWT)
   ├── Access Token (15 min)
   └── Refresh Token (7 días)

3. Autorización (RBAC)
   ├── Roles: super_admin, admin, company_admin, user
   └── Permissions por endpoint

4. Validación (express-validator + Joi)
   ├── Validar inputs
   └── Sanitizar datos

5. Hashing (bcrypt)
   └── Contraseñas hasheadas (factor 12)

6. Headers de Seguridad (Helmet)
   ├── CORS configurado
   ├── CSP
   └── XSS Protection
```

## 📝 Archivos de Configuración

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:3001/api
NODE_ENV=development
```

### Backend (.env)
```env
# Server
PORT=3001
NODE_ENV=development

# Database
DATABASE_URL="postgresql://user:pass@localhost:5432/db"

# JWT
JWT_SECRET="secret"
JWT_REFRESH_SECRET="refresh_secret"
JWT_EXPIRES_IN="15m"

# Redis
REDIS_URL="redis://localhost:6379"

# Email
SMTP_HOST="smtp.gmail.com"
SMTP_PORT=587
SMTP_USER="email@example.com"
SMTP_PASSWORD="password"

# CORS
CORS_ORIGIN="http://localhost:3000"
```

## 🚀 Scripts de Desarrollo

### Iniciar Todo (Windows)
```powershell
.\start-dev.ps1
```

### Iniciar Manualmente
```bash
# Terminal 1 - Backend
cd compensatuviajeback
npm run dev

# Terminal 2 - Frontend
cd compensatuviajefront
npm start
```

## ✅ Checklist de Estructura

- [x] Frontend en `compensatuviajefront/`
- [x] Backend en `compensatuviajeback/`
- [x] READMEs en cada carpeta
- [x] .gitignore actualizado
- [x] Variables de entorno (.env.example)
- [x] Documentación completa
- [x] Script de inicio (start-dev.ps1)
- [ ] Carpetas viejas eliminadas (manual)
- [ ] Git commit de cambios

---

**Última actualización**: Noviembre 2025  
**Versión**: 2.0 (Estructura reorganizada)
