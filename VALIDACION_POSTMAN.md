# 🧪 Guía de Validación - Backend y Frontend

## 📋 Estado del Sistema

✅ **Base de datos poblada exitosamente**
- SuperAdmin creado
- Empresa LATAM Airlines registrada
- Usuarios de prueba creados
- Dominios verificados
- Roles y permisos configurados

---

## 🔐 Credenciales de Prueba

### SuperAdmin (Acceso completo al sistema)
```
Email: superadmin@compensatuviaje.com
Password: ManuAravena2025@ct.com-dev!
Rol: SUPERADMIN
```

### LATAM Airlines - Administrador
```
Email: admin@latam.com
Password: Latam2025!
Rol: COMPANY_ADMIN
Empresa: LATAM Airlines Group S.A.
RUT: 89862200-2
```

### LATAM Airlines - Usuarios
```
Email: maria.gonzalez@latam.com
Password: Test123!
Rol: COMPANY_USER

Email: carlos.rodriguez@latam.com
Password: Test123!
Rol: COMPANY_USER
```

---

## 🌐 URLs del Sistema

```
Backend API: http://localhost:3001
Frontend App: http://localhost:3000
```

---

## 📬 Colección Postman - Endpoints Principales

### 🏥 Health & Info

#### Health Check
```http
GET http://localhost:3001/health
```

#### API Info
```http
GET http://localhost:3001/api/info
```

---

### 🔐 MOD-AUTH - Autenticación

#### 1. Login SuperAdmin
```http
POST http://localhost:3001/api/auth/login
Content-Type: application/json

{
  "email": "superadmin@compensatuviaje.com",
  "password": "ManuAravena2025@ct.com-dev!"
}
```

**Respuesta esperada:**
```json
{
  "success": true,
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIs...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIs...",
    "user": {
      "id": "uuid",
      "email": "superadmin@compensatuviaje.com",
      "name": "Super Administrador",
      "roles": ["SUPERADMIN"]
    }
  }
}
```

#### 2. Login LATAM Admin
```http
POST http://localhost:3001/api/auth/login
Content-Type: application/json

{
  "email": "admin@latam.com",
  "password": "Latam2025!"
}
```

#### 3. Get My Profile
```http
GET http://localhost:3001/api/auth/me
Authorization: Bearer {access_token}
```

#### 4. Refresh Token
```http
POST http://localhost:3001/api/auth/refresh
Content-Type: application/json

{
  "refreshToken": "{refresh_token}"
}
```

#### 5. Logout
```http
POST http://localhost:3001/api/auth/logout
Authorization: Bearer {access_token}
```

---

### 🏢 MOD-ONBOARD - Companies

#### 1. Register New Company (Público - Sin Auth)
```http
POST http://localhost:3001/api/onboard/companies
Content-Type: application/json

{
  "razonSocial": "Empresa de Prueba S.A.",
  "nombreFantasia": "Empresa Test",
  "rut": "76123456-7",
  "giro": "Servicios de tecnología",
  "direccion": "Av. Test 123, Santiago",
  "comuna": "Santiago",
  "region": "Región Metropolitana",
  "telefono": "+56912345678",
  "website": "https://www.empresatest.cl",
  "adminUser": {
    "name": "Juan Pérez",
    "email": "admin@empresatest.cl",
    "password": "Test2025!",
    "firstName": "Juan",
    "lastName": "Pérez",
    "position": "Gerente General",
    "phone": "+56987654321"
  }
}
```

#### 2. Get Company Details
```http
GET http://localhost:3001/api/onboard/companies/{company_id}
Authorization: Bearer {access_token}
```

#### 3. Update Company Info
```http
PUT http://localhost:3001/api/onboard/companies/{company_id}
Authorization: Bearer {access_token}
Content-Type: application/json

{
  "phone": "+56223231001",
  "tamanoEmpresa": "grande"
}
```

#### 4. Change Company Status
```http
PUT http://localhost:3001/api/onboard/companies/{company_id}/status
Authorization: Bearer {access_token}
Content-Type: application/json

{
  "status": "pending_contract",
  "reason": "Documentación inicial aprobada"
}
```

