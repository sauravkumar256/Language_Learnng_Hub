import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaBook, FaRobot, FaQuestionCircle, FaChartLine, FaUpload, FaPlay } from 'react-icons/fa';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'white' }}>
      {/* Hero Section */}
      <div style={{
        backgroundColor: '#282A35',
        padding: '60px 20px',
        textAlign: 'center',
        color: 'white'
      }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <h1 style={{ fontSize: '48px', fontWeight: 'bold', margin: '0 0 20px 0' }}>
            📚 Learning Hub
          </h1>
          <p style={{ fontSize: '20px', color: '#b9b9b9', margin: '0 0 30px 0', lineHeight: '1.6' }}>
            AI-Powered Learning Platform for Students
          </p>
          <p style={{ fontSize: '16px', color: '#d9d9d9', margin: '0 0 40px 0', lineHeight: '1.8', maxWidth: '600px', marginLeft: 'auto', marginRight: 'auto' }}>
            Upload your study materials, generate intelligent quizzes, and learn smarter with AI-powered assistance
          </p>
          
          <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={() => navigate('/signup')}
              style={{
                padding: '15px 40px',
                fontSize: '16px',
                fontWeight: '600',
                backgroundColor: '#4caf50',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                transition: 'background-color 0.3s'
              }}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#45a049'}
              onMouseLeave={(e) => e.target.style.backgroundColor = '#4caf50'}
            >
              🚀 Get Started Free
            </button>
            <button
              onClick={() => navigate('/login')}
              style={{
                padding: '15px 40px',
                fontSize: '16px',
                fontWeight: '600',
                backgroundColor: '#2196f3',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                transition: 'background-color 0.3s'
              }}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#0b7dda'}
              onMouseLeave={(e) => e.target.style.backgroundColor = '#2196f3'}
            >
              Sign In
            </button>
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div style={{ padding: '60px 20px', backgroundColor: '#f5f5f5' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '32px', fontWeight: 'bold', textAlign: 'center', marginBottom: '50px', color: '#333' }}>
            📖 How It Works
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px' }}>
            {/* Step 1 */}
            <div style={{
              backgroundColor: 'white',
              padding: '30px',
              borderRadius: '4px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              borderLeft: '4px solid #4caf50'
            }}>
              <div style={{ fontSize: '40px', marginBottom: '15px' }}>📤</div>
              <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '10px', color: '#333' }}>Step 1: Upload</h3>
              <p style={{ color: '#666', lineHeight: '1.6', margin: '0' }}>
                Upload your PDF study materials in seconds
              </p>
            </div>

            {/* Step 2 */}
            <div style={{
              backgroundColor: 'white',
              padding: '30px',
              borderRadius: '4px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              borderLeft: '4px solid #2196f3'
            }}>
              <div style={{ fontSize: '40px', marginBottom: '15px' }}>⚡</div>
              <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '10px', color: '#333' }}>Step 2: Auto-Generate</h3>
              <p style={{ color: '#666', lineHeight: '1.6', margin: '0' }}>
                AI automatically creates multiple quiz sets from your documents
              </p>
            </div>

            {/* Step 3 */}
            <div style={{
              backgroundColor: 'white',
              padding: '30px',
              borderRadius: '4px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              borderLeft: '4px solid #ff9800'
            }}>
              <div style={{ fontSize: '40px', marginBottom: '15px' }}>🎓</div>
              <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '10px', color: '#333' }}>Step 3: Learn</h3>
              <p style={{ color: '#666', lineHeight: '1.6', margin: '0' }}>
                Study with quizzes, flashcards, and AI-powered explanations
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div style={{ padding: '60px 20px' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '32px', fontWeight: 'bold', textAlign: 'center', marginBottom: '50px', color: '#333' }}>
            ✨ Features
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '25px' }}>
            {/* Feature 1 */}
            <div style={{
              backgroundColor: '#e3f2fd',
              padding: '25px',
              borderRadius: '4px',
              border: '1px solid #90caf9'
            }}>
              <div style={{ fontSize: '32px', marginBottom: '12px' }}>🤖</div>
              <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '10px', color: '#1976d2' }}>AI Chat Assistant</h3>
              <p style={{ color: '#555', fontSize: '14px', lineHeight: '1.6', margin: '0' }}>
                Ask questions about your documents and get instant AI-powered explanations
              </p>
            </div>

            {/* Feature 2 */}
            <div style={{
              backgroundColor: '#f3e5f5',
              padding: '25px',
              borderRadius: '4px',
              border: '1px solid #ce93d8'
            }}>
              <div style={{ fontSize: '32px', marginBottom: '12px' }}>❓</div>
              <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '10px', color: '#6a1b9a' }}>Auto-Generated Quizzes</h3>
              <p style={{ color: '#555', fontSize: '14px', lineHeight: '1.6', margin: '0' }}>
                Multiple quizzes automatically created from your uploaded materials
              </p>
            </div>

            {/* Feature 3 */}
            <div style={{
              backgroundColor: '#e8f5e9',
              padding: '25px',
              borderRadius: '4px',
              border: '1px solid #81c784'
            }}>
              <div style={{ fontSize: '32px', marginBottom: '12px' }}>📇</div>
              <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '10px', color: '#2e7d32' }}>Smart Flashcards</h3>
              <p style={{ color: '#555', fontSize: '14px', lineHeight: '1.6', margin: '0' }}>
                Create and review interactive flashcards for effective learning
              </p>
            </div>

            {/* Feature 4 */}
            <div style={{
              backgroundColor: '#fff3e0',
              padding: '25px',
              borderRadius: '4px',
              border: '1px solid #ffb74d'
            }}>
              <div style={{ fontSize: '32px', marginBottom: '12px' }}>📊</div>
              <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '10px', color: '#e65100' }}>Progress Tracking</h3>
              <p style={{ color: '#555', fontSize: '14px', lineHeight: '1.6', margin: '0' }}>
                Monitor your learning progress with detailed analytics and statistics
              </p>
            </div>

            {/* Feature 5 */}
            <div style={{
              backgroundColor: '#fce4ec',
              padding: '25px',
              borderRadius: '4px',
              border: '1px solid #f48fb1'
            }}>
              <div style={{ fontSize: '32px', marginBottom: '12px' }}>📄</div>
              <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '10px', color: '#c2185b' }}>PDF Viewer</h3>
              <p style={{ color: '#555', fontSize: '14px', lineHeight: '1.6', margin: '0' }}>
                Read and annotate PDFs directly in the platform
              </p>
            </div>

            {/* Feature 6 */}
            <div style={{
              backgroundColor: '#e0f2f1',
              padding: '25px',
              borderRadius: '4px',
              border: '1px solid #80deea'
            }}>
              <div style={{ fontSize: '32px', marginBottom: '12px' }}>💾</div>
              <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '10px', color: '#00695c' }}>Save & Organize</h3>
              <p style={{ color: '#555', fontSize: '14px', lineHeight: '1.6', margin: '0' }}>
                Organize documents, quizzes, and flashcards into collections
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Start Section */}
      <div style={{
        backgroundColor: '#f9f9f9',
        padding: '60px 20px',
        borderTop: '1px solid #ddd'
      }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '32px', fontWeight: 'bold', textAlign: 'center', marginBottom: '40px', color: '#333' }}>
            ⚡ Get Started in 3 Steps
          </h2>

          <div style={{
            backgroundColor: 'white',
            borderRadius: '4px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            overflow: 'hidden'
          }}>
            <table style={{
              width: '100%',
              borderCollapse: 'collapse',
              fontSize: '15px'
            }}>
              <tbody>
                <tr style={{ borderBottom: '1px solid #ddd' }}>
                  <td style={{ padding: '20px', fontWeight: 'bold', color: '#4caf50', fontSize: '18px' }}>1</td>
                  <td style={{ padding: '20px' }}>
                    <strong>Create Account</strong>
                    <p style={{ margin: '5px 0 0 0', color: '#666' }}>Sign up for free in seconds</p>
                  </td>
                </tr>
                <tr style={{ borderBottom: '1px solid #ddd' }}>
                  <td style={{ padding: '20px', fontWeight: 'bold', color: '#4caf50', fontSize: '18px' }}>2</td>
                  <td style={{ padding: '20px' }}>
                    <strong>Upload Documents</strong>
                    <p style={{ margin: '5px 0 0 0', color: '#666' }}>Upload your PDF study materials</p>
                  </td>
                </tr>
                <tr>
                  <td style={{ padding: '20px', fontWeight: 'bold', color: '#4caf50', fontSize: '18px' }}>3</td>
                  <td style={{ padding: '20px' }}>
                    <strong>Start Learning</strong>
                    <p style={{ margin: '5px 0 0 0', color: '#666' }}>Use quizzes, flashcards & AI chat</p>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div style={{
        backgroundColor: '#282A35',
        padding: '60px 20px',
        textAlign: 'center',
        color: 'white'
      }}>
        <h2 style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '20px' }}>
          Ready to Transform Your Learning?
        </h2>
        <p style={{ fontSize: '16px', color: '#b9b9b9', marginBottom: '30px', maxWidth: '600px', margin: '0 auto 30px' }}>
          Join thousands of students who are already learning smarter with our AI-powered platform
        </p>
        <button
          onClick={() => navigate('/signup')}
          style={{
            padding: '15px 50px',
            fontSize: '18px',
            fontWeight: '600',
            backgroundColor: '#4caf50',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            transition: 'background-color 0.3s'
          }}
          onMouseEnter={(e) => e.target.style.backgroundColor = '#45a049'}
          onMouseLeave={(e) => e.target.style.backgroundColor = '#4caf50'}
        >
          Start Learning Now →
        </button>
      </div>
    </div>
  );
};

export default Home;
