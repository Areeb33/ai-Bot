
export const validateInput = (value, rules) => {
  const errors = []
  
  if (!rules) return { isValid: true, errors: [] }
  
  const ruleArray = rules.split(',').map(rule => rule.trim())
  
  ruleArray.forEach(rule => {
    if (rule.startsWith('min:')) {
      const minValue = parseInt(rule.split(':')[1])
      if (parseInt(value) < minValue) {
        errors.push(`Minimum value is ${minValue}`)
      }
    }
    
    if (rule.startsWith('max:')) {
      const maxValue = parseInt(rule.split(':')[1])
      if (parseInt(value) > maxValue) {
        errors.push(`Maximum value is ${maxValue}`)
      }
    }
    
    if (rule === 'required' && (!value || value.trim() === '')) {
      errors.push('This field is required')
    }
    
    if (rule === 'aadhaar' && !/^\d{12}$/.test(value)) {
      errors.push('Aadhaar must be 12 digits')
    }
    
    if (rule === 'phone' && !/^\d{10}$/.test(value)) {
      errors.push('Phone number must be 10 digits')
    }
  })
  
  return {
    isValid: errors.length === 0,
    errors
  }
}

export const formatAadhaarNumber = (value) => {
  const cleaned = value.replace(/\D/g, '')
  const match = cleaned.match(/^(\d{4})(\d{4})(\d{4})$/)
  if (match) {
    return `${match[1]} ${match[2]} ${match[3]}`
  }
  return cleaned
}

export const sanitizeInput = (value, type) => {
  switch (type) {
    case 'number':
      return value.replace(/[^\d.-]/g, '')
    case 'phone':
      return value.replace(/\D/g, '').slice(0, 10)
    case 'text':
      return value.trim()
    default:
      return value
  }
}
