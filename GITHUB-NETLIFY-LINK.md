# 🔗 Cómo Enlazar GitHub con Netlify - Guía Visual Paso a Paso

## ⏱️ TIEMPO: 3 MINUTOS

---

## 🎯 UBICACIÓN EN NETLIFY

### OPCIÓN A: SITIO NUEVO (No tienes sitio en Netlify todavía)

#### Paso 1: Página Principal de Netlify
1. Ve a: **https://app.netlify.com**
2. Verás tu dashboard principal
3. Busca el botón grande: **"Add new site"** (esquina superior derecha)
4. Haz clic en él

#### Paso 2: Seleccionar Fuente
Verás 3 opciones:
- **"Import an existing project"** ⬅️ **¡ESTA ES LA QUE NECESITAS!**
- "Start from a template"
- "Deploy manually"

#### Paso 3: Conectar con GitHub
1. Haz clic en: **"Import an existing project"**
2. Verás opciones de proveedores Git:
   - **GitHub** ⬅️ **¡SELECCIONA ESTA!**
   - GitLab
   - Bitbucket
   - Azure DevOps

#### Paso 4: Autorizar GitHub (primera vez)
Si es la primera vez que conectas Netlify con GitHub:
1. Se abrirá una ventana de GitHub
2. Te pedirá autorización: **"Authorize Netlify"**
3. Haz clic en **"Authorize"**
4. Es posible que te pida tu contraseña de GitHub

#### Paso 5: Seleccionar Repositorio
1. Verás una lista de tus repositorios de GitHub
2. Busca: **"wildbreathing/wildbreathing"**
3. Haz clic en el repositorio

#### Paso 6: Configurar Despliegue
Netlify detectará automáticamente tu configuración del `netlify.toml`:
- **Branch to deploy**: `main` (ya seleccionado)
- **Build command**: (vacío - es correcto)
- **Publish directory**: `.` (ya configurado)

#### Paso 7: Desplegar
1. Haz clic en: **"Deploy [nombre-del-sitio]"**
2. Netlify comenzará el despliegue
3. Espera 1-2 minutos
4. ¡Listo! Tu sitio está conectado y desplegado

---

## OPCIÓN B: SITIO EXISTENTE (Ya tienes superlative-queijadas-381e02)

### Ubicación Exacta en Netlify

#### Paso 1: Ir al Sitio
1. Ve a: **https://app.netlify.com**
2. Haz clic en tu sitio: **"superlative-queijadas-381e02"**

#### Paso 2: Navegar a Site Configuration
En el menú lateral izquierdo, verás:
- Site overview
- Deploys
- **Site configuration** ⬅️ **¡HAZ CLIC AQUÍ!**
- Domain management
- Integrations
- etc.

#### Paso 3: Build & Deploy
1. Dentro de **"Site configuration"**, busca en el menú:
   - General
   - **Build & deploy** ⬅️ **¡HAZ CLIC AQUÍ!**
   - Environment variables
   - etc.

#### Paso 4: Continuous Deployment
Dentro de **"Build & deploy"**, verás varias secciones:
- **Build settings** (en la parte superior)
- Continuous Deployment
- Deploy contexts
- etc.

En la sección **"Build settings"**, verás:
```
┌─────────────────────────────────────┐
│ Build settings                      │
│                                     │
│ Repository: Not connected           │
│ [Link to a Git repository]  ← BOTÓN│
└─────────────────────────────────────┘
```

#### Paso 5: Link Repository
1. Haz clic en el botón: **"Link repository"** o **"Link site to Git"**
2. Selecciona: **"GitHub"**
3. Autoriza si es necesario
4. Selecciona el repositorio: **"wildbreathing/wildbreathing"**
5. Selecciona la rama: **"main"**
6. Netlify detectará la configuración de `netlify.toml`

#### Paso 6: Guardar y Desplegar
1. Haz clic en: **"Save"** o **"Link repository"**
2. Netlify te preguntará si quieres hacer un deploy inmediato
3. Haz clic en: **"Trigger deploy"** o **"Deploy site"**
4. ¡Listo!

---

## 🖼️ GUÍA VISUAL - ENCONTRAR LA OPCIÓN

