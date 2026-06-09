import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';
import { authAPI } from '../utils/api';

const Navigation = ({ user, onLogout }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const isLoggedIn = !!user;

  const handleLogout = async () => {
    try {
      await authAPI.logout();
    } catch (error) {
      console.error('Error logging out:', error);
    }

    if (onLogout) {
      onLogout();
    }

    navigate('/');
  };

  return (
    <nav
      style={{
        backgroundColor: '#282A35',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        position: 'sticky',
        top: 0,
        zIndex: 50
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 20px'
        }}
      >
        {/* Header Row */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            height: '70px'
          }}
        >
          {/* Logo */}
          <Link
            to={isLoggedIn ? '/dashboard' : '/'}
            style={{
              fontSize: '24px',
              fontWeight: 'bold',
              color: 'white',
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}
          >
            📚 Learning Hub
          </Link>

          {/* Desktop Menu */}
          {isLoggedIn && (
            <div
              style={{
                display: 'flex',
                gap: '25px',
                alignItems: 'center'
              }}
            >
              <Link
                to="/dashboard"
                style={linkStyle}
              >
                Dashboard
              </Link>

              <Link
                to="/documents"
                style={linkStyle}
              >
                Documents
              </Link>

              <Link
                to="/lessons"
                style={linkStyle}
              >
                Lessons
              </Link>

              <Link
                to="/flashcards"
                style={linkStyle}
              >
                Flashcards
              </Link>

              <Link
                to="/quizzes"
                style={linkStyle}
              >
                Quizzes
              </Link>

              {user?.isAdmin && (
                <Link
                  to="/admin"
                  style={{
                    color: '#FFD700',
                    textDecoration: 'none',
                    fontWeight: '600',
                    backgroundColor: '#f44336',
                    padding: '8px 14px',
                    borderRadius: '4px'
                  }}
                >
                  🔒 Admin
                </Link>
              )}
            </div>
          )}

          {/* Right Side */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '15px'
            }}
          >
            {isLoggedIn ? (
              <>
                <span
                  style={{
                    color: 'white',
                    fontWeight: '500'
                  }}
                >
                  {user?.name}
                </span>

                <button
                  onClick={handleLogout}
                  style={{
                    backgroundColor: '#f44336',
                    color: 'white',
                    padding: '8px 16px',
                    borderRadius: '4px',
                    border: 'none',
                    cursor: 'pointer',
                    fontWeight: '600'
                  }}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => navigate('/login')}
                  style={{
                    color: 'white',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    fontWeight: '500'
                  }}
                >
                  Login
                </button>

                <button
                  onClick={() => navigate('/signup')}
                  style={{
                    backgroundColor: '#4caf50',
                    color: 'white',
                    padding: '8px 16px',
                    borderRadius: '4px',
                    border: 'none',
                    cursor: 'pointer',
                    fontWeight: '600'
                  }}
                >
                  Sign Up
                </button>
              </>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              style={{
                background: 'none',
                border: 'none',
                color: 'white',
                fontSize: '24px',
                cursor: 'pointer'
              }}
            >
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div
            style={{
              backgroundColor: '#3a3c45',
              paddingBottom: '15px'
            }}
          >
            {isLoggedIn && (
              <>
                <Link
                  to="/dashboard"
                  onClick={() => setMenuOpen(false)}
                  style={mobileLinkStyle}
                >
                  Dashboard
                </Link>

                <Link
                  to="/documents"
                  onClick={() => setMenuOpen(false)}
                  style={mobileLinkStyle}
                >
                  Documents
                </Link>

                <Link
                  to="/lessons"
                  onClick={() => setMenuOpen(false)}
                  style={mobileLinkStyle}
                >
                  Lessons
                </Link>

                <Link
                  to="/flashcards"
                  onClick={() => setMenuOpen(false)}
                  style={mobileLinkStyle}
                >
                  Flashcards
                </Link>

                <Link
                  to="/quizzes"
                  onClick={() => setMenuOpen(false)}
                  style={mobileLinkStyle}
                >
                  Quizzes
                </Link>

                {user?.isAdmin && (
                  <Link
                    to="/admin"
                    onClick={() => setMenuOpen(false)}
                    style={{
                      ...mobileLinkStyle,
                      color: '#FFD700',
                      backgroundColor: '#f44336',
                      fontWeight: '600'
                    }}
                  >
                    🔒 Admin
                  </Link>
                )}
              </>
            )}

            {!isLoggedIn && (
              <>
                <button
                  onClick={() => {
                    navigate('/login');
                    setMenuOpen(false);
                  }}
                  style={mobileButtonStyle}
                >
                  Login
                </button>

                <button
                  onClick={() => {
                    navigate('/signup');
                    setMenuOpen(false);
                  }}
                  style={mobileButtonStyle}
                >
                  Sign Up
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

const linkStyle = {
  color: 'white',
  textDecoration: 'none',
  fontWeight: '500'
};

const mobileLinkStyle = {
  display: 'block',
  padding: '12px 20px',
  color: 'white',
  textDecoration: 'none'
};

const mobileButtonStyle = {
  display: 'block',
  width: '100%',
  textAlign: 'left',
  padding: '12px 20px',
  color: 'white',
  background: 'none',
  border: 'none',
  cursor: 'pointer'
};

export default Navigation;