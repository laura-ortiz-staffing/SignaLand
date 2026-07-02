# 🌎 Cómo añadir una nueva lengua de señas

SeñaLandia fue diseñada para ramificarse a cualquier lengua de señas del mundo. Todo el contenido educativo vive en **paquetes de idioma**: archivos independientes en `src/js/data/` que la app detecta automáticamente y muestra en Ajustes → Lengua de señas.

## Pasos

1. Copia `src/js/data/asl-sample.js` como plantilla, por ejemplo `lsm.js` para Lengua de Señas Mexicana.
2. Cambia el `id` y completa tus niveles, categorías y señas (esquema abajo).
3. Añade la etiqueta `<script src="js/data/lsm.js"></script>` en `src/index.html`, junto a los demás paquetes.
4. ¡Listo! El paquete aparece en Ajustes sin tocar ninguna otra parte del código.

## Esquema del paquete

```js
window.SIGN_PACKS = window.SIGN_PACKS || {};
window.SIGN_PACKS.MI_ID = {
  id: 'MI_ID',              // identificador único (ej: 'lsm')
  name: 'Nombre completo',  // ej: 'Lengua de Señas Mexicana'
  short: 'LSM',
  flag: '🇲🇽',
  disclaimer: 'Texto de advertencia sobre el estado del contenido.',
  levels: [
    {
      id: 'principiante',
      name: 'Principiante',
      icon: '🌸',
      minLevel: 1,          // nivel de jugador necesario para desbloquear la zona
      categories: [
        {
          id: 'saludos',
          name: 'Saludos',
          icon: '👋',
          signs: [ /* ver esquema de seña */ ]
        }
      ]
    }
  ]
};
```

## Esquema de cada seña

```js
{
  id: 'hola',                     // único dentro del paquete, kebab-case
  word: 'Hola',                   // palabra o frase
  meaning: 'Saludo general',      // significado
  context: 'Cuándo se usa.',      // contexto de uso
  steps: [                        // instrucciones paso a paso, lenguaje simple
    'Levanta tu mano abierta...',
    'Muévela de lado a lado...'
  ],
  hand: 'right',                  // 'right' (una mano) | 'both' (dos manos)
  fingers: [1, 1, 1, 1, 1],       // dedos extendidos esperados:
                                  // [pulgar, índice, medio, anular, meñique]
                                  // 1 = extendido, 0 = doblado.
                                  // Lo usa la evaluación con cámara.
  motion: 'wave',                 // tipo de movimiento (anima la demo del avatar
                                  // y ajusta la calificación de movimiento):
                                  // 'wave' | 'circle' | 'tap' | 'updown' |
                                  // 'side' | 'forward' | 'still' | 'shake'
  location: 'head',               // dónde se articula (posiciona las manos del avatar):
                                  // 'head' | 'face' | 'chin' | 'chest' | 'neutral'
  face: 'sonrisa'                 // (opcional) expresión facial sugerida
}
```

## Consejos de calidad

- ✅ **Trabaja con la comunidad sorda local.** Las lenguas de señas son lenguas naturales con gramática propia; el contenido debe validarlo quien la usa a diario.
- 📚 Cita tus fuentes (diccionarios oficiales, institutos nacionales) en el encabezado del archivo.
- 🎥 Si tienes videos reales de las señas, abre un issue: estamos diseñando soporte para demostraciones en video además del avatar animado.
- 🌱 Empieza pequeño: un paquete con una sola categoría bien revisada vale más que cincuenta señas dudosas.
