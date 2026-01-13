# 🚀 Despliegue Automático en Netlify desde GitHub

## ⏱️ TIEMPO: 5 MINUTOS

Este repositorio está configurado para desplegarse automáticamente en Netlify cada vez que hagas push a la rama `main`.

---

## 📋 REQUISITOS PREVIOS

- ✅ Cuenta en Netlify (gratuita): https://app.netlify.com/signup
- ✅ Cuenta en GitHub con acceso a este repositorio
- ✅ Repositorio: https://github.com/wildbreathing/wildbreathing

---

## 🎯 CONFIGURACIÓN INICIAL (SOLO UNA VEZ)

### OPCIÓN A: Sitio Nuevo en Netlify

Si aún no tienes el sitio en Netlify, sigue estos pasos:

#### Paso 1: Acceder a Netlify
1. Ve a: **https://app.netlify.com**
2. Inicia sesión con tu cuenta
3. Haz clic en **"Add new site"** → **"Import an existing project"**

#### Paso 2: Conectar con GitHub
1. Selecciona **"Deploy with GitHub"**
2. Autoriza a Netlify para acceder a tu cuenta de GitHub (si es la primera vez)
3. Busca y selecciona el repositorio: **wildbreathing/wildbreathing**

#### Paso 3: Configurar el despliegue
Netlify detectará automáticamente la configuración del archivo `netlify.toml`, pero verifica:

- **Branch to deploy**: `main`
- **Build command**: (déjalo vacío o automático)
- **Publish directory**: `.` (raíz del proyecto)
- **Site name**: `wildbreathing` (o el nombre que prefieras)

#### Paso 4: Desplegar
1. Haz clic en **"Deploy site"**
2. Espera 1-2 minutos mientras Netlify despliega
3. ¡Listo! Tu sitio estará en línea

---

### OPCIÓN B: Conectar Sitio Existente

Si ya tienes el sitio `superlative-queijadas-381e02` en Netlify:

#### Paso 1: Ir a configuración del sitio
1. Ve a: **https://app.netlify.com**
2. Selecciona tu sitio: **superlative-queijadas-381e02**
3. Ve a **"Site configuration"** → **"Build & deploy"**

#### Paso 2: Conectar con Git
1. En la sección **"Build settings"**, haz clic en **"Link repository"**
2. Selecciona **"GitHub"**
3. Busca y selecciona: **wildbreathing/wildbreathing**
4. Selecciona la rama: **main**

#### Paso 3: Configurar despliegues
1. La configuración se tomará del archivo `netlify.toml` automáticamente
2. Guarda los cambios
3. Haz clic en **"Trigger deploy"** para el primer despliegue

---

## 🔄 DESPLIEGUE AUTOMÁTICO

Una vez configurado, el sitio se desplegará automáticamente cada vez que:

✅ Hagas `git push` a la rama `main`
✅ Aceptes un Pull Request en GitHub
✅ Hagas cambios directamente en GitHub

### Monitorear despliegues
1. Ve a tu sitio en Netlify
2. Haz clic en **"Deploys"**
3. Verás el historial de despliegues con estado en tiempo real

---

## 🌐 CONFIGURAR DOMINIO PERSONALIZADO

### Si ya tienes wildbreathing.com configurado:
1. En Netlify, ve a **"Domain management"**
2. Haz clic en **"Add custom domain"**
3. Ingresa: `wildbreathing.com`
4. Netlify te guiará para configurar los DNS

### Configuración DNS recomendada:
```
Tipo: A
Nombre: @
Valor: 75.2.60.5 (dirección de Netlify)

Tipo: CNAME
Nombre: www
Valor: superlative-queijadas-381e02.netlify.app
```

---

## 🔧 ARCHIVOS DE CONFIGURACIÓN

Este repositorio incluye:

### `netlify.toml`
- Configuración principal de Netlify
- Headers de seguridad (X-Frame-Options, CSP, etc.)
- Optimización de cache para CSS, JS e imágenes
- Minificación automática de assets

### `_redirects`
- Pretty URLs (sin .html)
- Redirección de www a dominio principal
- Manejo de 404

---

## 🧪 PROBAR EL DESPLIEGUE

Después de configurar:

1. Haz un cambio pequeño en el repositorio:
   ```bash
   echo "<!-- Test -->" >> README.md
   git add README.md
   git commit -m "test: verificar despliegue automático"
   git push origin main
   ```

2. Ve a Netlify → Deploys
3. Deberías ver un nuevo despliegue iniciando automáticamente
4. Espera 1-2 minutos
5. Verifica los cambios en tu URL de Netlify

---

## 📊 ESTADO DEL DESPLIEGUE

Puedes ver el estado del último despliegue con un badge:

```markdown
[![Netlify Status](https://api.netlify.com/api/v1/badges/TU-SITE-ID/deploy-status)](https://app.netlify.com/sites/TU-SITE-NAME/deploys)
```

Para obtener tu badge:
1. Ve a Netlify → Site settings → Status badges
2. Copia el código markdown
3. Pégalo en el README.md

---

## 🔐 VARIABLES DE ENTORNO

Si necesitas configurar variables de entorno (API keys, etc.):

1. Ve a Netlify → Site settings → Environment variables
2. Haz clic en **"Add a variable"**
3. Ingresa el nombre y valor
4. Guarda y redesplega

---

## 📱 DEPLOY CONTEXTS

Netlify soporta diferentes contextos de despliegue:

- **Production**: rama `main` → https://wildbreathing.com
- **Deploy Previews**: Pull Requests → URLs temporales
- **Branch deploys**: otras ramas → subdominios temporales

---

## 🐛 SOLUCIÓN DE PROBLEMAS

### El sitio no se despliega
- Verifica en Netlify → Deploys → Deploy log
- Asegúrate de que el repositorio esté correctamente conectado
- Revisa que la rama `main` tenga los últimos cambios

### Los cambios no aparecen
- Limpia el cache del navegador (Ctrl+F5)
- Verifica que el despliegue en Netlify muestre "Published"
- Espera 1-2 minutos para propagación de CDN

### Error 404 en algunas páginas
- Verifica que el archivo `_redirects` esté en la raíz
- Asegúrate de que `netlify.toml` esté correctamente configurado

---

## 🎉 VENTAJAS DEL DESPLIEGUE AUTOMÁTICO

✅ **Sin intervención manual**: push y olvídate
✅ **Despliegues instantáneos**: 1-2 minutos después del push
✅ **Rollback fácil**: vuelve a cualquier versión anterior con un clic
✅ **Preview de PRs**: cada Pull Request obtiene su propia URL de preview
✅ **HTTPS automático**: certificado SSL gratuito
✅ **CDN global**: tu sitio se sirve rápido en todo el mundo

---

## 📚 RECURSOS

- **Documentación de Netlify**: https://docs.netlify.com
- **Status de Netlify**: https://www.netlifystatus.com
- **Comunidad**: https://answers.netlify.com

---

## ✅ CHECKLIST

- [ ] Cuenta de Netlify creada
- [ ] Repositorio conectado con Netlify
- [ ] Primer despliegue exitoso
- [ ] Dominio personalizado configurado (opcional)
- [ ] Badge de status añadido al README (opcional)
- [ ] Probado con un commit de prueba

---

**¿Problemas?** Revisa los logs en Netlify → Deploys → [tu despliegue] → Deploy log
