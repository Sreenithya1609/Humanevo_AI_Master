
export interface HumanizeOptions {
  contentType: 'general' | 'code' | 'resume' | 'cover-letter' | 'email';
  tone: 'formal' | 'neutral' | 'casual';
  creativity: number; // 1-10
  preserveTechnical: boolean;
}

export interface HumanizeResult {
  original: string;
  humanized: string;
  changes: Array<{
    type: 'addition' | 'modification' | 'removal';
    original: string;
    humanized: string;
    position: number;
  }>;
  readabilityScore: number;
  processingTime: number;
}

export async function humanizeContent(
  content: string,
  options: HumanizeOptions
): Promise<HumanizeResult> {
  const startTime = Date.now();

  // Simulate processing delay
  await new Promise(resolve => setTimeout(resolve, 1500 + Math.random() * 1000));

  let humanized = content;
  const changes: HumanizeResult['changes'] = [];

  // Apply transformations based on content type and options
  humanized = applyToneAdjustments(humanized, options.tone);
  humanized = addNaturalVariations(humanized, options.creativity);
  humanized = improveFlowAndTransitions(humanized);
  humanized = removeAIPatterns(humanized);
  
  if (options.contentType === 'code') {
    humanized = humanizeCodeComments(humanized);
  } else if (options.contentType === 'resume' || options.contentType === 'cover-letter') {
    humanized = enhanceProfessionalTone(humanized);
  }

  if (!options.preserveTechnical) {
    humanized = simplifyTechnicalJargon(humanized);
  }

  // Calculate readability score (0-100)
  const readabilityScore = calculateReadabilityScore(humanized);

  const processingTime = Date.now() - startTime;

  return {
    original: content,
    humanized,
    changes,
    readabilityScore,
    processingTime,
  };
}

function applyToneAdjustments(text: string, tone: HumanizeOptions['tone']): string {
  let result = text;

  if (tone === 'casual') {
    result = result.replace(/\bhowever\b/gi, 'but');
    result = result.replace(/\btherefore\b/gi, 'so');
    result = result.replace(/\butilize\b/gi, 'use');
    result = result.replace(/\bfacilitate\b/gi, 'help');
  } else if (tone === 'formal') {
    result = result.replace(/\bcan't\b/gi, 'cannot');
    result = result.replace(/\bdon't\b/gi, 'do not');
    result = result.replace(/\bwon't\b/gi, 'will not');
    result = result.replace(/\bit's\b/gi, 'it is');
  }

  return result;
}

function addNaturalVariations(text: string, creativity: number): string {
  let result = text;

  // Add conversational elements based on creativity level
  if (creativity > 5) {
    // Add occasional interjections
    const sentences = result.split('. ');
    const variations = ['Well, ', 'Actually, ', 'In fact, ', 'Interestingly, '];
    
    if (sentences.length > 3 && Math.random() > 0.5) {
      const randomIndex = Math.floor(Math.random() * (sentences.length - 1)) + 1;
      const randomVariation = variations[Math.floor(Math.random() * variations.length)];
      sentences[randomIndex] = randomVariation + sentences[randomIndex].toLowerCase();
    }
    
    result = sentences.join('. ');
  }

  return result;
}

function improveFlowAndTransitions(text: string): string {
  let result = text;

  // Replace repetitive sentence starters
  const sentences = result.split('. ');
  const transitions = ['Additionally', 'Furthermore', 'Moreover', 'In addition', 'Also'];
  
  let consecutiveStarts = 0;
  let lastStart = '';

  for (let i = 0; i < sentences.length; i++) {
    const currentStart = sentences[i].split(' ')[0];
    
    if (currentStart === lastStart && consecutiveStarts > 1) {
      const randomTransition = transitions[Math.floor(Math.random() * transitions.length)];
      sentences[i] = sentences[i].replace(currentStart, randomTransition);
      consecutiveStarts = 0;
    } else if (currentStart === lastStart) {
      consecutiveStarts++;
    } else {
      consecutiveStarts = 0;
    }
    
    lastStart = currentStart;
  }

  result = sentences.join('. ');

  return result;
}

function removeAIPatterns(text: string): string {
  let result = text;

  // Remove common AI phrases
  const aiPhrases = [
    /As an AI language model,?\s*/gi,
    /I don't have personal (opinions|experiences|feelings),?\s*/gi,
    /It's important to note that\s*/gi,
    /Please note that\s*/gi,
    /I apologize,? but\s*/gi,
  ];

  aiPhrases.forEach(pattern => {
    result = result.replace(pattern, '');
  });

  // Remove excessive politeness
  result = result.replace(/\bCertainly[,!]\s*/gi, '');
  result = result.replace(/\bOf course[,!]\s*/gi, '');

  return result;
}

function humanizeCodeComments(text: string): string {
  let result = text;

  // Make code comments more conversational
  result = result.replace(/\/\/\s*This function/gi, '// Here we');
  result = result.replace(/\/\/\s*Returns/gi, '// Gives back');
  result = result.replace(/\/\/\s*Initialize/gi, '// Set up');

  return result;
}

function enhanceProfessionalTone(text: string): string {
  let result = text;

  // Enhance professional language
  result = result.replace(/\bgood at\b/gi, 'proficient in');
  result = result.replace(/\bhelped\b/gi, 'contributed to');
  result = result.replace(/\bdid\b/gi, 'executed');
  result = result.replace(/\bmade\b/gi, 'developed');

  return result;
}

function simplifyTechnicalJargon(text: string): string {
  let result = text;

  // Simplify overly technical terms
  const simplifications: Record<string, string> = {
    'leverage': 'use',
    'synergy': 'cooperation',
    'paradigm': 'model',
    'utilize': 'use',
    'implement': 'create',
  };

  Object.entries(simplifications).forEach(([complex, simple]) => {
    const regex = new RegExp(`\\b${complex}\\b`, 'gi');
    result = result.replace(regex, simple);
  });

  return result;
}

function calculateReadabilityScore(text: string): number {
  // Simple readability calculation based on various factors
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
  const words = text.split(/\s+/).filter(w => w.length > 0);
  const avgWordsPerSentence = words.length / sentences.length;
  
  // Calculate average word length
  const avgWordLength = words.reduce((sum, word) => sum + word.length, 0) / words.length;
  
  // Score based on ideal ranges
  let score = 100;
  
  // Penalize very long sentences
  if (avgWordsPerSentence > 25) score -= 15;
  else if (avgWordsPerSentence > 20) score -= 10;
  else if (avgWordsPerSentence < 10) score -= 5;
  
  // Penalize very long words
  if (avgWordLength > 6) score -= 10;
  else if (avgWordLength > 5) score -= 5;
  
  // Ensure score is between 0 and 100
  return Math.max(0, Math.min(100, score));
}
