import { useParams, Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import QuizQuestion from '../components/QuizQuestion';

function QuizPage() {
  const { subjectId, topicId } = useParams();
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadQuestions() {
      try {
        // Try to import the questions file
        const normalizedId = topicId.toLowerCase().replace(/[^a-z0-9-]/g, '-');
        try {
          const questionsModule = await import(`../data/questions/${normalizedId}.json`);
          const questionsData = questionsModule.default || questionsModule;
          setQuestions(Array.isArray(questionsData) ? questionsData : []);
        } catch (importError) {
          // If import fails, try fetch
          const response = await fetch(`/src/data/questions/${normalizedId}.json`);
          if (response.ok) {
            const data = await response.json();
            setQuestions(Array.isArray(data) ? data : []);
          } else {
            setQuestions([]);
          }
        }
      } catch (error) {
        console.error('Error loading questions:', error);
        setQuestions([]);
      } finally {
        setLoading(false);
      }
    }

    if (topicId) {
      loadQuestions();
    }
  }, [topicId]);

  const handleAnswer = (isCorrect) => {
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
    setAnswered(prev => prev + 1);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      setQuizCompleted(true);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">No Quiz Available</h2>
          <p className="text-gray-600 mb-6">
            There are no quiz questions available for this topic yet.
          </p>
          <Link
            to={`/subject/${subjectId}/topic/${topicId}`}
            className="text-blue-600 hover:text-blue-800"
          >
            ← Back to Topic
          </Link>
        </div>
      </div>
    );
  }

  if (quizCompleted) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-md p-8 max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Quiz Completed!</h2>
          <div className="mb-6">
            <div className="text-6xl font-bold mb-2" style={{ color: percentage >= 70 ? '#10b981' : percentage >= 50 ? '#f59e0b' : '#ef4444' }}>
              {percentage}%
            </div>
            <p className="text-gray-600">
              You scored {score} out of {questions.length} questions
            </p>
          </div>
          <div className="space-y-4">
            <Link
              to={`/subject/${subjectId}/topic/${topicId}`}
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              Back to Topic
            </Link>
            <button
              onClick={() => {
                setCurrentQuestion(0);
                setScore(0);
                setAnswered(0);
                setQuizCompleted(false);
              }}
              className="ml-4 bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              Retake Quiz
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Link
        to={`/subject/${subjectId}/topic/${topicId}`}
        className="text-blue-600 hover:text-blue-800 mb-4 inline-block"
      >
        ← Back to Topic
      </Link>

      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-gray-800">Quiz</h2>
            <div className="text-sm text-gray-600">
              Score: {score} / {answered}
            </div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
            ></div>
          </div>
        </div>

        <QuizQuestion
          question={questions[currentQuestion]}
          questionNumber={currentQuestion + 1}
          totalQuestions={questions.length}
          onAnswer={handleAnswer}
        />

        {answered > currentQuestion && (
          <div className="mt-6 text-center">
            <button
              onClick={handleNext}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
            >
              {currentQuestion < questions.length - 1 ? 'Next Question →' : 'Finish Quiz'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default QuizPage;

