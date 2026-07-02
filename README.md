# 🌙 SeñaLandia

> Una app de escritorio **cute, pequeña y gamificada** para aprender **Lengua de Señas Colombiana (LSC)** — y, gracias a su arquitectura abierta, cualquier otra lengua de señas del mundo (ASL, LSM, LSE...).

Aprender señas debe sentirse como una **aventura mágica**, no como una clase tradicional: creas tu avatar chibi pixel art, aprendes señas con demostraciones animadas, practicas frente a la cámara con detección de manos en tiempo real, superas retos, subes de nivel y desbloqueas outfits, mascotas y accesorios. ✨

Estética inspirada en **pixel art cute**, **avatares tipo VTuber/chibi** y la paleta pastel de **Sailor Moon** (rosas, lavandas, celestes y dorado lunar).

---

## ✨ Características

| | |
|---|---|
| 🎀 **Avatar personalizable** | Tono de piel, peinados, ojos, ropa, accesorios y expresiones. Evoluciona contigo. |
| 📚 **Lecciones por niveles** | Principiante → Intermedio → Avanzado: saludos, abecedario, números, colores, familia, emociones, preguntas, lugares, comida, verbos y frases reales. |
| 📷 **Práctica con cámara** | Detección de manos en tiempo real (MediaPipe Hands) que califica forma de la mano, presencia, movimiento y fluidez, con retroalimentación positiva. |
| ⚔️ **Retos de Señas** | 7 tipos de evaluación: seña individual, memoria, comprensión, por categoría, examen de nivel, reto diario y práctica libre. |
| 🌟 **Gamificación completa** | XP, niveles, monedas lunares, racha diaria, insignias, misiones y zonas que se desbloquean al avanzar. |
| 👗 **Armario mágico** | Outfits, peinados, accesorios, mascotas, marcos y fondos desbloqueables por nivel, monedas o logros. |
| ♿ **Accesibilidad** | Modo claro/oscuro, reducción de animaciones, botones grandes, textos simples y **modo sin cámara** (práctica visual). |
| 🌎 **Open source y multilengua** | Los contenidos viven en *paquetes de idioma* independientes. Añadir ASL u otra lengua de señas es crear un solo archivo. |

## 🖥️ Instalación y ejecución

Necesitas [Node.js](https://nodejs.org) 18+.

```bash
git clone https://github.com/TU_USUARIO/senalandia.git
cd senalandia
npm install
npm start
```

También puedes abrir `src/index.html` directamente en un navegador moderno para probar el prototipo sin Electron (la cámara pedirá permiso del navegador).

Para generar un ejecutable de escritorio:

```bash
npm install --save-dev electron-builder
npm run dist
```

> 📡 **Nota:** la detección de manos usa MediaPipe desde CDN, así que la calificación con cámara necesita internet la primera vez. Sin internet, la app sigue funcionando con práctica en espejo y modo visual.

## 🗺️ Estructura del proyecto

```
senalandia/
├── main.js               # Proceso principal de Electron (ventana + permiso de cámara)
├── preload.js
├── src/
│   ├── index.html        # Todas las pantallas de la app
│   ├── css/styles.css    # Tema pastel Sailor Moon (claro/oscuro)
│   └── js/
│       ├── app.js        # Navegación, pantallas, gamificación y evaluaciones
│       ├── state.js      # Guardado, XP, niveles, monedas, insignias y catálogo
│       ├── avatar.js     # Renderizador del avatar chibi pixel art + demos animadas
│       ├── camera.js     # Práctica con cámara (MediaPipe Hands) y calificación
│       └── data/
│           ├── lsc.js        # 📦 Paquete de idioma: LSC (Colombia)
│           └── asl-sample.js # 📦 Paquete de ejemplo: ASL (demo de extensibilidad)
└── docs/
    └── AGREGAR_IDIOMA.md # Cómo crear un paquete para tu lengua de señas
```

## 🌎 Añade tu lengua de señas (¡rama este proyecto!)

SeñaLandia nació para LSC, pero fue diseñada para **ramificarse**: ASL 🇺🇸, LSM 🇲🇽, LSE 🇪🇸, Libras 🇧🇷... Todo el contenido educativo vive en `src/js/data/` como paquetes independientes con un esquema documentado.

👉 Lee **[docs/AGREGAR_IDIOMA.md](docs/AGREGAR_IDIOMA.md)** — crear un paquete nuevo toma un archivo y cero cambios en el código de la app.

## ⚠️ Aviso importante sobre el contenido

Las descripciones de señas incluidas son **aproximaciones educativas para el prototipo** y deben ser revisadas por **personas sordas usuarias de LSC** e intérpretes certificados antes de usarse como material de enseñanza real. La referencia oficial en Colombia es el **[INSOR](https://www.insor.gov.co/)** (Instituto Nacional para Sordos).

Si eres parte de la comunidad sorda o intérprete: **tu revisión es la contribución más valiosa que este proyecto puede recibir.** 💗

## 🤝 Contribuir

¡Toda ayuda es bienvenida! Lee [CONTRIBUTING.md](CONTRIBUTING.md). Ideas especialmente buscadas:

- ✅ Revisión de señas por hablantes nativos de LSC
- 🎥 Videos/animaciones reales de señas (reemplazar demos del avatar)
- 🌎 Nuevos paquetes de idioma (ASL, LSM, LSE, Libras...)
- 🧠 Mejor modelo de evaluación de señas (secuencias, dos manos, expresión facial)
- 🎨 Más outfits, mascotas y fondos pixel art

## 📄 Licencia

[MIT](LICENSE) — úsalo, modifícalo y ramifícalo con libertad. Hecho con 💗 para que aprender señas sea una aventura.
