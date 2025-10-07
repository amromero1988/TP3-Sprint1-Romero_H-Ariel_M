import express from 'express';

const app = express();
const PORT = 3000;

// Página principal con formulario HTML
app.get('/', (req, res) => {
  res.send(`
    <html>
      <head>
        <title>Ingresar edad</title>
        <style>
          body {
            background: linear-gradient(135deg, #1f1c2c, #928DAB);
            color: white;
            font-family: Arial, sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
          }
          .form-container {
            background-color: rgba(255, 255, 255, 0.1);
            padding: 40px;
            border-radius: 15px;
            box-shadow: 0 0 15px rgba(0, 0, 0, 0.3);
            text-align: center;
          }
          input[type="number"] {
            padding: 10px;
            width: 200px;
            border: none;
            border-radius: 8px;
            margin-top: 10px;
            margin-bottom: 20px;
            font-size: 16px;
            text-align: center;
          }
          button {
            padding: 10px 20px;
            border: none;
            border-radius: 8px;
            background-color: #00ffcc;
            color: #1f1c2c;
            font-weight: bold;
            cursor: pointer;
            transition: 0.3s;
          }
          button:hover {
            background-color: #14b8a6;
          }
        </style>
      </head>
      <body>
        <div class="form-container">
          <h1>🧾 Ingresá tu edad</h1>
          <form action="/profile" method="get">
            <input type="number" name="edad" placeholder="Ej: 25" required />
            <br>
            <button type="submit">Enviar</button>
          </form>
        </div>
      </body>
    </html>
  `);
});

// Ruta GET con parámetro de consulta (edad)
app.get('/profile', (req, res) => {
  const edad = req.query.edad;

  console.log(`Edad recibida: ${edad}`);

  res.send(`
    <html>
      <head>
        <title>Perfil</title>
        <style>
          body {
            background: radial-gradient(circle at top, #0f2027, #203a43, #2c5364);
            color: white;
            font-family: Arial, sans-serif;
            text-align: center;
            padding-top: 100px;
          }
          a {
            color: #00ffcc;
            text-decoration: none;
            border: 2px solid #00ffcc;
            padding: 10px 20px;
            border-radius: 10px;
            display: inline-block;
            margin-top: 20px;
            transition: 0.3s;
          }
          a:hover {
            background-color: #00ffcc;
            color: #0f2027;
          }
        </style>
      </head>
      <body>
        <h1>📄 Perfil del usuario</h1>
        <h2>Edad ingresada: <span style="color:#00ffcc;">${edad}</span> años</h2>
        <a href="/">⬅ Volver</a>
      </body>
    </html>
  `);
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
});
