# Compensa tu Viaje# Compensa tu Viaje - Landing Page



Plataforma para la gestión de compensación de emisiones de carbono en viajes corporativos.Una plataforma moderna y elegante para el cálculo y compensación de huella de carbono, desarrollada con **React** y **Node.js**.



## 📁 Estructura del Proyecto## 🌱 Características Principales



Este proyecto está dividido en dos aplicaciones principales:- **Calculadora de Huella de Carbono**: Calcula emisiones según tipo de transporte, distancia y pasajeros

- **Diseño Responsivo**: Optimizado para desktop, tablet y móvil

```- **Interfaz Intuitiva**: Inspirada en el diseño original con mejoras UX/UI

compensatuviajelanding/- **API Backend**: Servidor Node.js/Express para cálculos y datos

├── compensatuviajefront/    # Frontend React- **Paleta de Colores Original**: Verde, azul y amarillo manteniendo la identidad visual

├── compensatuviajeback/     # Backend Express + Prisma

└── docs/                    # Documentación## 🚀 Tecnologías Utilizadas

```

### Frontend

### 🎨 Frontend (React)- **React 18** - Biblioteca de UI

- Puerto: **3000**- **CSS3** - Estilos modernos con variables CSS

- Tecnologías: React 18.3.1, React Router, Axios- **Responsive Design** - Mobile-first approach

- [Ver documentación →](./compensatuviajefront/README.md)

### Backend  

### ⚙️ Backend (Node.js + Express)- **Node.js** - Runtime de JavaScript

- Puerto: **3001**- **Express.js** - Framework web minimalista

- Tecnologías: Express, Prisma, PostgreSQL, JWT- **CORS** - Habilitado para desarrollo

- [Ver documentación →](./compensatuviajeback/README.md)- **Helmet** - Seguridad HTTP

- **Rate Limiting** - Protección contra spam

## 🚀 Inicio Rápido

## 📦 Estructura del Proyecto

### Prerrequisitos

```

- Node.js 18+ y npmcompensatuviajelanding/

- PostgreSQL 14+├── client/                 # Aplicación React

- Redis (opcional, para rate limiting)│   ├── src/

│   │   ├── components/     # Componentes React

### Instalación Completa│   │   │   ├── Header.js   # Navegación principal

│   │   │   ├── Hero.js     # Sección hero con CTA

#### 1. Clonar el repositorio│   │   │   ├── Features.js # Calculadora y métodos de pago

│   │   │   ├── Compensation.js # Info sobre compensación

```bash│   │   │   ├── Testimonials.js # Testimonios de usuarios

git clone <repository-url>│   │   │   ├── FAQ.js      # Preguntas frecuentes

cd compensatuviajelanding│   │   │   └── Footer.js   # Footer con paisaje

```│   │   ├── App.js          # Componente principal

│   │   └── App.css         # Estilos globales

#### 2. Configurar Backend│   └── public/             # Archivos estáticos

├── server/                 # API Backend

```bash│   ├── index.js           # Servidor Express principal

cd compensatuviajeback│   ├── package.json       # Dependencias backend

│   └── .env.example       # Variables de entorno ejemplo

# Instalar dependencias├── package.json           # Scripts principales

npm install└── README.md             # Documentación

```

# Configurar variables de entorno

cp .env.example .env## 🛠️ Instalación y Configuración

# Editar .env con tus credenciales

### Prerrequisitos

# Ejecutar migraciones- Node.js (v16 o superior)

npx prisma migrate dev- npm o yarn



# Iniciar servidor### Instalación Completa

npm run dev

```1. **Clonar/descargar** el proyecto

2. **Instalar todas las dependencias**:

El backend estará en: `http://localhost:3001`   ```bash

   npm run install-all

#### 3. Configurar Frontend   ```



```bash3. **Configurar variables de entorno** (opcional):

cd ../compensatuviajefront   ```bash

   cd server

# Instalar dependencias   cp .env.example .env

