# E-Learning Platform

A complete frontend-only E-Learning Platform built with React, Vite, and Tailwind CSS. No authentication, no backend, no database - everything runs in the browser with LocalStorage for persistence.

## Features

- 📚 **10+ Subjects** - Data Structures, Algorithms, OS, DBMS, Networks, and more
- 🗺️ **Structured Roadmaps** - Organized modules and topics for each subject
- 🎥 **YouTube Integration** - Dynamic video recommendations using YouTube Data API v3
- 🤖 **AI Chatbot** - OpenAI-powered learning assistant
- 📝 **Interactive Quizzes** - Test your knowledge with topic-based quizzes
- 📊 **Progress Tracking** - Track your learning progress with LocalStorage
- 💾 **No Backend Required** - All data stored in JSON files and browser LocalStorage

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **React Router** - Client-side routing
- **LocalStorage** - Progress persistence
- **YouTube Data API v3** - Video recommendations
- **OpenAI API** - Chatbot assistance

## Getting Started

### Prerequisites

- Node.js 16+ and npm/yarn

### Installation

1. Clone or download this repository
2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the root directory:

```env
VITE_OPENAI_API_KEY=your_openai_api_key_here
VITE_YOUTUBE_API_KEY=your_youtube_api_key_here
```

**Note:** The platform works without API keys, but with limited functionality:
- Without YouTube API key: Uses fallback video data from JSON files
- Without OpenAI API key: Uses mock chatbot responses

### Running the Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── SubjectCard.jsx
│   ├── ModuleCard.jsx
│   ├── TopicCard.jsx
│   ├── VideoCard.jsx
│   ├── VideoList.jsx
│   ├── ChatbotWidget.jsx
│   ├── QuizQuestion.jsx
│   └── ProgressBar.jsx
├── pages/              # Page components
│   ├── Home.jsx
│   ├── SubjectPage.jsx
│   ├── RoadmapPage.jsx
│   ├── TopicPage.jsx
│   ├── QuizPage.jsx
│   └── ProgressPage.jsx
├── services/           # API services
│   ├── youtube.js      # YouTube Data API integration
│   └── chatbot.js      # OpenAI API integration
├── utils/              # Utility functions
│   └── progress.js     # LocalStorage progress tracking
└── data/               # Mock data (JSON files)
    ├── subjects.json
    ├── roadmaps/       # Subject roadmaps
    ├── questions/      # Quiz questions
    ├── videos/         # Fallback video data
    └── chatbot/        # Mock chatbot responses
```

## Data Structure

### Subjects

Located in `src/data/subjects.json`. Each subject has:
- `id`: Unique identifier
- `title`: Subject name
- `description`: Brief description
- `icon`: Emoji icon
- `color`: Color theme

### Roadmaps

Located in `src/data/roadmaps/<subject-id>.json`. Each roadmap contains:
- `subjectId`: Subject identifier
- `modules`: Array of modules
  - Each module has `id`, `title`, `description`, and `topics`
  - Each topic has `id`, `title`, `description`, `difficulty`, `estimatedTime`, `resources`

### Questions

Located in `src/data/questions/<topic-id>.json`. Each file contains an array of questions:
```json
{
  "question": "Question text?",
  "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
  "answer": 0,
  "explanation": "Explanation text"
}
```

### Videos

Located in `src/data/videos/<topic-id>.json`. Fallback video data when YouTube API is unavailable.

## API Integration

### YouTube Data API v3

1. Get API key from [Google Cloud Console](https://console.cloud.google.com/apis/credentials)
2. Enable YouTube Data API v3
3. Add key to `.env` as `VITE_YOUTUBE_API_KEY`

The service automatically falls back to JSON files if the API key is missing.

### OpenAI API

1. Get API key from [OpenAI Platform](https://platform.openai.com/api-keys)
2. Add key to `.env` as `VITE_OPENAI_API_KEY`

The service uses mock responses if the API key is missing.

## Progress Tracking

All progress is stored in browser LocalStorage:
- Topic completion status
- Module progress
- Subject progress
- Last visited page

To clear progress, use the "Clear Progress" button on the Progress page.

## Adding New Content

### Add a New Subject

1. Add entry to `src/data/subjects.json`
2. Create roadmap file: `src/data/roadmaps/<subject-id>.json`
3. Follow the roadmap structure with modules and topics

### Add Quiz Questions

Create `src/data/questions/<topic-id>.json` with question array format.

### Add Fallback Videos

Create `src/data/videos/<topic-id>.json` with video array format.

## Features in Detail

### Subject Selection
- Browse all available subjects
- View progress percentage for each subject
- Click to view learning roadmap

### Learning Roadmap
- View all modules and topics
- See completion status for each topic
- Track overall progress
- Navigate to individual topics

### Topic Page
- Read topic description
- Watch recommended YouTube videos
- Chat with AI assistant
- Mark topic as completed
- Take quiz

### Quiz System
- Interactive question interface
- Immediate feedback
- Score tracking
- Explanation for each answer

### Progress Tracking
- Overall progress dashboard
- Subject-wise progress
- Topic completion status
- Clear progress option

## Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

Requires LocalStorage support.

## License

This project is open source and available for educational purposes.

## Contributing

Feel free to add more subjects, topics, questions, or improve the UI/UX!

