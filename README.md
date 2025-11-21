# Portafolio Personal - Jose Luis Jiménez Bayona

Bienvenido a tu portafolio web completamente personalizado, creado con **HTML, CSS y JavaScript puro**, sin frameworks ni librerías externas.

## 📋 Contenido del Proyecto

Este portafolio incluye los siguientes archivos:

```
portafolio_jose/
├── index.html          # Archivo HTML principal con la estructura del sitio
├── style.css           # Estilos CSS con diseño responsive
├── script.js           # Funcionalidad interactiva con JavaScript puro
├── foto.jpg            # Tu foto de perfil
└── README.md           # Este archivo
```

## 🎨 Características

- ✅ **Diseño Responsive**: Se adapta perfectamente a dispositivos móviles, tablets y escritorio
- ✅ **Navegación Intuitiva**: Menú hamburguesa en móviles y navegación fija en desktop
- ✅ **Secciones Completas**:
  - Inicio (Hero) con descripción profesional
  - Sobre mí con tu foto de perfil
  - Habilidades técnicas y blandas
  - Educación con timeline visual
  - Contacto con información de teléfono y email
- ✅ **Animaciones Suaves**: Efectos visuales al scroll y hover
- ✅ **Accesibilidad**: Estructura semántica HTML5 y atributos ARIA
- ✅ **Optimizado**: Sin dependencias externas, carga rápida
- ✅ **Código Limpio**: Fácil de personalizar y mantener

## 🚀 Cómo Probar Localmente

### Opción 1: Abrir directamente en el navegador (Más simple)

1. **Descarga y extrae el archivo ZIP** en tu computadora
2. **Navega a la carpeta** `portafolio_jose`
3. **Haz doble clic en `index.html`** o arrastra el archivo a tu navegador
4. ¡Listo! Tu portafolio se abrirá en el navegador

### Opción 2: Usar un servidor local (Recomendado)

Si tienes **Python** instalado:

```bash
# Navega a la carpeta del portafolio
cd portafolio_jose

# Python 3
python -m http.server 8000

# O Python 2
python -m SimpleHTTPServer 8000
```

Luego abre tu navegador y ve a: `http://localhost:8000`

### Opción 3: Usar Node.js

Si tienes **Node.js** instalado:

```bash
# Instala un servidor simple
npm install -g http-server

# Navega a la carpeta del portafolio
cd portafolio_jose

# Inicia el servidor
http-server
```

Luego abre tu navegador en la dirección que aparezca en la consola (generalmente `http://localhost:8080`)

### Opción 4: Usar Live Server (VS Code)

Si usas **Visual Studio Code**:

1. Instala la extensión "Live Server" de Ritwick Dey
2. Abre la carpeta del portafolio en VS Code
3. Haz clic derecho en `index.html` y selecciona "Open with Live Server"
4. Tu portafolio se abrirá automáticamente en el navegador

## 🎯 Personalización

### Cambiar la foto de perfil

1. Reemplaza el archivo `foto.jpg` con tu nueva imagen
2. Asegúrate de que el archivo tenga el mismo nombre o actualiza la referencia en `index.html`:

```html
<img src="tu-nueva-imagen.jpg" alt="Jose Luis Jiménez Bayona" class="profile-photo">
```

### Actualizar información personal

Edita el archivo `index.html` y busca las siguientes secciones:

- **Nombre y profesión**: Líneas 47-49
- **Descripción**: Líneas 50-51
- **Teléfono**: Busca `+57 316 614 1543`
- **Email**: Busca `jljb1704@gmail.com`
- **Ubicación**: Busca `Cúcuta, Norte de Santander`

### Cambiar colores

Abre `style.css` y modifica las variables de color al inicio:

```css
:root {
    --primary-color: #2c3e50;      /* Color principal (azul oscuro) */
    --secondary-color: #3498db;    /* Color secundario (azul) */
    --accent-color: #e74c3c;       /* Color de acento (rojo) */
    --light-bg: #ecf0f1;           /* Fondo claro */
    /* ... más colores */
}
```

### Agregar nuevas secciones

1. Crea una nueva sección en `index.html`:

