import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { dashboardAPI } from '../utils/api';
import { FaSpinner } from 'react-icons/fa';

export const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState(null);
  const [recentActivity, setRecentActivity] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await dashboardAPI.getDashboard();
      setStats(response.data.stats);
      setRecentActivity(response.data.recentActivity);
    } catch (error) {
      console.error('Error fetching dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        color: '#666'
      }}>
        <div style={{ textAlign: 'center' }}>
          <FaSpinner style={{ fontSize: '40px', animation: 'spin 2s linear infinite', marginBottom: '15px' }} />
          <p>Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      {/* Header */}
      <div style={{ backgroundColor: '#282A35', padding: '30px 0', borderBottom: '1px solid #ddd' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
          <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: 'white', margin: '0' }}>
            👋 Welcome, {user?.name}!
          </h1>
          <p style={{ color: '#b9b9b9', marginTop: '5px', fontSize: '14px' }}>
            Track your learning progress and continue your studies
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '30px 20px' }}>
        {/* Stats Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '20px',
          marginBottom: '40px'
        }}>
          {/* Documents Card */}
          <div style={{
            backgroundColor: 'white',
            padding: '25px',
            borderRadius: '4px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            borderTop: '4px solid #2196f3'
          }}>
            <div style={{ fontSize: '24px', marginBottom: '10px' }}>📄</div>
            <div style={{ fontSize: '12px', color: '#666', marginBottom: '8px', fontWeight: '600' }}>
              DOCUMENTS
            </div>
            <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#2196f3' }}>
              {stats?.totalDocuments || 0}
            </div>
          </div>

          {/* Quizzes Card */}
          <div style={{
            backgroundColor: 'white',
            padding: '25px',
            borderRadius: '4px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            borderTop: '4px solid #ff9800'
          }}>
            <div style={{ fontSize: '24px', marginBottom: '10px' }}>❓</div>
            <div style={{ fontSize: '12px', color: '#666', marginBottom: '8px', fontWeight: '600' }}>
              QUIZZES TAKEN
            </div>
            <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#ff9800' }}>
              {stats?.totalQuizResults || 0}
            </div>
          </div>

          {/* Flashcards Card */}
          <div style={{
            backgroundColor: 'white',
            padding: '25px',
            borderRadius: '4px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            borderTop: '4px solid #4caf50'
          }}>
            <div style={{ fontSize: '24px', marginBottom: '10px' }}>📇</div>
            <div style={{ fontSize: '12px', color: '#666', marginBottom: '8px', fontWeight: '600' }}>
              FLASHCARDS
            </div>
            <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#4caf50' }}>
              {stats?.totalFlashcards || 0}
            </div>
          </div>

          {/* Average Score Card */}
          <div style={{
            backgroundColor: 'white',
            padding: '25px',
            borderRadius: '4px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            borderTop: '4px solid #f44336'
          }}>
            <div style={{ fontSize: '24px', marginBottom: '10px' }}>⭐</div>
            <div style={{ fontSize: '12px', color: '#666', marginBottom: '8px', fontWeight: '600' }}>
              AVG SCORE
            </div>
            <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#f44336' }}>
              {stats?.averageScore || 0}%
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div style={{ marginBottom: '40px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '20px', color: '#333' }}>
            🚀 Quick Actions
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '15px'
          }}>
            <a href="/documents" style={{
              backgroundColor: 'white',
              padding: '20px',
              borderRadius: '4px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              textDecoration: 'none',
              color: '#2196f3',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              transition: 'box-shadow 0.3s',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 3px 8px rgba(0,0,0,0.15)'}
            onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)'}
            >
              <span style={{ fontSize: '20px' }}>📤</span>
              Upload Document
            </a>
            <a href="/quizzes" style={{
              backgroundColor: 'white',
              padding: '20px',
              borderRadius: '4px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              textDecoration: 'none',
              color: '#ff9800',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              transition: 'box-shadow 0.3s',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 3px 8px rgba(0,0,0,0.15)'}
            onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)'}
            >
              <span style={{ fontSize: '20px' }}>❓</span>
              Take a Quiz
            </a>
            <a href="/flashcards" style={{
              backgroundColor: 'white',
              padding: '20px',
              borderRadius: '4px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              textDecoration: 'none',
              color: '#4caf50',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              transition: 'box-shadow 0.3s',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 3px 8px rgba(0,0,0,0.15)'}
            onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)'}
            >
              <span style={{ fontSize: '20px' }}>📇</span>
              Study Flashcards
            </a>
          </div>
        </div>

        {/* Recent Activity */}
        {recentActivity && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '25px'
          }}>
            {/* Recent Documents */}
            <div style={{
              backgroundColor: 'white',
              borderRadius: '4px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              overflow: 'hidden',
              borderLeft: '4px solid #2196f3'
            }}>
              <div style={{ backgroundColor: '#f5f5f5', padding: '15px', borderBottom: '1px solid #e0e0e0' }}>
                <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#333', margin: '0' }}>
                  📄 Recent Documents
                </h3>
              </div>
              <div style={{ padding: '15px' }}>
                {recentActivity.documents && recentActivity.documents.length > 0 ? (
                  <ul style={{ listStyle: 'none', padding: '0', margin: '0' }}>
                    {recentActivity.documents.slice(0, 3).map((doc) => (
                      <li key={doc._id} style={{
                        padding: '10px 0',
                        borderBottom: '1px solid #f0f0f0',
                        fontSize: '14px'
                      }}>
                        <div style={{ fontWeight: '500', color: '#333' }}>{doc.title}</div>
                        <div style={{ fontSize: '12px', color: '#999', marginTop: '3px' }}>
                          {new Date(doc.uploadedAt).toLocaleDateString()}
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p style={{ color: '#999', fontSize: '14px', margin: '0' }}>
                    No documents yet
                  </p>
                )}
              </div>
            </div>

            {/* Recent Quiz Results */}
            <div style={{
              backgroundColor: 'white',
              borderRadius: '4px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              overflow: 'hidden',
              borderLeft: '4px solid #ff9800'
            }}>
              <div style={{ backgroundColor: '#f5f5f5', padding: '15px', borderBottom: '1px solid #e0e0e0' }}>
                <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#333', margin: '0' }}>
                  📊 Recent Quiz Results
                </h3>
              </div>
              <div style={{ padding: '15px' }}>
                {recentActivity.quizResults && recentActivity.quizResults.length > 0 ? (
                  <ul style={{ listStyle: 'none', padding: '0', margin: '0' }}>
                    {recentActivity.quizResults.slice(0, 3).map((result) => (
                      <li key={result._id} style={{
                        padding: '10px 0',
                        borderBottom: '1px solid #f0f0f0',
                        fontSize: '14px'
                      }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <div>
                            <div style={{ fontWeight: '500', color: '#333' }}>
                              {result.quizId?.title || 'Quiz'}
                            </div>
                            <div style={{ fontSize: '12px', color: '#999', marginTop: '3px' }}>
                              {new Date(result.completedAt).toLocaleDateString()}
                            </div>
                          </div>
                          <div style={{
                            fontWeight: 'bold',
                            fontSize: '16px',
                            color: result.percentage >= 70 ? '#4caf50' : '#ff9800',
                            backgroundColor: result.percentage >= 70 ? '#e8f5e9' : '#fff3e0',
                            padding: '5px 10px',
                            borderRadius: '4px'
                          }}>
                            {result.percentage}%
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p style={{ color: '#999', fontSize: '14px', margin: '0' }}>
                    No quiz results yet
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

