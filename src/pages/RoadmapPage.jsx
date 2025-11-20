import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import ModuleCard from '../components/ModuleCard';
import ProgressBar from '../components/ProgressBar';
import { getSubjectProgress } from '../utils/progress';
import subjectsData from '../data/subjects.json';

function RoadmapPage() {
  const { subjectId } = useParams();
  const [roadmap, setRoadmap] = useState(null);
  const [subject, setSubject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [totalTopics, setTotalTopics] = useState(0);

  useEffect(() => {
    async function loadRoadmap() {
      try {
        const roadmapModule = await import(`../data/roadmaps/${subjectId}.json`);
        const roadmapData = roadmapModule.default || roadmapModule;
        setRoadmap(roadmapData);

        // Calculate total topics
        const total = roadmapData.modules?.reduce(
          (sum, module) => sum + (module.topics?.length || 0),
          0
        ) || 0;
        setTotalTopics(total);

        // Find subject
        const foundSubject = subjectsData.find(s => s.id === subjectId);
        setSubject(foundSubject);
      } catch (error) {
        console.error('Error loading roadmap:', error);
      } finally {
        setLoading(false);
      }
    }

    if (subjectId) {
      loadRoadmap();
    }
  }, [subjectId]);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  if (!roadmap || !subject) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Roadmap Not Found</h1>
          <Link to="/" className="text-blue-600 hover:text-blue-800">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  const progress = getSubjectProgress(subjectId, totalTopics);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <Link
          to="/"
          className="text-blue-600 hover:text-blue-800 mb-4 inline-block"
        >
          ← Back to Subjects
        </Link>
        <div className="bg-white rounded-lg shadow-md p-6 mt-4">
          <div className="flex items-center space-x-4 mb-6">
            <div className="text-4xl">{subject.icon}</div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">{subject.title}</h1>
              <p className="text-gray-600">{subject.description}</p>
            </div>
          </div>
          <ProgressBar completed={progress.completed} total={progress.total} />
        </div>
      </div>

      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-800">Learning Modules</h2>
        {roadmap.modules?.map((module) => (
          <ModuleCard key={module.id} module={module} subjectId={subjectId} />
        ))}
      </div>
    </div>
  );
}

export default RoadmapPage;

