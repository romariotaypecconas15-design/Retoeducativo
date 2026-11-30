# Reto Educativo · Aprende jugando

Plataforma educativa gamificada (Inicial, Primaria, Secundaria, Técnico superior y Universidad), lista para publicarse con **Firebase Hosting**.

## Carpetas

```
reto-educativo/
├── firebase.json          ← configuración de Firebase Hosting
├── .firebaserc            ← proyecto: reto-educativo
├── firestore.rules        ← reglas de seguridad de la base de datos
├── firestore.indexes.json
├── .gitignore
├── README.md
├── index.html             ← lleva a public/ (para GitHub Pages)
├── .nojekyll
├── .github/workflows/pages.yml ← publica la página en GitHub Pages
└── public/                ← lo que se publica en internet
    ├── index.html         ← la página completa
    ├── sw.js              ← funciona sin internet
    ├── manifest.webmanifest ← app instalable
    ├── icon.svg
    ├── icon-192.png
    └── icon-512.png
```

## Publicar en Firebase (una sola vez)

La página ya tiene la configuración de tu proyecto **reto-educativo** (`firebaseConfig`) y se conecta sola a Firestore.

1. **Instala Node.js** (versión LTS) desde https://nodejs.org
2. En https://console.firebase.google.com abre el proyecto **reto-educativo** y:
   - **Firestore Database** → *Crear base de datos* → ubicación `southamerica-east1` (São Paulo) o `us-central1` → modo **producción**.
   - **Authentication** → *Comenzar* → pestaña *Método de acceso* → activa **Anónimo**.
3. Abre una terminal **dentro de esta carpeta** y escribe:

```bash
npm install -g firebase-tools
firebase login
firebase deploy
```

`firebase deploy` sube la página (Hosting) **y** las reglas de seguridad de Firestore.

4. Tu página queda en: **https://reto-educativo.web.app**

Abajo a la izquierda (en celular, abajo a la derecha) aparece el estado de la nube: **✅ En la nube**, **🔄 Guardando…** o **⚠️ Sin conexión**.

## ¿Cómo se guardan los datos?

| En Firestore | Qué guarda |
|---|---|
| `users` | Cada estudiante, docente y administrador con su progreso |
| `classes` | Las aulas |
| `tasks` | Las tareas asignadas |
| `games` | Los juegos creados por docentes |
| `config/settings` | Nombre del colegio, metas y opciones del administrador |

- Cada equipo guarda también una copia local: si no hay internet, la página sigue funcionando y sube los cambios al volver la conexión.
- Los cambios de un equipo aparecen en los demás en segundos (por ejemplo, el docente ve los puntos del alumno al instante).
- La primera vez que abras la página publicada en el equipo donde ya tenías datos, esos datos se suben a la nube automáticamente.

## Publicar una nueva versión

Reemplaza `public/index.html` (o el archivo que cambiaste) y vuelve a escribir:

```bash
firebase deploy
```

Si cambiaste la página, sube también el número de `CACHE` en `public/sw.js` (por ejemplo `reto-educativo-v7-5`) para que los celulares descarguen la versión nueva.

## Inicio de sesión con Google (opcional)

1. En https://console.cloud.google.com → *APIs y servicios* → *Credenciales* → **Crear ID de cliente de OAuth** → tipo *Aplicación web*.
2. En **Orígenes de JavaScript autorizados** agrega:
   - `https://reto-educativo.web.app`
   - `https://reto-educativo.firebaseapp.com`
3. Copia el **ID de cliente** y pégalo en la página: entra como administrador → *Configuración* → *Google Client ID* → Guardar.

## Ver la página desde GitHub (GitHub Pages)

GitHub guarda el código y muestra este README; **no abre la página por sí solo**. Para verla funcionando:

1. En tu repositorio entra a **Settings → Pages**.
2. En **Source** elige **GitHub Actions**.
3. Sube los cambios (o entra a la pestaña **Actions** → *Publicar en GitHub Pages* → **Run workflow**).
4. En 1–2 minutos la página queda en: `https://TU-USUARIO.github.io/reto-educativo/`

Se vuelve a publicar sola cada vez que haces `git push`. Usa la misma base de datos de Firebase que la versión de `reto-educativo.web.app`.

## Subir a GitHub

```bash
git init
git add .
git commit -m "Reto Educativo v7.3 lista para Firebase"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/reto-educativo.git
git push -u origin main
```

## Seguridad (importante)

- La `apiKey` de Firebase **no es secreta**: Google la diseñó para ir dentro de la página. La protección la dan las reglas de `firestore.rules`.
- Las reglas solo permiten leer y escribir a quien abre la página (acceso anónimo de Firebase) y solo en las colecciones de la plataforma.
- Las claves (PIN) se guardan cifradas, pero **cualquier persona que abra la página podría leer los datos de la plataforma** con conocimientos técnicos. Para un colegio real, el siguiente paso es que cada usuario inicie sesión con su propia cuenta de Firebase Authentication (correo o Google) y que las reglas limiten a cada uno a sus propios datos.
- Firebase tiene un plan gratuito (Spark) suficiente para un colegio: 50 000 lecturas y 20 000 escrituras al día.