**Estados disponibles:**
- `registered` → Estado inicial
- `pending_contract` → Esperando contrato
- `signed` → Contrato firmado
- `active` → Empresa activa
- `suspended` → Suspendida

#### 5. List All Companies (Admin)
```http
GET http://localhost:3001/api/onboard/companies?page=1&limit=10&status=registered
Authorization: Bearer {access_token}
```

#### 6. Get Onboarding Stats (Admin)
```http
GET http://localhost:3001/api/onboard/companies/get/stats
Authorization: Bearer {access_token}
```

---

### ✅ MOD-ONBOARD - Verification

#### 1. Add Company Domain
```http
POST http://localhost:3001/api/onboard/admin/verification/{company_id}/domains
Authorization: Bearer {access_token}
Content-Type: application/json

{
  "domain": "empresatest.cl"
}
```

#### 2. List Company Domains
```http
GET http://localhost:3001/api/onboard/admin/verification/{company_id}/domains
Authorization: Bearer {access_token}
```

#### 3. Verify Domain (Admin)
```http
PUT http://localhost:3001/api/onboard/admin/verification/domains/{domain_id}/verify
Authorization: Bearer {access_token}
Content-Type: application/json

{
  "notes": "Dominio verificado mediante DNS"
}
```

#### 4. Get Pending Verifications (Admin)
```http
GET http://localhost:3001/api/onboard/admin/verification/pending
Authorization: Bearer {access_token}
```

#### 5. Get Verification Stats (Admin)
```http
GET http://localhost:3001/api/onboard/admin/verification/stats
Authorization: Bearer {access_token}
```

#### 6. Validate Corporate Email
```http
POST http://localhost:3001/api/onboard/validate/corporate-email
Content-Type: application/json

{
  "email": "contacto@latam.com"
}
```

---

## 🧪 Flujo de Prueba Completo

### Escenario 1: Login y Validación de SuperAdmin

1. **Login SuperAdmin**
   - POST `/api/auth/login`
   - Guardar `access_token` y `refresh_token`

2. **Obtener perfil**
   - GET `/api/auth/me`
   - Verificar que el rol sea `SUPERADMIN`

3. **Ver estadísticas de onboarding**
   - GET `/api/onboard/companies/get/stats`
   - Verificar métricas del sistema

4. **Listar empresas**
   - GET `/api/onboard/companies?page=1&limit=10`
   - Verificar que aparezca LATAM Airlines

---

### Escenario 2: Login como LATAM Admin

1. **Login LATAM Admin**
   - POST `/api/auth/login`
   - Email: `admin@latam.com`
   - Password: `Latam2025!`

2. **Ver mi empresa**
   - GET `/api/onboard/companies/{company_id}`
   - Verificar datos de LATAM Airlines

3. **Actualizar información**
   - PUT `/api/onboard/companies/{company_id}`
   - Modificar teléfono o tamaño empresa

---

### Escenario 3: Registro de Nueva Empresa (Público)

1. **Registrar empresa nueva**
   - POST `/api/onboard/companies`
   - Sin autenticación
   - Crear usuario admin automáticamente

2. **Login con nuevo admin**
   - POST `/api/auth/login`
   - Usar credenciales del adminUser creado

3. **Verificar estado de empresa**
   - GET `/api/onboard/companies/{company_id}`
   - Estado inicial: `registered`

---

### Escenario 4: Flujo de Verificación (SuperAdmin)

1. **Login SuperAdmin**

2. **Ver empresas pendientes**
   - GET `/api/onboard/admin/verification/pending`

3. **Agregar dominio a verificar**
   - POST `/api/onboard/admin/verification/{company_id}/domains`

4. **Verificar dominio**
   - PUT `/api/onboard/admin/verification/domains/{domain_id}/verify`

5. **Cambiar estado de empresa**
   - PUT `/api/onboard/companies/{company_id}/status`
   - Status: `pending_contract` → `signed` → `active`

---

## 📊 Datos Existentes en BD

### Empresas Registradas

