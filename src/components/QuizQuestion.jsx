import { useState } from 'react';

function QuizQuestion({ question, questionNumber, totalQuestions, onAnswer }) {
  const [selectedOption, setSelectedOption] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [isCorrect, setIsCorrect] = useState(null);

  const handleSelect = (index) => {
    if (showExplanation) return; // Prevent changing answer after submission
    
    setSelectedOption(index);
  };

  const handleSubmit = () => {
    if (selectedOption === null) return;
    
    const correct = selectedOption === question.answer;
    setIsCorrect(correct);
    setShowExplanation(true);
    onAnswer(correct);
  };

  const getOptionClass = (index) => {
    if (!showExplanation) {
      return selectedOption === index
        ? 'bg-blue-100 border-blue-500 border-2'
        : 'bg-gray-50 border-gray-200 hover:bg-gray-100';
    }
    
    if (index === question.answer) {
      return 'bg-green-100 border-green-500 border-2';
    }
    
    if (index === selectedOption && !isCorrect) {
      return 'bg-red-100 border-red-500 border-2';
    }
    
    return 'bg-gray-50 border-gray-200';
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="mb-4">
        <span className="text-sm text-gray-500">
          Question {questionNumber} of {totalQuestions}
        </span>
      </div>
      
      <h3 className="text-xl font-bold text-gray-800 mb-6">{question.question}</h3>
      
      <div className="space-y-3 mb-6">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleSelect(index)}
            disabled={showExplanation}
            className={`w-full text-left p-4 rounded-lg border-2 transition-all ${getOptionClass(index)} ${
              !showExplanation ? 'cursor-pointer' : 'cursor-default'
            }`}
          >
            <div className="flex items-center">
              <span className="font-semibold mr-3 text-gray-700">
                {String.fromCharCode(65 + index)}.
              </span>
              <span className="text-gray-800">{option}</span>
              {showExplanation && index === question.answer && (
                <span className="ml-auto text-green-600 font-bold">✓ Correct</span>
              )}
              {showExplanation && index === selectedOption && !isCorrect && (
                <span className="ml-auto text-red-600 font-bold">✗ Your Answer</span>
              )}
            </div>
          </button>
        ))}
      </div>

      {!showExplanation ? (
        <button
          onClick={handleSubmit}
          disabled={selectedOption === null}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Submit Answer
        </button>
      ) : (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <div className="flex items-center mb-2">
            <span className={`font-semibold ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
              {isCorrect ? '✓ Correct!' : '✗ Incorrect'}
            </span>
          </div>
          <p className="text-gray-700">{question.explanation}</p>
        </div>
      )}
    </div>
  );
}

export default QuizQuestion;

