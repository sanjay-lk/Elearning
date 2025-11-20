import { Link } from 'react-router-dom';
import { getTopicStatus } from '../utils/progress';

function ModuleCard({ module, subjectId }) {
  const completedTopics = module.topics.filter(topic => 
    getTopicStatus(subjectId, topic.id)
  ).length;
  
  const totalTopics = module.topics.length;
  const progressPercentage = totalTopics > 0 
    ? Math.round((completedTopics / totalTopics) * 100) 
    : 0;

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">{module.title}</h3>
          <p className="text-gray-600 text-sm">{module.description}</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-blue-600">{progressPercentage}%</div>
          <div className="text-xs text-gray-500">{completedTopics}/{totalTopics} topics</div>
        </div>
      </div>
      
      <div className="mb-4">
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>

      <div className="space-y-2">
        <div className="text-sm font-semibold text-gray-700 mb-2">
          Topics ({totalTopics}):
        </div>
        <div className="grid grid-cols-1 gap-2">
          {module.topics.map((topic) => {
            const isCompleted = getTopicStatus(subjectId, topic.id);
            return (
              <Link
                key={topic.id}
                to={`/subject/${subjectId}/topic/${topic.id}`}
                className={`flex items-center justify-between p-2 rounded ${
                  isCompleted
                    ? 'bg-green-50 border border-green-200'
                    : 'bg-gray-50 border border-gray-200 hover:bg-blue-50 hover:border-blue-200'
                } transition-colors`}
              >
                <div className="flex items-center space-x-2">
                  {isCompleted && (
                    <span className="text-green-600">✓</span>
                  )}
                  <span className="text-sm text-gray-700">{topic.title}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs px-2 py-1 rounded bg-gray-200 text-gray-600">
                    {topic.difficulty}
                  </span>
                  <span className="text-xs text-gray-500">{topic.estimatedTime}m</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default ModuleCard;

