import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { lessonAPI } from '../utils/api';
import { FaArrowLeft, FaSpinner, FaCode, FaCheckCircle, FaClipboard } from 'react-icons/fa';

export const LessonDetail = () => {
  const { lessonId } = useParams();
  const navigate = useNavigate();
  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('content');
  const [activeExercise, setActiveExercise] = useState(0);
  const [completedExercises, setCompletedExercises] = useState(new Set());
  const [userCode, setUserCode] = useState('');
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    fetchLesson();
  }, [lessonId]);

  const fetchLesson = async () => {
    try {
      setLoading(true);
      const response = await lessonAPI.getLesson(lessonId);
      setLesson(response.data);
      
      // Fetch user progress
      try {
        const progressResponse = await lessonAPI.getUserProgress();
        const userProgress = progressResponse.data.find(p => p.lessonId._id === lessonId);
        if (userProgress) {
          setProgress(userProgress.progress || 0);
          setCompletedExercises(new Set(userProgress.completedExercises || []));
        }
      } catch (e) {
        console.log('Progress not found');
      }
    } catch (error) {
      console.error('Error fetching lesson:', error);
      showMessage('Error loading lesson', 'error');
    } finally {
      setLoading(false);
    }
  };

  const showMessage = (text, type = 'success') => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: '', text: '' }), 4000);
  };

  const completeExercise = async (exerciseIndex) => {
    try {
      const newCompleted = new Set(completedExercises);
      newCompleted.add(exerciseIndex);
      setCompletedExercises(newCompleted);

      const newProgress = Math.round((newCompleted.size / lesson.exercises.length) * 100);
      setProgress(newProgress);

      await lessonAPI.updateProgress(lessonId, {
        completed: newProgress === 100,
        progress: newProgress,
        timeSpent: 5
      });

      showMessage('✅ Exercise completed! Great job!', 'success');
    } catch (error) {
      console.error('Error completing exercise:', error);
      showMessage('Error saving progress', 'error');
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    showMessage('Copied to clipboard!', 'success');
  };

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        backgroundColor: '#f5f5f5'
      }}>
        <div style={{ textAlign: 'center' }}>
          <FaSpinner style={{ fontSize: '40px', animation: 'spin 2s linear infinite', color: '#4caf50', marginBottom: '15px' }} />
          <p style={{ color: '#666' }}>Loading lesson...</p>
        </div>
      </div>
    );
  }

  if (!lesson) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        backgroundColor: '#f5f5f5'
      }}>
        <div style={{ textAlign: 'center' }}>
          <p style={{ color: '#666', fontSize: '18px' }}>Lesson not found</p>
          <button
            onClick={() => navigate('/lessons')}
            style={{
              marginTop: '20px',
              padding: '10px 20px',
              backgroundColor: '#4caf50',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: '600'
            }}
          >
            Back to Lessons
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      {/* Header */}
      <div style={{ backgroundColor: '#282A35', color: 'white', padding: '30px 0', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
          <button
            onClick={() => navigate('/lessons')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: 'transparent',
              border: 'none',
              color: '#4caf50',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '600',
              marginBottom: '15px',
              transition: 'color 0.3s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = '#45a049'}
            onMouseLeave={(e) => e.currentTarget.style.color = '#4caf50'}
          >
            <FaArrowLeft /> Back to Lessons
          </button>
          <h1 style={{ fontSize: '32px', fontWeight: 'bold', margin: '0 0 10px 0' }}>
            {lesson.title}
          </h1>
          <p style={{ color: '#b9b9b9', margin: '0', fontSize: '14px' }}>
            {lesson.category} • {lesson.level}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '30px 20px' }}>
        {/* Progress Bar */}
        <div style={{ marginBottom: '30px' }}>
          <div style={{ fontSize: '14px', color: '#666', marginBottom: '10px', display: 'flex', justifyContent: 'space-between' }}>
            <span>Lesson Progress</span>
            <span style={{ fontWeight: '600' }}>{progress}%</span>
          </div>
          <div style={{
            backgroundColor: '#e0e0e0',
            height: '8px',
            borderRadius: '4px',
            overflow: 'hidden'
          }}>
            <div style={{
              backgroundColor: progress === 100 ? '#4caf50' : '#2196f3',
              height: '100%',
              width: `${progress}%`,
              transition: 'width 0.3s'
            }} />
          </div>
        </div>

        {/* Tabs */}
        <div style={{
          display: 'flex',
          gap: '20px',
          marginBottom: '30px',
          borderBottom: '2px solid #e0e0e0',
          backgroundColor: 'white',
          padding: '0 20px',
          borderRadius: '8px 8px 0 0'
        }}>
          {['content', 'examples', 'exercises'].map(tab => (
            <button
              key={tab}
              onClick={() => {
                setActiveTab(tab);
                setActiveExercise(0);
              }}
              style={{
                padding: '15px 0',
                backgroundColor: 'transparent',
                color: activeTab === tab ? '#4caf50' : '#666',
                border: 'none',
                borderBottom: activeTab === tab ? '3px solid #4caf50' : 'none',
                cursor: 'pointer',
                fontWeight: activeTab === tab ? '600' : '500',
                fontSize: '14px',
                transition: 'all 0.3s',
                textTransform: 'capitalize'
              }}
            >
              {tab === 'content' && '📖 Lesson'}
              {tab === 'examples' && '💻 Examples'}
              {tab === 'exercises' && '🎯 Exercises'}
            </button>
          ))}
        </div>

        {/* Content Tabs */}
        <div style={{ backgroundColor: 'white', borderRadius: '0 0 8px 8px', padding: '30px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
          {/* Content Tab */}
          {activeTab === 'content' && (
            <div>
              <h2 style={{ fontSize: '24px', fontWeight: '700', margin: '0 0 20px 0', color: '#282A35' }}>
                📚 {lesson.title}
              </h2>
              <div style={{
                fontSize: '16px',
                lineHeight: '1.8',
                color: '#333',
                whiteSpace: 'pre-wrap',
                backgroundColor: '#f9f9f9',
                padding: '20px',
                borderRadius: '4px',
                border: '1px solid #e0e0e0',
                fontFamily: 'Segoe UI, sans-serif'
              }}>
                {lesson.content}
              </div>
            </div>
          )}

          {/* Examples Tab */}
          {activeTab === 'examples' && (
            <div>
              <h2 style={{ fontSize: '24px', fontWeight: '700', margin: '0 0 20px 0', color: '#282A35' }}>
                💻 Code Examples
              </h2>
              {lesson.codeExamples && lesson.codeExamples.length > 0 ? (
                <div>
                  {lesson.codeExamples.map((example, idx) => (
                    <div
                      key={idx}
                      style={{
                        marginBottom: '30px',
                        border: '1px solid #e0e0e0',
                        borderRadius: '8px',
                        overflow: 'hidden'
                      }}
                    >
                      <div style={{
                        backgroundColor: '#282A35',
                        color: 'white',
                        padding: '15px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                      }}>
                        <div>
                          <h3 style={{ fontSize: '16px', fontWeight: '700', margin: '0 0 5px 0' }}>
                            <FaCode style={{ marginRight: '8px' }} /> {example.title}
                          </h3>
                          <p style={{ margin: '0', fontSize: '12px', color: '#b9b9b9' }}>
                            Language: {example.language}
                          </p>
                        </div>
                        <button
                          onClick={() => copyToClipboard(example.code)}
                          style={{
                            padding: '8px 16px',
                            backgroundColor: '#4caf50',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontSize: '12px',
                            fontWeight: '600',
                            transition: 'background-color 0.3s'
                          }}
                          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#45a049'}
                          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#4caf50'}
                        >
                          <FaClipboard style={{ marginRight: '5px' }} /> Copy
                        </button>
                      </div>
                      <div style={{
                        backgroundColor: '#1e1e1e',
                        color: '#d4d4d4',
                        padding: '20px',
                        overflowX: 'auto',
                        fontFamily: 'Courier New, monospace',
                        fontSize: '14px',
                        lineHeight: '1.6'
                      }}>
                        <pre style={{ margin: '0' }}>{example.code}</pre>
                      </div>
                      {example.explanation && (
                        <div style={{ backgroundColor: '#f9f9f9', padding: '15px', borderTop: '1px solid #e0e0e0', fontSize: '14px', color: '#666' }}>
                          <strong>Explanation:</strong> {example.explanation}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p style={{ color: '#666' }}>No code examples available for this lesson.</p>
              )}
            </div>
          )}

          {/* Exercises Tab */}
          {activeTab === 'exercises' && (
            <div>
              <h2 style={{ fontSize: '24px', fontWeight: '700', margin: '0 0 20px 0', color: '#282A35' }}>
                🎯 Practice Exercises
              </h2>
              {lesson.exercises && lesson.exercises.length > 0 ? (
                <div>
                  {/* Exercise Navigation */}
                  <div style={{ display: 'flex', gap: '10px', marginBottom: '30px', flexWrap: 'wrap' }}>
                    {lesson.exercises.map((ex, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveExercise(idx)}
                        style={{
                          padding: '10px 20px',
                          borderRadius: '4px',
                          border: 'none',
                          backgroundColor: activeExercise === idx ? '#4caf50' : '#f0f0f0',
                          color: activeExercise === idx ? 'white' : '#333',
                          cursor: 'pointer',
                          fontWeight: '600',
                          fontSize: '14px',
                          transition: 'all 0.3s',
                          position: 'relative'
                        }}
                      >
                        Exercise {idx + 1}
                        {completedExercises.has(idx) && (
                          <FaCheckCircle style={{ marginLeft: '8px', fontSize: '12px' }} />
                        )}
                      </button>
                    ))}
                  </div>

                  {/* Active Exercise */}
                  <div style={{
                    border: '1px solid #e0e0e0',
                    borderRadius: '8px',
                    overflow: 'hidden'
                  }}>
                    {/* Question */}
                    <div style={{ backgroundColor: '#282A35', color: 'white', padding: '20px' }}>
                      <h3 style={{ fontSize: '18px', fontWeight: '700', margin: '0 0 10px 0' }}>
                        Exercise {activeExercise + 1}
                      </h3>
                      <p style={{ margin: '0', fontSize: '14px', color: '#b9b9b9' }}>
                        {lesson.exercises[activeExercise].question}
                      </p>
                    </div>

                    {/* Instructions */}
                    <div style={{ backgroundColor: '#f9f9f9', padding: '20px', borderBottom: '1px solid #e0e0e0' }}>
                      <h4 style={{ margin: '0 0 10px 0', color: '#282A35', fontSize: '14px', fontWeight: '600' }}>
                        📋 Instructions:
                      </h4>
                      <p style={{ margin: '0', color: '#666', fontSize: '14px', lineHeight: '1.6' }}>
                        {lesson.exercises[activeExercise].instructions}
                      </p>
                    </div>

                    {/* Code Area */}
                    <div style={{ padding: '20px', backgroundColor: 'white', borderBottom: '1px solid #e0e0e0' }}>
                      <h4 style={{ margin: '0 0 10px 0', color: '#282A35', fontSize: '14px', fontWeight: '600' }}>
                        ✍️ Write Your Code:
                      </h4>
                      <textarea
                        value={userCode}
                        onChange={(e) => setUserCode(e.target.value)}
                        placeholder="Write your code here..."
                        style={{
                          width: '100%',
                          padding: '15px',
                          borderRadius: '4px',
                          border: '1px solid #e0e0e0',
                          fontFamily: 'Courier New, monospace',
                          fontSize: '14px',
                          lineHeight: '1.6',
                          minHeight: '200px',
                          resize: 'vertical'
                        }}
                      />
                    </div>

                    {/* Hints and Solution */}
                    <div style={{ padding: '20px', backgroundColor: '#f9f9f9' }}>
                      {lesson.exercises[activeExercise].hints && lesson.exercises[activeExercise].hints.length > 0 && (
                        <div style={{ marginBottom: '20px' }}>
                          <h4 style={{ margin: '0 0 10px 0', color: '#282A35', fontSize: '14px', fontWeight: '600' }}>
                            💡 Hints:
                          </h4>
                          <ul style={{ margin: '0', paddingLeft: '20px', color: '#666' }}>
                            {lesson.exercises[activeExercise].hints.map((hint, idx) => (
                              <li key={idx} style={{ marginBottom: '5px', fontSize: '13px' }}>
                                {hint}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <button
                        onClick={() => completeExercise(activeExercise)}
                        style={{
                          padding: '12px 24px',
                          backgroundColor: '#4caf50',
                          color: 'white',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: 'pointer',
                          fontSize: '14px',
                          fontWeight: '600',
                          transition: 'background-color 0.3s',
                          marginRight: '10px'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#45a049'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#4caf50'}
                      >
                        ✅ Mark as Complete
                      </button>

                      <button
                        onClick={() => setUserCode(lesson.exercises[activeExercise].solution)}
                        style={{
                          padding: '12px 24px',
                          backgroundColor: '#2196f3',
                          color: 'white',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: 'pointer',
                          fontSize: '14px',
                          fontWeight: '600',
                          transition: 'background-color 0.3s'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#1976d2'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#2196f3'}
                      >
                        📖 Show Solution
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <p style={{ color: '#666' }}>No exercises available for this lesson.</p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Message Alert */}
      {message.text && (
        <div style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          backgroundColor: message.type === 'error' ? '#f44336' : '#4caf50',
          color: 'white',
          padding: '15px 20px',
          borderRadius: '4px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
          zIndex: 1000
        }}>
          {message.text}
        </div>
      )}
    </div>
  );
};

export default LessonDetail;
