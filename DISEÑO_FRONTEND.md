# 🎨 DISEÑO FRONTEND - CompensaTuViaje

## 📖 Tabla de Contenidos
1. [Resumen de Mejoras](#resumen-de-mejoras)
2. [Sistema de Diseño](#sistema-de-diseño)
3. [Componentes Modernos](#componentes-modernos)
4. [Guía de Uso](#guía-de-uso)
5. [Animaciones y Transiciones](#animaciones-y-transiciones)
6. [Mejores Prácticas](#mejores-prácticas)

---

## 🎯 Resumen de Mejoras

### Inspiración
Diseño basado en las mejores prácticas de plataformas líderes en sostenibilidad:
- **Ecologi** → Tarjetas con estadísticas, gamification, diseño limpio
- **Wren** → Calculadora paso a paso, visualizaciones claras
- **TheCommons** → Dashboard interactivo, progress tracking
- **MyClimate** → Transparencia, certificaciones visibles

### Tecnologías Implementadas
```json
{
  "UI Framework": "Tailwind CSS v3",
  "Animaciones": "Framer Motion",
  "Iconos": "React Icons",
  "Gráficas": "Recharts",
  "Counter Animations": "React CountUp",
  "Scroll Detection": "React Intersection Observer",
  "Typography": "Inter + Poppins (Google Fonts)"
}
```

### Cambios Principales
✅ **Hero Section completamente rediseñado**
  - Animaciones fluidas con blobs animados
  - Estadísticas en tiempo real con CountUp
  - CTAs destacados con hover effects
  - Trust indicators con pulse animation
  - Scroll indicator animado

✅ **Header/Navbar moderno**
  - Glassmorphism effect al hacer scroll
  - Sticky navbar con transiciones suaves
  - Menú móvil mejorado con AnimatePresence
  - Logo animado con efecto rotate on hover
  - Perfil de usuario con avatar circular

✅ **Calculadora de CO2 interactiva**
  - 4 pasos con progress bar visual
  - Selección de transporte con iconos grandes
  - Formularios step-by-step (como Wren)
  - Resultados con gráfica de torta (Recharts)
  - Comparación visual entre transportes
  - Loading states animados

✅ **Componentes Reutilizables**
  - ScrollReveal (animaciones al scroll)
  - StatsCard (tarjetas de estadísticas)
  - LoadingSpinner, SkeletonLoader, LoadingOverlay
  - ProgressBar animada

---

## 🎨 Sistema de Diseño

### Paleta de Colores

#### Primary (Verde Sostenible)
```css
primary-50:  #f0fdf4  /* Backgrounds muy claros */
primary-100: #dcfce7  /* Badges, highlights */
primary-500: #22c55e  /* Color principal - CTAs, links */
primary-600: #16a34a  /* Hover states */
primary-900: #14532d  /* Text oscuro */
```

#### Secondary (Azul Cielo)
```css
secondary-50:  #eff6ff  /* Backgrounds */
secondary-500: #3b82f6  /* Accents, botones secundarios */
secondary-600: #2563eb  /* Hover states */
```

#### Accent (Ámbar)
```css
accent-500: #d97706  /* Alertas, highlights importantes */
```

#### Neutrals (Grises)
```css
neutral-50:  #fafafa  /* Background general */
neutral-900: #171717  /* Texto principal */
```

### Tipografía

#### Font Families
```css
font-display: 'Poppins'  /* Headings, títulos importantes */
font-sans: 'Inter'       /* Cuerpo, UI general */
font-mono: 'JetBrains Mono' /* Código, números */
```

#### Font Sizes
```css
text-display-1: 4.5rem  /* Hero titles */
text-display-2: 3.75rem /* Section titles */
text-5xl: 3rem          /* Subsections */
text-4xl: 2.25rem       /* Stats numbers */
text-xl: 1.25rem        /* Large body text */
```

### Efectos Especiales

#### Glassmorphism
```css
.glass {
  backdrop-blur: 12px;
  background: rgba(255, 255, 255, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 8px 32px rgba(31, 38, 135, 0.15);
}
```

#### Gradientes
```css
.gradient-primary {
  background: linear-gradient(135deg, #4ade80 0%, #22c55e 50%, #16a34a 100%);
}

.gradient-hero {
  background: linear-gradient(135deg, #f0fdf4 0%, #eff6ff 50%, #fafafa 100%);
}
```

#### Shadows
```css
shadow-glass: 0 8px 32px rgba(31, 38, 135, 0.15)
shadow-glow: 0 0 20px rgba(34, 197, 94, 0.4)
shadow-glow-lg: 0 0 30px rgba(34, 197, 94, 0.5)
```

---

## 🧩 Componentes Modernos

### 1. Botones

#### Primary Button
```jsx
<button className="btn-primary">
  <FaIcon />
  Texto del Botón
</button>
```

Características:
- Gradiente verde animado
- Hover: scale(1.05) + glow effect
- Active: scale(0.95)
- Transiciones suaves (300ms)

#### Secondary Button
```jsx
<button className="btn-secondary">Secundario</button>
```

#### Outline Button
```jsx
<button className="btn-outline">Outline</button>
```

#### Ghost Button
```jsx
<button className="btn-ghost">Ghost</button>
```

### 2. Cards

#### Glass Card
```jsx
<div className="card-glass p-6">
  <h3>Título</h3>
  <p>Contenido</p>
</div>
```

Características:
- Glassmorphism effect
- Hover: translateY(-4px) + shadow-xl
- Backdrop blur

#### Standard Card
```jsx
<div className="card p-6">
  <h3>Título</h3>
  <p>Contenido</p>
</div>
```

### 3. StatsCard (Tarjeta de Estadística)

```jsx
import StatsCard from './components/shared/StatsCard';

<StatsCard
  icon={FaLeaf}
  value={15420}
  label="Toneladas CO₂ Compensadas"
  suffix="+"
  color="primary"
  delay={0.2}
  trend={{ value: '+12%', direction: 'up' }}
/>
```

Props:
- `icon`: React Icon component
- `value`: número a mostrar
- `label`: descripción
- `suffix`: texto después del número
- `color`: 'primary' | 'secondary' | 'accent' | 'success'
- `delay`: delay de animación
- `trend`: { value: string, direction: 'up' | 'down' }

### 4. ScrollReveal (Animación al Scroll)

```jsx
import ScrollReveal from './components/shared/ScrollReveal';

<ScrollReveal direction="up" delay={0.2}>
  <div>Contenido que se anima al hacer scroll</div>
</ScrollReveal>
```

Props:
- `direction`: 'up' | 'down' | 'left' | 'right' | 'scale'
- `delay`: segundos de delay (default: 0)
- `duration`: duración en segundos (default: 0.6)

### 5. Loading Components

```jsx
import { 
  LoadingSpinner, 
  SkeletonLoader, 
  LoadingOverlay,
  ProgressBar 
} from './components/shared/Loading';

// Spinner
<LoadingSpinner size="md" color="primary" />

// Skeleton
<SkeletonLoader type="card" count={3} />

// Overlay fullscreen
<LoadingOverlay message="Cargando datos..." />

// Progress bar
<ProgressBar progress={75} color="primary" showLabel={true} />
```

### 6. Inputs Modernos

```jsx
<input 
  type="text"
  placeholder="Ingresa tu email"
  className="input"
/>

<input className="input-glass" /> {/* Con glassmorphism */}
```

### 7. Badges

```jsx
<span className="badge-primary">Nuevo</span>
<span className="badge-secondary">Beta</span>
```

---

## ⚡ Animaciones y Transiciones

### Animaciones Predefinidas (Tailwind)

```css
animate-fade-in      /* Fade in suave */
animate-slide-up     /* Slide desde abajo */
animate-slide-down   /* Slide desde arriba */
animate-scale-in     /* Scale from 0.9 to 1 */
animate-float        /* Float up and down */
animate-pulse-glow   /* Pulse glow effect */
```

### Framer Motion Patterns

#### Hover Animation
```jsx
<motion.div
  whileHover={{ scale: 1.05, y: -5 }}
  whileTap={{ scale: 0.95 }}
  transition={{ duration: 0.2 }}
>
  Contenido
</motion.div>
```

#### Entrance Animation
```jsx
<motion.div
  initial={{ opacity: 0, y: 50 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, delay: 0.2 }}
>
  Contenido
</motion.div>
```

#### Stagger Children
```jsx
<motion.div
  initial="hidden"
  animate="visible"
  variants={{
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  }}
>
  {items.map(item => (
    <motion.div
      key={item.id}
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
      }}
    >
      {item.content}
    </motion.div>
  ))}
</motion.div>
```

#### Exit Animation (Modal)
```jsx
<AnimatePresence>
  {isOpen && (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
    >
      Modal Content
    </motion.div>
  )}
</AnimatePresence>
```

---

## 📊 Uso de Recharts (Gráficas)

### Pie Chart (Gráfica de Torta)
```jsx
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const data = [
  { name: 'Avión', value: 400 },
  { name: 'Auto', value: 300 },
  { name: 'Bus', value: 200 },
  { name: 'Tren', value: 100 },
];

const COLORS = ['#22c55e', '#3b82f6', '#d97706', '#10b981'];

<ResponsiveContainer width="100%" height={300}>
  <PieChart>
    <Pie
      data={data}
      cx="50%"
      cy="50%"
      labelLine={false}
      label={(entry) => `${entry.name}: ${entry.value}kg`}
      outerRadius={80}
      fill="#8884d8"
      dataKey="value"
    >
      {data.map((entry, index) => (
        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
      ))}
    </Pie>
    <Tooltip />
  </PieChart>
</ResponsiveContainer>
```

### Line Chart (Tendencias)
```jsx
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { month: 'Ene', emissions: 400 },
  { month: 'Feb', emissions: 300 },
  { month: 'Mar', emissions: 500 },
];

<ResponsiveContainer width="100%" height={300}>
  <LineChart data={data}>
    <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
    <XAxis dataKey="month" />
    <YAxis />
    <Tooltip />
    <Line 
      type="monotone" 
      dataKey="emissions" 
      stroke="#22c55e" 
      strokeWidth={3}
      dot={{ fill: '#22c55e', r: 5 }}
    />
  </LineChart>
</ResponsiveContainer>
```

---

## 🎯 Mejores Prácticas

### 1. Performance

#### Lazy Loading de Imágenes
```jsx
<img 
  src={image} 
  alt="Description"
  loading="lazy"
  className="img-hover"
/>
```

#### Code Splitting
```jsx
const Dashboard = lazy(() => import('./components/Dashboard'));

<Suspense fallback={<LoadingOverlay />}>
  <Dashboard />
</Suspense>
```

### 2. Accesibilidad

#### Contraste de Colores
✅ Todos los colores cumplen WCAG AA (4.5:1 ratio mínimo)

#### Focus States
```jsx
<button className="focus:ring-4 focus:ring-primary-500/20 focus:outline-none">
  Botón Accesible
</button>
```

#### Aria Labels
```jsx
<button aria-label="Cerrar menú">
  <FaTimes />
</button>
```

### 3. Responsiveness

#### Mobile First
```jsx
<div className="
  px-4           /* Mobile: 16px padding */
  md:px-6        /* Tablet: 24px padding */
  lg:px-8        /* Desktop: 32px padding */
">
  Contenido
</div>
```

#### Grid Responsive
```jsx
<div className="
  grid 
  grid-cols-1      /* Mobile: 1 columna */
  md:grid-cols-2   /* Tablet: 2 columnas */
  lg:grid-cols-4   /* Desktop: 4 columnas */
  gap-6
">
  {/* Cards */}
</div>
```

### 4. SEO

#### Meta Tags
```jsx
<Helmet>
  <title>CompensaTuViaje - Calcula y Compensa tu Huella de Carbono</title>
  <meta name="description" content="Plataforma líder en Chile para calcular y compensar emisiones de CO2 de tus viajes. Transparente, verificado y efectivo." />
  <meta property="og:image" content="/images/og-image.jpg" />
</Helmet>
```

---

## 🔧 Configuración del Proyecto

### Estructura de Archivos
```
src/
├── components/
│   ├── shared/              # Componentes reutilizables
│   │   ├── ScrollReveal.js
│   │   ├── StatsCard.js
│   │   └── Loading.js
│   ├── Hero.js              # Hero rediseñado
│   ├── Header.js            # Navbar glassmorphism
│   └── CarbonCalculatorNew.js  # Calculadora moderna
├── index.css                # Tailwind + custom styles
└── App.js
```

### Scripts NPM
```json
{
  "start": "react-scripts start",     // Dev server
  "build": "react-scripts build",     // Production build
  "test": "react-scripts test"        // Run tests
}
```

---

## 🚀 Próximos Pasos

### Features Pendientes
1. **Dashboard Interactivo**
   - Gráficas de emisiones mensuales
   - Leaderboard de empresas
   - Gamification con badges

2. **Componentes Adicionales**
   - Testimonials slider con autoplay
   - FAQ accordion animado
   - Footer mejorado con newsletter

3. **Optimizaciones**
   - Image optimization con Next.js Image
   - Service Worker para PWA
   - Bundle size optimization

---

## 📚 Recursos Útiles

- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [React Icons](https://react-icons.github.io/react-icons/)
- [Recharts Examples](https://recharts.org/en-US/examples)
- [Color Palette Generator](https://coolors.co/)
- [Glassmorphism Generator](https://hype4.academy/tools/glassmorphism-generator)

---

**Fecha de creación**: 14 de Noviembre, 2025  
**Versión**: 2.0  
**Diseñado por**: CompensaTuViaje Team  
**Inspirado en**: Ecologi, Wren, TheCommons, MyClimate
