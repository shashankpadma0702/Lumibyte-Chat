import React, { useState } from "react";
import TableResponse from "./TableResponse";
import { formatTime } from "../utils/helpers";

const MessageBubble = ({ message }) => {
  const [liked, setLiked] = useState(false);
  const [disliked, setDisliked] = useState(false);

  const isUser = message.type === "user";
  const isError = message.isError;

  const handleLike = () => {
    setLiked(!liked);
    setDisliked(false);
  };

  const handleDislike = () => {
    setDisliked(!disliked);
    setLiked(false);
  };

  return (
    <div
      className={`flex ${
        isUser ? "justify-end" : "justify-start"
      } message-enter`}
    >
      <div className={`max-w-3xl ${isUser ? "order-2" : "order-1"}`}>
        <div
          className={`rounded-lg p-4 ${
            isUser
              ? "bg-blue-500 text-white"
              : isError
              ? "bg-red-100 dark:bg-red-900 text-red-900 dark:text-red-100"
              : "bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-lg"
          }`}
        >
          {/* Message Content */}
          <div className="whitespace-pre-wrap">{message.content}</div>

          {/* Table Data */}
          {message.tableData && (
            <div className="mt-4">
              <TableResponse data={message.tableData} />
            </div>
          )}

          {/* Timestamp and Feedback */}
          <div
            className={`flex items-center justify-between mt-3 pt-3 ${
              isUser
                ? "border-blue-400"
                : "border-gray-200 dark:border-gray-600"
            } border-t`}
          >
            <span
              className={`text-sm ${
                isUser ? "text-blue-100" : "text-gray-500 dark:text-gray-400"
              }`}
            >
              {formatTime(message.timestamp)}
            </span>

            {!isUser && !isError && (
              <div className="flex space-x-2">
                <button
                  onClick={handleLike}
                  className={`p-1 rounded transition-colors duration-200 ${
                    liked
                      ? "text-green-500 bg-green-100 dark:bg-green-900"
                      : "text-gray-400 hover:text-green-500 hover:bg-gray-100 dark:hover:bg-gray-600"
                  }`}
                >
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" />
                  </svg>
                </button>
                <button
                  onClick={handleDislike}
                  className={`p-1 rounded transition-colors duration-200 ${
                    disliked
                      ? "text-red-500 bg-red-100 dark:bg-red-900"
                      : "text-gray-400 hover:text-red-500 hover:bg-gray-100 dark:hover:bg-gray-600"
                  }`}
                >
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M18 9.5a1.5 1.5 0 11-3 0v-6a1.5 1.5 0 013 0v6zM14 9.667v-5.43a2 2 0 00-1.105-1.79l-.05-.025A4 4 0 0011.055 2H5.64a2 2 0 00-1.962 1.608l-1.2 6A2 2 0 004.44 12H8v4a2 2 0 002 2 1 1 0 001-1v-.667a4 4 0 01.8-2.4l1.4-1.866a4 4 0 00.8-2.4z" />
                  </svg>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;
