import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useApi } from "../hooks/useApi";
import { formatDate } from "../utils/helpers";

const Sidebar = ({ currentSessionId }) => {
  const navigate = useNavigate();
  const { fetchData, loading } = useApi();
  const [sessions, setSessions] = useState([]);

  useEffect(() => {
    loadSessions();
  }, []);

  const loadSessions = async () => {
    try {
      const data = await fetchData("/sessions");
      if (data.success) {
        setSessions(data.sessions);
      }
    } catch (error) {
      console.error("Failed to load sessions:", error);
    }
  };

  const handleNewChat = async () => {
    try {
      const data = await fetchData("/new-chat");
      if (data.success) {
        navigate(`/chat/${data.sessionId}`);
      }
    } catch (error) {
      console.error("Failed to create new chat:", error);
    }
  };

  const handleSessionClick = (sessionId) => {
    navigate(`/chat/${sessionId}`);
  };

  return (
    <div className="h-full bg-gray-50 dark:bg-gray-800 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <button
          onClick={handleNewChat}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2"
        >
          <span>+</span>
          <span>New Chat</span>
        </button>
      </div>

      {/* Sessions List */}
      <div className="flex-1 overflow-y-auto">
        {loading ? (
          <div className="p-4 text-center text-gray-500 dark:text-gray-400">
            Loading sessions...
          </div>
        ) : (
          <div className="p-2">
            {sessions.map((session) => (
              <div
                key={session.id}
                onClick={() => handleSessionClick(session.id)}
                className={`
                  p-3 rounded-lg cursor-pointer transition-colors duration-200 mb-2
                  ${
                    session.id === currentSessionId
                      ? "bg-blue-100 dark:bg-blue-900 text-blue-900 dark:text-blue-100"
                      : "hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                  }
                `}
              >
                <div className="font-medium truncate">{session.title}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {formatDate(session.createdAt)}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* User Info */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
            <span className="text-white font-semibold text-sm">U</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
              User Account
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Free Plan
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
