import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApi } from '../hooks/useApi';
import ThemeToggle from '../components/ThemeToggle';
import { SAMPLE_QUESTIONS } from '../utils/constants';

const LandingPage = () => {
  const navigate = useNavigate();
  const { fetchData, loading } = useApi();

  const handleNewChat = async () => {
    try {
      const data = await fetchData('/new-chat');
      if (data.success) {
        navigate(`/chat/${data.sessionId}`);
      }
    } catch (error) {
      console.error('Failed to create new chat:', error);
    }
  };

  const handleSampleQuestion = async (question) => {
    try {
      const data = await fetchData('/new-chat');
      if (data.success) {
        navigate(`/chat/${data.sessionId}`, { 
          state: { initialQuestion: question } 
        });
      }
    } catch (error) {
      console.error('Failed to create new chat:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="flex justify-between items-center p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-blue-500 rounded-lg"></div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">Lumibyte Chat</h1>
        </div>
        <ThemeToggle />
      </header>

      {/* Main Content */}
      <main className="flex flex-col items-center justify-center min-h-[80vh] px-4">
        <div className="text-center max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            How can I help you today?
          </h1>
          
          <div className="space-y-6">
            {/* New Chat Button */}
            <button
              onClick={handleNewChat}
              disabled={loading}
              className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating...' : 'Start New Chat'}
            </button>

            {/* Sample Questions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
              {SAMPLE_QUESTIONS.map((question, index) => (
                <button
                  key={index}
                  onClick={() => handleSampleQuestion(question)}
                  className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4 text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
                >
                  <p className="text-gray-700 dark:text-gray-300">{question}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center p-4 text-gray-500 dark:text-gray-400">
        <p>Lumibyte Chat Application - Built with React & Node.js</p>
      </footer>
    </div>
  );
};

export default LandingPage;