# Servicio web de autenticación

**Evidencia:** GA7-220501096-AA5-EV01  
**Tema:** Diseño y desarrollo de servicios web - caso

## 1. Descripción

Este proyecto implementa un servicio web sencillo para el registro de usuarios y el inicio de sesión.

El servicio permite:

- Registrar un usuario con contraseña.
- Validar las credenciales durante el inicio de sesión.
- Mostrar un mensaje de autenticación satisfactoria cuando los datos son correctos.
- Devolver un error cuando la autenticación no es correcta.
- Guardar las contraseñas usando hash para no almacenarlas directamente.

## 2. Tecnologías utilizadas

- Node.js
- Express
- JavaScript
- bcryptjs
- Git

## 3. Instalación

Se debe tener instalado Node.js.

Abrir una terminal dentro de la carpeta del proyecto y ejecutar:

```bash
npm install
```

## 4. Ejecución

Para iniciar el servicio:

```bash
npm start
```

El servidor quedará disponible en:

```text
http://localhost:3000
```

## 5. Pruebas del servicio

### Registro

Método: `POST`

Ruta:

```text
http://localhost:3000/api/register
```

Body:

```json
{
  "usuario": "juan",
  "contraseña": "123456"
}
```

Respuesta esperada:

```json
{
  "mensaje": "Usuario registrado correctamente"
}
```

### Inicio de sesión correcto

Método: `POST`

Ruta:

```text
http://localhost:3000/api/login
```

Body:

```json
{
  "usuario": "juan",
  "contraseña": "123456"
}
```

Respuesta esperada:

```json
{
  "mensaje": "Autenticación satisfactoria"
}
```

### Inicio de sesión incorrecto

Body:

```json
{
  "usuario": "juan",
  "contraseña": "000000"
}
```

Respuesta esperada:

```json
{
  "mensaje": "Error en la autenticación"
}
```

## 6. Estructura del proyecto

```text
ALEJANDRO_MENDIETA_AA5_EV01/
├── data/
│   └── users.json
├── src/
│   └── server.js
├── .gitignore
├── package.json
├── README.md
├── REPOSITORIO.txt
└── VERSIONAMIENTO.md
```

## 7. Observación

Para una aplicación real se recomienda utilizar una base de datos y variables de entorno para la configuración. Para esta evidencia se utilizó un archivo JSON como almacenamiento sencillo, con el fin de concentrar el ejercicio en la construcción y funcionamiento del servicio web.
