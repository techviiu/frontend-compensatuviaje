# 🧪 Guía de Pruebas - CompensaTuViaje

## 📋 Estado del Sistema

✅ **Backend**: http://localhost:3001  
✅ **Frontend**: http://localhost:3000  
✅ **Base de Datos**: PostgreSQL con datos de prueba cargados

---

## 🔐 Credenciales de Prueba

### SuperAdmin (Acceso Total)
```
Email: superadmin@compensatuviaje.com
Password: ManuAravena2025@ct.com-dev!
```

### LATAM Airlines - Administrador
```
Email: admin@latam.com
Password: Latam2025!
```

### ⚠️ Nota sobre Usuarios
```
Solo existen 2 roles en el sistema:
- SUPERADMIN: Acceso total al sistema
- COMPANY_ADMIN: Administrador de empresa

No hay usuarios COMPANY_USER ni COMPANY_VIEWER.
```

---

## 🚀 Inicio Rápido

### 1. Verificar que los servidores estén corriendo

El script `start-dev.ps1` debería haber abierto **2 ventanas de PowerShell**:
- **Backend** (puerto 3001) - ventana con texto Magenta
- **Frontend** (puerto 3000) - ventana con texto Cyan

Si las ventanas no se abrieron, ejecuta manualmente:
```powershell
./start-dev.ps1
```

### 2. Verificar Backend

Abre el navegador y visita:
```
http://localhost:3001/health
```

Deberías ver:
```json
{
  "status": "ok",
  "timestamp": "2025-11-10T..."
}
```

### 3. Verificar Frontend

Abre el navegador y visita:
```
http://localhost:3000
```

Deberías ver la landing page de CompensaTuViaje.

---

## 🔬 Pruebas con Postman

### A. Importar Colección

1. Abre Postman
2. Importa el archivo: `CompensaTuViaje API - Complete Collection.postman_collection.json`
3. Configura el environment con:
   - Variable: `base_url`
   - Valor: `http://localhost:3001`

### B. Flujo de Pruebas Básico

#### 1️⃣ Health Check
```
GET {{base_url}}/health
```
**Resultado Esperado**: Status 200, `{"status": "ok"}`

---

#### 2️⃣ Login SuperAdmin
```
POST {{base_url}}/api/auth/login

Body:
{
  "email": "superadmin@compensatuviaje.com",
  "password": "ManuAravena2025@ct.com-dev!"
}
```

**Resultado Esperado**:
- Status: 200
- Response incluye `accessToken` y `refreshToken`
- El script de Postman guarda automáticamente los tokens en variables de entorno

**Datos del Usuario**:
```json
{
  "user": {
    "id": "uuid",
    "email": "superadmin@compensatuviaje.com",
    "name": "Super Administrador",
    "roles": ["SUPERADMIN"]
  },
  "accessToken": "eyJhbGc...",
  "refreshToken": "eyJhbGc..."
}
```

---

#### 3️⃣ Get My Profile (Autenticado)
```
GET {{base_url}}/api/auth/me
Authorization: Bearer {{access_token}}
```

**Resultado Esperado**:
- Status: 200
- Datos del perfil del usuario autenticado

---

#### 4️⃣ List Companies (SuperAdmin)
```
GET {{base_url}}/api/onboard/companies?page=1&limit=10
Authorization: Bearer {{access_token}}
```

**Resultado Esperado**:
- Status: 200
- Lista que incluye LATAM Airlines Group S.A.

```json
{
  "success": true,
  "data": {
    "companies": [
      {
        "id": "uuid",
        "razonSocial": "LATAM Airlines Group S.A.",
        "nombreComercial": "LATAM Airlines",
        "rut": "89862200-2",
        "status": "registered",
        "createdAt": "..."
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 1
    }
  }
}
```

---

