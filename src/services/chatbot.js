/**
 * OpenAI Chatbot Service
 * Provides AI-powered help for learning topics
 */

const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY;
const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';

/**
 * Get chatbot response from OpenAI or fallback
 * @param {string} message - User's message
 * @param {string} topicId - Current topic ID
 * @param {string} topicTitle - Current topic title
 * @param {string} subjectTitle - Current subject title
 * @returns {Promise<string>} Chatbot response
 */
export async function getChatbotResponse(message, topicId = '', topicTitle = '', subjectTitle = '') {
  // If API key is not available, use fallback
  if (!OPENAI_API_KEY || OPENAI_API_KEY === 'your_openai_api_key_here') {
    return getFallbackResponse(message, topicId);
  }

  try {
    const systemPrompt = `You are a helpful educational assistant. You are helping a student learn about ${subjectTitle}, specifically the topic: ${topicTitle}. 
    
Provide clear, concise explanations. Use simple language and examples when helpful. Keep responses brief (2-3 sentences unless more detail is needed).
If the student asks something unrelated, gently guide them back to the topic.`;

    const response = await fetch(OPENAI_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: message }
        ],
        max_tokens: 200,
        temperature: 0.7
      })
    });

    if (!response.ok) {
      throw new Error('OpenAI API request failed');
    }

    const data = await response.json();
    return data.choices[0]?.message?.content || 'I apologize, but I couldn\'t generate a response. Please try again.';
  } catch (error) {
    console.error('Error fetching chatbot response:', error);
    // Fallback to mock responses on error
    return getFallbackResponse(message, topicId);
  }
}

/**
 * Get fallback response from mock data
 * @param {string} message - User's message
 * @param {string} topicId - Current topic ID
 * @returns {Promise<string>} Fallback response
 */
async function getFallbackResponse(message, topicId) {
  try {
    let mockData = null;
    
    // Try to fetch the JSON file
    try {
      const response = await fetch('/src/data/chatbot/mockResponses.json');
      if (response.ok) {
        mockData = await response.json();
      }
    } catch (fetchError) {
      // If fetch fails, try dynamic import (works in dev mode)
      try {
        const module = await import('../data/chatbot/mockResponses.json');
        mockData = module.default || module;
      } catch (importError) {
        console.error('Error loading mock responses:', importError);
      }
    }
    
    if (!mockData) {
      return 'I\'m here to help you learn! Ask me anything about the current topic.';
    }
    
    // Try to get topic-specific response
    if (topicId && mockData[topicId]) {
      return mockData[topicId];
    }
    
    // Check for keywords in message
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('what') || lowerMessage.includes('explain')) {
      return mockData.general || 'I can help explain concepts, provide examples, and clarify doubts. What would you like to know?';
    }
    
    if (lowerMessage.includes('example')) {
      return 'Here\'s an example: [This is a mock response. With OpenAI API key, you\'ll get real examples!]';
    }
    
    if (lowerMessage.includes('help') || lowerMessage.includes('stuck')) {
      return 'I\'m here to help! Try breaking down the problem into smaller steps, or ask me a specific question about the topic.';
    }
    
    // Default response
    return mockData.default || mockData.general || 'I\'m here to help you learn! Ask me anything about the current topic.';
  } catch (error) {
    console.error('Error loading fallback response:', error);
    return 'I\'m here to help you learn! Ask me anything about the current topic.';
  }
}

