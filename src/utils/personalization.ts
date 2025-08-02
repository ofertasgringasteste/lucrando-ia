// Personalization Engine for the Interactive Funnel

export interface PersonalizationData {
  // Demographic Data (Bloco 1)
  userName: string;
  gender: 'mujer' | 'hombre' | 'no-decir';
  age: 'menos-18' | '18-24' | '25-34' | '35-44' | '45-mas';
  children: 'pequenos' | 'mayores' | 'no-tengo';
  civilStatus: 'soltero' | 'casado' | 'divorciado' | 'relacion';
  livingSituation: 'solo' | 'padres' | 'hijos' | 'pareja' | 'amigos';
  country: 'colombia' | 'peru' | 'mexico' | 'otro-latino' | 'otro';
  
  // AI Knowledge & Experience (Bloco 2 + 3A/3B)
  aiKnowledge: 'nada' | 'he-oido' | 'probe-algunas' | 'uso-frecuente';
  targetAudience: 'beginners' | 'experts';
  
  // Beginner Path (3A)
  beginnerOnlineMoney?: 'nunca' | 'sin-exito' | 'un-poco-deje' | 'si-vivo-eso';
  beginnerMotivation?: 'libertad-financiera' | 'tiempo-familia' | 'cansado-trabajo' | 'algo-entusiasme';
  beginnerDifficulty?: 'falta-tiempo' | 'falta-dinero' | 'falta-conocimiento' | 'miedo-arriesgar';
  beginnerLearning?: 'si-youtube' | 'cursos-gratuitos' | 'nunca' | 'no-tengo-paciencia';
  
  // Expert Path (3B)
  expertAiTools?: 'chatgpt' | 'midjourney' | 'automatizacion' | 'ninguna-estas';
  expertMonetization?: 'nunca-pense' | 'si-sin-exito' | 'si-buenos-resultados' | 'estoy-probando';
  expertCurrentNeed?: 'quiero-monetizar' | 'nueva-fuente-ingreso' | 'ir-practica' | 'necesito-plan';
  
  // Time & Routine (Bloco 4)
  workSituation: 'empleo-formal' | 'autonomo' | 'trabajos-puntuales' | 'desempleado' | 'solo-estudio';
  timeCommitment: 'menos-2h' | '2-5h' | '5-10h' | 'mas-10h';
  freeToolsAttitude: 'si-es-rapido' | 'si-vale-pena' | 'solo-paso-paso' | 'no-me-gusta-tecnologia';
  previousAttempts: 'marketing-digital' | 'ventas-redes' | 'apps-tareas' | 'nunca-intente';
  
  // Consciousness & Psychology (Bloco 5)
  wastedTime: 'menos-5h' | '5-10h' | '10-20h' | 'mas-20h';
  regretLevel: 'si-muchas-veces' | 'a-veces' | 'raramente' | 'nunca';
  lastSelfInvestment: 'esta-semana' | 'ultimo-mes' | 'varios-meses' | 'no-recuerdo';
  urgencyLevel: 'hoy' | 'esta-semana' | 'proximo-mes' | 'no-lo-se';
  
  // Desire & Pain Points
  incomeDesire: 'salir-deudas' | 'invertir-hijos-estudios' | 'viajar-libertad' | 'ahorrar-emergencias' | 'ayudar-familia';
  motivationLevel: 'si-me-inspira-actuar' | 'me-haria-confiar-mas' | 'curiosidad-aprender-como' | 'tal-vez-dependiendo-historia';
  technologyRegret: 'si-totalmente' | 'a-veces' | 'nunca-pense' | 'no-estoy-actualizado';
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
    // Determine target audience based on AI knowledge
    const aiKnowledge = answers['ai-knowledge'] || 'nada';
    const targetAudience = (['nada', 'he-oido'].includes(aiKnowledge)) ? 'beginners' : 'experts';

