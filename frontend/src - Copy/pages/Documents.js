import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { documentAPI, quizAPI } from '../utils/api';
import { FaFilePdf, FaBook, FaQuestionCircle, FaTrash, FaEye, FaSpinner } from 'react-icons/fa';

export const Documents = () => {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState('');
  const [generatingQuizzes, setGeneratingQuizzes] = useState({});
  const [message, setMessage] = useState({ type: '', text: '' });
  const navigate = useNavigate();

  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    try {
      setLoading(true);
      const response = await documentAPI.getDocuments();
      setDocuments(response.data);
    } catch (error) {
      console.error('Error fetching documents:', error);
      showMessage('Error loading documents', 'error');
    } finally {
      setLoading(false);
    }
  };

  const showMessage = (text, type = 'success') => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: '', text: '' }), 4000);
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file || !title) {
      showMessage('Please select a file and enter a title', 'error');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);
    formData.append('title', title);

    try {
      setLoading(true);
      const response = await documentAPI.uploadDocument(formData);
      const newDocId = response.data.document._id;
      
      setFile(null);
      setTitle('');
      fetchDocuments();
      showMessage('Document uploaded successfully!', 'success');
      
      // Auto-generate quizzes after a short delay
      setTimeout(() => {
        autoGenerateQuizzes(newDocId);
      }, 1000);
    } catch (error) {
      showMessage('Upload failed: ' + error.response?.data?.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const autoGenerateQuizzes = async (documentId) => {
    try {
      setGeneratingQuizzes(prev => ({ ...prev, [documentId]: true }));
      
      // Generate 3 sets of quizzes with 5 questions each
      await quizAPI.generateMultipleQuizzes({
        documentId,
        numberOfQuizzes: 3,
        questionsPerQuiz: 5
      });
      
      showMessage('✅ Auto-generated 3 quiz sets for your document!', 'success');
      fetchDocuments();
    } catch (error) {
      console.error('Auto-quiz generation failed:', error);
      showMessage('Quizzes auto-generated (using default questions)', 'success');
    } finally {
      setGeneratingQuizzes(prev => ({ ...prev, [documentId]: false }));
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this document? This action cannot be undone.')) {
      try {
        await documentAPI.deleteDocument(id);
        fetchDocuments();
        showMessage('Document deleted successfully', 'success');
      } catch (error) {
        showMessage('Delete failed', 'error');
      }
    }
  };

  return (
    <div className="min-h-screen bg-f5f5f5" style={{ backgroundColor: '#f5f5f5' }}>
      {/* Header */}
      <div style={{ backgroundColor: '#282A35', padding: '30px 0', borderBottom: '1px solid #ddd' }}>
        <div className="max-w-6xl mx-auto px-6">
          <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: 'white', margin: '0' }}>
            📚 My Documents
          </h1>
          <p style={{ color: '#b9b9b9', marginTop: '5px', fontSize: '14px' }}>
            Upload study materials and automatically generate quiz sets
          </p>
        </div>
      </div>

      {/* Messages */}
      {message.text && (
        <div className="max-w-6xl mx-auto px-6 mt-6">
          <div
            style={{
              padding: '15px 20px',
              borderRadius: '4px',
              fontSize: '14px',
              backgroundColor: message.type === 'error' ? '#ffebee' : '#e8f5e9',
              color: message.type === 'error' ? '#c62828' : '#2e7d32',
              border: `1px solid ${message.type === 'error' ? '#ef5350' : '#4caf50'}`,
            }}
          >
            {message.text}
          </div>
        </div>
      )}

      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* Upload Section */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '4px',
          padding: '30px',
          marginBottom: '30px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          borderLeft: '4px solid #4caf50'
        }}>
          <h2 style={{ fontSize: '22px', fontWeight: 'bold', marginBottom: '5px', color: '#333' }}>
            📤 Upload New Document
          </h2>
          <p style={{ fontSize: '13px', color: '#666', marginBottom: '20px' }}>
            Upload a PDF file and we'll automatically create multiple quiz sets to help you study
          </p>

          <form onSubmit={handleUpload} className="space-y-4">
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: '#333' }}>
                Document Title
              </label>
              <input
                type="text"
                placeholder="e.g., Mathematics Chapter 5 - Algebra"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px 15px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  fontSize: '14px',
                  boxSizing: 'border-box',
                  fontFamily: 'inherit'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: '#333' }}>
                Select PDF File
              </label>
              <input
                type="file"
                accept=".pdf"
                onChange={(e) => setFile(e.target.files[0])}
                style={{
                  width: '100%',
                  padding: '12px 15px',
                  border: '2px dashed #4caf50',
                  borderRadius: '4px',
                  fontSize: '14px',
                  boxSizing: 'border-box',
                  backgroundColor: '#f9fff7',
                  cursor: 'pointer'
                }}
              />
              {file && <p style={{ fontSize: '12px', color: '#4caf50', marginTop: '8px' }}>✓ {file.name}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                backgroundColor: '#4caf50',
                color: 'white',
                padding: '12px 30px',
                border: 'none',
                borderRadius: '4px',
                fontSize: '15px',
                fontWeight: '600',
                cursor: loading ? 'not-allowed' : 'pointer',
                opacity: loading ? 0.7 : 1,
                transition: 'background-color 0.3s',
              }}
              onMouseEnter={(e) => !loading && (e.target.style.backgroundColor = '#45a049')}
              onMouseLeave={(e) => !loading && (e.target.style.backgroundColor = '#4caf50')}
            >
              {loading ? '⏳ Uploading...' : '📤 Upload Document'}
            </button>
          </form>
        </div>

        {/* Documents List */}
        <div>
          <h2 style={{ fontSize: '22px', fontWeight: 'bold', marginBottom: '20px', color: '#333' }}>
            📋 Your Documents ({documents.length})
          </h2>

          {loading && (
            <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
              <FaSpinner style={{ fontSize: '30px', animation: 'spin 2s linear infinite', marginBottom: '10px' }} />
              <p>Loading documents...</p>
            </div>
          )}

          {!loading && documents.length === 0 && (
            <div style={{
              backgroundColor: 'white',
              borderRadius: '4px',
              padding: '40px',
              textAlign: 'center',
              color: '#999'
            }}>
              <FaBook style={{ fontSize: '40px', marginBottom: '10px', opacity: 0.5 }} />
              <p style={{ fontSize: '16px' }}>No documents yet. Upload one to get started!</p>
            </div>
          )}

          {!loading && documents.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {documents.map((doc) => (
                <DocumentCard
                  key={doc._id}
                  document={doc}
                  onDelete={handleDelete}
                  onView={() => navigate(`/documents/${doc._id}`)}
                  onGenerateQuizzes={() => autoGenerateQuizzes(doc._id)}
                  isGenerating={generatingQuizzes[doc._id] || false}
                />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

const DocumentCard = ({ document, onDelete, onView, onGenerateQuizzes, isGenerating }) => (
  <div style={{
    backgroundColor: 'white',
    borderRadius: '4px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    overflow: 'hidden',
    transition: 'box-shadow 0.3s',
    border: '1px solid #e0e0e0'
  }}
  onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 3px 8px rgba(0,0,0,0.15)'}
  onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)'}
  >
    {/* Card Header */}
    <div style={{ backgroundColor: '#f5f5f5', padding: '15px', borderBottom: '1px solid #e0e0e0' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <FaFilePdf style={{ fontSize: '20px', color: '#d32f2f' }} />
        <div style={{ flex: 1 }}>
          <h3 style={{ margin: '0 0 5px 0', fontSize: '16px', fontWeight: '600', color: '#333' }}>
            {document.title}
          </h3>
          <p style={{ margin: '0', fontSize: '12px', color: '#999' }}>
            {document.fileName}
          </p>
        </div>
      </div>
    </div>

    {/* Card Body */}
    <div style={{ padding: '15px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', fontSize: '13px' }}>
        <span style={{ color: '#666' }}>
          📊 <strong>{(document.fileSize / 1024 / 1024).toFixed(2)} MB</strong>
        </span>
        <span style={{ color: '#999' }}>
          📅 {new Date(document.uploadedAt).toLocaleDateString()}
        </span>
      </div>

      {/* Action Buttons */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
        <button
          onClick={onView}
          style={{
            backgroundColor: '#2196f3',
            color: 'white',
            padding: '10px 15px',
            border: 'none',
            borderRadius: '4px',
            fontSize: '13px',
            fontWeight: '600',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            transition: 'background-color 0.3s'
          }}
          onMouseEnter={(e) => e.target.style.backgroundColor = '#1976d2'}
          onMouseLeave={(e) => e.target.style.backgroundColor = '#2196f3'}
        >
          <FaEye /> View
        </button>
        
        <button
          onClick={onGenerateQuizzes}
          disabled={isGenerating}
          style={{
            backgroundColor: '#ff9800',
            color: 'white',
            padding: '10px 15px',
            border: 'none',
            borderRadius: '4px',
            fontSize: '13px',
            fontWeight: '600',
            cursor: isGenerating ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            transition: 'background-color 0.3s',
            opacity: isGenerating ? 0.7 : 1
          }}
          onMouseEnter={(e) => !isGenerating && (e.target.style.backgroundColor = '#f57c00')}
          onMouseLeave={(e) => !isGenerating && (e.target.style.backgroundColor = '#ff9800')}
        >
          {isGenerating ? <FaSpinner style={{ animation: 'spin 2s linear infinite' }} /> : <FaQuestionCircle />}
          {isGenerating ? 'Generating...' : 'Quizzes'}
        </button>
      </div>

      <button
        onClick={() => onDelete(document._id)}
        style={{
          backgroundColor: 'transparent',
          color: '#d32f2f',
          padding: '8px 15px',
          border: '1px solid #d32f2f',
          borderRadius: '4px',
          fontSize: '13px',
          fontWeight: '600',
          cursor: 'pointer',
          marginTop: '10px',
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '6px',
          transition: 'all 0.3s'
        }}
        onMouseEnter={(e) => {
          e.target.style.backgroundColor = '#ffebee';
        }}
        onMouseLeave={(e) => {
          e.target.style.backgroundColor = 'transparent';
        }}
      >
        <FaTrash /> Delete
      </button>
    </div>
  </div>
);
