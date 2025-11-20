import { useState, useEffect } from 'react';
import { fetchYouTubeVideos } from '../services/youtube';
import VideoCard from './VideoCard';

function VideoList({ topicTitle, topicId }) {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadVideos() {
      setLoading(true);
      setError(null);
      try {
        const videoData = await fetchYouTubeVideos(topicTitle || topicId);
        setVideos(videoData);
      } catch (err) {
        console.error('Error loading videos:', err);
        setError('Failed to load videos');
      } finally {
        setLoading(false);
      }
    }

    if (topicTitle || topicId) {
      loadVideos();
    }
  }, [topicTitle, topicId]);

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-bold mb-4">Recommended Videos</h3>
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <span className="ml-3 text-gray-600">Loading videos...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-bold mb-4">Recommended Videos</h3>
        <div className="text-red-600 text-center py-4">{error}</div>
      </div>
    );
  }

  if (videos.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-bold mb-4">Recommended Videos</h3>
        <div className="text-gray-500 text-center py-4">
          No videos available for this topic.
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-xl font-bold mb-4">Recommended Videos</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {videos.map((video, index) => (
          <VideoCard key={video.videoId || index} video={video} />
        ))}
      </div>
    </div>
  );
}

export default VideoList;

