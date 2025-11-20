import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getSubjectProgress, clearProgress } from '../utils/progress';
import subjectsData from '../data/subjects.json';
import ProgressBar from '../components/ProgressBar';

function ProgressPage() {
  const [subjects, setSubjects] = useState([]);
  const [subjectProgress, setSubjectProgress] = useState({});

  useEffect(() => {
    async function loadProgress() {
      const subjectsList = subjectsData;
      setSubjects(subjectsList);

      // Calculate progress for each subject
      const progressMap = {};
      for (const subject of subjectsList) {
        try {
          const roadmap = await import(`../data/roadmaps/${subject.id}.json`);
          const roadmapData = roadmap.default || roadmap;
          const totalTopics = roadmapData.modules?.reduce(
            (sum, module) => sum + (module.topics?.length || 0),
            0
          ) || 0;
          progressMap[subject.id] = getSubjectProgress(subject.id, totalTopics);
        } catch (error) {
          progressMap[subject.id] = { completed: 0, total: 0, percentage: 0 };
        }
      }
      setSubjectProgress(progressMap);
    }

    loadProgress();
  }, []);

  const handleClearProgress = (subjectId) => {
    if (window.confirm('Are you sure you want to clear all progress for this subject?')) {
      clearProgress(subjectId);
      // Reload progress
      const updated = { ...subjectProgress };
      updated[subjectId] = { completed: 0, total: updated[subjectId].total, percentage: 0 };
      setSubjectProgress(updated);
    }
  };

  const totalCompleted = Object.values(subjectProgress).reduce(
    (sum, p) => sum + p.completed,
    0
  );
  const totalTopics = Object.values(subjectProgress).reduce(
    (sum, p) => sum + p.total,
    0
  );
  const overallPercentage = totalTopics > 0 
    ? Math.round((totalCompleted / totalTopics) * 100) 
    : 0;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">My Progress</h1>

      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Overall Progress</h2>
        <ProgressBar completed={totalCompleted} total={totalTopics} />
        <div className="mt-4 text-center text-gray-600">
          {totalCompleted} of {totalTopics} topics completed ({overallPercentage}%)
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-gray-800">Subject Progress</h2>
        {subjects.map((subject) => {
          const progress = subjectProgress[subject.id] || { completed: 0, total: 0, percentage: 0 };
          return (
            <div key={subject.id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className="text-3xl">{subject.icon}</div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">{subject.title}</h3>
                    <Link
                      to={`/subject/${subject.id}/roadmap`}
                      className="text-blue-600 hover:text-blue-800 text-sm"
                    >
                      View Roadmap →
                    </Link>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-blue-600">{progress.percentage}%</div>
                  <div className="text-sm text-gray-600">
                    {progress.completed} / {progress.total}
                  </div>
                </div>
              </div>
              <ProgressBar completed={progress.completed} total={progress.total} />
              {progress.completed > 0 && (
                <button
                  onClick={() => handleClearProgress(subject.id)}
                  className="mt-4 text-red-600 hover:text-red-800 text-sm"
                >
                  Clear Progress
                </button>
              )}
            </div>
          );
        })}
      </div>

      {totalCompleted === 0 && (
        <div className="bg-blue-50 rounded-lg p-6 mt-8 text-center">
          <p className="text-gray-600">
            You haven't completed any topics yet. Start learning to track your progress!
          </p>
          <Link
            to="/"
            className="inline-block mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
          >
            Browse Subjects
          </Link>
        </div>
      )}
    </div>
  );
}

export default ProgressPage;

