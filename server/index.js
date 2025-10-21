const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware de seguridad
app.use(helmet());
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100 // máximo 100 requests por ventana
});
app.use(limiter);

// Middleware para parsear JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Ruta básica
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Compensa tu Viaje API funcionando' });
});

// Ruta para calcular huella de carbono (simulada)
app.post('/api/calculate-carbon', (req, res) => {
  try {
    const { transportType, distance, passengers } = req.body;
    
    // Factores de emisión simulados (kg CO2 por km por pasajero)
    const emissionFactors = {
      plane: 0.255,
      car: 0.192,
      bus: 0.089,
      train: 0.041
    };
    
    const factor = emissionFactors[transportType] || 0.2;
    const totalEmissions = (distance * factor) / (passengers || 1);
    const compensationCost = totalEmissions * 25; // $25 por tonelada CO2
    
    res.json({
      success: true,
      data: {
        emissions: Math.round(totalEmissions * 100) / 100,
        cost: Math.round(compensationCost * 100) / 100,
        trees: Math.round(totalEmissions / 22), // árboles equivalentes
        transportType,
        distance,
        passengers
      }
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error al calcular la huella de carbono'
    });
  }
});

// Ruta para obtener testimonios
app.get('/api/testimonials', (req, res) => {
  const testimonials = [
    {
      id: 1,
      name: "Laura Sánchez",
      role: "Ecologista y viajera consciente",
      message: "Compensa tu Viaje me ayudó a entender mi huella de carbono, ¡ahora puedo compensar mi impacto en el mundo!",
      rating: 5,
      avatar: "/images/laura.jpg"
    },
    {
      id: 2,
      name: "Carlos Mendoza", 
      role: "Aventurero y defensor del medio ambiente",
      message: "La calculadora es muy intuitiva y me ofreció resultados detallados sobre mis hábitos. ¡Una herramienta imprescindible para cualquier viajero!",
      rating: 5,
      avatar: "/images/carlos.jpg"
    },
    {
      id: 3,
      name: "Ana López",
      role: "Bloguera sobre sostenibilidad y viajes", 
      message: "Gracias a Compensa tu Viaje, he aprendido cómo mis decisiones afectan el planeta. ¡Definitivamente lo recomendaré a mis amigos!",
      rating: 5,
      avatar: "/images/ana.jpg"
    }
  ];
  
  res.json({ success: true, data: testimonials });
});

// Manejo de errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Error interno del servidor'
  });
});

// Ruta 404
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Ruta no encontrada'
  });
});

app.listen(PORT, () => {
  console.log(`🌱 Servidor corriendo en puerto ${PORT}`);
  console.log(`🔗 Health check: http://localhost:${PORT}/api/health`);
});

module.exports = app;