#### 5️⃣ Register New Company (Público - Sin Auth)
```
POST {{base_url}}/api/onboard/companies

Body:
{
  "razonSocial": "Sky Airline S.A.",
  "nombreFantasia": "SKY Airline",
  "rut": "96810370-9",
  "giro": "Transporte aéreo de pasajeros",
  "direccion": "Av. Lib. Bernardo O'Higgins 949, Santiago",
  "comuna": "Santiago",
  "region": "Región Metropolitana",
  "telefono": "+56226234500",
  "website": "https://www.skyairline.com",
  "adminUser": {
    "name": "Holger Paulmann",
    "email": "holger.paulmann@sky.cl",
    "password": "Sky2025!",
    "firstName": "Holger",
    "lastName": "Paulmann",
    "position": "CEO",
    "phone": "+56912340000"
  }
}
```

**Resultado Esperado**:
- Status: 201
- Nueva empresa registrada con estado `registered`
- Usuario administrador creado automáticamente

---

#### 6️⃣ Login con Usuario de Empresa
```
POST {{base_url}}/api/auth/login

Body:
{
  "email": "admin@latam.com",
  "password": "Latam2025!"
}
```

**Resultado Esperado**:
- Status: 200
- Tokens de acceso
- Datos del usuario con rol `COMPANY_ADMIN`

---

### C. Pruebas de Documentos (MOD-ONBOARD)

⚠️ **Nota**: Para estas pruebas necesitas archivos PDF/imagen

#### 1️⃣ Upload Document - Escritura de Constitución
```
POST {{base_url}}/api/onboard/documents/{{company_id}}/documents
Authorization: Bearer {{access_token}}
Content-Type: multipart/form-data

Form Data:
- document: [archivo.pdf]
- documentType: escritura_constitucion
- description: Escritura de constitución de la empresa
```

#### 2️⃣ Upload Document - RUT Empresa
```
POST {{base_url}}/api/onboard/documents/{{company_id}}/documents
Authorization: Bearer {{access_token}}

Form Data:
- document: [archivo.pdf]
- documentType: rut_empresa
- description: Certificado de RUT vigente
```

#### 3️⃣ List Company Documents
```
GET {{base_url}}/api/onboard/documents/{{company_id}}/documents
Authorization: Bearer {{access_token}}
```

---

### D. Pruebas de Verificación (MOD-VERIFY)

#### 1️⃣ Add Company Domain
```
POST {{base_url}}/api/onboard/admin/verification/{{company_id}}/domains
Authorization: Bearer {{access_token}} (SuperAdmin)

Body:
{
  "domain": "skyairline.com"
}
```

#### 2️⃣ Verify Domain
```
PUT {{base_url}}/api/onboard/admin/verification/domains/{{domain_id}}/verify
Authorization: Bearer {{access_token}} (SuperAdmin)

Body:
{
  "notes": "Dominio verificado mediante DNS y documentación oficial"
}
```

#### 3️⃣ Get Pending Verifications
```
GET {{base_url}}/api/onboard/admin/verification/pending
Authorization: Bearer {{access_token}} (SuperAdmin)
```

---

## 🌐 Pruebas en el Frontend

### 1. Landing Page
```
http://localhost:3000
```
**Validar**:
- Hero section visible
- Navegación funcional
- Footer con links

### 2. Login
```
http://localhost:3000/login
```

**Pruebas**:
1. Login con SuperAdmin:
   - Email: `superadmin@compensatuviaje.com`
   - Password: `ManuAravena2025@ct.com-dev!`
   - Debería redirigir a dashboard de admin

2. Login con LATAM Admin:
   - Email: `admin@latam.com`
   - Password: `Latam2025!`
   - Debería redirigir a dashboard de empresa

3. Login con credenciales incorrectas:
   - Debería mostrar error

### 3. Register (Wizard)
```
http://localhost:3000/register
```

**Flujo del Wizard**:
1. **Paso 1**: Información de la empresa
   - Razón Social
   - RUT
   - Giro
   - Dirección

2. **Paso 2**: Información de contacto
   - Teléfono
   - Email corporativo
   - Website

3. **Paso 3**: Usuario administrador
   - Nombre
   - Email
   - Password (debe cumplir requisitos)

4. **Paso 4**: Confirmación
   - Revisar todos los datos
   - Enviar registro

### 4. Company Onboarding
```
http://localhost:3000/onboarding
```

