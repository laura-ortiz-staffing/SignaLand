/*
 * Paquete de idioma: Lengua de Señas Colombiana (LSC)
 * ---------------------------------------------------
 * ⚠️ AVISO IMPORTANTE: Las descripciones de señas de este prototipo son
 * aproximaciones educativas escritas para demostrar la app. DEBEN ser
 * revisadas y corregidas por personas sordas usuarias de LSC e intérpretes
 * certificados antes de usarse como material de enseñanza real.
 * Referencia oficial en Colombia: INSOR (Instituto Nacional para Sordos).
 *
 * Esquema documentado en docs/AGREGAR_IDIOMA.md — ¡añade tu lengua de señas!
 *
 * Campos de cada seña:
 *  id        — identificador único (kebab-case)
 *  word      — palabra o frase
 *  meaning   — significado / traducción
 *  context   — cuándo se usa
 *  steps     — instrucciones paso a paso (texto simple)
 *  hand      — 'right' | 'both'
 *  fingers   — dedos extendidos esperados [pulgar,índice,medio,anular,meñique]
 *              (usado por la evaluación con cámara)
 *  motion    — 'wave'|'circle'|'tap'|'updown'|'side'|'forward'|'still'|'shake'
 *  location  — 'head'|'face'|'chin'|'chest'|'neutral'
 *  face      — expresión facial sugerida (opcional)
 */
