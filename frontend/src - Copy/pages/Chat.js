import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { chatAPI } from '../utils/api';

const Chat = () => {
  const { documentId } = useParams();

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef(null);

  // Fetch chat history
  useEffect(() => {
    if (documentId) {
      fetchChatHistory();
    }
  }, [documentId]);

  // Auto scroll
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth'
    });
  };

  const fetchChatHistory = async () => {
    try {

      const response = await chatAPI.getChatHistory(documentId);

      setMessages(response?.data?.messages || []);

    } catch (error) {

      console.error('Error fetching chat history:', error);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();

    if (!input.trim()) return;

    // Temporary user message
    const userMessage = {
      type: 'user',
      content: input
    };

    setMessages((prev) => [...prev, userMessage]);

    const currentInput = input;

    setInput('');
    setLoading(true);

    try {

      const response = await chatAPI.sendMessage({
        documentId,
        message: currentInput
      });

      // Bot response
      const botMessage = {
        type: 'bot',
        content:
          response?.data?.reply ||
          response?.data?.message ||
          'No response received'
      };

      setMessages((prev) => [...prev, botMessage]);

    } catch (error) {

      console.error('Error sending message:', error);

      const errorMessage = {
        type: 'bot',
        content: 'Error sending message'
      };

      setMessages((prev) => [...prev, errorMessage]);

    } finally {

      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <h1 className="text-3xl font-bold text-gray-800">
            💬 AI Chat
          </h1>
        </div>
      </header>

      {/* Chat Container */}
      <main className="max-w-4xl mx-auto px-4 py-6">
        <div className="bg-white rounded-lg shadow-lg flex flex-col h-[80vh]">

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">

            {messages.length === 0 ? (
              <div className="text-center text-gray-500 mt-10">
                <p className="text-lg">
                  Start chatting with AI
                </p>
              </div>
            ) : (
              messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${
                    msg.type === 'user'
                      ? 'justify-end'
                      : 'justify-start'
                  }`}
                >
                  <div
                    className={`px-4 py-3 rounded-lg max-w-[80%] break-words ${
                      msg.type === 'user'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-200 text-black'
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))
            )}

            {loading && (
              <div className="text-gray-500 text-sm">
                AI is typing...
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={handleSendMessage}
            className="border-t p-4"
          >
            <div className="flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) =>
                  setInput(e.target.value)
                }
                placeholder="Ask something..."
                className="flex-1 border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <button
                type="submit"
                disabled={loading}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg disabled:bg-gray-400"
              >
                {loading ? 'Sending...' : 'Send'}
              </button>
            </div>
          </form>

        </div>
      </main>
    </div>
  );
};

export default Chat;