**Requiere**: Login como usuario de empresa

**Validar**:
- Estado del onboarding (paso actual)
- Carga de documentos
- Verificación de dominio
- Timeline de progreso

### 5. Admin Dashboard
```
http://localhost:3000/admin
```

**Requiere**: Login como SuperAdmin

**Funcionalidades**:
- **Verification Panel**: Aprobar/rechazar empresas
- **Batch Upload**: Carga masiva de datos (MOD-UPLOAD)
- Lista de empresas registradas
- Estadísticas del sistema

---

## 📊 Datos de Prueba en la Base de Datos

### Empresa LATAM Airlines
```sql
-- Company
razonSocial: LATAM Airlines Group S.A.
rut: 89862200-2
status: registered
slugPublico: latam-airlines

-- Dominios Verificados
- latam.com (verified: true)
- latamairlines.com (verified: true)

-- Usuarios
1. admin@latam.com (COMPANY_ADMIN)
2. maria.gonzalez@latam.com (COMPANY_USER)
3. carlos.rodriguez@latam.com (COMPANY_USER)
```

### Roles del Sistema
1. **SUPERADMIN**: Acceso total (19 permisos)
2. **COMPANY_ADMIN**: Administrador de empresa (14 permisos)

⚠️ **Cambios importantes**:
- Eliminados roles: COMPANY_USER y COMPANY_VIEWER
- Eliminados permisos de MOD-UPLOAD (3 permisos)
- Total de permisos del sistema: 19

### Catálogos Cargados
- **Transport Types**: 1 (Aviación)
- **Service Classes**: 4 (Economy, Premium Economy, Business, First)
- **Emission Factors**: 6 (narrow_body y wide_body por clase)
- **Roles**: 2 (SUPERADMIN, COMPANY_ADMIN)
- **Permissions**: 19 (sin MOD-UPLOAD ni MOD-PUBLIC)

---

## 🔍 Endpoints Disponibles

### 🏥 Health & Info
- `GET /health` - Health check
- `GET /api/info` - Información de la API

### 🔐 Authentication
- `POST /api/auth/login` - Login
- `POST /api/auth/refresh` - Refresh token
- `GET /api/auth/me` - Perfil del usuario
- `POST /api/auth/logout` - Logout

### 🏢 Companies (Onboarding)
- `POST /api/onboard/companies` - Registrar empresa (público)
- `GET /api/onboard/companies` - Listar empresas (admin)
- `GET /api/onboard/companies/:id` - Detalle de empresa
- `PUT /api/onboard/companies/:id` - Actualizar empresa
- `PUT /api/onboard/companies/:id/status` - Cambiar estado
- `GET /api/onboard/companies/get/stats` - Estadísticas

### 📄 Documents
- `POST /api/onboard/documents/:companyId/documents` - Subir documento
- `GET /api/onboard/documents/:companyId/documents` - Listar documentos
- `GET /api/onboard/documents/:id/download` - Descargar documento
- `DELETE /api/onboard/documents/:id` - Eliminar documento
- `GET /api/onboard/documents/config` - Configuración de documentos

### ✅ Verification (Admin)
- `POST /api/onboard/admin/verification/:companyId/domains` - Agregar dominio
- `GET /api/onboard/admin/verification/:companyId/domains` - Listar dominios
- `PUT /api/onboard/admin/verification/domains/:id/verify` - Verificar dominio
- `GET /api/onboard/admin/verification/pending` - Verificaciones pendientes
- `GET /api/onboard/admin/verification/stats` - Estadísticas

### 📊 Dashboard (NUEVO)
- `GET /api/dashboard/superadmin` - Dashboard para SUPERADMIN con filtros
- `GET /api/dashboard/company` - Dashboard para COMPANY_ADMIN
- `GET /api/dashboard/verifications/stats` - Estadísticas de verificaciones

**Dashboard SuperAdmin - Parámetros de filtro**:
```
GET /api/dashboard/superadmin?dateFrom=2025-01-01&dateTo=2025-12-31&companyStatus=registered&searchTerm=LATAM
```
- `dateFrom`: Fecha inicio (ISO 8601)
- `dateTo`: Fecha fin (ISO 8601) 
- `companyStatus`: Estado (registered, active, suspended, etc.)
- `searchTerm`: Búsqueda en razón social, RUT o nombre comercial