window.SIGN_PACKS = window.SIGN_PACKS || {};
window.SIGN_PACKS.lsc = {
  id: 'lsc',
  name: 'Lengua de Señas Colombiana',
  short: 'LSC',
  flag: '🇨🇴',
  disclaimer: 'Contenido en revisión comunitaria. Verifica con INSOR y personas usuarias de LSC.',
  levels: [
    {
      id: 'principiante',
      name: 'Principiante',
      icon: '🌸',
      minLevel: 1,
      categories: [
        {
          id: 'saludos',
          name: 'Saludos',
          icon: '👋',
          signs: [
            {
              id: 'hola', word: 'Hola', meaning: 'Saludo general',
              context: 'Para saludar a cualquier persona en cualquier momento del día.',
              steps: ['Levanta tu mano dominante abierta a la altura de tu cabeza.', 'Con la palma hacia adelante, muévela suavemente de lado a lado.', 'Acompaña con una sonrisa.'],
              hand: 'right', fingers: [1, 1, 1, 1, 1], motion: 'wave', location: 'head', face: 'sonrisa'
            },
            {
              id: 'buenos-dias', word: 'Buenos días', meaning: 'Saludo de la mañana',
              context: 'Al encontrarte con alguien en la mañana.',
              steps: ['Haz la seña de "bueno": mano abierta desde el mentón hacia adelante.', 'Luego representa el sol subiendo: mano en curva ascendente frente a ti.'],
              hand: 'right', fingers: [1, 1, 1, 1, 1], motion: 'updown', location: 'chin', face: 'sonrisa'
            },
            {
              id: 'buenas-tardes', word: 'Buenas tardes', meaning: 'Saludo de la tarde',
              context: 'Desde el mediodía hasta que anochece.',
              steps: ['Haz la seña de "bueno" desde el mentón.', 'Indica el sol a media altura moviendo la mano en arco lateral.'],
              hand: 'right', fingers: [1, 1, 1, 1, 1], motion: 'side', location: 'chin', face: 'sonrisa'
            },
            {
              id: 'gracias', word: 'Gracias', meaning: 'Agradecimiento',
              context: 'Cuando alguien te ayuda o te da algo.',
              steps: ['Coloca la mano abierta cerca de tu mentón.', 'Muévela hacia adelante, como enviando el agradecimiento.', 'Expresión amable y cálida.'],
              hand: 'right', fingers: [1, 1, 1, 1, 1], motion: 'forward', location: 'chin', face: 'sonrisa'
            },
            {
              id: 'por-favor', word: 'Por favor', meaning: 'Pedir algo con cortesía',
              context: 'Al hacer una petición amable.',
              steps: ['Mano abierta sobre el pecho.', 'Haz un pequeño movimiento circular.', 'Mantén una expresión suave.'],
              hand: 'right', fingers: [1, 1, 1, 1, 1], motion: 'circle', location: 'chest', face: 'amable'
            },
            {
              id: 'adios', word: 'Adiós', meaning: 'Despedida',
              context: 'Al despedirte de alguien.',
              steps: ['Levanta la mano abierta a la altura del hombro.', 'Dobla los dedos hacia la palma y ábrelos, repitiendo el gesto.'],
              hand: 'right', fingers: [1, 1, 1, 1, 1], motion: 'shake', location: 'head', face: 'sonrisa'
            }
          ]
        },
        {
          id: 'abecedario',
          name: 'Abecedario',
          icon: '🔤',
          signs: [
            {
              id: 'letra-a', word: 'Letra A', meaning: 'Primera letra del alfabeto manual',
              context: 'Se usa para deletrear nombres y palabras sin seña propia.',
              steps: ['Cierra la mano en puño.', 'Deja el pulgar recto pegado al costado del puño.', 'Palma hacia adelante.'],
              hand: 'right', fingers: [1, 0, 0, 0, 0], motion: 'still', location: 'neutral'
            },
            {
              id: 'letra-b', word: 'Letra B', meaning: 'Letra B del alfabeto manual',
              context: 'Deletreo manual.',
              steps: ['Extiende los cuatro dedos juntos hacia arriba.', 'Dobla el pulgar sobre la palma.', 'Palma hacia adelante.'],
              hand: 'right', fingers: [0, 1, 1, 1, 1], motion: 'still', location: 'neutral'
            },
            {
              id: 'letra-c', word: 'Letra C', meaning: 'Letra C del alfabeto manual',
              context: 'Deletreo manual.',
              steps: ['Curva todos los dedos y el pulgar formando una "C".', 'Palma hacia el lado.'],
              hand: 'right', fingers: [1, 1, 1, 1, 1], motion: 'still', location: 'neutral'
            },
            {
              id: 'letra-d', word: 'Letra D', meaning: 'Letra D del alfabeto manual',
              context: 'Deletreo manual.',
              steps: ['Extiende el índice hacia arriba.', 'Une el pulgar con los demás dedos formando un círculo.'],
              hand: 'right', fingers: [0, 1, 0, 0, 0], motion: 'still', location: 'neutral'
            },
            {
              id: 'letra-e', word: 'Letra E', meaning: 'Letra E del alfabeto manual',
              context: 'Deletreo manual.',
              steps: ['Dobla todos los dedos hacia la palma.', 'El pulgar queda debajo de los dedos doblados.'],
              hand: 'right', fingers: [0, 0, 0, 0, 0], motion: 'still', location: 'neutral'
            },
            {
              id: 'letra-f', word: 'Letra F', meaning: 'Letra F del alfabeto manual',
              context: 'Deletreo manual.',
              steps: ['Une la punta del índice con el pulgar formando un círculo.', 'Extiende los otros tres dedos.'],
              hand: 'right', fingers: [0, 0, 1, 1, 1], motion: 'still', location: 'neutral'
            }
          ]
        },
        {
          id: 'numeros',
          name: 'Números',
          icon: '🔢',
          signs: [
            {
              id: 'numero-1', word: 'Uno', meaning: 'Número 1',
              context: 'Contar, dar cantidades o direcciones.',
              steps: ['Extiende solo el dedo índice hacia arriba.', 'Palma hacia adelante.'],
              hand: 'right', fingers: [0, 1, 0, 0, 0], motion: 'still', location: 'neutral'
            },
            {
              id: 'numero-2', word: 'Dos', meaning: 'Número 2',
              context: 'Contar y cantidades.',
              steps: ['Extiende índice y medio formando una "V".', 'Palma hacia adelante.'],
              hand: 'right', fingers: [0, 1, 1, 0, 0], motion: 'still', location: 'neutral'
            },
            {
              id: 'numero-3', word: 'Tres', meaning: 'Número 3',
              context: 'Contar y cantidades.',
              steps: ['Extiende pulgar, índice y medio.', 'Los demás dedos doblados.'],
              hand: 'right', fingers: [1, 1, 1, 0, 0], motion: 'still', location: 'neutral'
            },
            {
              id: 'numero-4', word: 'Cuatro', meaning: 'Número 4',
              context: 'Contar y cantidades.',
              steps: ['Extiende los cuatro dedos, pulgar doblado sobre la palma.'],
              hand: 'right', fingers: [0, 1, 1, 1, 1], motion: 'still', location: 'neutral'
            },
            {
              id: 'numero-5', word: 'Cinco', meaning: 'Número 5',
              context: 'Contar y cantidades.',
              steps: ['Extiende los cinco dedos separados.', 'Palma hacia adelante.'],
              hand: 'right', fingers: [1, 1, 1, 1, 1], motion: 'still', location: 'neutral'
            }
          ]
        },
        {
          id: 'colores',
          name: 'Colores',
          icon: '🎨',
          signs: [
            {
              id: 'rojo', word: 'Rojo', meaning: 'Color rojo',
              context: 'Describir objetos, ropa, comida.',
              steps: ['Toca tus labios con el dedo índice.', 'Desliza el dedo hacia abajo suavemente.'],
              hand: 'right', fingers: [0, 1, 0, 0, 0], motion: 'updown', location: 'face'
            },
            {
              id: 'azul', word: 'Azul', meaning: 'Color azul',
              context: 'Describir objetos y ropa.',
              steps: ['Mano abierta a la altura del hombro.', 'Gira la muñeca suavemente dos veces.'],
              hand: 'right', fingers: [1, 1, 1, 1, 1], motion: 'shake', location: 'chest'
            },
            {
              id: 'amarillo', word: 'Amarillo', meaning: 'Color amarillo',
              context: 'Describir objetos y ropa.',
              steps: ['Extiende pulgar y meñique (mano en "Y").', 'Gira la muñeca suavemente.'],
              hand: 'right', fingers: [1, 0, 0, 0, 1], motion: 'shake', location: 'neutral'
            },
            {
              id: 'verde', word: 'Verde', meaning: 'Color verde',
              context: 'Describir la naturaleza, objetos y ropa.',
              steps: ['Extiende índice y medio.', 'Mueve la mano con un pequeño giro lateral.'],
              hand: 'right', fingers: [0, 1, 1, 0, 0], motion: 'side', location: 'neutral'
            },
            {
              id: 'blanco', word: 'Blanco', meaning: 'Color blanco',
              context: 'Describir objetos y ropa.',
              steps: ['Coloca la mano abierta sobre el pecho.', 'Aléjala cerrando los dedos hacia el frente.'],
              hand: 'right', fingers: [1, 1, 1, 1, 1], motion: 'forward', location: 'chest'
            }
          ]
        },
        {
          id: 'familia',
          name: 'Familia',
          icon: '👪',
          signs: [
            {
              id: 'mama', word: 'Mamá', meaning: 'Madre',
              context: 'Hablar de tu familia.',
              steps: ['Mano abierta, toca tu mejilla con la punta de los dedos.', 'Repite el toque suavemente dos veces.'],
              hand: 'right', fingers: [1, 1, 1, 1, 1], motion: 'tap', location: 'face', face: 'sonrisa'
            },
            {
              id: 'papa', word: 'Papá', meaning: 'Padre',
              context: 'Hablar de tu familia.',
              steps: ['Mano abierta, toca tu frente con la punta de los dedos.', 'Repite el toque suavemente dos veces.'],
              hand: 'right', fingers: [1, 1, 1, 1, 1], motion: 'tap', location: 'head'
            },
            {
              id: 'hermano', word: 'Hermano/a', meaning: 'Hermano o hermana',
              context: 'Hablar de tus hermanos.',
              steps: ['Junta los dedos índice de ambas manos frente a ti.', 'Muévelos juntos hacia adelante.'],
              hand: 'both', fingers: [0, 1, 0, 0, 0], motion: 'forward', location: 'chest'
            },
            {
              id: 'abuela', word: 'Abuela/o', meaning: 'Abuela o abuelo',
              context: 'Hablar de tus abuelos.',
              steps: ['Mano abierta cerca del mentón.', 'Haz pequeños arcos hacia adelante, como generaciones que avanzan.'],
              hand: 'right', fingers: [1, 1, 1, 1, 1], motion: 'circle', location: 'chin'
            },
            {
              id: 'familia', word: 'Familia', meaning: 'Grupo familiar',
              context: 'Hablar del grupo familiar completo.',
              steps: ['Ambas manos abiertas frente a ti.', 'Dibuja un círculo con ambas manos, uniéndolas al final.'],
              hand: 'both', fingers: [1, 1, 1, 1, 1], motion: 'circle', location: 'chest', face: 'sonrisa'
            }
          ]
        },
        {
          id: 'emociones',
          name: 'Emociones',
          icon: '💗',
          signs: [
            {
              id: 'feliz', word: 'Feliz', meaning: 'Alegría, felicidad',
              context: 'Expresar cómo te sientes.',
              steps: ['Mano abierta sobre el pecho.', 'Muévela hacia arriba con pequeños círculos.', '¡Sonríe! La expresión facial es parte de la seña.'],
              hand: 'right', fingers: [1, 1, 1, 1, 1], motion: 'circle', location: 'chest', face: 'sonrisa grande'
            },
            {
              id: 'triste', word: 'Triste', meaning: 'Tristeza',
              context: 'Expresar cómo te sientes.',
              steps: ['Mano abierta frente al rostro.', 'Bájala lentamente, como lágrimas que caen.', 'Expresión triste.'],
              hand: 'right', fingers: [1, 1, 1, 1, 1], motion: 'updown', location: 'face', face: 'triste'
            },
            {
              id: 'enojado', word: 'Enojado/a', meaning: 'Enojo, molestia',
              context: 'Expresar molestia.',
              steps: ['Dedos curvados como garra frente al rostro.', 'Sube la mano con tensión.', 'Frunce el ceño.'],
              hand: 'right', fingers: [1, 1, 1, 1, 1], motion: 'updown', location: 'face', face: 'ceño fruncido'
            },
            {
              id: 'sorprendido', word: 'Sorprendido/a', meaning: 'Sorpresa',
              context: 'Reaccionar ante algo inesperado.',
              steps: ['Índices cerca de los ojos.', 'Ábrelos rápido hacia arriba, abriendo también los ojos.'],
              hand: 'both', fingers: [0, 1, 0, 0, 0], motion: 'updown', location: 'face', face: 'ojos abiertos'
            },
            {
              id: 'cansado', word: 'Cansado/a', meaning: 'Cansancio',
              context: 'Expresar fatiga.',
              steps: ['Manos abiertas sobre el pecho.', 'Déjalas caer suavemente hacia abajo.', 'Expresión de fatiga.'],
              hand: 'both', fingers: [1, 1, 1, 1, 1], motion: 'updown', location: 'chest', face: 'ojos entrecerrados'
            }
          ]
        }
      ]
    },
    {
      id: 'intermedio',
      name: 'Intermedio',
      icon: '🌙',
      minLevel: 4,
      categories: [
        {
          id: 'preguntas',
          name: 'Preguntas',
          icon: '❓',
          signs: [
            {
              id: 'que', word: '¿Qué?', meaning: 'Pregunta por algo',
              context: 'Preguntar por objetos o situaciones.',
              steps: ['Manos abiertas con palmas hacia arriba.', 'Muévelas ligeramente a los lados.', 'Levanta las cejas: la expresión marca la pregunta.'],
              hand: 'both', fingers: [1, 1, 1, 1, 1], motion: 'side', location: 'neutral', face: 'cejas arriba'
            },
            {
              id: 'quien', word: '¿Quién?', meaning: 'Pregunta por una persona',
              context: 'Preguntar por la identidad de alguien.',
              steps: ['Índice extendido cerca del mentón.', 'Haz pequeños círculos.', 'Cejas levantadas.'],
              hand: 'right', fingers: [0, 1, 0, 0, 0], motion: 'circle', location: 'chin', face: 'cejas arriba'
            },
            {
              id: 'donde', word: '¿Dónde?', meaning: 'Pregunta por un lugar',
              context: 'Preguntar ubicaciones.',
              steps: ['Índice extendido hacia arriba.', 'Muévelo de lado a lado.', 'Expresión de pregunta.'],
              hand: 'right', fingers: [0, 1, 0, 0, 0], motion: 'side', location: 'neutral', face: 'cejas arriba'
            },
            {
              id: 'cuando', word: '¿Cuándo?', meaning: 'Pregunta por el tiempo',
              context: 'Preguntar fechas y momentos.',
              steps: ['Índice de una mano gira alrededor del índice de la otra.', 'Termina tocándolo.', 'Cejas levantadas.'],
              hand: 'both', fingers: [0, 1, 0, 0, 0], motion: 'circle', location: 'neutral', face: 'cejas arriba'
            }
          ]
        },
        {
          id: 'presentacion',
          name: 'Presentación',
          icon: '💬',
          signs: [
            {
              id: 'me-llamo', word: 'Me llamo…', meaning: 'Decir tu nombre',
              context: 'Al presentarte. Después se deletrea el nombre o se usa la seña personal.',
              steps: ['Señálate con el índice.', 'Luego, con índice y medio de ambas manos, tócalos entre sí dos veces (seña de "nombre").'],
              hand: 'both', fingers: [0, 1, 1, 0, 0], motion: 'tap', location: 'chest'
            },
            {
              id: 'mucho-gusto', word: 'Mucho gusto', meaning: 'Gusto en conocerte',
              context: 'Al conocer a alguien nuevo.',
              steps: ['Manos abiertas frente al pecho.', 'Júntalas suavemente, como un saludo cálido.', 'Sonríe.'],
              hand: 'both', fingers: [1, 1, 1, 1, 1], motion: 'forward', location: 'chest', face: 'sonrisa'
            },
            {
              id: 'sordo', word: 'Sordo/a', meaning: 'Persona sorda',
              context: 'Identidad y comunidad. Es una seña de identidad cultural.',
              steps: ['Toca tu oreja con el índice.', 'Luego toca cerca de tu boca.', 'Movimiento respetuoso y natural.'],
              hand: 'right', fingers: [0, 1, 0, 0, 0], motion: 'tap', location: 'face'
            },
            {
              id: 'oyente', word: 'Oyente', meaning: 'Persona que oye',
              context: 'Identificar personas oyentes en la comunidad.',
              steps: ['Índice frente a la boca.', 'Haz pequeños círculos hacia adelante.'],
              hand: 'right', fingers: [0, 1, 0, 0, 0], motion: 'circle', location: 'face'
            }
          ]
        },
        {
          id: 'lugares',
          name: 'Lugares',
          icon: '🏠',
          signs: [
            {
              id: 'casa', word: 'Casa', meaning: 'Hogar, vivienda',
              context: 'Hablar de dónde vives.',
              steps: ['Junta las puntas de los dedos de ambas manos formando un techo.', 'Mantén la forma un momento.'],
              hand: 'both', fingers: [1, 1, 1, 1, 1], motion: 'still', location: 'neutral'
            },
            {
              id: 'escuela', word: 'Escuela', meaning: 'Lugar de estudio',
              context: 'Hablar de estudios.',
              steps: ['Palma de una mano hacia arriba.', 'La otra mano da dos palmaditas encima.'],
              hand: 'both', fingers: [1, 1, 1, 1, 1], motion: 'tap', location: 'neutral'
            },
            {
              id: 'hospital', word: 'Hospital', meaning: 'Centro de salud',
              context: 'Emergencias y salud.',
              steps: ['Con índice y medio, dibuja una cruz sobre tu hombro.'],
              hand: 'right', fingers: [0, 1, 1, 0, 0], motion: 'side', location: 'chest'
            },
            {
              id: 'parque', word: 'Parque', meaning: 'Espacio verde público',
              context: 'Lugares de recreación.',
              steps: ['Mano abierta con dedos separados (árbol).', 'Gira la muñeca suavemente.'],
              hand: 'right', fingers: [1, 1, 1, 1, 1], motion: 'shake', location: 'neutral'
            }
          ]
        },
        {
          id: 'comida',
          name: 'Comida',
          icon: '🍞',
          signs: [
            {
              id: 'agua', word: 'Agua', meaning: 'Agua para beber',
              context: 'Pedir o hablar de bebidas.',
              steps: ['Índice toca el mentón.', 'Repite el toque suavemente.'],
              hand: 'right', fingers: [0, 1, 0, 0, 0], motion: 'tap', location: 'chin'
            },
            {
              id: 'pan', word: 'Pan', meaning: 'Alimento básico',
              context: 'Comidas y compras.',
              steps: ['Una mano plana como rebanada.', 'La otra "corta" sobre ella dos veces.'],
              hand: 'both', fingers: [1, 1, 1, 1, 1], motion: 'updown', location: 'neutral'
            },
            {
              id: 'cafe', word: 'Café', meaning: 'Bebida típica colombiana',
              context: '¡Muy usado en Colombia!',
              steps: ['Una mano en puño (taza).', 'La otra hace círculos encima, como revolviendo.'],
              hand: 'both', fingers: [0, 0, 0, 0, 0], motion: 'circle', location: 'neutral'
            },
            {
              id: 'comer', word: 'Comer', meaning: 'Acción de comer',
              context: 'Rutinas y necesidades.',
              steps: ['Junta las puntas de los dedos.', 'Llévalas hacia tu boca dos veces.'],
              hand: 'right', fingers: [1, 1, 1, 1, 1], motion: 'tap', location: 'face'
            }
          ]
        },
        {
          id: 'verbos',
          name: 'Verbos comunes',
          icon: '⚡',
          signs: [
            {
              id: 'querer', word: 'Querer', meaning: 'Desear algo',
              context: 'Expresar deseos.',
              steps: ['Manos abiertas con palmas hacia arriba.', 'Tráelas hacia tu pecho cerrando un poco los dedos.'],
              hand: 'both', fingers: [1, 1, 1, 1, 1], motion: 'forward', location: 'chest'
            },
            {
              id: 'ayudar', word: 'Ayudar', meaning: 'Dar apoyo',
              context: 'Ofrecer o pedir ayuda.',
              steps: ['Puño con pulgar arriba sobre la palma de la otra mano.', 'Ambas suben juntas.'],
              hand: 'both', fingers: [1, 0, 0, 0, 0], motion: 'updown', location: 'chest'
            },
            {
              id: 'aprender', word: 'Aprender', meaning: 'Adquirir conocimiento',
              context: 'Hablar de estudios. ¡La seña favorita de SeñaLandia!',
              steps: ['Mano abierta sobre la palma de la otra.', 'Ciérrala y llévala a tu frente, como guardando conocimiento.'],
              hand: 'both', fingers: [1, 1, 1, 1, 1], motion: 'updown', location: 'head', face: 'concentración'
            },
            {
              id: 'ir', word: 'Ir', meaning: 'Desplazarse a un lugar',
              context: 'Movimiento y direcciones.',
              steps: ['Índice extendido.', 'Muévelo hacia adelante en la dirección del destino.'],
              hand: 'right', fingers: [0, 1, 0, 0, 0], motion: 'forward', location: 'neutral'
            }
          ]
        }
      ]
    },
    {
      id: 'avanzado',
      name: 'Avanzado',
      icon: '⭐',
      minLevel: 8,
      categories: [
        {
          id: 'frases',
          name: 'Frases cotidianas',
          icon: '🗨️',
          signs: [
            {
              id: 'como-estas', word: '¿Cómo estás?', meaning: 'Preguntar por el estado de alguien',
              context: 'Conversación cotidiana. Combina seña + expresión de pregunta.',
              steps: ['Manos abiertas sobre el pecho.', 'Muévelas hacia adelante con palmas hacia arriba.', 'Cejas levantadas (pregunta).'],
              hand: 'both', fingers: [1, 1, 1, 1, 1], motion: 'forward', location: 'chest', face: 'cejas arriba'
            },
            {
              id: 'estoy-bien', word: 'Estoy bien', meaning: 'Responder que estás bien',
              context: 'Respuesta a "¿cómo estás?".',
              steps: ['Señálate.', 'Luego mano abierta desde el mentón hacia adelante ("bien").', 'Sonríe.'],
              hand: 'right', fingers: [1, 1, 1, 1, 1], motion: 'forward', location: 'chin', face: 'sonrisa'
            },
            {
              id: 'no-entiendo', word: 'No entiendo', meaning: 'Expresar que no comprendiste',
              context: 'Pedir que repitan algo. ¡Muy útil al aprender!',
              steps: ['Índice cerca de la frente.', 'Muévelo de lado a lado mientras niegas con la cabeza.'],
              hand: 'right', fingers: [0, 1, 0, 0, 0], motion: 'side', location: 'head', face: 'duda'
            },
            {
              id: 'repite-por-favor', word: 'Repite, por favor', meaning: 'Pedir repetición',
              context: 'Conversaciones donde necesitas ver la seña otra vez.',
              steps: ['Mano abierta gira sobre la palma de la otra.', 'Luego "por favor" con círculo en el pecho.'],
              hand: 'both', fingers: [1, 1, 1, 1, 1], motion: 'circle', location: 'chest', face: 'amable'
            }
          ]
        },
        {
          id: 'situaciones',
          name: 'Situaciones reales',
          icon: '🎭',
          signs: [
            {
              id: 'necesito-ayuda', word: 'Necesito ayuda', meaning: 'Pedir asistencia',
              context: 'Emergencias o solicitudes.',
              steps: ['Señálate.', 'Haz la seña de "ayudar": puño con pulgar sobre palma, subiendo.', 'Expresión acorde a la urgencia.'],
              hand: 'both', fingers: [1, 0, 0, 0, 0], motion: 'updown', location: 'chest'
            },
            {
              id: 'cuanto-cuesta', word: '¿Cuánto cuesta?', meaning: 'Preguntar el precio',
              context: 'Compras y mercados.',
              steps: ['Frota pulgar contra índice y medio (dinero).', 'Expresión de pregunta con cejas levantadas.'],
              hand: 'right', fingers: [1, 1, 1, 0, 0], motion: 'shake', location: 'neutral', face: 'cejas arriba'
            },
            {
              id: 'donde-queda-bano', word: '¿Dónde queda el baño?', meaning: 'Preguntar por el baño',
              context: 'Situación práctica muy común.',
              steps: ['Seña de "baño": mano agitándose suavemente.', 'Luego "¿dónde?": índice de lado a lado con cejas arriba.'],
              hand: 'right', fingers: [0, 1, 0, 0, 0], motion: 'side', location: 'neutral', face: 'cejas arriba'
            },
            {
              id: 'mucho-gusto-conocerte', word: 'Un gusto conocerte', meaning: 'Cierre amable de una presentación',
              context: 'Final de una conversación de presentación.',
              steps: ['Seña de "conocer": índice toca la frente.', 'Luego manos que se encuentran ("gusto").', 'Sonrisa cálida.'],
              hand: 'both', fingers: [0, 1, 0, 0, 0], motion: 'forward', location: 'chest', face: 'sonrisa'
            }
          ]
        }
      ]
    }
  ]
};
