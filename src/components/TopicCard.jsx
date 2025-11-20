import { Link } from 'react-router-dom';
import { getTopicStatus } from '../utils/progress';

function TopicCard({ topic, subjectId }) {
  const isCompleted = getTopicStatus(subjectId, topic.id);

  const difficultyColors = {
    Beginner: 'bg-green-100 text-green-800',
    Intermediate: 'bg-yellow-100 text-yellow-800',
    Advanced: 'bg-red-100 text-red-800'
  };

  const difficultyColor = difficultyColors[topic.difficulty] || difficultyColors.Beginner;

  return (
    <Link
      to={`/subject/${subjectId}/topic/${topic.id}`}
      className={`block bg-white rounded-lg shadow-md p-4 border-2 transition-all duration-200 hover:shadow-lg ${
        isCompleted
          ? 'border-green-500 bg-green-50'
          : 'border-gray-200 hover:border-blue-500'
      }`}
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <h3 className="text-lg font-bold text-gray-800">{topic.title}</h3>
            {isCompleted && (
              <span className="text-green-600 font-bold" title="Completed">✓</span>
            )}
          </div>
          <p className="text-sm text-gray-600 mb-3">{topic.description}</p>
        </div>
      </div>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className={`text-xs px-2 py-1 rounded font-semibold ${difficultyColor}`}>
            {topic.difficulty}
          </span>
          <span className="text-xs text-gray-500">⏱ {topic.estimatedTime} min</span>
        </div>
        <span className="text-blue-600 text-sm font-semibold hover:text-blue-800">
          Learn →
        </span>
      </div>
    </Link>
  );
}

export default TopicCard;