**Dashboard Company Admin**:
```
GET /api/dashboard/company
```
Retorna estadísticas de la empresa del usuario autenticado.

### 📊 Dashboard Onboarding (Legacy)
- `GET /api/onboard/dashboard/company/:id` - Dashboard de empresa
- `GET /api/onboard/dashboard/progress/:id` - Progreso del onboarding
- `GET /api/onboard/dashboard/timeline/:id` - Timeline de eventos
- `GET /api/onboard/dashboard/admin` - Dashboard administrativo

---

## ✅ Checklist de Validación

### Backend (MOD-AUTH)
- [ ] Health check responde correctamente
- [ ] Login SuperAdmin funciona
- [ ] Login LATAM Admin funciona
- [ ] Token JWT se genera correctamente
- [ ] Refresh token funciona
- [ ] Endpoint `/me` retorna datos del usuario
- [ ] Logout funciona

### Backend (MOD-ONBOARD)
- [ ] Registro de nueva empresa funciona
- [ ] Lista de empresas (admin) funciona
- [ ] Detalle de empresa funciona
- [ ] Cambio de estado de empresa funciona
- [ ] Upload de documentos funciona
- [ ] Lista de documentos funciona
- [ ] Verificación de dominios funciona

### Frontend
- [ ] Landing page carga correctamente
- [ ] Login page funciona
- [ ] Register wizard completo funciona
- [ ] Dashboard de empresa muestra datos
- [ ] Admin dashboard muestra empresas
- [ ] Verification Panel funcional
- [ ] Navegación entre rutas funciona
- [ ] Logout funciona

### Base de Datos
- [ ] SuperAdmin existe y puede loguearse
- [ ] Empresa LATAM existe
- [ ] Usuarios de LATAM existen
- [ ] Dominios de LATAM están verificados
- [ ] Roles y permisos están correctos
- [ ] Catálogos cargados (transport types, service classes, emission factors)

---

## 🐛 Troubleshooting

### Backend no inicia
```bash
cd compensatuviajeback
npm install
npm run dev
```

### Frontend no inicia
```bash
cd compensatuviajefront
npm install
npm start
```

### Error de base de datos
```bash
cd compensatuviajeback
npx prisma migrate deploy
npx prisma db seed
```

### Variables de entorno
Verificar que existe `compensatuviajeback/.env` con:
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/compensatuviaje"
JWT_SECRET="tu-secret-key-super-segura-aqui"
JWT_REFRESH_SECRET="tu-refresh-secret-key-super-segura-aqui"
```

---

## 📝 Notas Importantes

1. **Postman**: Los scripts automáticos guardan los tokens en variables de entorno
2. **CORS**: El backend acepta peticiones desde `http://localhost:3000`
3. **Archivos**: Los documentos se guardan en `compensatuviajeback/uploads/`
4. **Logs**: Los logs del servidor se guardan en `compensatuviajeback/logs/`
5. **Seguridad**: Las passwords se hashean con bcrypt (8 rounds en dev)

---

## 🚀 Próximos Pasos

Una vez validado el funcionamiento básico:

1. **MOD-CALC**: Cálculo de emisiones de CO2 (tu compañero s2. **MOD-CERTIFICATE**: Generación de certificados
3. **MOD-PAYMENT**: Integración de pagos

⚠️ **Módulos eliminados**:
- ~~MOD-UPLOAD~~: Ya no es necesario (el módulo CALC maneja todo)
- ~~MOD-PUBLIC~~: No se implementará

--- ~~MOD-UPLOAD~~: Ya no es necesario (el módulo CALC maneja todo)
- ~~MOD-PUBLIC~~: No se implementará

---

**Fecha de creación**: 10 de Noviembre, 2025  
**Sistema**: CompensaTuViaje v1.0  
**Módulos activos**: AUTH, ONBOARD (Companies, Documents, Verification)
