import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import subjectsData from '../data/subjects.json';

function SubjectPage() {
  const { subjectId } = useParams();
  const [subject, setSubject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const foundSubject = subjectsData.find(s => s.id === subjectId);
    setSubject(foundSubject);
    setLoading(false);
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

  if (!subject) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Subject Not Found</h1>
          <Link to="/" className="text-blue-600 hover:text-blue-800">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-md p-8 mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <div className="text-5xl">{subject.icon}</div>
          <div>
            <h1 className="text-3xl font-bold text-gray-800">{subject.title}</h1>
            <p className="text-gray-600 mt-2">{subject.description}</p>
          </div>
        </div>
      </div>

      <div className="text-center">
        <Link
          to={`/subject/${subjectId}/roadmap`}
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-lg text-lg transition-colors shadow-lg"
        >
          View Learning Roadmap →
        </Link>
      </div>
    </div>
  );
}

export default SubjectPage;

