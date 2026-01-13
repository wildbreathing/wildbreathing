# 🔒 Instalación de Certificado SSL/HTTPS en Netlify

## ⏱️ TIEMPO: 2-5 MINUTOS

Netlify proporciona certificados SSL **gratuitos y automáticos** mediante Let's Encrypt.

---

## 🎯 OPCIÓN 1: SSL AUTOMÁTICO (RECOMENDADO)

### Para dominios de Netlify (.netlify.app)

Si usas el dominio de Netlify (ej: `superlative-queijadas-381e02.netlify.app`):

✅ **¡Ya tienes HTTPS automático!** No necesitas hacer nada.

Netlify proporciona SSL automáticamente para todos los subdominios `.netlify.app`.

---

## 🌐 OPCIÓN 2: SSL PARA DOMINIO PERSONALIZADO

### Si usas `wildbreathing.com` o cualquier dominio propio:

#### Paso 1: Acceder a Netlify
1. Ve a: **https://app.netlify.com**
2. Selecciona tu sitio: **superlative-queijadas-381e02**
3. Ve a **"Domain management"** (en el menú lateral)

#### Paso 2: Verificar dominio personalizado
1. En la sección **"Custom domains"**, verifica que tu dominio esté añadido:
   - `wildbreathing.com`
   - `www.wildbreathing.com` (opcional)

2. **Si NO está añadido**:
   - Haz clic en **"Add custom domain"**
   - Ingresa: `wildbreathing.com`
   - Haz clic en **"Verify"** y luego **"Add domain"**

#### Paso 3: Configurar DNS

Netlify te mostrará qué registros DNS necesitas configurar. Tienes dos opciones:

##### OPCIÓN A: Usar Netlify DNS (Más fácil) ⭐ RECOMENDADO

1. En Netlify, haz clic en **"Set up Netlify DNS"**
2. Netlify te dará los nameservers a usar:
   ```
   dns1.p05.nsone.net
   dns2.p05.nsone.net
   dns3.p05.nsone.net
   dns4.p05.nsone.net
   ```
3. Ve al panel de tu registrador de dominio (donde compraste wildbreathing.com)
4. Busca la sección **"Nameservers"** o **"DNS"**
5. Reemplaza los nameservers actuales con los de Netlify
6. Guarda los cambios
7. **Espera 24-48 horas** para propagación (usualmente 1-4 horas)

##### OPCIÓN B: Usar tu propio DNS

Si prefieres mantener tu DNS actual, configura estos registros:

**Para el dominio raíz** (`wildbreathing.com`):
```
Tipo: A
Nombre: @
Valor: 75.2.60.5
TTL: 3600
```

**Para www** (`www.wildbreathing.com`):
```
Tipo: CNAME
Nombre: www
Valor: superlative-queijadas-381e02.netlify.app
TTL: 3600
```

**Verificación del dominio** (si se requiere):
```
Tipo: TXT
Nombre: _netlify
Valor: [Netlify te proporcionará este valor]
TTL: 3600
```

#### Paso 4: Activar HTTPS/SSL

Una vez que el DNS esté configurado y propagado:

1. Ve a **"Domain management"** → **"HTTPS"**
2. Netlify detectará automáticamente el dominio
3. Haz clic en **"Verify DNS configuration"**
4. Si todo está correcto, haz clic en **"Provision certificate"**
5. Netlify generará el certificado SSL (1-2 minutos)
6. **¡Listo!** El certificado se instalará automáticamente

#### Paso 5: Forzar HTTPS (Recomendado)

Para redirigir todo el tráfico HTTP a HTTPS:

1. En **"Domain management"** → **"HTTPS"**
2. Activa la opción: **"Force HTTPS"** o **"Force TLS connections"**
3. Guarda los cambios

Ahora todas las visitas a `http://wildbreathing.com` se redirigirán automáticamente a `https://wildbreathing.com` 🔒

---

## 🔍 VERIFICAR QUE HTTPS FUNCIONA

### Método 1: Navegador
1. Ve a: `https://wildbreathing.com`
2. Busca el **candado verde** 🔒 en la barra de direcciones
3. Haz clic en el candado → "La conexión es segura"

### Método 2: Herramienta en línea
Verifica el certificado en:
- **SSL Labs**: https://www.ssllabs.com/ssltest/analyze.html?d=wildbreathing.com
- Deberías obtener calificación **A** o **A+**

