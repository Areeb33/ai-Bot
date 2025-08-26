
import { useState, useCallback } from 'react'
import { validateInput } from '../services/validationUtils'

export const useValidation = (initialRules = {}) => {
  const [validationResults, setValidationResults] = useState({})

  const validateField = useCallback((fieldName, value, rules) => {
    const result = validateInput(value, rules)
    setValidationResults(prev => ({
      ...prev,
      [fieldName]: result
    }))
    return result
  }, [])

  const validateAll = useCallback((data, rules) => {
    const results = {}
    let isFormValid = true

    Object.keys(data).forEach(fieldName => {
      if (rules[fieldName]) {
        const result = validateInput(data[fieldName], rules[fieldName])
        results[fieldName] = result
        if (!result.isValid) {
          isFormValid = false
        }
      }
    })

    setValidationResults(results)
    return { isValid: isFormValid, results }
  }, [])

  const clearValidation = useCallback((fieldName) => {
    if (fieldName) {
      setValidationResults(prev => {
        const newResults = { ...prev }
        delete newResults[fieldName]
        return newResults
      })
    } else {
      setValidationResults({})
    }
  }, [])

  return {
    validationResults,
    validateField,
    validateAll,
    clearValidation
  }
}