    this.data = {
      // Demographics (Bloco 1)
      userName: answers.name || 'Emprendedora',
      gender: answers['gender'] || 'mujer',
      age: answers['age'] || '25-34',
      children: answers['children'] || 'no-tengo',
      civilStatus: answers['civil-status'] || 'soltero',
      livingSituation: answers['living-situation'] || 'solo',
      country: answers['country'] || 'colombia',
      
      // AI Knowledge & Experience
      aiKnowledge,
      targetAudience,
      
      // Beginner Path (3A) - only if beginner
      beginnerOnlineMoney: targetAudience === 'beginners' ? answers['beginner-online-money'] : undefined,
      beginnerMotivation: targetAudience === 'beginners' ? answers['beginner-motivation'] : undefined,
      beginnerDifficulty: targetAudience === 'beginners' ? answers['beginner-main-difficulty'] : undefined,
      beginnerLearning: targetAudience === 'beginners' ? answers['beginner-learning-online'] : undefined,
      
      // Expert Path (3B) - only if expert
      expertAiTools: targetAudience === 'experts' ? answers['expert-ai-tools'] : undefined,
      expertMonetization: targetAudience === 'experts' ? answers['expert-monetization-attempts'] : undefined,
      expertCurrentNeed: targetAudience === 'experts' ? answers['expert-current-need'] : undefined,
      
      // Time & Routine (Bloco 4)
      workSituation: answers['current-work-situation'] || 'empleo-formal',
      timeCommitment: answers['time-commitment-aggressive'] || '2-5h',
      freeToolsAttitude: answers['free-tools-attitude'] || 'si-vale-pena',
      previousAttempts: answers['previous-attempts-brutal'] || 'nunca-intente',
      
      // Consciousness & Psychology (Bloco 5)
      wastedTime: answers['wasted-time-consciousness'] || '5-10h',
      regretLevel: answers['regret-consciousness'] || 'a-veces',
      lastSelfInvestment: answers['last-self-investment'] || 'varios-meses',
      urgencyLevel: answers['urgency-consciousness'] || 'proximo-mes',
      
      // Desire & Pain Points
      incomeDesire: answers['extra-income-dreams'] || 'salir-deudas',
      motivationLevel: answers['motivation-social-proof'] || 'me-haria-confiar-mas',
      technologyRegret: answers['technology-regret'] || 'a-veces'
    };
  }

  // Advanced scoring system for comprehensive profiling
  private calculateScore(): { total: number; breakdown: Record<string, number> } {
    let score = 0;
    const breakdown: Record<string, number> = {};
    
    // 1. Demographics (0-15 points)
    let demoScore = 0;
    
    // Age scoring - peak earning years get higher scores
    const ageScores = { 'menos-18': 1, '18-24': 2, '25-34': 4, '35-44': 4, '45-mas': 3 };
    demoScore += ageScores[this.data.age];
    
    // Children as motivation factor
    const childrenScores = { 'pequenos': 4, 'mayores': 3, 'no-tengo': 2 };
    demoScore += childrenScores[this.data.children];
    
    // Civil status - responsibility levels
    const civilScores = { 'divorciado': 4, 'casado': 3, 'relacion': 2, 'soltero': 2 };
    demoScore += civilScores[this.data.civilStatus];
    
    breakdown.demographics = demoScore;
    score += demoScore;
    
    // 2. AI Knowledge & Experience (0-20 points)
    let knowledgeScore = 0;
    
    // Base AI knowledge
    const aiScores = { 'nada': 3, 'he-oido': 2, 'probe-algunas': 1, 'uso-frecuente': 1 };
    knowledgeScore += aiScores[this.data.aiKnowledge];
    
    // Path-specific scoring
    if (this.data.targetAudience === 'beginners') {
      // Beginner motivation scoring
      const beginnerMotivationScores = { 
        'libertad-financiera': 4, 'tiempo-familia': 4, 'cansado-trabajo': 3, 'algo-entusiasme': 2 
      };
      knowledgeScore += this.data.beginnerMotivation ? beginnerMotivationScores[this.data.beginnerMotivation] : 0;
      
      // Learning attitude
      const learningScores = { 'si-youtube': 3, 'cursos-gratuitos': 3, 'nunca': 2, 'no-tengo-paciencia': 1 };
      knowledgeScore += this.data.beginnerLearning ? learningScores[this.data.beginnerLearning] : 0;
    } else {
      // Expert tools knowledge
      const toolScores = { 'automatizacion': 4, 'chatgpt': 3, 'midjourney': 3, 'ninguna-estas': 1 };
      knowledgeScore += this.data.expertAiTools ? toolScores[this.data.expertAiTools] : 0;
      
      // Current need urgency
      const needScores = { 'quiero-monetizar': 4, 'nueva-fuente-ingreso': 4, 'necesito-plan': 3, 'ir-practica': 2 };
      knowledgeScore += this.data.expertCurrentNeed ? needScores[this.data.expertCurrentNeed] : 0;
    }
    
    breakdown.knowledge = knowledgeScore;
    score += knowledgeScore;
    
    // 3. Time Commitment & Availability (0-20 points)
    let timeScore = 0;
    
    // Work situation flexibility
    const workScores = { 'desempleado': 4, 'autonomo': 4, 'trabajos-puntuales': 3, 'solo-estudio': 2, 'empleo-formal': 1 };
    timeScore += workScores[this.data.workSituation];
    
    // Time commitment
    const commitmentScores = { 'mas-10h': 5, '5-10h': 4, '2-5h': 2, 'menos-2h': 1 };
    timeScore += commitmentScores[this.data.timeCommitment];
    
    // Tools attitude
    const toolsScores = { 'si-vale-pena': 4, 'solo-paso-paso': 3, 'si-es-rapido': 2, 'no-me-gusta-tecnologia': 1 };
    timeScore += toolsScores[this.data.freeToolsAttitude];
    
    breakdown.timeCommitment = timeScore;
    score += timeScore;
    
    // 4. Psychology & Motivation (0-25 points)
    let psychScore = 0;
    
    // Wasted time awareness
    const wasteScores = { 'mas-20h': 4, '10-20h': 3, '5-10h': 2, 'menos-5h': 1 };
    psychScore += wasteScores[this.data.wastedTime];
    
    // Regret level (higher regret = higher motivation)
    const regretScores = { 'si-muchas-veces': 4, 'a-veces': 3, 'raramente': 2, 'nunca': 1 };
    psychScore += regretScores[this.data.regretLevel];
    
    // Self-investment history
    const investmentScores = { 'esta-semana': 4, 'ultimo-mes': 3, 'varios-meses': 2, 'no-recuerdo': 1 };
    psychScore += investmentScores[this.data.lastSelfInvestment];
    
    // Urgency level
    const urgencyScores = { 'hoy': 5, 'esta-semana': 4, 'proximo-mes': 2, 'no-lo-se': 1 };
    psychScore += urgencyScores[this.data.urgencyLevel];
    
    // Technology regret (FOMO factor)
    const techRegretScores = { 'si-totalmente': 4, 'a-veces': 3, 'nunca-pense': 2, 'no-estoy-actualizado': 1 };
    psychScore += techRegretScores[this.data.technologyRegret];
    
    breakdown.psychology = psychScore;
    score += psychScore;
    
    // 5. Income Motivation & Goals (0-20 points)
    let incomeScore = 0;
    
    // Income desire urgency
    const incomeDesireScores = { 
      'salir-deudas': 5, 'ayudar-familia': 4, 'invertir-hijos-estudios': 4, 
      'ahorrar-emergencias': 3, 'viajar-libertad': 2 
    };
    incomeScore += incomeDesireScores[this.data.incomeDesire];
    
    // Motivation level
    const motivationScores = { 
      'si-me-inspira-actuar': 5, 'me-haria-confiar-mas': 3, 
      'curiosidad-aprender-como': 2, 'tal-vez-dependiendo-historia': 1 
    };
    incomeScore += motivationScores[this.data.motivationLevel];
    
    breakdown.income = incomeScore;
    score += incomeScore;
    
    return { total: score, breakdown };
  }

  // Determine specific user profile based on comprehensive analysis
  private getDetailedProfile(): {
    type: 'INICIANTE_MOTIVADO' | 'INICIANTE_CETICO' | 'EXPERIENTE_PERDIDO' | 'EXPERIENTE_FRUSTRADO';
    title: string;
    description: string;
  } {
    const scoreData = this.calculateScore();
    const { total, breakdown } = scoreData;
    const maxScore = 100; // Total possible points
    
    // Analyze path and characteristics
    const isBeginnerPath = this.data.targetAudience === 'beginners';
    const highMotivation = breakdown.psychology >= 15;
    const hasRegret = this.data.regretLevel === 'si-muchas-veces';
    const urgentNeed = ['hoy', 'esta-semana'].includes(this.data.urgencyLevel);
    const hasAttempted = this.data.previousAttempts !== 'nunca-intente';
    
    if (isBeginnerPath) {
      // INICIANTE analysis
      const isSkeptical = hasAttempted && this.data.beginnerDifficulty === 'miedo-arriesgar';
      const hasLowConfidence = this.data.beginnerLearning === 'no-tengo-paciencia';
      
      if (highMotivation && urgentNeed && !isSkeptical) {
        return {
          type: 'INICIANTE_MOTIVADO',
          title: 'PRINCIPIANTE CON MENTALIDAD GANADORA',
          description: 'Tu motivación es tu mayor fortaleza. Con la guía correcta, puedes superar a muchos "expertos".'
        };
      } else {
        return {
          type: 'INICIANTE_CETICO',
          title: 'ESCÉPTICO INTELIGENTE',
          description: 'Tu escepticismo es sabio. Por eso mismo, cuando veas que funciona, serás imparable.'
        };
      }
    } else {
      // EXPERIENTE analysis
      const hasMonetized = this.data.expertMonetization === 'si-buenos-resultados';
      const needsSystem = this.data.expertCurrentNeed === 'necesito-plan';
      const wantsToMonetize = this.data.expertCurrentNeed === 'quiero-monetizar';
      
      if (hasMonetized || (!wantsToMonetize && breakdown.knowledge >= 10)) {
        return {
          type: 'EXPERIENTE_PERDIDO',
          title: 'EXPERTO PERDIDO → PRÓXIMO ÉXITO',
          description: 'Ya tienes el conocimiento. Solo te falta el SISTEMA correcto para monetizar.'
        };
      } else {
        return {
          type: 'EXPERIENTE_FRUSTRADO',
          title: 'EXPERTO FRUSTRADO → MOMENTO DE BRILLAR',
          description: 'Tu experiencia previa te da ventaja. Ahora es momento de convertir conocimiento en dinero real.'
        };
      }
    }
  }

  // Legacy method for backward compatibility
  private getProfileType(): 'ideal' | 'good' | 'potential' {
    const scoreData = this.calculateScore();
    const percentage = (scoreData.total / 100) * 100;
    
    if (percentage >= 75) return 'ideal';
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

  // Generate comprehensive benefits by profile
  private getPersonalizedBenefitsByProfile() {
    const profile = this.getDetailedProfile();
    
    const benefitsByProfile = {
      'INICIANTE_MOTIVADO': [
        'Plan paso a paso diseñado para principiantes',
        'Herramientas GRATUITAS incluidas',
        'Soporte directo para dudas',
        'Estrategias que NO requieren experiencia previa',
        'Grupo VIP de madres emprendedoras'
      ],
      'INICIANTE_CETICO': [
        'Pruebas REALES de cada estrategia',
        'Empiezas sin inversión de dinero',
        'Resultados verificables paso a paso',
        'Garantía de devolución total',
        'Casos de éxito documentados'
      ],
      'EXPERIENTE_PERDIDO': [
        'Monetización avanzada de IA',
        'Sistemas automatizados incluidos',
        'Estrategias de escala rápida',
        'Acceso a comunidad VIP',
        'Blueprints probados de $500+/mes'
      ],
      'EXPERIENTE_FRUSTRADO': [
        'Sistema completo de monetización',
        'Supera obstáculos comunes',
        'De conocimiento a dinero real',
        'Templates listos para usar',
        'Coaching personalizado incluido'
      ]
    };
    
    return benefitsByProfile[profile.type];
  }

  // Generate tailored success metrics
  private getPersonalizedMetrics() {
    const profile = this.getDetailedProfile();
    const scoreData = this.calculateScore();
    
    const metricsByProfile = {
      'INICIANTE_MOTIVADO': {
        probability: '92%',
        timeToResult: '3-7 días',
        monthlyPotential: '$420-680',
      },
      'INICIANTE_CETICO': {
        probability: '87%',
        timeToResult: '5-10 días',
        monthlyPotential: '$280-480',
      },
      'EXPERIENTE_PERDIDO': {
        probability: '95%',
        timeToResult: '1-3 días',
        monthlyPotential: '$680-1200',
      },
      'EXPERIENTE_FRUSTRADO': {
        probability: '94%',
        timeToResult: '2-5 días',
        monthlyPotential: '$550-950',
      }
    };
    
    return metricsByProfile[profile.type];
  }

  // Main method to generate all personalized content
  public generatePersonalizedContent(): PersonalizedContent {
    const profile = this.getDetailedProfile();
    const metrics = this.getPersonalizedMetrics();
    const benefits = this.getPersonalizedBenefitsByProfile();
    
    // Legacy compatibility
    const profileType = this.getProfileType();
    const successProbability = this.getSuccessProbability();
    const monthlyPotential = this.getMonthlyPotential();
    
    return {
      // Hero Section - Personalized by profile
      heroTitle: `¡Hola ${this.data.userName}! Tu análisis revela: ${profile.title}`,
      heroSubtitle: profile.description,
      heroCTA: `¡QUIERO MI PLAN ${profile.type.replace('_', ' ')} POR $2.99!`,
      
      // Benefits - Tailored by profile
      primaryBenefits: benefits,
      timeBasedPlan: this.getTimeBasedPlan(),
      knowledgeLevel: this.getKnowledgeLevel(),
      motivationFocus: this.getMotivationFocus(),
      
      // Results Page - Custom metrics
      successMessage: `¡Increíble ${this.data.userName}! ${profile.description}`,
      profileType: profile.title,
      successProbability: parseInt(metrics.probability.replace('%', '')),
      timeToResult: metrics.timeToResult,
      monthlyPotential: parseInt(metrics.monthlyPotential.replace(/[$,-]/g, '').split('-')[1] || '500'),
      
      // Sales Page - Profile-specific
      salesHeroTitle: `${this.data.userName}: ${profile.title} → PRÓXIMA MILLONARIA 💰`,
      personalizedFeatures: benefits,
      testimonialMatch: this.getTestimonialMatch(),
      urgencyMessage: this.getUrgencyMessageByProfile(profile.type),
      
      // Recommendations - Smart actions
      recommendedActions: this.getRecommendedActionsByProfile(profile.type),
      nextSteps: this.getNextStepsByProfile(profile.type)
    };
  }

  // Generate urgency message by profile
  private getUrgencyMessageByProfile(profileType: string): string {
    const urgencyMessages = {
      'INICIANTE_MOTIVADO': `${this.data.userName}, tu motivación te llevará lejos. ¡2,847 madres ya empezaron!`,
      'INICIANTE_CETICO': `${this.data.userName}, tu prudencia es inteligente. Por eso mismo, esto funcionará para ti.`,
      'EXPERIENTE_PERDIDO': `${this.data.userName}, tienes la base. Solo necesitas el sistema correcto. ¡Actúa ahora!`,
      'EXPERIENTE_FRUSTRADO': `${this.data.userName}, tu frustración acabará HOY. Este es tu momento de brillar.`
    };
    
    return urgencyMessages[profileType] || `${this.data.userName}, tu momento es AHORA.`;
  }

  // Generate recommended actions by profile
  private getRecommendedActionsByProfile(profileType: string): string[] {
    const actionsByProfile = {
      'INICIANTE_MOTIVADO': [
        'Comenzar con módulo básico de IA',
        'Implementar rutina diaria de 30 min',
        'Configurar herramientas gratuitas',
        'Unirse al grupo de madres emprendedoras'
      ],
      'INICIANTE_CETICO': [
        'Revisar casos de éxito reales',
        'Comenzar sin inversión inicial',
        'Seguir plan paso a paso verificado',
        'Acceder a garantía de devolución'
      ],
      'EXPERIENTE_PERDIDO': [
        'Implementar sistema de monetización',
        'Configurar automatizaciones',
        'Escalar estrategias existentes',
        'Acceder a comunidad VIP'
      ],
      'EXPERIENTE_FRUSTRADO': [
        'Aplicar blueprints probados',
        'Superar obstáculos comunes',
        'Convertir conocimiento en dinero',
        'Recibir coaching personalizado'
      ]
    };
    
    return actionsByProfile[profileType] || this.getRecommendedActions();
  }

  // Generate next steps by profile
  private getNextStepsByProfile(profileType: string): string[] {
    const stepsByProfile = {
      'INICIANTE_MOTIVADO': [
        'Descargar guía para principiantes',
        'Ver video tutorial básico',
        'Configurar primera herramienta IA gratuita',
        'Unirse al grupo de soporte 24/7'
      ],
      'INICIANTE_CETICO': [
        'Revisar garantías y casos reales',
        'Acceder a prueba sin riesgo',
        'Seguir checklist verificado',
        'Contactar soporte personalizado'
      ],
      'EXPERIENTE_PERDIDO': [
        'Acceder a módulos avanzados',
        'Implementar automatizaciones',
        'Conectar con mentores VIP',
        'Aplicar strategies de $500+/mes'
      ],
      'EXPERIENTE_FRUSTRADO': [
        'Diagnóstico personalizado de obstáculos',
        'Aplicar sistema comprobado',
        'Acceder a coaching 1-on-1',
        'Implementar templates listos'
      ]
    };
    
    return stepsByProfile[profileType] || [
      'Descargar guía inmediatamente',
      'Ver videos tutoriales',
      'Configurar primera herramienta IA',
      'Unirse al grupo de soporte'
    ];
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