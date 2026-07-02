# 🤝 Contribuir a SeñaLandia

¡Gracias por querer hacer que aprender lenguas de señas sea más accesible y divertido! 💗

## Formas de contribuir

### 1. 🧏 Revisión de contenido (¡la más importante!)
Las señas del prototipo son aproximaciones. Si eres persona sorda usuaria de LSC, intérprete o docente:
- Abre un *issue* con la etiqueta `revision-sena` indicando la seña y la corrección.
- O envía un PR editando directamente `src/js/data/lsc.js`.

### 2. 🌎 Nuevos paquetes de idioma
¿Quieres SeñaLandia en ASL, LSM, LSE o Libras? Lee [docs/AGREGAR_IDIOMA.md](docs/AGREGAR_IDIOMA.md). Un paquete nuevo es **un solo archivo** en `src/js/data/`.

### 3. 💻 Código
- **Bugs y features:** abre un issue antes de PRs grandes.
- El proyecto es JavaScript vanilla + Electron a propósito: sin frameworks, para que sea fácil de entender y ramificar.
- Estilo: español en textos de UI y comentarios; nombres de variables en inglés o español consistente con el archivo.

### 4. 🎨 Arte y diseño
Outfits, mascotas, fondos y animaciones nuevas para el avatar viven en `src/js/avatar.js` (dibujo paramétrico por píxeles) y su catálogo en `src/js/state.js`.

## Flujo de trabajo

1. Haz *fork* del repositorio.
2. Crea una rama: `git checkout -b mi-contribucion`.
3. Prueba con `npm start` (o abriendo `src/index.html` en el navegador).
4. Abre un Pull Request describiendo qué cambia y por qué.

## Código de conducta

Este proyecto existe para la inclusión. Tratamos a toda persona con respeto, especialmente a la comunidad sorda, cuya lengua y cultura son el corazón de este proyecto. No se toleran faltas de respeto, capacitismo ni discriminación.
