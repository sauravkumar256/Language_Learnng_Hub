import React, { useState, useEffect } from 'react';
import { quizAPI, documentAPI } from '../utils/api';
import { FaSpinner, FaBook, FaCheckCircle, FaTimesCircle, FaChartBar } from 'react-icons/fa';

export const Quizzes = () => {
  const [quizzes, setQuizzes] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [quizState, setQuizState] = useState(null);
  const [results, setResults] = useState(null);
  const [selectedDocument, setSelectedDocument] = useState('all');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [quizzesRes, docsRes] = await Promise.all([
        quizAPI.getQuizzes(),
        documentAPI.getDocuments()
      ]);
      setQuizzes(quizzesRes.data || []);
      setDocuments(docsRes.data || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStartQuiz = async (quiz) => {
    const response = await quizAPI.getQuiz(quiz._id);
    setSelectedQuiz(response.data);
    setQuizState({
      currentQuestion: 0,
      answers: []
    });
    setResults(null);
  };

  const handleSelectAnswer = (answer) => {
    const newAnswers = [...quizState.answers];
    newAnswers[quizState.currentQuestion] = answer;
    setQuizState({ ...quizState, answers: newAnswers });
  };

  const handleSubmitQuiz = async () => {
    try {
      const response = await quizAPI.submitQuiz({
        quizId: selectedQuiz._id,
        answers: quizState.answers
      });
      setResults(response.data.result);
    } catch (error) {
      alert('Error submitting quiz');
    }
  };

  const handleNextQuestion = () => {
    if (quizState.currentQuestion < selectedQuiz.questions.length - 1) {
      setQuizState({ ...quizState, currentQuestion: quizState.currentQuestion + 1 });
    }
  };

  const filteredQuizzes = selectedDocument === 'all' 
    ? quizzes 
    : quizzes.filter(q => q.documentId === selectedDocument);

  if (results) {
    return <QuizResults results={results} onBack={() => { setSelectedQuiz(null); setResults(null); }} />;
  }

  if (selectedQuiz && quizState) {
    return (
      <QuizTaker
        quiz={selectedQuiz}
        quizState={quizState}
        onSelectAnswer={handleSelectAnswer}
        onSubmit={handleSubmitQuiz}
        onNextQuestion={handleNextQuestion}
        onBack={() => setSelectedQuiz(null)}
      />
    );
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      {/* Header */}
      <header style={{ backgroundColor: '#282A35', color: 'white', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
          <h1 style={{ fontSize: '32px', fontWeight: '700', margin: '0' }}>📝 Quizzes</h1>
          <p style={{ color: '#ccc', margin: '8px 0 0 0', fontSize: '14px' }}>
            Test your knowledge with auto-generated quizzes from your documents
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '30px 20px' }}>
        {/* Stats Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '30px' }}>
          <div style={{ backgroundColor: 'white', borderRadius: '8px', padding: '20px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', borderLeft: '4px solid #4caf50' }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#4caf50' }}>{filteredQuizzes.length}</div>
            <p style={{ color: '#666', fontSize: '14px', margin: '8px 0 0 0' }}>Available Quizzes</p>
          </div>
          <div style={{ backgroundColor: 'white', borderRadius: '8px', padding: '20px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', borderLeft: '4px solid #2196f3' }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#2196f3' }}>{documents.length}</div>
            <p style={{ color: '#666', fontSize: '14px', margin: '8px 0 0 0' }}>Documents</p>
          </div>
          <div style={{ backgroundColor: 'white', borderRadius: '8px', padding: '20px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', borderLeft: '4px solid #ff9800' }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#ff9800' }}>
              {filteredQuizzes.reduce((sum, q) => sum + (q.totalQuestions || 0), 0)}
            </div>
            <p style={{ color: '#666', fontSize: '14px', margin: '8px 0 0 0' }}>Total Questions</p>
          </div>
        </div>

        {/* Filter Section */}
        <div style={{ backgroundColor: 'white', borderRadius: '8px', padding: '20px', marginBottom: '30px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
          <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '15px', color: '#333' }}>Filter by Document</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            <button
              onClick={() => setSelectedDocument('all')}
              style={{
                padding: '10px 16px',
                borderRadius: '4px',
                border: 'none',
                backgroundColor: selectedDocument === 'all' ? '#4caf50' : '#e0e0e0',
                color: selectedDocument === 'all' ? 'white' : '#333',
                cursor: 'pointer',
                fontWeight: '500',
                transition: 'all 0.3s'
              }}
            >
              All Quizzes
            </button>
            {documents.map(doc => (
              <button
                key={doc._id}
                onClick={() => setSelectedDocument(doc._id)}
                style={{
                  padding: '10px 16px',
                  borderRadius: '4px',
                  border: 'none',
                  backgroundColor: selectedDocument === doc._id ? '#2196f3' : '#e0e0e0',
                  color: selectedDocument === doc._id ? 'white' : '#333',
                  cursor: 'pointer',
                  fontWeight: '500',
                  transition: 'all 0.3s'
                }}
              >
                {doc.title.substring(0, 20)}...
              </button>
            ))}
          </div>
        </div>

        {/* Quizzes Grid */}
        <div>
          <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '20px', color: '#333' }}>
            {selectedDocument === 'all' ? 'All Quizzes' : `Quizzes from Selected Document`}
          </h2>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '40px' }}>
              <FaSpinner style={{ fontSize: '32px', animation: 'spin 1s linear infinite', color: '#4caf50' }} />
            </div>
          ) : filteredQuizzes.length === 0 ? (
            <div style={{
              backgroundColor: 'white',
              borderRadius: '8px',
              padding: '40px',
              textAlign: 'center',
              color: '#999'
            }}>
              <FaBook style={{ fontSize: '48px', marginBottom: '15px', color: '#ddd' }} />
              <p>No quizzes available. Upload a document to auto-generate quizzes!</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
              {filteredQuizzes.map((quiz) => (
                <div key={quiz._id} style={{
                  backgroundColor: 'white',
                  borderRadius: '8px',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                  overflow: 'hidden',
                  transition: 'all 0.3s',
                  cursor: 'pointer'
                }} onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)'} onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)'}>
                  {/* Quiz Header */}
                  <div style={{ backgroundColor: '#282A35', color: 'white', padding: '20px', borderBottom: '3px solid #4caf50' }}>
                    <h3 style={{ fontSize: '18px', fontWeight: '600', margin: '0 0 8px 0' }}>{quiz.title}</h3>
                    <p style={{ fontSize: '12px', color: '#bbb', margin: '0' }}>
                      {documents.find(d => d._id === quiz.documentId)?.title || 'General Quiz'}
                    </p>
                  </div>

                  {/* Quiz Details */}
                  <div style={{ padding: '20px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '20px' }}>
                      <div style={{ textAlign: 'center', padding: '10px', backgroundColor: '#f5f5f5', borderRadius: '4px' }}>
                        <div style={{ fontSize: '20px', fontWeight: '700', color: '#2196f3' }}>{quiz.totalQuestions}</div>
                        <p style={{ fontSize: '12px', color: '#666', margin: '4px 0 0 0' }}>Questions</p>
                      </div>
                      <div style={{ textAlign: 'center', padding: '10px', backgroundColor: '#f5f5f5', borderRadius: '4px' }}>
                        <div style={{ fontSize: '20px', fontWeight: '700', color: '#ff9800' }}>~5 min</div>
                        <p style={{ fontSize: '12px', color: '#666', margin: '4px 0 0 0' }}>Est. Time</p>
                      </div>
                    </div>

                    {/* Description */}
                    <p style={{ color: '#555', fontSize: '13px', lineHeight: '1.6', margin: '15px 0', minHeight: '40px' }}>
                      {quiz.description || 'Test your understanding of the key concepts from the related document.'}
                    </p>

                    {/* Start Button */}
                    <button
                      onClick={() => handleStartQuiz(quiz)}
                      style={{
                        width: '100%',
                        padding: '12px',
                        backgroundColor: '#4caf50',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        fontSize: '14px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        transition: 'background-color 0.3s'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#45a049'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#4caf50'}
                    >
                      Start Quiz →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

const QuizTaker = ({ quiz, quizState, onSelectAnswer, onSubmit, onNextQuestion, onBack }) => {
  const currentQuestion = quiz.questions[quizState.currentQuestion];
  const progress = ((quizState.currentQuestion + 1) / quiz.questions.length) * 100;
  const isLastQuestion = quizState.currentQuestion === quiz.questions.length - 1;
  const isAnswered = quizState.answers[quizState.currentQuestion] !== undefined;

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5', padding: '20px' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <div>
            <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#333', margin: '0' }}>{quiz.title}</h1>
            <p style={{ color: '#666', margin: '8px 0 0 0', fontSize: '14px' }}>
              Question {quizState.currentQuestion + 1} of {quiz.questions.length}
            </p>
          </div>
          <button
            onClick={onBack}
            style={{
              backgroundColor: '#666',
              color: 'white',
              padding: '10px 20px',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: '500'
            }}
          >
            Exit
          </button>
        </div>

        {/* Progress Bar */}
        <div style={{ backgroundColor: '#e0e0e0', borderRadius: '4px', height: '8px', marginBottom: '30px', overflow: 'hidden' }}>
          <div
            style={{
              backgroundColor: '#4caf50',
              height: '100%',
              width: `${progress}%`,
              transition: 'width 0.3s'
            }}
          />
        </div>

        {/* Question Card */}
        <div style={{ backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', padding: '30px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#333', marginBottom: '30px', lineHeight: '1.6' }}>
            {currentQuestion.question}
          </h2>

          {/* Options */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '30px' }}>
            {currentQuestion.options.map((option, index) => {
              const isSelected = quizState.answers[quizState.currentQuestion] === option;
              return (
                <label
                  key={index}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '16px',
                    border: `2px solid ${isSelected ? '#4caf50' : '#e0e0e0'}`,
                    borderRadius: '6px',
                    cursor: 'pointer',
                    backgroundColor: isSelected ? '#f1f8f4' : 'white',
                    transition: 'all 0.3s',
                    fontSize: '15px',
                    color: '#333'
                  }}
                  onMouseEnter={(e) => {
                    if (!isSelected) e.currentTarget.style.borderColor = '#ddd';
                    e.currentTarget.style.backgroundColor = isSelected ? '#f1f8f4' : '#fafafa';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = isSelected ? '#4caf50' : '#e0e0e0';
                    e.currentTarget.style.backgroundColor = isSelected ? '#f1f8f4' : 'white';
                  }}
                >
                  <input
                    type="radio"
                    name="answer"
                    checked={isSelected}
                    onChange={() => onSelectAnswer(option)}
                    style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                  />
                  <span style={{ marginLeft: '12px' }}>{option}</span>
                </label>
              );
            })}
          </div>

          {/* Navigation Buttons */}
          <div style={{ display: 'flex', gap: '15px', justifyContent: 'space-between' }}>
            <button
              disabled={quizState.currentQuestion === 0}
              onClick={() => {
                if (quizState.currentQuestion > 0) {
                  onSelectAnswer(quizState.answers[quizState.currentQuestion - 1]);
                }
              }}
              style={{
                padding: '12px 24px',
                backgroundColor: quizState.currentQuestion === 0 ? '#ccc' : '#666',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: quizState.currentQuestion === 0 ? 'not-allowed' : 'pointer',
                fontWeight: '600',
                opacity: quizState.currentQuestion === 0 ? 0.6 : 1
              }}
            >
              ← Previous
            </button>

            {isLastQuestion ? (
              <button
                onClick={onSubmit}
                disabled={!isAnswered}
                style={{
                  padding: '12px 24px',
                  backgroundColor: isAnswered ? '#4caf50' : '#ccc',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: isAnswered ? 'pointer' : 'not-allowed',
                  fontWeight: '600'
                }}
              >
                Submit Quiz ✓
              </button>
            ) : (
              <button
                onClick={onNextQuestion}
                disabled={!isAnswered}
                style={{
                  padding: '12px 24px',
                  backgroundColor: isAnswered ? '#2196f3' : '#ccc',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: isAnswered ? 'pointer' : 'not-allowed',
                  fontWeight: '600'
                }}
              >
                Next →
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const QuizResults = ({ results, onBack }) => {
  const isPass = results.percentage >= 70;

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5', padding: '20px' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#333', margin: '0' }}>Quiz Results</h1>
          <button
            onClick={onBack}
            style={{
              backgroundColor: '#666',
              color: 'white',
              padding: '10px 20px',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: '500'
            }}
          >
            Back
          </button>
        </div>

        {/* Score Card */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '8px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          padding: '40px',
          textAlign: 'center',
          marginBottom: '30px',
          borderTop: `4px solid ${isPass ? '#4caf50' : '#f44336'}`
        }}>
          <div style={{ fontSize: '64px', fontWeight: '700', color: isPass ? '#4caf50' : '#f44336', marginBottom: '15px' }}>
            {results.percentage}%
          </div>
          <h2 style={{ fontSize: '28px', fontWeight: '600', color: '#333', margin: '0 0 10px 0' }}>
            {isPass ? '🎉 Great Job!' : '📚 Keep Learning'}
          </h2>
          <p style={{ color: '#666', fontSize: '18px', margin: '0' }}>
            You scored <strong>{results.score}/{results.totalQuestions}</strong> points
          </p>
        </div>

        {/* Detailed Answers */}
        <div style={{ backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
          <div style={{ backgroundColor: '#282A35', color: 'white', padding: '20px', fontSize: '18px', fontWeight: '600' }}>
            Question Review
          </div>
          <div style={{ maxHeight: '500px', overflowY: 'auto' }}>
            {results.answers.map((answer, index) => (
              <div
                key={index}
                style={{
                  padding: '20px',
                  borderBottom: '1px solid #e0e0e0',
                  borderLeft: `4px solid ${answer.isCorrect ? '#4caf50' : '#f44336'}`
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '15px' }}>
                  <div style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    backgroundColor: answer.isCorrect ? '#4caf50' : '#f44336',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: '700',
                    fontSize: '14px',
                    flexShrink: 0,
                    marginTop: '2px'
                  }}>
                    {answer.isCorrect ? '✓' : '✗'}
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: '600', color: '#333', marginBottom: '8px' }}>
                      Question {index + 1}
                    </p>
                    <p style={{ color: '#666', marginBottom: '12px', fontSize: '14px', lineHeight: '1.5' }}>
                      Your answer: <strong>{answer.selectedAnswer || 'Not answered'}</strong>
                    </p>
                    {!answer.isCorrect && (
                      <p style={{ color: '#4caf50', fontSize: '14px', marginBottom: '0' }}>
                        Correct answer: <strong>{answer.correctAnswer}</strong>
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