### Vista del Dashboard Principal
```
┌────────────────────────────────────────────────┐
│  Netlify                    [Add new site ▼]  │ ← Botón esquina superior derecha
├────────────────────────────────────────────────┤
│                                                │
│  superlative-queijadas-381e02                 │ ← Tu sitio
│  https://superlative-queijadas-381e02...      │
│                                                │
└────────────────────────────────────────────────┘
```

### Vista del Menú Lateral (dentro del sitio)
```
┌─────────────────────────┐
│ ← superlative-queijadas │
├─────────────────────────┤
│ 📊 Site overview        │
│ 🚀 Deploys              │
│ ⚙️ Site configuration   │ ← HAZ CLIC AQUÍ
│ 🌐 Domain management    │
│ 🔌 Integrations         │
│ 📊 Analytics            │
│ 🔒 Security             │
│ ⚡ Functions            │
└─────────────────────────┘
```

### Vista de Site Configuration
```
┌─────────────────────────────────────┐
│ Site configuration                  │
├─────────────────────────────────────┤
│ General                             │
│ Build & deploy          ← CLIC AQUÍ│
│ Environment variables               │
│ Deploy notifications                │
│ Post processing                     │
└─────────────────────────────────────┘
```

### Vista de Build & Deploy
```
┌─────────────────────────────────────────┐
│ Build & deploy                          │
├─────────────────────────────────────────┤
│                                         │
│ Build settings                          │
│ ┌─────────────────────────────────────┐ │
│ │ Repository: Not connected           │ │
│ │                                     │ │
│ │ [Link repository]  ← ESTE BOTÓN    │ │
│ └─────────────────────────────────────┘ │
└─────────────────────────────────────────┘
```

---

## 🔍 BÚSQUEDA RÁPIDA

Si no encuentras la opción, usa el buscador de Netlify:

1. Presiona **"Ctrl + K"** o **"Cmd + K"** (Mac)
2. Escribe: **"link repository"** o **"git"**
3. Netlify te mostrará la opción directamente

---

## 📱 ALTERNATIVA: Menú de Tres Puntos

En algunos casos, también puedes encontrar la opción así:

1. Ve a tu sitio en Netlify
2. Busca el menú de **tres puntos (⋮)** en la esquina superior derecha
3. Selecciona: **"Site settings"**
4. Ve a: **"Build & deploy"**
5. Busca: **"Link repository"**

---

## ✅ VERIFICAR QUE ESTÁ CONECTADO

Una vez conectado, deberías ver:

En **Build & deploy** → **Build settings**:
```
┌─────────────────────────────────────────┐
│ Build settings                          │
│                                         │
│ Repository: wildbreathing/wildbreathing │ ✅
│ Branch: main                            │ ✅
│ [Change repository settings]            │
└─────────────────────────────────────────┘
```

---

## 🎯 RESUMEN DE RUTAS

### Para Sitio Nuevo:
**Dashboard Principal** → **Add new site** → **Import an existing project** → **GitHub**

### Para Sitio Existente:
**Tu Sitio** → **Site configuration** → **Build & deploy** → **Link repository** → **GitHub**

---

## 🐛 SI NO VES LA OPCIÓN "LINK REPOSITORY"

Puede ser porque:

1. **Ya está conectado**: Verifica en "Build settings" si ya dice "Repository: wildbreathing/wildbreathing"

2. **Permisos insuficientes**: Asegúrate de ser el owner del sitio en Netlify

3. **Plan limitado**: Algunos planes tienen restricciones (poco común en plan gratuito)

**Solución alternativa**:
- Elimina el sitio actual (si no tiene datos importantes)
- Crea un sitio nuevo desde cero con "Import an existing project"

---

## 📞 AYUDA ADICIONAL

Si sigues sin encontrarlo:

1. **Netlify Docs**: https://docs.netlify.com/git/repo-permissions-linking/
2. **Video tutorial**: Busca "Netlify connect GitHub" en YouTube
3. **Soporte Netlify**: https://answers.netlify.com

---

## 🎉 SIGUIENTE PASO

Una vez conectado, cada `git push` activará un despliegue automático. ¡Así de fácil! 🚀
