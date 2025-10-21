# Compensa tu Viaje - Landing Page

Una plataforma moderna y elegante para el cálculo y compensación de huella de carbono, desarrollada con **React** y **Node.js**.

## 🌱 Características Principales

- **Calculadora de Huella de Carbono**: Calcula emisiones según tipo de transporte, distancia y pasajeros
- **Diseño Responsivo**: Optimizado para desktop, tablet y móvil
- **Interfaz Intuitiva**: Inspirada en el diseño original con mejoras UX/UI
- **API Backend**: Servidor Node.js/Express para cálculos y datos
- **Paleta de Colores Original**: Verde, azul y amarillo manteniendo la identidad visual

## 🚀 Tecnologías Utilizadas

### Frontend
- **React 18** - Biblioteca de UI
- **CSS3** - Estilos modernos con variables CSS
- **Responsive Design** - Mobile-first approach

### Backend  
- **Node.js** - Runtime de JavaScript
- **Express.js** - Framework web minimalista
- **CORS** - Habilitado para desarrollo
- **Helmet** - Seguridad HTTP
- **Rate Limiting** - Protección contra spam

## 📦 Estructura del Proyecto

```
compensatuviajelanding/
├── client/                 # Aplicación React
│   ├── src/
│   │   ├── components/     # Componentes React
│   │   │   ├── Header.js   # Navegación principal
│   │   │   ├── Hero.js     # Sección hero con CTA
│   │   │   ├── Features.js # Calculadora y métodos de pago
│   │   │   ├── Compensation.js # Info sobre compensación
│   │   │   ├── Testimonials.js # Testimonios de usuarios
│   │   │   ├── FAQ.js      # Preguntas frecuentes
│   │   │   └── Footer.js   # Footer con paisaje
│   │   ├── App.js          # Componente principal
│   │   └── App.css         # Estilos globales
│   └── public/             # Archivos estáticos
├── server/                 # API Backend
│   ├── index.js           # Servidor Express principal
│   ├── package.json       # Dependencias backend
│   └── .env.example       # Variables de entorno ejemplo
├── package.json           # Scripts principales
└── README.md             # Documentación
```

## 🛠️ Instalación y Configuración

### Prerrequisitos
- Node.js (v16 o superior)
- npm o yarn

### Instalación Completa

1. **Clonar/descargar** el proyecto
2. **Instalar todas las dependencias**:
   ```bash
   npm run install-all
   ```

3. **Configurar variables de entorno** (opcional):
   ```bash
   cd server
   cp .env.example .env
   # Editar .env con tus configuraciones
   ```

### Desarrollo

**Ejecutar ambos servidores simultáneamente**:
```bash
npm run dev
```

**O ejecutar por separado**:

Backend (Puerto 5000):
```bash
npm run server
```

Frontend (Puerto 3000):
```bash
npm run client
```

## 🌐 URLs de Desarrollo

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Health Check**: http://localhost:5000/api/health

## 📋 Funcionalidades Implementadas

### ✅ Completadas
- [x] Header con navegación responsiva
- [x] **Hero section con imagen real de paisaje natural**
- [x] Sección de métodos de pago (Visa, PayPal, Apple Pay, etc.)
- [x] Calculadora de huella de carbono funcional
- [x] **Sección de compensación con imagen real de montañas**
- [x] Testimonios de usuarios con avatars emoji
- [x] FAQ con acordeón interactivo
- [x] **Footer con imagen real de terrazas de arroz**
- [x] API backend para cálculos de carbono
- [x] Diseño responsivo completo
- [x] **Animaciones CSS suaves y efectos hover**
- [x] **Sistema de carga de imágenes con fallbacks**
- [x] **Overlays optimizados para mejor legibilidad**

### 🔄 Próximas Mejoras
- [ ] Integración con pasarelas de pago reales
- [ ] Base de datos para almacenar cálculos
- [ ] Sistema de autenticación de usuarios
- [ ] Dashboard de usuario personalizado
- [ ] Integración con APIs de proyectos ambientales reales
- [ ] Modo oscuro/claro
- [ ] Tests unitarios y de integración

## 🎨 Paleta de Colores

```css
:root {
  --primary-green: #22C55E;     /* Verde principal */
  --primary-blue: #3B82F6;      /* Azul del hero */
  --accent-yellow: #EAB308;     /* Amarillo del CTA */
  --dark-bg: #1E293B;          /* Fondo oscuro */
  --light-bg: #F8FAFC;         /* Fondo claro */
  --text-dark: #1E293B;        /* Texto principal */
  --text-light: #64748B;       /* Texto secundario */
  --white: #FFFFFF;            /* Blanco */
}
```

## 🚀 Producción

Para construir la versión de producción:

```bash
npm run build
```

## 🤝 Contribución

1. Fork del proyecto
2. Crear rama feature (`git checkout -b feature/AmazingFeature`)
3. Commit cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir Pull Request

## 📝 Notas de Desarrollo

- **Responsive**: Mobile-first design implementado
- **Performance**: Imágenes optimizadas y lazy loading considerado
- **SEO**: Meta tags y estructura semántica preparada
- **Accesibilidad**: ARIA labels y navegación por teclado
- **Cross-browser**: Compatible con navegadores modernos

## 📄 Licencia

MIT License - ver archivo [LICENSE](LICENSE) para detalles.

---

**Desarrollado con 💚 para un planeta más sostenible**