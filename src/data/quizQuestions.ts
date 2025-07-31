import { QuizQuestion } from '@/types/quiz';

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'name',
    title: 'Primero, ¿cómo te llamas?',
    type: 'name',
    placeholder: 'Escribe tu nombre aquí...'
  },
  {
    id: 'phone-usage',
    title: 'Hola [NOME]! ¿Usas tu celular todo el día?',
    type: 'choice',
    answers: [
      {
        id: 'high',
        text: 'Sí, vivo pegada al celular',
        emoji: '📱',
        value: 3
      },
      {
        id: 'medium',
        text: 'Solo algunas horas',
        emoji: '⏰',
        value: 2
      },
      {
        id: 'low',
        text: 'Poco, prefiero otras cosas',
        emoji: '📵',
        value: 1
      }
    ]
  },
  {
    id: 'ai-knowledge',
    title: 'Perfecto [NOME]! ¿Qué sabes de IA?',
    type: 'choice',
    answers: [
      {
        id: 'curious',
        text: 'Nada, pero tengo curiosidad',
        emoji: '🤔',
        value: 3
      },
      {
        id: 'some',
        text: 'He escuchado cosas',
        emoji: '👂',
        value: 2
      },
      {
        id: 'tools',
        text: 'Conozco algunas herramientas',
        emoji: '🔧',
        value: 1
      }
    ]
  },
  {
    id: 'free-time',
    title: '[NOME], ¿cuánto tiempo libre tienes?',
    type: 'choice',
    answers: [
      {
        id: 'little',
        text: '30 min/día',
        emoji: '⏰',
        value: 1
      },
      {
        id: 'some',
        text: '1-2 horas/día',
        emoji: '🕐',
        value: 2
      },
      {
        id: 'lots',
        text: '+2 horas/día',
        emoji: '⏳',
        value: 3
      }
    ]
  },
  {
    id: 'motivation',
    title: '¿Qué cambiaría en tu vida ganar $200 diarios?',
    type: 'choice',
    answers: [
      {
        id: 'family-help',
        text: 'Ayudar en casa',
        emoji: '🏠',
        value: 3
      },
      {
        id: 'family-more',
        text: 'Darle más a mi familia',
        emoji: '👶',
        value: 3
      },
      {
        id: 'travel',
        text: 'Viajar y disfrutar',
        emoji: '✈️',
        value: 2
      },
      {
        id: 'debts',
        text: 'Salir de deudas',
        emoji: '💳',
        value: 3
      }
    ]
  },
  {
    id: 'ready-to-act',
    title: 'Última pregunta [NOME]: ¿Estás lista para actuar HOY?',
    type: 'toggle',
    answers: [
      {
        id: 'yes',
        text: 'Sí, quiero cambiar mi vida',
        emoji: '✅',
        value: 4
      },
      {
        id: 'maybe',
        text: 'Tengo dudas pero quiero intentar',
        emoji: '❓',
        value: 2
      },
      {
        id: 'curious',
        text: 'Solo estoy curioseando',
        emoji: '❌',
        value: 0
      }
    ]
  }
];