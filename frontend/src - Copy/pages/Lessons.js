import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { lessonAPI } from '../utils/api';
import { FaBook, FaSpinner, FaFire, FaLock, FaCheckCircle, FaPlay, FaClock, FaTag } from 'react-icons/fa';

export const Lessons = () => {
  const navigate = useNavigate();
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('HTML');
  const [selectedLevel, setSelectedLevel] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [userProgress, setUserProgress] = useState({});
  const [stats, setStats] = useState(null);

  const categories = ['HTML', 'CSS', 'JavaScript', 'Python', 'SQL', 'React', 'Node.js', 'MongoDB'];
  const levels = ['Beginner', 'Intermediate', 'Advanced'];

  useEffect(() => {
    fetchLessons();
    fetchUserProgress();
    fetchStats();
  }, [selectedCategory, selectedLevel]);

  const fetchLessons = async () => {
    try {
      setLoading(true);
      const params = { category: selectedCategory };
      if (selectedLevel) params.level = selectedLevel;
      if (searchTerm) params.search = searchTerm;
      
      const response = await lessonAPI.getAllLessons(params);
      setLessons(response.data);
    } catch (error) {
      console.error('Error fetching lessons:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchUserProgress = async () => {
    try {
      const response = await lessonAPI.getUserProgress();
      const progressMap = {};
      response.data.forEach(p => {
        progressMap[p.lessonId._id] = p;
      });
      setUserProgress(progressMap);
    } catch (error) {
      console.error('Error fetching progress:', error);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await lessonAPI.getLessonStats();
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const getLevelColor = (level) => {
    switch (level) {
      case 'Beginner': return '#4caf50';
      case 'Intermediate': return '#ff9800';
      case 'Advanced': return '#f44336';
      default: return '#2196f3';
    }
  };

  const getLevelBadgeStyle = (level) => ({
    display: 'inline-block',
    padding: '4px 12px',
    borderRadius: '20px',
    backgroundColor: getLevelColor(level),
    color: 'white',
    fontSize: '12px',
    fontWeight: '600',
    marginLeft: '8px'
  });

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      {/* Header */}
      <div style={{ backgroundColor: '#282A35', padding: '40px 0', borderBottom: '1px solid #ddd', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
          <h1 style={{ fontSize: '36px', fontWeight: 'bold', color: 'white', margin: '0 0 15px 0', display: 'flex', alignItems: 'center', gap: '15px' }}>
            <FaBook style={{ fontSize: '32px' }} /> Learn Programming & Web Development
          </h1>
          <p style={{ color: '#b9b9b9', margin: '0', fontSize: '16px', lineHeight: '1.6' }}>
            Master new skills with our interactive lessons and hands-on exercises
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '30px 20px' }}>
        {/* Stats Cards */}
        {stats && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '20px',
            marginBottom: '40px'
          }}>
            <div style={{
              backgroundColor: 'white',
              padding: '25px',
              borderRadius: '8px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              borderLeft: '4px solid #2196f3'
            }}>
              <div style={{ fontSize: '24px', marginBottom: '10px' }}>📚</div>
              <div style={{ fontSize: '12px', color: '#666', marginBottom: '8px', fontWeight: '600' }}>
                TOTAL LESSONS
              </div>
              <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#2196f3' }}>
                {stats.totalLessons}
              </div>
            </div>
            <div style={{
              backgroundColor: 'white',
              padding: '25px',
              borderRadius: '8px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              borderLeft: '4px solid #4caf50'
            }}>
              <div style={{ fontSize: '24px', marginBottom: '10px' }}>✅</div>
              <div style={{ fontSize: '12px', color: '#666', marginBottom: '8px', fontWeight: '600' }}>
                COMPLETED
              </div>
              <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#4caf50' }}>
                {stats.completedLessons}
              </div>
            </div>
            <div style={{
              backgroundColor: 'white',
              padding: '25px',
              borderRadius: '8px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              borderLeft: '4px solid #ff9800'
            }}>
              <div style={{ fontSize: '24px', marginBottom: '10px' }}>📈</div>
              <div style={{ fontSize: '12px', color: '#666', marginBottom: '8px', fontWeight: '600' }}>
                AVERAGE PROGRESS
              </div>
              <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#ff9800' }}>
                {stats.averageProgress}%
              </div>
            </div>
          </div>
        )}

        {/* Filters */}
        <div style={{ 
          backgroundColor: 'white', 
          padding: '25px', 
          borderRadius: '8px', 
          marginBottom: '30px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ fontSize: '18px', fontWeight: '600', margin: '0 0 20px 0', color: '#282A35' }}>
            🎯 Filter Lessons
          </h2>

          {/* Category Filter */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '10px', color: '#333' }}>
              Category
            </label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  style={{
                    padding: '10px 20px',
                    borderRadius: '20px',
                    border: 'none',
                    backgroundColor: selectedCategory === cat ? '#4caf50' : '#f0f0f0',
                    color: selectedCategory === cat ? 'white' : '#333',
                    cursor: 'pointer',
                    fontWeight: '600',
                    fontSize: '14px',
                    transition: 'all 0.3s'
                  }}
                  onMouseEnter={(e) => {
                    if (selectedCategory !== cat) {
                      e.currentTarget.style.backgroundColor = '#e0e0e0';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (selectedCategory !== cat) {
                      e.currentTarget.style.backgroundColor = '#f0f0f0';
                    }
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Level Filter */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '10px', color: '#333' }}>
              Level
            </label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              <button
                onClick={() => setSelectedLevel(null)}
                style={{
                  padding: '10px 20px',
                  borderRadius: '20px',
                  border: 'none',
                  backgroundColor: selectedLevel === null ? '#4caf50' : '#f0f0f0',
                  color: selectedLevel === null ? 'white' : '#333',
                  cursor: 'pointer',
                  fontWeight: '600',
                  fontSize: '14px',
                  transition: 'all 0.3s'
                }}
              >
                All Levels
              </button>
              {levels.map(level => (
                <button
                  key={level}
                  onClick={() => setSelectedLevel(level)}
                  style={{
                    padding: '10px 20px',
                    borderRadius: '20px',
                    border: 'none',
                    backgroundColor: selectedLevel === level ? getLevelColor(level) : '#f0f0f0',
                    color: selectedLevel === level ? 'white' : '#333',
                    cursor: 'pointer',
                    fontWeight: '600',
                    fontSize: '14px',
                    transition: 'all 0.3s'
                  }}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          {/* Search */}
          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '10px', color: '#333' }}>
              Search Lessons
            </label>
            <input
              type="text"
              placeholder="Search by lesson title or description..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setTimeout(() => fetchLessons(), 300);
              }}
              style={{
                width: '100%',
                padding: '12px 15px',
                borderRadius: '4px',
                border: '1px solid #e0e0e0',
                fontSize: '14px',
                fontFamily: 'inherit'
              }}
            />
          </div>
        </div>

        {/* Lessons Grid */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <FaSpinner style={{ fontSize: '40px', animation: 'spin 2s linear infinite', color: '#4caf50', marginBottom: '15px' }} />
            <p style={{ color: '#666' }}>Loading lessons...</p>
          </div>
        ) : lessons.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px', backgroundColor: 'white', borderRadius: '8px' }}>
            <p style={{ fontSize: '18px', color: '#666', margin: '0' }}>No lessons found matching your criteria.</p>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '20px'
          }}>
            {lessons.map((lesson) => {
              const progress = userProgress[lesson._id];
              const isCompleted = progress?.completed;
              const progressPercent = progress?.progress || 0;

              return (
                <div
                  key={lesson._id}
                  onClick={() => navigate(`/lessons/${lesson._id}`)}
                  style={{
                    backgroundColor: 'white',
                    borderRadius: '8px',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    transition: 'transform 0.3s, box-shadow 0.3s',
                    position: 'relative'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = '0 8px 16px rgba(0,0,0,0.15)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
                  }}
                >
                  {/* Header */}
                  <div style={{
                    backgroundColor: '#282A35',
                    padding: '20px',
                    color: 'white',
                    position: 'relative'
                  }}>
                    {isCompleted && (
                      <div style={{
                        position: 'absolute',
                        top: '10px',
                        right: '10px',
                        backgroundColor: '#4caf50',
                        borderRadius: '50%',
                        width: '32px',
                        height: '32px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <FaCheckCircle style={{ color: 'white', fontSize: '18px' }} />
                      </div>
                    )}
                    <h3 style={{ fontSize: '18px', fontWeight: '700', margin: '0 0 10px 0' }}>
                      {lesson.title}
                    </h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                      <span style={getLevelBadgeStyle(lesson.level)}>
                        {lesson.level}
                      </span>
                      <span style={{ fontSize: '12px', color: '#b9b9b9', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <FaClock /> {lesson.duration} min
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div style={{ padding: '20px' }}>
                    <p style={{ color: '#666', fontSize: '14px', lineHeight: '1.6', margin: '0 0 15px 0' }}>
                      {lesson.description.length > 100 ? lesson.description.substring(0, 100) + '...' : lesson.description}
                    </p>

                    {/* Progress Bar */}
                    {progress && (
                      <div style={{ marginBottom: '15px' }}>
                        <div style={{ fontSize: '12px', color: '#666', marginBottom: '5px', display: 'flex', justifyContent: 'space-between' }}>
                          <span>Progress</span>
                          <span>{progressPercent}%</span>
                        </div>
                        <div style={{
                          backgroundColor: '#e0e0e0',
                          height: '6px',
                          borderRadius: '3px',
                          overflow: 'hidden'
                        }}>
                          <div style={{
                            backgroundColor: progressPercent === 100 ? '#4caf50' : '#2196f3',
                            height: '100%',
                            width: `${progressPercent}%`,
                            transition: 'width 0.3s'
                          }} />
                        </div>
                      </div>
                    )}

                    {/* Meta Info */}
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      paddingTop: '15px',
                      borderTop: '1px solid #e0e0e0',
                      fontSize: '13px',
                      color: '#666'
                    }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <FaTag /> {lesson.category}
                      </span>
                      <span style={{
                        padding: '6px 12px',
                        backgroundColor: '#4caf50',
                        color: 'white',
                        borderRadius: '4px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '5px',
                        fontSize: '12px',
                        fontWeight: '600'
                      }}>
                        <FaPlay style={{ fontSize: '10px' }} /> Start
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Lessons;
