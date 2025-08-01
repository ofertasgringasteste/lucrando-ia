// Personalization Engine for the Interactive Funnel

export interface PersonalizationData {
  userName: string;
  phoneUsage: 'high' | 'medium' | 'low';
  aiKnowledge: 'curious' | 'some' | 'tools';
  freeTime: 'little' | 'some' | 'lots';
  motivation: 'family-help' | 'family-more' | 'travel' | 'debts';
  readyToAct: 'yes' | 'maybe' | 'curious';
}

export interface PersonalizedContent {
  // Hero Section
  heroTitle: string;
  heroSubtitle: string;
  heroCTA: string;
  
  // Benefits
  primaryBenefits: string[];
  timeBasedPlan: string;
  knowledgeLevel: string;
  motivationFocus: string;
  
  // Results Page
  successMessage: string;
  profileType: string;
  successProbability: number;
  timeToResult: string;
  monthlyPotential: number;
  
  // Sales Page
  salesHeroTitle: string;
  personalizedFeatures: string[];
  testimonialMatch: string;
  urgencyMessage: string;
  
  // Recommendations
  recommendedActions: string[];
  nextSteps: string[];
}

export class PersonalizationEngine {
  private data: PersonalizationData;

  constructor(answers: Record<string, any>) {
    this.data = {
      userName: answers.name || 'Emprendedora',
      phoneUsage: answers['phone-usage'] || 'medium',
      aiKnowledge: answers['ai-knowledge'] || 'curious',
      freeTime: answers['free-time'] || 'some',
      motivation: answers['motivation'] || 'family-help',
      readyToAct: answers['ready-to-act'] || 'maybe'
    };
  }

  // Calculate user score for profiling
  private calculateScore(): number {
    let score = 0;
    
    // Phone usage scoring (0-3)
    const phoneScores = { high: 3, medium: 2, low: 1 };
    score += phoneScores[this.data.phoneUsage];
    
    // AI knowledge scoring (0-3)
    const aiScores = { curious: 3, some: 2, tools: 1 };
    score += aiScores[this.data.aiKnowledge];
    
    // Free time scoring (0-3)
    const timeScores = { lots: 3, some: 2, little: 1 };
    score += timeScores[this.data.freeTime];
    
    // Motivation scoring (0-3)
    const motivationScores = { 
      'family-help': 3, 
      'family-more': 3, 
      'debts': 3, 
      'travel': 2 
    };
    score += motivationScores[this.data.motivation];
    
    // Ready to act scoring (0-4)
    const actionScores = { yes: 4, maybe: 2, curious: 0 };
    score += actionScores[this.data.readyToAct];
    
    return score;
  }

  // Determine user profile type
  private getProfileType(): 'ideal' | 'good' | 'potential' {
    const score = this.calculateScore();
    const maxScore = 16;
    const percentage = (score / maxScore) * 100;
    
    if (percentage >= 80) return 'ideal';
    if (percentage >= 60) return 'good';
    return 'potential';
  }

  // Generate success probability
  private getSuccessProbability(): number {
    const profileType = this.getProfileType();
    const baseRates = { ideal: 94, good: 87, potential: 73 };
    
    // Add bonus for high motivation
    let bonus = 0;
    if (['family-help', 'family-more', 'debts'].includes(this.data.motivation)) {
      bonus += 3;
    }
    if (this.data.readyToAct === 'yes') {
      bonus += 2;
    }
    
    return Math.min(99, baseRates[profileType] + bonus);
  }

  // Generate monthly potential
  private getMonthlyPotential(): number {
    const profileType = this.getProfileType();
    const basePotentials = { ideal: 6000, good: 4500, potential: 3000 };
    
    // Adjust based on available time
    const timeMultipliers = { lots: 1.2, some: 1.0, little: 0.8 };
    
    return Math.round(basePotentials[profileType] * timeMultipliers[this.data.freeTime]);
  }

  // Generate time-based plan
  private getTimeBasedPlan(): string {
    const plans = {
      little: 'Plan Express: 30 minutos diarios',
      some: 'Plan Estándar: 1-2 horas diarias',
      lots: 'Plan Intensivo: Máximos resultados'
    };
    
    return plans[this.data.freeTime];
  }

  // Generate knowledge-based content
  private getKnowledgeLevel(): string {
    const levels = {
      curious: 'Módulo básico incluido gratis',
      some: 'Guía intermedia personalizada',
      tools: 'Estrategias avanzadas incluidas'
    };
    
    return levels[this.data.aiKnowledge];
  }

  // Generate motivation-focused content
  private getMotivationFocus(): string {
    const focuses = {
      'family-help': 'Estrategias para madres ocupadas',
      'family-more': 'Plan familiar personalizado',
      'travel': 'Libertad financiera para viajar',
      'debts': 'Estrategia anti-deudas acelerada'
    };
    
    return focuses[this.data.motivation];
  }

