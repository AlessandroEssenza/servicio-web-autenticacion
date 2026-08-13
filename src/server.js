const express = require("express");
const fs = require("fs");
const path = require("path");
const bcrypt = require("bcryptjs");

const app = express();
const PORT = 3000;

app.use(express.json());

// Archivo donde se guardan los usuarios registrados.
const dataDir = path.join(__dirname, "..", "data");
const usersFile = path.join(dataDir, "users.json");

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

if (!fs.existsSync(usersFile)) {
  fs.writeFileSync(usersFile, "[]");
}

// Lee los usuarios almacenados.
function readUsers() {
  return JSON.parse(fs.readFileSync(usersFile, "utf8"));
}

// Guarda los usuarios actualizados.
function saveUsers(users) {
  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
}

// Ruta de prueba para comprobar que el servicio está funcionando.
app.get("/", (req, res) => {
  res.json({
    mensaje: "Servicio web de autenticación funcionando correctamente"
  });
});

// Registro de un nuevo usuario.
app.post("/api/register", async (req, res) => {
  const { usuario, contraseña } = req.body;

  if (!usuario || !contraseña) {
    return res.status(400).json({
      mensaje: "El usuario y la contraseña son obligatorios"
    });
  }

  if (contraseña.length < 6) {
    return res.status(400).json({
      mensaje: "La contraseña debe tener mínimo 6 caracteres"
    });
  }

  const users = readUsers();

  const usuarioExiste = users.some(
    (item) => item.usuario.toLowerCase() === usuario.toLowerCase()
  );

  if (usuarioExiste) {
    return res.status(409).json({
      mensaje: "El usuario ya está registrado"
    });
  }

  // La contraseña no se guarda directamente; se almacena su hash.
  const contraseñaHash = await bcrypt.hash(contraseña, 10);

  users.push({
    usuario,
    contraseña: contraseñaHash
  });

  saveUsers(users);

  res.status(201).json({
    mensaje: "Usuario registrado correctamente"
  });
});

// Inicio de sesión y validación de credenciales.
app.post("/api/login", async (req, res) => {
  const { usuario, contraseña } = req.body;

  if (!usuario || !contraseña) {
    return res.status(400).json({
      mensaje: "El usuario y la contraseña son obligatorios"
    });
  }

  const users = readUsers();
  const usuarioEncontrado = users.find(
    (item) => item.usuario.toLowerCase() === usuario.toLowerCase()
  );

  if (!usuarioEncontrado) {
    return res.status(401).json({
      mensaje: "Error en la autenticación"
    });
  }

  const contraseñaValida = await bcrypt.compare(
    contraseña,
    usuarioEncontrado.contraseña
  );

  if (!contraseñaValida) {
    return res.status(401).json({
      mensaje: "Error en la autenticación"
    });
  }

  res.status(200).json({
    mensaje: "Autenticación satisfactoria"
  });
});

// Manejo básico de errores de JSON mal formado.
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      mensaje: "El formato JSON enviado no es válido"
    });
  }

  next(err);
});

app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});