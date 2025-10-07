import express from 'express';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para parsear JSON
app.use(express.json());

// Base de datos simulada de usuarios
const usuarios = {
  '123': { id: '123', nombre: 'Juan', email: 'juan@email.com', edad: 25 },
  '456': { id: '456', nombre: 'María', email: 'maria@email.com', edad: 30 },
  '789': { id: '789', nombre: 'Pedro', email: 'pedro@email.com', edad: 28 }
};

// Ruta principal
app.get('/', (req, res) => {
  res.json({
    mensaje: 'API de Usuarios',
    endpoints: {
      'GET /user/:id': 'Obtener perfil de usuario por ID',
      'GET /users': 'Listar todos los usuarios'
    }
  });
});

// Listar todos los usuarios
app.get('/users', (req, res) => {
  res.json({
    exito: true,
    cantidad: Object.keys(usuarios).length,
    datos: Object.values(usuarios)
  });
});

// Obtener usuario por ID con validación
app.get('/user/:id', (req, res) => {
  const { id } = req.params;
  
  // Validar que el ID no esté vacío
  if (!id || id.trim() === '') {
    return res.status(400).json({
      exito: false,
      error: 'El ID del usuario es requerido'
    });
  }
  
  // Buscar el usuario
  const usuario = usuarios[id];
  
  // Validar que el usuario exista
  if (!usuario) {
    console.log(`⚠️  Usuario no encontrado: ${id}`);
    return res.status(404).json({
      exito: false,
      error: `Usuario con ID ${id} no encontrado`,
      sugerencia: 'Verifica que el ID sea correcto'
    });
  }
  
  // Usuario encontrado exitosamente
  console.log(`✓ Usuario solicitado: ${id} - ${usuario.nombre}`);
  
  res.json({
    exito: true,
    datos: usuario
  });
});

// Ruta con múltiples parámetros (ejemplo avanzado)
app.get('/user/:id/posts/:postId', (req, res) => {
  const { id, postId } = req.params;
  
  res.json({
    exito: true,
    mensaje: `Post ${postId} del usuario ${id}`,
    datos: {
      userId: id,
      postId: postId,
      titulo: 'Post de ejemplo',
      contenido: 'Este es un ejemplo de ruta con múltiples parámetros'
    }
  });
});

// Manejo de rutas no encontradas (404)
app.use((req, res) => {
  res.status(404).json({
    exito: false,
    error: 'Ruta no encontrada',
    ruta: req.originalUrl
  });
});

// Manejo de errores generales
app.use((err, req, res, next) => {
  console.error('❌ Error:', err.stack);
  res.status(500).json({
    exito: false,
    error: 'Error interno del servidor'
  });
});

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`\n🚀 Servidor iniciado exitosamente`);
  console.log(`📍 URL: http://localhost:${PORT}`);
  console.log(`⏰ Hora: ${new Date().toLocaleString('es-AR')}`);
  console.log(`\n📋 Rutas disponibles:`);
  console.log(`   GET /               - Información de la API`);
  console.log(`   GET /users          - Listar usuarios`);
  console.log(`   GET /user/:id       - Obtener usuario específico\n`);
});