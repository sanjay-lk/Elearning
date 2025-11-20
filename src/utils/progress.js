/**
 * Progress Tracking Utilities
 * Uses LocalStorage to track user progress
 */

const STORAGE_KEY = 'elearning_progress';

/**
 * Get all progress data from LocalStorage
 */
function getProgressData() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : {};
  } catch (error) {
    console.error('Error reading progress data:', error);
    return {};
  }
}

/**
 * Save progress data to LocalStorage
 */
function saveProgressData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Error saving progress data:', error);
  }
}

/**
 * Mark a topic as completed
 * @param {string} subjectId - ID of the subject
 * @param {string} topicId - ID of the topic
 */
export function markTopicCompleted(subjectId, topicId) {
  const progress = getProgressData();
  
  if (!progress[subjectId]) {
    progress[subjectId] = {};
  }
  
  if (!progress[subjectId].topics) {
    progress[subjectId].topics = {};
  }
  
  progress[subjectId].topics[topicId] = {
    completed: true,
    completedAt: new Date().toISOString()
  };
  
  saveProgressData(progress);
}

/**
 * Get completion status of a topic
 * @param {string} subjectId - ID of the subject
 * @param {string} topicId - ID of the topic
 * @returns {boolean} Whether the topic is completed
 */
export function getTopicStatus(subjectId, topicId) {
  const progress = getProgressData();
  return progress[subjectId]?.topics?.[topicId]?.completed || false;
}

/**
 * Get progress for a subject
 * @param {string} subjectId - ID of the subject
 * @param {number} totalTopics - Total number of topics in the subject
 * @returns {Object} Progress object with completed count and percentage
 */
export function getSubjectProgress(subjectId, totalTopics = 0) {
  const progress = getProgressData();
  const topics = progress[subjectId]?.topics || {};
  
  const completedCount = Object.values(topics).filter(t => t.completed).length;
  const percentage = totalTopics > 0 ? Math.round((completedCount / totalTopics) * 100) : 0;
  
  return {
    completed: completedCount,
    total: totalTopics,
    percentage
  };
}

/**
 * Clear all progress for a subject
 * @param {string} subjectId - ID of the subject
 */
export function clearProgress(subjectId) {
  const progress = getProgressData();
  delete progress[subjectId];
  saveProgressData(progress);
}

/**
 * Get last visited page
 * @returns {string|null} Last visited page URL
 */
export function getLastVisited() {
  try {
    return localStorage.getItem('elearning_last_visited');
  } catch (error) {
    return null;
  }
}

/**
 * Save last visited page
 * @param {string} path - Path to save
 */
export function saveLastVisited(path) {
  try {
    localStorage.setItem('elearning_last_visited', path);
  } catch (error) {
    console.error('Error saving last visited:', error);
  }
}

/**
 * Get all completed topics for a subject
 * @param {string} subjectId - ID of the subject
 * @returns {Array} Array of completed topic IDs
 */
export function getCompletedTopics(subjectId) {
  const progress = getProgressData();
  const topics = progress[subjectId]?.topics || {};
  return Object.keys(topics).filter(topicId => topics[topicId].completed);
}

