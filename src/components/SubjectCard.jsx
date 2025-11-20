import { Link } from 'react-router-dom';
import { getSubjectProgress } from '../utils/progress';

function SubjectCard({ subject, totalTopics = 0 }) {
  const progress = getSubjectProgress(subject.id, totalTopics);

  const colorClasses = {
    blue: 'bg-blue-500 hover:bg-blue-600 border-blue-600',
    green: 'bg-green-500 hover:bg-green-600 border-green-600',
    purple: 'bg-purple-500 hover:bg-purple-600 border-purple-600',
    indigo: 'bg-indigo-500 hover:bg-indigo-600 border-indigo-600',
    orange: 'bg-orange-500 hover:bg-orange-600 border-orange-600',
    red: 'bg-red-500 hover:bg-red-600 border-red-600',
    teal: 'bg-teal-500 hover:bg-teal-600 border-teal-600',
    pink: 'bg-pink-500 hover:bg-pink-600 border-pink-600',
    yellow: 'bg-yellow-500 hover:bg-yellow-600 border-yellow-600',
    gray: 'bg-gray-500 hover:bg-gray-600 border-gray-600'
  };

  const bgColor = colorClasses[subject.color] || colorClasses.blue;

  return (
    <Link to={`/subject/${subject.id}/roadmap`}>
      <div className={`${bgColor} rounded-lg shadow-lg p-6 text-white transform transition-all duration-200 hover:scale-105 cursor-pointer border-2`}>
        <div className="flex items-center justify-between mb-4">
          <div className="text-4xl">{subject.icon}</div>
          {progress.total > 0 && (
            <div className="text-sm bg-white bg-opacity-20 px-3 py-1 rounded-full">
              {progress.percentage}%
            </div>
          )}
        </div>
        <h3 className="text-xl font-bold mb-2">{subject.title}</h3>
        <p className="text-sm opacity-90 mb-4">{subject.description}</p>
        {progress.total > 0 && (
          <div className="mt-4">
            <div className="flex justify-between text-xs mb-1">
              <span>Progress</span>
              <span>{progress.completed}/{progress.total} topics</span>
            </div>
            <div className="w-full bg-white bg-opacity-20 rounded-full h-2">
              <div
                className="bg-white h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress.percentage}%` }}
              ></div>
            </div>
          </div>
        )}
      </div>
    </Link>
  );
}

export default SubjectCard;

