
export const generateAdaptiveQuestions = (userProfile, responses) => {
  // Mock AI-driven adaptive questioning logic
  const adaptiveQuestions = []
  
  if (userProfile.occupation === 'farmer' && !responses.landSize) {
    adaptiveQuestions.push({
      id: Date.now(),
      text: 'What is the size of your land holding?',
      textHindi: 'आपकी भूमि जोत का आकार क्या है?',
      type: 'number',
      required: true
    })
  }
  
  if (userProfile.age > 60 && !responses.pensionStatus) {
    adaptiveQuestions.push({
      id: Date.now() + 1,
      text: 'Do you receive any pension?',
      textHindi: 'क्या आपको कोई पेंशन मिलती है?',
      type: 'multiple-choice',
      required: true
    })
  }
  
  return adaptiveQuestions
}

export const autoCodeResponse = (response, questionType) => {
  // Mock auto-coding logic
  const codedResponse = { ...response }
  
  switch (questionType) {
    case 'occupation':
      const occupationCodes = {
        'farmer': '6111',
        'teacher': '2340',
        'shopkeeper': '5221',
        'student': '0000'
      }
      codedResponse.code = occupationCodes[response.toLowerCase()] || '9999'
      break
      
    case 'income':
      const incomeValue = parseInt(response)
      if (incomeValue < 10000) codedResponse.category = 'low'
      else if (incomeValue < 50000) codedResponse.category = 'medium'
      else codedResponse.category = 'high'
      break
      
    default:
      codedResponse.processed = true
  }
  
  return codedResponse
}

export const validateResponseWithAI = (response, validationRules) => {
  // Mock AI validation
  const errors = []
  
  if (validationRules.includes('age') && (response < 0 || response > 120)) {
    errors.push('Age must be between 0 and 120')
  }
  
  if (validationRules.includes('income') && response < 0) {
    errors.push('Income cannot be negative')
  }
  
  if (validationRules.includes('phone') && !/^\d{10}$/.test(response)) {
    errors.push('Phone number must be 10 digits')
  }
  
  return {
    isValid: errors.length === 0,
    errors,
    suggestions: errors.length > 0 ? ['Please check your input'] : []
  }
}
