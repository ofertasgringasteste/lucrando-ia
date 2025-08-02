import { QuizQuestion } from '@/types/quiz';

export const quizQuestions: QuizQuestion[] = [
  // 🔹 BLOCO 1 – DEMOGRAFIA (ENTRADA UNIVERSAL)
  // Pergunta 1
  {
    id: 'gender',
    title: '¿Con qué género te identificas?',
    subtitle: 'Esta información nos ayuda a personalizar tu experiencia con IA',
    type: 'choice',
    answers: [
      {
        id: 'mujer',
        text: 'Mujer',
        emoji: '👩',
        value: 1
      },
      {
        id: 'hombre',
        text: 'Hombre',
        emoji: '👨',
        value: 1
      },
      {
        id: 'no-decir',
        text: 'Prefiero no decir',
        emoji: '🤐',
        value: 1
      }
    ]
  },
  
  // Pergunta 2
  {
    id: 'age',
    title: '¿Cuál es tu rango de edad?',
    subtitle: 'Cada generación tiene ventajas únicas para monetizar con IA',
    type: 'choice',
    answers: [
      {
        id: 'menos-18',
        text: 'Menos de 18 años',
        emoji: '🌱',
        value: 1
      },
      {
        id: '18-24',
        text: 'Entre 18 y 24 años',
        emoji: '🚀',
        value: 2
      },
      {
        id: '25-34',
        text: 'Entre 25 y 34 años',
        emoji: '💪',
        value: 3
      },
      {
        id: '35-44',
        text: 'Entre 35 y 44 años',
        emoji: '🎯',
        value: 3
      },
      {
        id: '45-mas',
        text: '45 años o más',
        emoji: '🌟',
        value: 2
      }
    ]
  },
  
  // Pergunta 3
  {
    id: 'children',
    title: '¿Tienes hijos?',
    subtitle: 'Los padres tienen motivaciones especiales para generar ingresos extra',
    type: 'choice',
    answers: [
      {
        id: 'pequenos',
        text: 'Sí, pequeños',
        emoji: '👶',
        value: 3
      },
      {
        id: 'mayores',
        text: 'Sí, mayores',
        emoji: '🧑‍🎓',
        value: 2
      },
      {
        id: 'no-tengo',
        text: 'No tengo',
        emoji: '🙋‍♀️',
        value: 1
      }
    ]
  },
  
  // Pergunta 4
  {
    id: 'civil-status',
    title: '¿Cuál es tu estado civil?',
    subtitle: 'Tu situación familiar influye en tus objetivos financieros',
    type: 'choice',
    answers: [
      {
        id: 'soltero',
        text: 'Soltero(a)',
        emoji: '🙋‍♀️',
        value: 1
      },
      {
        id: 'casado',
        text: 'Casado(a)',
        emoji: '💑',
        value: 2
      },
      {
        id: 'divorciado',
        text: 'Divorciado(a)',
        emoji: '💪',
        value: 2
      },
      {
        id: 'relacion',
        text: 'En una relación',
        emoji: '❤️',
        value: 2
      }
    ]
  },
  
  // Pergunta 5
  {
    id: 'living-situation',
    title: '¿Cuál es tu situación de vivienda actual?',
    subtitle: 'Tu ambiente familiar afecta el tiempo que puedes dedicar a generar ingresos',
    type: 'choice',
    answers: [
      {
        id: 'solo',
        text: 'Solo(a)',
        emoji: '🏠',
        value: 3
      },
      {
        id: 'padres',
        text: 'Con padres o familiares',
        emoji: '👨‍👩‍👧‍👦',
        value: 2
      },
      {
        id: 'hijos',
        text: 'Con hijos',
        emoji: '👶',
        value: 3
      },
      {
        id: 'pareja',
        text: 'Con pareja',
        emoji: '💑',
        value: 2
      },
      {
        id: 'amigos',
        text: 'Comparto con amigos',
        emoji: '👫',
        value: 2
      }
    ]
  },
  
  // Pergunta 6
  {
    id: 'country',
    title: '¿Dónde vives actualmente?',
    subtitle: 'Las oportunidades con IA varían según tu ubicación - ¡vamos a maximizar las tuyas!',
    type: 'choice',
    answers: [
      {
        id: 'colombia',
        text: 'Colombia',
        emoji: '🇨🇴',
        value: 1
      },
      {
        id: 'peru',
        text: 'Perú',
        emoji: '🇵🇪',
        value: 1
      },
      {
        id: 'mexico',
        text: 'México',
        emoji: '🇲🇽',
        value: 1
      },
      {
        id: 'otro-latino',
        text: 'Otro país latinoamericano',
        emoji: '🌎',
        value: 1
      },
      {
        id: 'otro',
        text: 'Otro',
        emoji: '🌍',
        value: 1
      }
    ]
  },

  // 🔹 BLOCO 2 – CONHECIMENTO EM IA (RAMIFICAÇÃO)
  // Pergunta 7 - DECISÃO CRÍTICA
  {
    id: 'ai-knowledge',
    title: '¿Cuánto sabes sobre Inteligencia Artificial?',
    subtitle: 'No te preocupes, TODOS pueden ganar dinero con IA, sin importar el nivel',
    type: 'choice',
    answers: [
      {
        id: 'nada',
        text: 'Nada',
        emoji: '🤷‍♀️',
        value: 3
      },
      {
        id: 'he-oido',
        text: 'He oído hablar',
        emoji: '👂',
        value: 2
      },
      {
        id: 'probe-algunas',
        text: 'Probé algunas',
        emoji: '🔧',
        value: 1
      },
      {
        id: 'uso-frecuente',
        text: 'Uso frecuentemente',
        emoji: '⚡',
        value: 0
      }
    ]
  },

  // ⚠️ INTERVALO DE INSIGHT + GATILHO
  {
    id: 'insight-interval-1',
    title: '🧠 ¿Sabías que el 84% de las empresas en Latinoamérica usarán IA antes de 2026?',
    subtitle: 'Ya hay personas ganando dinero con IA usando menos de 1 hora por día. Tu momento es AHORA.',
    type: 'choice',
    isInsight: true,
    answers: [
      {
        id: 'continue',
        text: '¡Quiero saber más!',
        emoji: '🚀',
        value: 1
      }
    ]
  },

  // Pergunta 8 - PROVOCATIVA
  {
    id: 'others-earning',
    title: '¿Te ha pasado ver a otros ganar dinero con cosas que ni entiendes?',
    subtitle: 'Es normal sentir que "llegaste tarde"... pero la IA apenas está empezando',
    type: 'choice',
    answers: [
      {
        id: 'si-muchas',
        text: 'Sí, muchas veces',
        emoji: '😤',
        value: 3
      },
      {
        id: 'lo-he-pensado',
        text: 'Lo he pensado',
        emoji: '🤔',
        value: 2
      },
      {
        id: 'no-entiendo-como',
        text: 'No entiendo cómo lo hacen',
        emoji: '🤷‍♀️',
        value: 3
      },
      {
        id: 'nunca-me-ha-pasado',
        text: 'No, nunca me ha pasado',
        emoji: '😌',
        value: 1
      }
    ]
  },

  // 🔹 BLOCO 3A – INICIANTES (SE SELECIONOU "Nada" ou "He oído hablar")
  // Pergunta 9A
  {
    id: 'beginner-online-money',
    title: '¿Ya intentaste ganar dinero por internet?',
    subtitle: 'Tu experiencia anterior nos ayuda a diseñar el mejor plan para ti',
    type: 'choice',
    targetAudience: 'beginners',
    answers: [
      {
        id: 'nunca',
        text: 'No, nunca',
        emoji: '🌱',
        value: 3
      },
      {
        id: 'sin-exito',
        text: 'Sí, pero sin éxito',
        emoji: '😞',
        value: 2
      },
      {
        id: 'un-poco-deje',
        text: 'Un poco, pero lo dejé',
        emoji: '🤷‍♀️',
        value: 2
      },
      {
        id: 'si-vivo-eso',
        text: 'Sí, vivo de eso',
        emoji: '💪',
        value: 1
      }
    ]
  },

  // Pergunta 10A
  {
    id: 'beginner-motivation',
    title: '¿Cuál de estas frases te representa mejor?',
    subtitle: 'Conocer tu motivación principal nos permite personalizar tu estrategia',
    type: 'choice',
    targetAudience: 'beginners',
    answers: [
      {
        id: 'libertad-financiera',
        text: 'Quiero libertad financiera',
        emoji: '💰',
        value: 3
      },
      {
        id: 'tiempo-familia',
        text: 'Más tiempo con mi familia',
        emoji: '👨‍👩‍👧‍👦',
        value: 3
      },
      {
        id: 'cansado-trabajo',
        text: 'Cansado(a) del trabajo',
        emoji: '😤',
        value: 2
      },
      {
        id: 'algo-entusiasme',
        text: 'Algo que me entusiasme',
        emoji: '🔥',
        value: 2
      }
    ]
  },

  // Pergunta 11A
  {
    id: 'beginner-main-difficulty',
    title: '¿Cuál es tu mayor dificultad hoy?',
    subtitle: 'Identificar tu obstáculo principal es el primer paso para superarlo',
    type: 'choice',
    targetAudience: 'beginners',
    answers: [
      {
        id: 'falta-tiempo',
        text: 'Falta de tiempo',
        emoji: '⏰',
        value: 2
      },
      {
        id: 'falta-dinero',
        text: 'Falta de dinero',
        emoji: '💸',
        value: 3
      },
      {
        id: 'falta-conocimiento',
        text: 'Falta de conocimiento',
        emoji: '🧠',
        value: 3
      },
      {
        id: 'miedo-arriesgar',
        text: 'Miedo de arriesgarme',
        emoji: '😰',
        value: 2
      }
    ]
  },

  // Pergunta 12A
  {
    id: 'beginner-learning-online',
    title: '¿Ya intentaste aprender algo nuevo por internet?',
    subtitle: 'Tu experiencia previa con aprendizaje online determina nuestro enfoque',
    type: 'choice',
    targetAudience: 'beginners',
    answers: [
      {
        id: 'si-youtube',
        text: 'Sí, en YouTube',
        emoji: '📺',
        value: 2
      },
      {
        id: 'cursos-gratuitos',
        text: 'Cursos gratuitos',
        emoji: '📚',
        value: 2
      },
      {
        id: 'nunca',
        text: 'Nunca',
        emoji: '🤷‍♀️',
        value: 3
      },
      {
        id: 'no-tengo-paciencia',
        text: 'No tengo paciencia',
        emoji: '😫',
        value: 1
      }
    ]
  },

  // 🔹 BLOCO 3B – EXPERIÊNCIA COM IA (SE SELECIONOU "Probé algunas" ou "Uso frecuentemente")
  // Pergunta 9B
  {
    id: 'expert-ai-tools',
    title: '¿Con qué herramientas de IA has trabajado?',
    subtitle: 'Conocer tu experiencia nos ayuda a llevarte al siguiente nivel',
    type: 'choice',
    targetAudience: 'experts',
    answers: [
      {
        id: 'chatgpt',
        text: 'ChatGPT',
        emoji: '🤖',
        value: 2
      },
      {
        id: 'midjourney',
        text: 'MidJourney',
        emoji: '🎨',
        value: 2
      },
      {
        id: 'automatizacion',
        text: 'Automatización',
        emoji: '⚙️',
        value: 3
      },
      {
        id: 'ninguna-estas',
        text: 'Ninguna de estas',
        emoji: '🤷‍♀️',
        value: 1
      }
    ]
  },

  // Pergunta 10B
  {
    id: 'expert-monetization-attempts',
    title: '¿Has intentado ganar dinero con IA?',
    subtitle: 'Tu experiencia monetizando nos dice exactamente qué necesitas ahora',
    type: 'choice',
    targetAudience: 'experts',
    answers: [
      {
        id: 'nunca-pense',
        text: 'No, nunca',
        emoji: '💭',
        value: 3
      },
      {
        id: 'si-sin-exito',
        text: 'Sí, sin éxito',
        emoji: '😞',
        value: 2
      },
      {
        id: 'si-buenos-resultados',
        text: 'Sí, con buenos resultados',
        emoji: '💰',
        value: 1
      },
      {
        id: 'estoy-probando',
        text: 'Estoy probando',
        emoji: '🔍',
        value: 2
      }
    ]
  },

  // Pergunta 11B
  {
    id: 'expert-current-need',
    title: '¿Cuál frase te representa mejor?',
    subtitle: 'Define exactamente en qué etapa estás para darte el impulso correcto',
    type: 'choice',
    targetAudience: 'experts',
    answers: [
      {
        id: 'quiero-monetizar',
        text: 'Quiero monetizar',
        emoji: '💡',
        value: 3
      },
      {
        id: 'nueva-fuente-ingreso',
        text: 'Nueva fuente de ingreso',
        emoji: '💰',
        value: 3
      },
      {
        id: 'ir-practica',
        text: 'Quiero ir a la práctica',
        emoji: '🚀',
        value: 2
      },
      {
        id: 'necesito-plan',
        text: 'Necesito un plan',
        emoji: '📋',
        value: 3
      }
    ]
  },

  // Pergunta 12B
  {
    id: 'expert-real-examples',
    title: '¿Te interesan ejemplos reales de ingresos con IA?',
    subtitle: 'Los ejemplos concretos aceleran tu curva de aprendizaje',
    type: 'choice',
    targetAudience: 'experts',
    answers: [
      {
        id: 'si-claro',
        text: 'Sí, claro',
        emoji: '✅',
        value: 3
      },
      {
        id: 'solo-si-reales',
        text: 'Solo si son reales',
        emoji: '🔍',
        value: 2
      },
      {
        id: 'prefiero-aprender-solo',
        text: 'Prefiero aprender solo',
        emoji: '🤓',
        value: 1
      }
    ]
  },

  // ⚠️ ESTUDO DE CASO + PERGUNTAS AGRESSIVAS
  {
    id: 'case-study-interval',
    title: '📊 Personas comunes gannan entre US$180 y US$670/mês con IA',
    subtitle: 'Y tú puedes ser el próximo. ¿Estás listo?',
    type: 'choice',
    isInsight: true,
    answers: [
      {
        id: 'show-examples',
        text: 'Muéstrame cómo',
        emoji: '👀',
        value: 1
      }
    ]
  },

  // Pergunta 13
  {
    id: 'opportunity-fear',
    title: '¿Dejarías pasar una oportunidad porque parece "demasiado buena"?',
    subtitle: 'El miedo al éxito mantiene a la mayoría en la mediocridad para siempre',
    type: 'choice',
    answers: [
      {
        id: 'si-ya-he-hecho',
        text: 'Sí, ya lo he hecho',
        emoji: '😞',
        value: 3
      },
      {
        id: 'tal-vez-riesgoso',
        text: 'Tal vez, si parece riesgoso',
        emoji: '😰',
        value: 2
      },
      {
        id: 'no-si-real-aprovecho',
        text: 'No, si es real la aprovecho',
        emoji: '💪',
        value: 1
      },
      {
        id: 'depende-que-este-juego',
        text: 'Depende de lo que esté en juego',
        emoji: '⚖️',
        value: 2
      }
    ]
  },

  // Pergunta 14
  {
    id: 'tiktok-vs-money',
    title: '¿Prefieres ver TikToks o aprender a ganar dinero con ellos?',
    subtitle: 'Mientras tú consumes, otros están monetizando. ¿Hasta cuándo?',
    type: 'choice',
    answers: [
      {
        id: 'prefiero-solo-mirar',
        text: 'Prefiero solo mirar por diversión',
        emoji: '📱',
        value: 1
      },
      {
        id: 'me-gustaria-aprender',
        text: 'Me gustaría aprender a monetizar',
        emoji: '💰',
        value: 3
      },
      {
        id: 'ya-intente-videos',
        text: 'Ya intenté ganar con videos',
        emoji: '🎥',
        value: 2
      },
      {
        id: 'no-me-gusta-tiktok',
        text: 'No me gusta TikTok',
        emoji: '🚫',
        value: 1
      }
    ]
  },

  // 🔹 BLOCO 4 – TEMPO E ROTINA
  // Pergunta 15
  {
    id: 'current-work-situation',
    title: '¿Trabajas actualmente?',
    subtitle: 'Tu situación laboral determina tu ventana de oportunidad',
    type: 'choice',
    answers: [
      {
        id: 'empleo-formal',
        text: 'Sí, empleo formal',
        emoji: '👔',
        value: 2
      },
      {
        id: 'autonomo',
        text: 'Autónomo',
        emoji: '💼',
        value: 3
      },
      {
        id: 'trabajos-puntuales',
        text: 'Trabajos puntuales',
        emoji: '🔄',
        value: 3
      },
      {
        id: 'desempleado',
        text: 'Desempleado(a)',
        emoji: '😔',
        value: 3
      },
      {
        id: 'solo-estudio',
        text: 'Solo estudio',
        emoji: '📚',
        value: 2
      }
    ]
  },

  // Pergunta 16
  {
    id: 'time-commitment',
    title: '¿Cuántas horas por semana podrías dedicar a un nuevo proyecto?',
    subtitle: 'Sé honesto(a): tu tiempo disponible determina tu estrategia',
    type: 'choice',
    answers: [
      {
        id: 'menos-2h',
        text: 'Menos de 2h',
        emoji: '😬',
        value: 1
      },
      {
        id: '2-5h',
        text: '2 a 5h',
        emoji: '🤷‍♀️',
        value: 2
      },
      {
        id: '5-10h',
        text: '5 a 10h',
        emoji: '💪',
        value: 3
      },
      {
        id: 'mas-10h',
        text: 'Más de 10h',
        emoji: '🔥',
        value: 4
      }
    ]
  },

  // Pergunta 17
  {
    id: 'free-tools-attitude',
    title: '¿Tienes disposición para aprender con herramientas gratuitas?',
    subtitle: 'Los que siempre buscan "gratis" rara vez llegan lejos',
    type: 'choice',
    answers: [
      {
        id: 'si-es-rapido',
        text: 'Sí, si es rápido',
        emoji: '⚡',
        value: 2
      },
      {
        id: 'si-vale-pena',
        text: 'Sí, si vale la pena',
        emoji: '💭',
        value: 3
      },
      {
        id: 'solo-paso-paso',
        text: 'Solo paso a paso',
        emoji: '🐌',
        value: 2
      },
      {
        id: 'no-me-gusta-tecnologia',
        text: 'No me gusta la tecnología',
        emoji: '🚫',
        value: 1
      }
    ]
  },

  // Pergunta 18
  {
    id: 'previous-attempts',
    title: '¿Ya intentaste ganar dinero extra?',
    subtitle: 'Tu experiencia previa nos ayuda a diseñar el mejor enfoque',
    type: 'choice',
    answers: [
      {
        id: 'marketing-digital',
        text: 'Marketing digital',
        emoji: '📱',
        value: 2
      },
      {
        id: 'ventas-redes',
        text: 'Ventas en redes',
        emoji: '📢',
        value: 2
      },
      {
        id: 'apps-tareas',
        text: 'Apps de tareas',
        emoji: '📲',
        value: 1
      },
      {
        id: 'nunca-intente',
        text: 'Nunca',
        emoji: '😰',
        value: 3
      }
    ]
  },

  // ⚠️ BLOCO DE CONSCIÊNCIA
  // Pergunta 19
  {
    id: 'wasted-time-consciousness',
    title: '¿Cuántas horas a la semana pierdes en cosas que no te dan retorno?',
    subtitle: 'Redes sociales, TV, quejas... El tiempo perdido nunca regresa',
    type: 'choice',
    isConscious: true,
    answers: [
      {
        id: 'menos-5h',
        text: 'Menos de 5 horas',
        emoji: '✅',
        value: 1
      },
      {
        id: '5-10h',
        text: 'Entre 5 y 10 horas',
        emoji: '⚠️',
        value: 2
      },
      {
        id: '10-20h',
        text: 'Entre 10 y 20 horas',
        emoji: '😟',
        value: 3
      },
      {
        id: 'mas-20h',
        text: 'Más de 20 horas',
        emoji: '💔',
        value: 4
      }
    ]
  },

  // Pergunta 20
  {
    id: 'regret-consciousness',
    title: '¿Te has arrepentido de no haber empezado antes?',
    subtitle: 'El arrepentimiento duele más que el fracaso. Al menos el fracaso enseña.',
    type: 'choice',
    isConscious: true,
    answers: [
      {
        id: 'si-muchas-veces',
        text: 'Sí, muchas veces',
        emoji: '💔',
        value: 4
      },
      {
        id: 'a-veces',
        text: 'A veces',
        emoji: '😔',
        value: 3
      },
      {
        id: 'raramente',
        text: 'Raramente',
        emoji: '🤷‍♀️',
        value: 2
      },
      {
        id: 'nunca',
        text: 'Nunca',
        emoji: '😌',
        value: 1
      }
    ]
  },

  // Pergunta 21
  {
    id: 'last-self-investment',
    title: '¿Cuándo fue la última vez que hiciste algo nuevo por ti?',
    subtitle: 'Si no inviertes en ti, ¿quién lo hará? Tu futuro depende de las decisiones de HOY',
    type: 'choice',
    isConscious: true,
    answers: [
      {
        id: 'esta-semana',
        text: 'Esta semana',
        emoji: '🚀',
        value: 4
      },
      {
        id: 'ultimo-mes',
        text: 'En el último mes',
        emoji: '📅',
        value: 3
      },
      {
        id: 'varios-meses',
        text: 'Hace varios meses',
        emoji: '😕',
        value: 2
      },
      {
        id: 'no-recuerdo',
        text: 'No lo recuerdo',
        emoji: '💔',
        value: 1
      }
    ]
  },

  // Pergunta 22
  {
    id: 'urgency-consciousness',
    title: 'Si no es hoy... ¿cuándo?',
    subtitle: 'Los días se convierten en años. Los años en arrepentimiento. ¿Hasta cuándo?',
    type: 'choice',
    isConscious: true,
    answers: [
      {
        id: 'hoy',
        text: '¡HOY!',
        emoji: '🔥',
        value: 4
      },
      {
        id: 'esta-semana',
        text: 'Esta misma semana',
        emoji: '📅',
        value: 3
      },
      {
        id: 'proximo-mes',
        text: 'El próximo mes',
        emoji: '⏰',
        value: 2
      },
      {
        id: 'no-lo-se',
        text: 'No lo sé',
        emoji: '😔',
        value: 1
      }
    ]
  },

  // 🔹 BLOCO 5 – DOR E DESEJO
  // Pergunta 23 - DEPOIMENTO DA JULIETA
  {
    id: 'julieta-testimony',
    title: '"Comecé del cero con un hijo pequeño y hoy tengo una renda usando solo mi celular..." - Julieta (Colombia)',
    subtitle: '¿Te gustaría lograr algo así?',
    type: 'choice',
    isTestimony: true,
    answers: [
      {
        id: 'me-inspira',
        text: 'Sí, eso me inspira',
        emoji: '💪',
        value: 4
      },
      {
        id: 'me-interesa-intentar',
        text: 'Me interesa y me gustaría intentarlo',
        emoji: '🚀',
        value: 3
      },
      {
        id: 'aun-considerando',
        text: 'Aún lo estoy considerando',
        emoji: '🤔',
        value: 2
      },
      {
        id: 'no-seguro-para-mi',
        text: 'No estoy seguro si es para mí',
        emoji: '😐',
        value: 1
      }
    ]
  },

  // Pergunta 24
  {
    id: 'extra-income-dreams',
    title: '¿Qué harías con un ingreso extra de US$200 o más?',
    subtitle: 'Imagínate: sin deudas, sin estrés financiero, con libertad para elegir',
    type: 'choice',
    answers: [
      {
        id: 'salir-deudas',
        text: 'Salir de las deudas',
        emoji: '💳',
        value: 4
      },
      {
        id: 'invertir-hijos-estudios',
        text: 'Invertir en mis hijos o estudios',
        emoji: '👨‍👩‍👧‍👦',
        value: 4
      },
      {
        id: 'viajar-libertad',
        text: 'Viajar y tener más libertad',
        emoji: '✈️',
        value: 3
      },
      {
        id: 'ahorrar-emergencias',
        text: 'Ahorrar para emergencias',
        emoji: '🏦',
        value: 3
      }
    ]
  },

  // Pergunta 25
  {
    id: 'motivation-social-proof',
    title: '¿Ver a alguien como tú ganando con IA te motivaría?',
    subtitle: 'No son genios. No tienen contactos especiales. Solo decidieron EMPEZAR.',
    type: 'choice',
    answers: [
      {
        id: 'si-me-inspira-actuar',
        text: 'Sí, me inspira a tomar acción',
        emoji: '🔥',
        value: 4
      },
      {
        id: 'me-haria-confiar-mas',
        text: 'Me haría confiar más en el proceso',
        emoji: '✅',
        value: 3
      },
      {
        id: 'curiosidad-aprender-como',
        text: 'Me daría curiosidad por aprender cómo',
        emoji: '🤔',
        value: 3
      },
      {
        id: 'tal-vez-dependiendo-historia',
        text: 'Tal vez, dependiendo de la historia',
        emoji: '🤷‍♀️',
        value: 2
      }
    ]
  },

  // Pergunta 26
  {
    id: 'technology-regret',
    title: '¿Sientes que perdiste oportunidades por no seguir la tecnología?',
    subtitle: 'Redes sociales, internet, criptomonedas... Ahora es el turno de la IA. ¿Vas a dejarla pasar también?',
    type: 'choice',
    answers: [
      {
        id: 'si-totalmente',
        text: 'Sí, totalmente',
        emoji: '😞',
        value: 4
      },
      {
        id: 'a-veces',
        text: 'A veces',
        emoji: '😔',
        value: 3
      },
      {
        id: 'nunca-pense',
        text: 'Nunca lo pensé',
        emoji: '🤷‍♀️',
        value: 2
      },
      {
        id: 'no-estoy-actualizado',
        text: 'No, estoy actualizado(a)',
        emoji: '😎',
        value: 1
      }
    ]
  }
];