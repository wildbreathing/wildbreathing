# Wild Breathing

Sitio web oficial de Wild Breathing - Terapia respiratoria y bienestar.

## 🌐 Sitio en vivo

- **URL Principal**: https://wildbreathing.com
- **Netlify**: https://superlative-queijadas-381e02.netlify.app

## 📋 Características

- ✅ Sitio web estático responsivo
- ✅ Dashboard con autenticación vía Google Sheets
- ✅ Sistema de recuperación de contraseña con emails automáticos
- ✅ Formulario de contacto
- ✅ Páginas legales (Aviso Legal, Privacidad, Cookies)
- ✅ SEO optimizado (robots.txt, sitemap.xml)

## 🚀 Despliegue

El sitio está configurado para desplegarse en Netlify. Ver `INSTRUCCIONES-SUBIR-NETLIFY.md` para detalles completos.

### Deployment rápido

1. Conectar repositorio de GitHub a Netlify
2. Configurar build settings:
   - Build command: (ninguno, es estático)
   - Publish directory: `/`
3. Deploy automático en cada push a `main`

## 🛠️ Tecnologías

- HTML5
- CSS3
- JavaScript (Vanilla)
- Google Sheets API (para autenticación)

## 📁 Estructura del proyecto

```
.
├── index.html              # Página principal
├── dashboard.html          # Panel de usuario
├── login.html             # Página de login
├── reset-password.html    # Recuperación de contraseña
├── contacte.html          # Formulario de contacto
├── sobre-mi.html          # Acerca de
├── captacion.html         # Página de captación
├── gracies.html           # Página de agradecimiento
├── avis-legal.html        # Aviso legal
├── privacitat.html        # Política de privacidad
├── cookies.html           # Política de cookies
├── css/                   # Hojas de estilo
├── js/                    # Scripts JavaScript
├── images/                # Recursos gráficos
├── robots.txt             # Configuración para bots
└── sitemap.xml            # Mapa del sitio
```

## 🔐 Credenciales de prueba

Para probar el dashboard:
- Usuario: `demo`
- Contraseña: `demo123`

## 📝 Licencia

© 2024 Wild Breathing. Todos los derechos reservados.
