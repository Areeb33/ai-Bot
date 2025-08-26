
import React, { useState } from 'react'
import { QUESTION_TYPES } from '../../utils/constants'
import { validateInput } from '../../services/validationUtils'

const QuestionInput = ({ question, value, onChange, language = 'en' }) => {
  const [isRecording, setIsRecording] = useState(false)
  const [validation, setValidation] = useState({ isValid: true, errors: [] })

  const handleInputChange = (inputValue) => {
    onChange(question.id, inputValue)
    
    if (question.validationRules) {
      const validationResult = validateInput(inputValue, question.validationRules)
      setValidation(validationResult)
    }
  }

  const startVoiceRecording = () => {
    setIsRecording(true)
    setTimeout(() => {
      const mockTranscriptions = {
        'en': "This is a mock voice response in English",
        'hi': "यह हिंदी में एक नकली आवाज़ प्रतिक्रिया है"
      }
      handleInputChange(mockTranscriptions[language])
      setIsRecording(false)
    }, 2000)
  }

  const getQuestionText = () => {
    return language === 'hi' && question.textHindi ? question.textHindi : question.text
  }

  const renderInput = () => {
    switch (question.type) {
      case QUESTION_TYPES.TEXT:
        return (
          <input
            type="text"
            value={value || ''}
            onChange={(e) => handleInputChange(e.target.value)}
            className="response-input"
            placeholder={language === 'hi' ? 'उत्तर दर्ज करें' : 'Enter your answer'}
          />
        )

      case QUESTION_TYPES.NUMBER:
        return (
          <input
            type="number"
            value={value || ''}
            onChange={(e) => handleInputChange(e.target.value)}
            className="response-input"
            placeholder={language === 'hi' ? 'संख्या दर्ज करें' : 'Enter number'}
          />
        )

      case QUESTION_TYPES.VOICE:
        return (
          <div className="voice-input">
            <button
              onClick={startVoiceRecording}
              disabled={isRecording}
              className="voice-btn"
            >
              {isRecording ? 
                (language === 'hi' ? '🎤 रिकॉर्डिंग...' : '🎤 Recording...') : 
                (language === 'hi' ? '🎤 आवाज़ रिकॉर्ड करें' : '🎤 Record Voice Answer')
              }
            </button>
            {value && (
              <div className="transcription">
                Transcribed: {value}
              </div>
            )}
          </div>
        )

      case QUESTION_TYPES.RATING:
        return (
          <div className="rating-input">
            {[1,2,3,4,5].map(rating => (
              <button
                key={rating}
                onClick={() => handleInputChange(rating)}
                className={`rating-btn ${value === rating ? 'selected' : ''}`}
              >
                {rating}
              </button>
            ))}
          </div>
        )

      case QUESTION_TYPES.MULTIPLE_CHOICE:
        return (
          <div className="multiple-choice">
            {['Option 1', 'Option 2', 'Option 3'].map((option, index) => (
              <label key={index} className="radio-option">
                <input
                  type="radio"
                  name={`question_${question.id}`}
                  value={option}
                  onChange={(e) => handleInputChange(e.target.value)}
                />
                {option}
              </label>
            ))}
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="question-container">
      <label className="question-label">
        {getQuestionText()} {question.required && <span className="required">*</span>}
      </label>
      
      {renderInput()}
      
      {!validation.isValid && (
        <div className="validation-errors">
          {validation.errors.map((error, index) => (
            <span key={index} className="error-message">{error}</span>
          ))}
        </div>
      )}
    </div>
  )
}

export default QuestionInput
