
export const SURVEY_TYPES = {
  HOUSEHOLD: 'household',
  EMPLOYMENT: 'employment',
  CONSUMPTION: 'consumption',
  HEALTH: 'health',
  EDUCATION: 'education'
}

export const QUESTION_TYPES = {
  TEXT: 'text',
  NUMBER: 'number',
  VOICE: 'voice',
  MULTIPLE_CHOICE: 'multiple-choice',
  RATING: 'rating',
  DATE: 'date',
  LOCATION: 'location'
}

export const USER_ROLES = {
  ENUMERATOR: 'enumerator',
  SUPERVISOR: 'supervisor',
  ADMIN: 'admin'
}

export const LANGUAGES = {
  ENGLISH: 'en',
  HINDI: 'hi'
}

export const NSS_QUESTION_TEMPLATES = [
  { text: "Household Head Name", textHindi: "घर के मुखिया का नाम", type: QUESTION_TYPES.TEXT },
  { text: "Aadhaar Number", textHindi: "आधार संख्या", type: QUESTION_TYPES.TEXT },
  { text: "Monthly Income", textHindi: "मासिक आय", type: QUESTION_TYPES.NUMBER },
  { text: "Education Level", textHindi: "शिक्षा का स्तर", type: QUESTION_TYPES.MULTIPLE_CHOICE },
  { text: "Employment Status", textHindi: "रोजगार की स्थिति", type: QUESTION_TYPES.MULTIPLE_CHOICE }
]
