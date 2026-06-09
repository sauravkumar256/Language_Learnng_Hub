const Chat = require('../models/Chat');
const Document = require('../models/Document');
const { chatWithDocument } = require('../utils/aiService');

const sendMessage = async (req, res) => {
  try {
    const { documentId, message } = req.body;

    // Verify document exists and belongs to user
    const document = await Document.findOne({ _id: documentId, userId: req.userId });
    if (!document) {
      return res.status(404).json({ message: 'Document not found' });
    }

    // Find or create chat session
    let chat = await Chat.findOne({ userId: req.userId, documentId });
    if (!chat) {
      chat = new Chat({ userId: req.userId, documentId, messages: [] });
    }

    // Add user message
    chat.messages.push({ type: 'user', content: message });

    // Get AI response
    try {
      const context = document.summary || 'Document content for context';
      const botResponse = await chatWithDocument(message, context);
      chat.messages.push({ type: 'bot', content: botResponse });
    } catch (aiError) {
      console.error('AI Error:', aiError);
      chat.messages.push({ 
        type: 'bot', 
        content: 'Sorry, I encountered an error processing your question.' 
      });
    }

    chat.updatedAt = Date.now();
    await chat.save();

    res.status(200).json({
      message: 'Message sent successfully',
      chat
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getChatHistory = async (req, res) => {
  try {
    const { documentId } = req.params;

    const chat = await Chat.findOne({ userId: req.userId, documentId });
    if (!chat) {
      return res.status(200).json({ messages: [] });
    }

    res.status(200).json(chat);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const clearChat = async (req, res) => {
  try {
    const { documentId } = req.params;

    await Chat.deleteOne({ userId: req.userId, documentId });
    res.status(200).json({ message: 'Chat cleared successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { sendMessage, getChatHistory, clearChat };