```html
<section id="mi-nueva-seccion" class="nueva-seccion">
    <div class="container">
        <h2 class="section-title">Mi Nueva Sección</h2>
        <!-- Tu contenido aquí -->
    </div>
</section>
```

2. Agrega estilos en `style.css`:

```css
.nueva-seccion {
    padding: 80px 0;
    background-color: var(--white);
}
```

3. Agrega el enlace al menú de navegación en `index.html`:

```html
<li><a href="#mi-nueva-seccion" class="nav-link">Mi Nueva Sección</a></li>
```

## 📱 Compatibilidad

Este portafolio es compatible con:

- ✅ Chrome (versión 90+)
- ✅ Firefox (versión 88+)
- ✅ Safari (versión 14+)
- ✅ Edge (versión 90+)
- ✅ Navegadores móviles (iOS Safari, Chrome Mobile)

## 🔧 Estructura del Código

### HTML (`index.html`)
- Estructura semántica con etiquetas HTML5
- Secciones claramente definidas
- Atributos de accesibilidad (alt, aria-*)

### CSS (`style.css`)
- Variables CSS para fácil personalización
- Grid y Flexbox para layouts responsive
- Media queries para diferentes tamaños de pantalla
- Animaciones suaves y transiciones

### JavaScript (`script.js`)
- Menú hamburguesa responsivo
- Scroll suave entre secciones
- Animaciones al scroll (Intersection Observer)
- Efectos hover en tarjetas
- Mejoras de accesibilidad

## 📊 Secciones del Portafolio

### 1. Inicio (Hero)
Presenta tu nombre, profesión y una breve descripción con botones de llamada a la acción.

### 2. Sobre mí
Incluye tu foto de perfil, descripción personal y información de contacto (teléfono, email, ubicación, idiomas).

### 3. Habilidades
Divididas en dos columnas:
- **Habilidades Técnicas**: Programación, Python, Algoritmos, etc.
- **Habilidades Blandas**: Creatividad, Trabajo en Equipo, Liderazgo, etc.

### 4. Educación
Timeline visual con todos tus estudios:
- Ingeniería en Sistemas (en curso)
- Bachillerato con Profundización en Pedagogía
- Cursos especializados (3D, Python)

### 5. Contacto
Información de contacto con enlaces directos a teléfono y email.

## 🌐 Publicar en línea

Si deseas publicar tu portafolio en internet, tienes varias opciones gratuitas:

### GitHub Pages (Recomendado)
1. Crea una cuenta en [GitHub](https://github.com)
2. Crea un repositorio llamado `tu-usuario.github.io`
3. Sube los archivos del portafolio
4. Tu sitio estará disponible en `https://tu-usuario.github.io`

### Netlify
1. Ve a [Netlify](https://www.netlify.com)
2. Arrastra la carpeta del portafolio
3. Tu sitio se publicará automáticamente

### Vercel
1. Ve a [Vercel](https://vercel.com)
2. Importa tu repositorio de GitHub
3. Tu sitio se desplegará automáticamente

## 📝 Notas Importantes

- **Sin dependencias**: Este portafolio no requiere instalación de paquetes ni herramientas complejas
- **Totalmente personalizable**: Todo el código está en archivos simples que puedes editar fácilmente
- **Optimizado para SEO**: Incluye meta tags y estructura semántica
- **Rápido**: Carga instantáneamente sin necesidad de compilación

## 🐛 Solución de Problemas

### La página no se carga correctamente
- Asegúrate de que todos los archivos estén en la misma carpeta
- Verifica que los nombres de archivo sean exactos (mayúsculas/minúsculas)
- Intenta abrir en un navegador diferente

### Las imágenes no aparecen
- Verifica que `foto.jpg` esté en la misma carpeta que `index.html`
- Comprueba que el nombre del archivo sea exacto en `index.html`

### El menú hamburguesa no funciona
- Asegúrate de que `script.js` esté en la misma carpeta
- Verifica que JavaScript esté habilitado en tu navegador

## 📧 Contacto y Soporte

Para más información sobre tu portafolio, puedes contactar a:

- **Teléfono**: +57 316 614 1543
- **Email**: jljb1704@gmail.com

---

**Creado con ❤️ usando HTML, CSS y JavaScript puro**

Versión: 1.0 | Año: 2024