  // Generate personalized benefits
  private getPersonalizedBenefits(): string[] {
    const benefits = [];
    
    // Time-based benefit
    benefits.push(this.getTimeBasedPlan());
    
    // Knowledge-based benefit
    benefits.push(this.getKnowledgeLevel());
    
    // Motivation-based benefit
    benefits.push(this.getMotivationFocus());
    
    // Phone usage benefit
    if (this.data.phoneUsage === 'high') {
      benefits.push('Optimizado para uso móvil');
    }
    
    // Add universal benefits
    benefits.push('Soporte WhatsApp 24/7');
    benefits.push('Garantía de 30 días');
    
    return benefits;
  }

  // Generate testimonial match
  private getTestimonialMatch(): string {
    const matches = {
      'family-help': 'madre soltera',
      'family-more': 'madre de familia',
      'travel': 'viajera digital',
      'debts': 'emprendedora en recuperación'
    };
    
    return matches[this.data.motivation] || 'emprendedora latina';
  }

  // Generate recommended actions
  private getRecommendedActions(): string[] {
    const actions = [];
    
    if (this.data.aiKnowledge === 'curious') {
      actions.push('Comenzar con el módulo básico de IA');
    }
    
    if (this.data.freeTime === 'little') {
      actions.push('Implementar rutina de 30 minutos diarios');
    }
    
    if (this.data.motivation === 'debts') {
      actions.push('Priorizar ingresos inmediatos');
    }
    
    actions.push('Configurar herramientas gratuitas');
    actions.push('Unirse al grupo de WhatsApp');
    
    return actions;
  }

  // Main method to generate all personalized content
  public generatePersonalizedContent(): PersonalizedContent {
    const profileType = this.getProfileType();
    const successProbability = this.getSuccessProbability();
    const monthlyPotential = this.getMonthlyPotential();
    
    return {
      // Hero Section
      heroTitle: `¡Hola ${this.data.userName}! Tu guía personalizada está lista`,
      heroSubtitle: `Gana $200 diarios con IA desde tu celular - ${this.getTimeBasedPlan()}`,
      heroCTA: 'Quiero mi guía personalizada - $6.99',
      
      // Benefits
      primaryBenefits: this.getPersonalizedBenefits(),
      timeBasedPlan: this.getTimeBasedPlan(),
      knowledgeLevel: this.getKnowledgeLevel(),
      motivationFocus: this.getMotivationFocus(),
      
      // Results Page
      successMessage: `¡Increíble ${this.data.userName}! Tu perfil es IDEAL para ganar $200 diarios ✨`,
      profileType: profileType.toUpperCase(),
      successProbability,
      timeToResult: '24-48h',
      monthlyPotential,
      
      // Sales Page
      salesHeroTitle: `¡Hola ${this.data.userName}! Tu guía personalizada está lista 👋`,
      personalizedFeatures: this.getPersonalizedBenefits(),
      testimonialMatch: this.getTestimonialMatch(),
      urgencyMessage: `${this.data.userName}, 2,847 mujeres ya tienen su guía. ¿Serás la próxima?`,
      
      // Recommendations
      recommendedActions: this.getRecommendedActions(),
      nextSteps: [
        'Descargar guía inmediatamente',
        'Ver videos tutoriales',
        'Configurar primera herramienta IA',
        'Unirse al grupo de soporte'
      ]
    };
  }

  // Generate dynamic quiz questions based on previous answers
  public getNextQuestionPersonalization(currentStep: number): {
    title: string;
    subtitle?: string;
  } {
    const userName = this.data.userName;
    
    switch (currentStep) {
      case 2:
        return {
          title: `¡Hola ${userName}! ¿Usas tu celular todo el día?`,
          subtitle: 'Esto nos ayuda a personalizar tu experiencia'
        };
      
      case 3:
        return {
          title: `Perfecto ${userName}! ¿Qué sabes de IA?`,
          subtitle: 'Adaptaremos el contenido a tu nivel'
        };
      
      case 4:
        return {
          title: `${userName}, ¿cuánto tiempo libre tienes?`,
          subtitle: 'Crearemos un plan que se ajuste a tu horario'
        };
      
      case 5:
        return {
          title: '¿Qué cambiaría en tu vida ganar $200 diarios?',
          subtitle: `${userName}, esto nos ayuda a enfocar tu estrategia`
        };
      
      case 6:
        return {
          title: `Última pregunta ${userName}: ¿Estás lista para actuar HOY?`,
          subtitle: 'Solo personas comprometidas obtienen resultados'
        };
      
      default:
        return {
          title: 'Cuéntanos más sobre ti',
          subtitle: 'Para personalizar tu experiencia'
        };
    }
  }

  // Get personalized error messages
  public getPersonalizedErrorMessage(field: string): string {
    const userName = this.data.userName;
    
    switch (field) {
      case 'name':
        return 'Por favor, ingresa tu nombre para personalizar tu experiencia';
      
      case 'ready-to-act':
        return `${userName}, necesitamos que estés 100% comprometida para garantizar tus resultados`;
      
      default:
        return `${userName}, por favor completa esta pregunta para continuar`;
    }
  }
}