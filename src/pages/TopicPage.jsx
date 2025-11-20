import { useParams, Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import VideoList from '../components/VideoList';
import ChatbotWidget from '../components/ChatbotWidget';
import { markTopicCompleted, getTopicStatus } from '../utils/progress';
import subjectsData from '../data/subjects.json';

function TopicPage() {
  const { subjectId, topicId } = useParams();
  const navigate = useNavigate();
  const [roadmap, setRoadmap] = useState(null);
  const [topic, setTopic] = useState(null);
  const [subject, setSubject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    async function loadTopic() {
      try {
        const roadmapModule = await import(`../data/roadmaps/${subjectId}.json`);
        const roadmapData = roadmapModule.default || roadmapModule;
        setRoadmap(roadmapData);

        // Find topic
        let foundTopic = null;
        for (const module of roadmapData.modules || []) {
          foundTopic = module.topics?.find(t => t.id === topicId);
          if (foundTopic) break;
        }

        setTopic(foundTopic);
        const foundSubject = subjectsData.find(s => s.id === subjectId);
        setSubject(foundSubject);
        setIsCompleted(getTopicStatus(subjectId, topicId));
      } catch (error) {
        console.error('Error loading topic:', error);
      } finally {
        setLoading(false);
      }
    }

    if (subjectId && topicId) {
      loadTopic();
    }
  }, [subjectId, topicId]);

  const handleMarkCompleted = () => {
    markTopicCompleted(subjectId, topicId);
    setIsCompleted(true);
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

  if (!topic || !subject) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Topic Not Found</h1>
          <Link to="/" className="text-blue-600 hover:text-blue-800">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  const difficultyColors = {
    Beginner: 'bg-green-100 text-green-800 border-green-300',
    Intermediate: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    Advanced: 'bg-red-100 text-red-800 border-red-300'
  };

  const difficultyColor = difficultyColors[topic.difficulty] || difficultyColors.Beginner;

  return (
    <div className="container mx-auto px-4 py-8">
      <Link
        to={`/subject/${subjectId}/roadmap`}
        className="text-blue-600 hover:text-blue-800 mb-4 inline-block"
      >
        ← Back to Roadmap
      </Link>

      <div className="bg-white rounded-lg shadow-md p-8 mb-6">
        <div className="flex items-start justify-between mb-6">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-4">
              <h1 className="text-3xl font-bold text-gray-800">{topic.title}</h1>
              {isCompleted && (
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                  ✓ Completed
                </span>
              )}
            </div>
            <div className="flex items-center space-x-3 mb-4">
              <span className={`px-3 py-1 rounded-full text-sm font-semibold border ${difficultyColor}`}>
                {topic.difficulty}
              </span>
              <span className="text-gray-600">⏱ {topic.estimatedTime} minutes</span>
            </div>
            <p className="text-lg text-gray-700 leading-relaxed">{topic.description}</p>
          </div>
        </div>

        <div className="flex space-x-4">
          {!isCompleted && (
            <button
              onClick={handleMarkCompleted}
              className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
            >
              Mark as Completed
            </button>
          )}
          <Link
            to={`/subject/${subjectId}/topic/${topicId}/quiz`}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors inline-block"
          >
            Take Quiz
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <VideoList topicTitle={topic.title} topicId={topicId} />
        <ChatbotWidget
          topicId={topicId}
          topicTitle={topic.title}
          subjectTitle={subject.title}
        />
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-bold mb-4">Additional Resources</h3>
        <div className="text-gray-600">
          {topic.resources && topic.resources.length > 0 ? (
            <ul className="list-disc list-inside space-y-2">
              {topic.resources.map((resource, index) => (
                <li key={index}>
                  <a href={resource.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800">
                    {resource.title}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p>No additional resources available for this topic.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default TopicPage;

