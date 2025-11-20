import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SubjectCard from '../components/SubjectCard';
import subjectsData from '../data/subjects.json';

function Home() {
  const [subjects, setSubjects] = useState([]);
  const [totalTopicsMap, setTotalTopicsMap] = useState({});

  useEffect(() => {
    setSubjects(subjectsData);
    
    // Calculate total topics for each subject
    async function calculateTopics() {
      const topicsCount = {};
      for (const subject of subjectsData) {
        try {
          const roadmap = await import(`../data/roadmaps/${subject.id}.json`);
          const roadmapData = roadmap.default || roadmap;
          const totalTopics = roadmapData.modules?.reduce(
            (sum, module) => sum + (module.topics?.length || 0),
            0
          ) || 0;
          topicsCount[subject.id] = totalTopics;
        } catch (error) {
          topicsCount[subject.id] = 0;
        }
      }
      setTotalTopicsMap(topicsCount);
    }
    
    calculateTopics();
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Welcome to E-Learning Platform
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Master computer science fundamentals with interactive learning paths, 
          video tutorials, AI-powered assistance, and practice quizzes.
        </p>
      </div>

      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Choose a Subject</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subjects.map((subject) => (
            <SubjectCard
              key={subject.id}
              subject={subject}
              totalTopics={totalTopicsMap[subject.id] || 0}
            />
          ))}
        </div>
      </div>

      <div className="bg-blue-50 rounded-lg p-6 mt-12">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Features</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-lg p-4 shadow">
            <div className="text-3xl mb-2">📚</div>
            <h4 className="font-semibold mb-2">Structured Learning</h4>
            <p className="text-sm text-gray-600">
              Follow organized roadmaps with modules and topics
            </p>
          </div>
          <div className="bg-white rounded-lg p-4 shadow">
            <div className="text-3xl mb-2">🎥</div>
            <h4 className="font-semibold mb-2">Video Tutorials</h4>
            <p className="text-sm text-gray-600">
              Learn from curated YouTube video recommendations
            </p>
          </div>
          <div className="bg-white rounded-lg p-4 shadow">
            <div className="text-3xl mb-2">🤖</div>
            <h4 className="font-semibold mb-2">AI Assistant</h4>
            <p className="text-sm text-gray-600">
              Get instant help with AI-powered chatbot
            </p>
          </div>
          <div className="bg-white rounded-lg p-4 shadow">
            <div className="text-3xl mb-2">📝</div>
            <h4 className="font-semibold mb-2">Practice Quizzes</h4>
            <p className="text-sm text-gray-600">
              Test your knowledge with interactive quizzes
            </p>
          </div>
          <div className="bg-white rounded-lg p-4 shadow">
            <div className="text-3xl mb-2">📊</div>
            <h4 className="font-semibold mb-2">Track Progress</h4>
            <p className="text-sm text-gray-600">
              Monitor your learning journey
            </p>
          </div>
          <div className="bg-white rounded-lg p-4 shadow">
            <div className="text-3xl mb-2">💾</div>
            <h4 className="font-semibold mb-2">Local Storage</h4>
            <p className="text-sm text-gray-600">
              Your progress is saved locally in your browser
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;