npm install   # Editar .env con tus configuraciones

   ```

# Configurar variables de entorno

cp .env.example .env### Desarrollo

# Verificar que REACT_APP_API_URL=http://localhost:3001/api

**Ejecutar ambos servidores simultáneamente**:

# Iniciar aplicación```bash

npm startnpm run dev

``````



El frontend estará en: `http://localhost:3000`**O ejecutar por separado**:



## 🔑 Características PrincipalesBackend (Puerto 5000):

```bash

### Para Usuariosnpm run server

- ✅ Registro de empresas (wizard de 4 pasos)```

- ✅ Autenticación con JWT

- ✅ Dashboard personalizadoFrontend (Puerto 3000):

- ✅ Gestión de información de empresa```bash

- ✅ Carga de documentosnpm run client

- ✅ Calculadora de emisiones de CO₂```

- ✅ Estado del proceso de onboarding

## 🌐 URLs de Desarrollo

### Para Administradores

- ✅ Panel de verificación de empresas- **Frontend**: http://localhost:3000

- ✅ Aprobación/rechazo de documentos- **Backend API**: http://localhost:5000

- ✅ Carga masiva de viajes (batch upload)- **Health Check**: http://localhost:5000/api/health

- ✅ Dashboard con estadísticas

- ✅ Gestión de usuarios## 📋 Funcionalidades Implementadas



## 🔐 Autenticación### ✅ Completadas

- [x] Header con navegación responsiva

El sistema usa JWT con dos tokens:- [x] **Hero section con imagen real de paisaje natural**

- [x] Sección de métodos de pago (Visa, PayPal, Apple Pay, etc.)

- **Access Token**: Expira en 15 minutos- [x] Calculadora de huella de carbono funcional

- **Refresh Token**: Usado para renovar el access token- [x] **Sección de compensación con imagen real de montañas**

- [x] Testimonios de usuarios con avatars emoji

El frontend maneja automáticamente la renovación de tokens mediante interceptores de Axios.- [x] FAQ con acordeón interactivo

- [x] **Footer con imagen real de terrazas de arroz**

## 📡 API Endpoints Principales- [x] API backend para cálculos de carbono

- [x] Diseño responsivo completo

### Públicos- [x] **Animaciones CSS suaves y efectos hover**

- `POST /api/auth/login` - Login- [x] **Sistema de carga de imágenes con fallbacks**

- `POST /api/onboard/companies` - Registro de empresa- [x] **Overlays optimizados para mejor legibilidad**



### Protegidos (requieren token)### 🔄 Próximas Mejoras

- `GET /api/auth/me` - Usuario actual- [ ] Integración con pasarelas de pago reales

- `POST /api/auth/logout` - Cerrar sesión- [ ] Base de datos para almacenar cálculos

- `POST /api/auth/refresh` - Renovar token- [ ] Sistema de autenticación de usuarios

- `GET /api/onboard/companies/:id` - Datos de empresa- [ ] Dashboard de usuario personalizado

- `PUT /api/onboard/companies/:id` - Actualizar empresa- [ ] Integración con APIs de proyectos ambientales reales

- `POST /api/onboard/companies/:id/documents` - Subir documentos- [ ] Modo oscuro/claro

- [ ] Tests unitarios y de integración

## 🗂️ Módulos del Sistema

## 🎨 Paleta de Colores

### 1. Módulo de Autenticación (MOD-AUTH)

- Login/logout de usuarios```css

- Registro de empresas:root {

- Recuperación de contraseña  --primary-green: #22C55E;     /* Verde principal */

- Gestión de sesiones con JWT  --primary-blue: #3B82F6;      /* Azul del hero */

- Rutas protegidas  --accent-yellow: #EAB308;     /* Amarillo del CTA */

  --dark-bg: #1E293B;          /* Fondo oscuro */

### 2. Módulo de Onboarding (MOD-ONBOARD)  --light-bg: #F8FAFC;         /* Fondo claro */

- Wizard de registro (4 pasos)  --text-dark: #1E293B;        /* Texto principal */

- Gestión de información empresarial  --text-light: #64748B;       /* Texto secundario */

- Carga de documentos  --white: #FFFFFF;            /* Blanco */

- Estado del proceso}

- Edición de datos```