| Empresa | RUT | Status | Admin Email | Dominios Verificados |
|---------|-----|--------|-------------|---------------------|
| LATAM Airlines Group S.A. | 89862200-2 | registered | admin@latam.com | latam.com, latamairlines.com |

### Usuarios por Empresa

**LATAM Airlines:**
- `admin@latam.com` (COMPANY_ADMIN) - Password: `Latam2025!`
- `maria.gonzalez@latam.com` (COMPANY_USER) - Password: `Test123!`
- `carlos.rodriguez@latam.com` (COMPANY_USER) - Password: `Test123!`

---

## 🎯 Validaciones Recomendadas

### ✅ Validar Backend

1. **Health Check**
   - Verificar que el servidor responda
   
2. **Autenticación**
   - Login exitoso con todas las credenciales
   - Tokens JWT válidos
   - Refresh token funcional
   
3. **Permisos y Roles**
   - SuperAdmin puede acceder a todos los endpoints
   - COMPANY_ADMIN puede gestionar su empresa
   - COMPANY_USER tiene acceso limitado

4. **CRUD de Empresas**
   - Crear nueva empresa (público)
   - Leer datos de empresa (autenticado)
   - Actualizar información (admin)
   - Cambiar estados (superadmin)

5. **Verificación de Dominios**
   - Listar dominios
   - Agregar nuevos dominios
   - Verificar dominios

---

### ✅ Validar Frontend

1. **Login Page**
   - Login con SuperAdmin
   - Login con LATAM Admin
   - Login con LATAM User
   - Mensajes de error correctos

2. **Dashboard (según rol)**
   - SuperAdmin: Ver todas las empresas
   - COMPANY_ADMIN: Ver panel de administración
   - COMPANY_USER: Ver panel limitado

3. **Register Wizard**
   - Completar 4 pasos del registro
   - Validación de RUT chileno
   - Validación de email corporativo
   - Creación exitosa de empresa

4. **Admin Panel (MOD-VERIFY)**
   - Lista de empresas pendientes
   - Cambio de estados
   - Verificación de dominios

---

## 🚀 Comandos para Iniciar Servidores

### Opción 1: Script PowerShell (Recomendado)
```powershell
.\start-dev.ps1
```

### Opción 2: Manual

**Terminal 1 - Backend:**
```bash
cd compensatuviajeback
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd compensatuviajefront
npm start
```

---

## 📝 Notas Importantes

1. **Password del SuperAdmin** es específico para pruebas de Postman:
   - `ManuAravena2025@ct.com-dev!`

2. **Dominios verificados** para LATAM:
   - `latam.com` ✅
   - `latamairlines.com` ✅

3. **Estados de empresa** siguen un flujo:
   ```
   registered → pending_contract → signed → active
   ```

4. **Validación de emails corporativos**:
   - Los emails deben pertenecer a dominios verificados de la empresa
   - Emails públicos (gmail, yahoo, etc.) son rechazados para usuarios de empresa

---

## 🔍 Solución de Problemas

### Backend no inicia
```bash
# Verificar PostgreSQL esté corriendo
# Verificar .env tenga DATABASE_URL correcto
# Ejecutar migraciones:
cd compensatuviajeback
npx prisma migrate deploy
```

### Frontend no conecta
```bash
# Verificar que REACT_APP_API_URL esté en .env:
REACT_APP_API_URL=http://localhost:3001
```

### Seed no funciona
```bash
# Re-ejecutar seed:
cd compensatuviajeback
npx prisma db seed
```

---

## ✨ Próximos Pasos

1. ✅ Validar todos los endpoints de MOD-AUTH
2. ✅ Validar todos los endpoints de MOD-ONBOARD
3. ⏳ Probar flujo completo de registro en frontend
4. ⏳ Validar AdminDashboard con datos reales
5. ⏳ Probar VerificationPanel
6. ⏳ Implementar MOD-UPLOAD
7. ⏳ Implementar MOD-CALCULATE

---

**Fecha de última actualización:** 11 de Noviembre, 2025
**Estado:** ✅ Backend y Frontend listos para validación con Postman
