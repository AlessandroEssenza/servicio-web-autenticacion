# Versionamiento con Git

El proyecto está preparado para trabajar con Git.

Comandos utilizados:

```bash
git init
git add .
git commit -m "Proyecto inicial del servicio de autenticacion"
```

Para crear el repositorio remoto en GitHub y subir el proyecto:

```bash
git branch -M main
git remote add origin URL_DEL_REPOSITORIO
git push -u origin main
```

Después de realizar cambios:

```bash
git add .
git commit -m "Actualizacion del servicio web"
git push
```

El archivo `REPOSITORIO.txt` debe contener el enlace final del repositorio remoto.
