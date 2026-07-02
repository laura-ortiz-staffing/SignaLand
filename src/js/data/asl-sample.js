/*
 * Paquete de idioma de EJEMPLO: American Sign Language (ASL)
 * -----------------------------------------------------------
 * Este mini-paquete existe para demostrar que SeñaLandia es extensible
 * a otras lenguas de señas. Copia este archivo, cambia el id y añade
 * tu contenido siguiendo docs/AGREGAR_IDIOMA.md.
 *
 * ⚠️ Contenido de demostración — debe ser validado por la comunidad sorda
 * usuaria de ASL antes de usarse como material educativo real.
 */
window.SIGN_PACKS = window.SIGN_PACKS || {};
window.SIGN_PACKS.asl = {
  id: 'asl',
  name: 'American Sign Language (demo)',
  short: 'ASL',
  flag: '🇺🇸',
  disclaimer: 'Paquete de demostración con 3 señas. ¡Contribuye en GitHub para completarlo!',
  levels: [
    {
      id: 'beginner',
      name: 'Beginner',
      icon: '🌸',
      minLevel: 1,
      categories: [
        {
          id: 'greetings',
          name: 'Greetings',
          icon: '👋',
          signs: [
            {
              id: 'hello', word: 'Hello', meaning: 'Saludo general',
              context: 'Greeting anyone, any time of day.',
              steps: ['Flat hand near your forehead, like a relaxed salute.', 'Move it outward and slightly to the side.', 'Smile!'],
              hand: 'right', fingers: [1, 1, 1, 1, 1], motion: 'wave', location: 'head', face: 'smile'
            },
            {
              id: 'thank-you', word: 'Thank you', meaning: 'Agradecimiento',
              context: 'Expressing gratitude.',
              steps: ['Flat hand with fingertips near your chin.', 'Move the hand forward toward the person.'],
              hand: 'right', fingers: [1, 1, 1, 1, 1], motion: 'forward', location: 'chin', face: 'smile'
            },
            {
              id: 'please', word: 'Please', meaning: 'Pedir con cortesía',
              context: 'Polite requests.',
              steps: ['Flat hand on your chest.', 'Move it in a circular motion.'],
              hand: 'right', fingers: [1, 1, 1, 1, 1], motion: 'circle', location: 'chest'
            }
          ]
        }
      ]
    }
  ]
};