### Método 3: Consola del navegador
1. Presiona **F12** para abrir DevTools
2. Ve a la pestaña **"Security"**
3. Deberías ver: "This page is secure (valid HTTPS)"

---

## 🔄 RENOVACIÓN AUTOMÁTICA

✅ **Netlify renueva automáticamente** el certificado SSL cada 90 días
✅ **No necesitas hacer nada** - es completamente automático
✅ **Sin costos adicionales** - siempre gratuito

---

## ⚡ CONFIGURACIÓN AVANZADA (OPCIONAL)

### Habilitar HSTS (HTTP Strict Transport Security)

Para máxima seguridad, añade esto a tu `netlify.toml`:

```toml
[[headers]]
  for = "/*"
  [headers.values]
    Strict-Transport-Security = "max-age=31536000; includeSubDomains; preload"
```

Ya está incluido en el archivo `netlify.toml` que creamos anteriormente. Si quieres verificar:

```bash
cat netlify.toml | grep -A 3 "Strict-Transport-Security"
```

---

## 🐛 SOLUCIÓN DE PROBLEMAS

### El certificado no se genera
**Causa**: DNS no está configurado correctamente o no se ha propagado

**Solución**:
1. Verifica los registros DNS con: https://dnschecker.org
2. Espera 1-4 horas para propagación completa
3. En Netlify, haz clic en **"Verify DNS configuration"** nuevamente

### Error "Certificate provisioning failed"
**Causa**: Conflicto con registros DNS existentes

**Solución**:
1. Ve a tu proveedor DNS
2. Elimina certificados SSL existentes o registros CAA conflictivos
3. Espera 30 minutos
4. Intenta **"Provision certificate"** nuevamente

### El sitio carga pero sin HTTPS
**Causa**: No has activado "Force HTTPS"

**Solución**:
1. Ve a Netlify → Domain management → HTTPS
2. Activa **"Force HTTPS"**
3. Limpia la caché del navegador (Ctrl+Shift+Del)

### Mixed Content Warning
**Causa**: Tu sitio tiene recursos (imágenes, CSS, JS) cargados con `http://` en vez de `https://`

**Solución**:
1. Revisa el código HTML/CSS/JS
2. Cambia todas las URLs de `http://` a `https://`
3. O mejor aún, usa URLs relativas: `/images/logo.png`
4. Usa protocolos relativos: `//cdn.example.com/script.js`

---

## 📋 CHECKLIST DE VERIFICACIÓN

- [ ] Dominio personalizado añadido en Netlify
- [ ] DNS configurado correctamente (A record y/o CNAME)
- [ ] DNS propagado (verificar con dnschecker.org)
- [ ] Certificado SSL provisionado en Netlify
- [ ] "Force HTTPS" activado
- [ ] Sitio accesible vía `https://`
- [ ] Candado verde 🔒 visible en el navegador
- [ ] Sin advertencias de contenido mixto
- [ ] Calificación A/A+ en SSL Labs (opcional)

---

## 🎯 ESTADO ACTUAL

### Para dominio de Netlify (.netlify.app)
✅ **HTTPS ya está activo** en: `https://superlative-queijadas-381e02.netlify.app`

### Para dominio personalizado (wildbreathing.com)
⏳ **Pendiente**: Necesitas seguir los pasos anteriores para:
1. Añadir el dominio en Netlify
2. Configurar DNS
3. Provisionar certificado SSL

---

## 📞 SOPORTE

Si tienes problemas:
1. **Netlify Docs**: https://docs.netlify.com/domains-https/https-ssl/
2. **Netlify Support**: https://answers.netlify.com
3. **Let's Encrypt Status**: https://letsencrypt.status.io/

---

## 🎉 RESULTADO ESPERADO

Una vez completado:

✅ Tu sitio será accesible vía HTTPS
✅ Certificado válido y renovable automáticamente
✅ Candado verde en todos los navegadores
✅ Mejor SEO (Google favorece HTTPS)
✅ Mayor confianza de los usuarios
✅ Conexiones encriptadas y seguras

---

**⚠️ IMPORTANTE**: Si ya tienes el dominio `wildbreathing.com` apuntando a Netlify y solo necesitas activar SSL, ve directamente al **Paso 4** de la Opción 2.
