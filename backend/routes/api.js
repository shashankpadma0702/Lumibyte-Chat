const express = require('express');
const router = express.Router();
const { mockSessions, mockConversations, predefinedResponses } = require('../mockData');

const generateId = (prefix) => {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

let activeSessions = [...mockSessions];

// Get all sessions
router.get('/sessions', (req, res) => {
  try {
    res.json({
      success: true,
      sessions: activeSessions
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch sessions'
    });
  }
});

// Create new chat
router.get('/new-chat', (req, res) => {
  try {
    const newSessionId = generateId('session');
    const newSession = {
      id: newSessionId,
      title: 'New Conversation',
      createdAt: new Date().toISOString()
    };
    
    activeSessions.unshift(newSession);
    mockConversations[newSessionId] = [];
    
    res.json({
      success: true,
      sessionId: newSessionId,
      session: newSession
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to create new chat'
    });
  }
});

// Get session history
router.get('/session/:id', (req, res) => {
  try {
    const sessionId = req.params.id;
    const sessionHistory = mockConversations[sessionId] || [];
    
    res.json({
      success: true,
      sessionId,
      messages: sessionHistory
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch session history'
    });
  }
});

// Handle chat message
router.post('/chat/:id', (req, res) => {
  try {
    const sessionId = req.params.id;
    const { message } = req.body;
    
    if (!message) {
      return res.status(400).json({
        success: false,
        message: 'Message is required'
      });
    }
    
    const session = activeSessions.find(s => s.id === sessionId);
    if (session && session.title === 'New Conversation' && mockConversations[sessionId].length === 0) {
      session.title = message.length > 30 ? message.substring(0, 30) + '...' : message;
    }
    
    const userMessage = {
      id: generateId('msg'),
      type: 'user',
      content: message,
      timestamp: new Date().toISOString()
    };
    
    if (!mockConversations[sessionId]) {
      mockConversations[sessionId] = [];
    }
    mockConversations[sessionId].push(userMessage);
    
    let response = predefinedResponses.find(r => 
      message.toLowerCase().includes(r.pattern)
    );
    
    if (!response) {
      response = {
        response: "Here's the data you requested:",
        tableData: {
          headers: ['Metric', 'Current', 'Previous', 'Change', 'Status'],
          rows: [
            ['Performance', '95%', '92%', '+3%', 'Improved'],
            ['Uptime', '99.9%', '99.8%', '+0.1%', 'Excellent'],
            ['Users', '15,678', '14,230', '+1,448', 'Growing'],
            ['Revenue', '$245K', '$218K', '+$27K', 'Positive']
          ]
        }
      };
    }
    
    const assistantMessage = {
      id: generateId('msg'),
      type: 'assistant',
      content: response.response,
      timestamp: new Date().toISOString(),
      tableData: response.tableData
    };
    
    mockConversations[sessionId].push(assistantMessage);
    
    res.json({
      success: true,
      message: assistantMessage
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to process chat message'
    });
  }
});

module.exports = router;