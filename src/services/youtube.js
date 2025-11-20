/**
 * YouTube Data API v3 Service
 * Fetches video recommendations for topics
 */

const YOUTUBE_API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;
const YOUTUBE_API_URL = 'https://www.googleapis.com/youtube/v3/search';

/**
 * Fetch videos from YouTube API
 * @param {string} topicName - Name of the topic
 * @returns {Promise<Array>} Array of video objects
 */
export async function fetchYouTubeVideos(topicName) {
  // If API key is not available, return fallback data
  if (!YOUTUBE_API_KEY || YOUTUBE_API_KEY === 'your_youtube_api_key_here') {
    return await getFallbackVideos(topicName);
  }

  try {
    const query = `${topicName} tutorial for beginners`;
    const url = `${YOUTUBE_API_URL}?part=snippet&q=${encodeURIComponent(query)}&type=video&maxResults=5&key=${YOUTUBE_API_KEY}`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error('YouTube API request failed');
    }
    
    const data = await response.json();
    
    return data.items.map(item => ({
      title: item.snippet.title,
      videoId: item.id.videoId,
      thumbnail: item.snippet.thumbnails.medium?.url || item.snippet.thumbnails.default.url,
      channelName: item.snippet.channelTitle,
      url: `https://www.youtube.com/watch?v=${item.id.videoId}`
    }));
  } catch (error) {
    console.error('Error fetching YouTube videos:', error);
    // Fallback to JSON data on error
    return await getFallbackVideos(topicName);
  }
}

/**
 * Get fallback videos from JSON file
 * @param {string} topicId - ID of the topic
 * @returns {Promise<Array>} Array of video objects
 */
async function getFallbackVideos(topicId) {
  try {
    // Normalize topic ID (remove special characters, convert to lowercase)
    const normalizedId = topicId.toLowerCase().replace(/[^a-z0-9-]/g, '-');
    
    // Try to fetch the JSON file
    try {
      const response = await fetch(`/src/data/videos/${normalizedId}.json`);
      
      if (!response.ok) {
        // Return empty array if file doesn't exist
        return [];
      }
      
      return await response.json();
    } catch (fetchError) {
      // If fetch fails, try dynamic import (works in dev mode)
      try {
        const module = await import(`../data/videos/${normalizedId}.json`);
        return module.default || module;
      } catch (importError) {
        return [];
      }
    }
  } catch (error) {
    console.error('Error loading fallback videos:', error);
    return [];
  }
}