### 3. Módulo de Verificación (MOD-VERIFY)## 🚀 Producción

- Panel de verificación para admins

- Revisión de documentosPara construir la versión de producción:

- Aprobación/rechazo de empresas

- Notificaciones por email```bash

npm run build

### 4. Módulo de Carga Masiva (MOD-UPLOAD)```

- Upload de archivos CSV/Excel

- Validación de datos## 🤝 Contribución

- Procesamiento por lotes

- Reporte de errores1. Fork del proyecto

2. Crear rama feature (`git checkout -b feature/AmazingFeature`)

## 🛠️ Desarrollo3. Commit cambios (`git commit -m 'Add some AmazingFeature'`)

4. Push a la rama (`git push origin feature/AmazingFeature`)

### Stack Tecnológico5. Abrir Pull Request



**Frontend:**## 📝 Notas de Desarrollo

- React 18.3.1

- React Router DOM 6- **Responsive**: Mobile-first design implementado

- Axios- **Performance**: Imágenes optimizadas y lazy loading considerado

- CSS3 (sin frameworks)- **SEO**: Meta tags y estructura semántica preparada

- **Accesibilidad**: ARIA labels y navegación por teclado

**Backend:**- **Cross-browser**: Compatible con navegadores modernos

- Node.js + Express

- Prisma ORM## 📄 Licencia

- PostgreSQL

- JWT (jsonwebtoken)MIT License - ver archivo [LICENSE](LICENSE) para detalles.

- Bcrypt (hashing)

- Winston (logging)---

- Multer (file upload)

- Helmet (security)**Desarrollado con 💚 para un planeta más sostenible**

## 🧪 Testing

### Frontend
```bash
cd compensatuviajefront
npm test
```

### Backend
```bash
cd compensatuviajeback
npm test
```

## 📦 Deployment

### Frontend (Build)
```bash
cd compensatuviajefront
npm run build
# Servir carpeta /build con Nginx, Apache, etc.
```

### Backend (Producción)
```bash
cd compensatuviajeback

# Configurar .env para producción
NODE_ENV=production

# Aplicar migraciones
npx prisma migrate deploy

# Iniciar con PM2
pm2 start server.js --name compensatuviaje-api
```

## 🔒 Seguridad

- ✅ JWT con refresh tokens
- ✅ Hashing de contraseñas (bcrypt)
- ✅ Rate limiting (100 req/15min)
- ✅ CORS configurado
- ✅ Helmet para headers de seguridad
- ✅ Validación de inputs (express-validator + Joi)
- ✅ Sanitización de datos
- ✅ HTTPS en producción (recomendado)

## 🐛 Troubleshooting

### El frontend no conecta con el backend
1. Verificar que el backend esté corriendo en puerto 3001
2. Revisar `REACT_APP_API_URL` en `.env` del frontend
3. Verificar CORS en el backend

### Error de base de datos
1. Verificar que PostgreSQL esté corriendo
2. Revisar `DATABASE_URL` en `.env` del backend
3. Ejecutar migraciones: `npx prisma migrate dev`

### Tokens expirados constantemente
1. Verificar que el refresh token esté funcionando
2. Revisar interceptores de Axios en `api.js`
3. Verificar `JWT_EXPIRES_IN` en `.env`

## 📚 Documentación Adicional

- [Frontend README](./compensatuviajefront/README.md)
- [Backend README](./compensatuviajeback/README.md)
- [Guía de Integración](./INTEGRACION_BACKEND.md)

## 👥 Equipo

- **Frontend**: Desarrollo React y UI/UX
- **Backend**: API REST y base de datos

## 📝 Licencia

Privado - Todos los derechos reservados

## 📞 Contacto

Para soporte o dudas del proyecto, contactar al equipo de desarrollo.
