
import React, { createContext, useContext, useState, useEffect } from 'react'

const SurveyContext = createContext()

export const useSurvey = () => {
  const context = useContext(SurveyContext)
  if (!context) {
    throw new Error('useSurvey must be used within a SurveyProvider')
  }
  return context
}

export const SurveyProvider = ({ children }) => {
  const [surveys, setSurveys] = useState([])
  const [responses, setResponses] = useState([])
  const [selectedSurvey, setSelectedSurvey] = useState(null)

  useEffect(() => {
    // Load NSS sample data
    const nssSampleSurveys = [
      {
        id: 1,
        title: 'NSS 79th Round - Household Consumption',
        type: 'consumption',
        questions: [
          { id: 1, text: 'Monthly Household Income', textHindi: 'मासिक घरेलू आय', type: 'number', required: true },
          { id: 2, text: 'Food Expenditure per month', textHindi: 'प्रति माह भोजन पर खर्च', type: 'number', required: true },
          { id: 3, text: 'Household Size', textHindi: 'परिवार का आकार', type: 'number', required: true },
          { id: 4, text: 'Any feedback about survey process?', textHindi: 'सर्वे प्रक्रिया के बारे में कोई प्रतिक्रिया?', type: 'voice', required: false }
        ],
        createdAt: new Date().toISOString(),
        status: 'active',
        languages: ['en', 'hi']
      }
    ]
    setSurveys(nssSampleSurveys)
  }, [])

  const createSurvey = (survey) => {
    setSurveys(prev => [...prev, survey])
  }

  const submitResponse = (response) => {
    setResponses(prev => [...prev, response])
  }

  const value = {
    surveys,
    responses,
    selectedSurvey,
    setSelectedSurvey,
    createSurvey,
    submitResponse
  }

  return (
    <SurveyContext.Provider value={value}>
      {children}
    </SurveyContext.Provider>
  )
}
