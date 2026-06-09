import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { documentAPI, flashcardAPI, quizAPI, dashboardAPI, SERVER_URL } from '../utils/api';
import PDFViewer from '../components/PDFViewer';

export const DocumentDetail = () => {
  const { documentId } = useParams();
  const navigate = useNavigate();
  const [document, setDocument] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [generatingFlashcards, setGeneratingFlashcards] = useState(false);
  const [generatingQuiz, setGeneratingQuiz] = useState(false);
  const [summary, setSummary] = useState(null);
  const [concept, setConcept] = useState('');
  const [message, setMessage] = useState(null);
  const [showPDFViewer, setShowPDFViewer] = useState(false);

  useEffect(() => {
    fetchDocument();
  }, [documentId]);

  const fetchDocument = async () => {
    try {
      setLoading(true);
      const response = await documentAPI.getDocument(documentId);
      setDocument(response.data);
    } catch (error) {
      console.error('Error fetching document:', error);
      navigate('/documents');
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateSummary = async () => {
    try {
      const response = await dashboardAPI.generateSummary(documentId);
      setSummary(response.data.summary);
    } catch (error) {
      alert('Error generating summary');
    }
  };

  const handleGenerateFlashcards = async () => {
    try {
      setGeneratingFlashcards(true);
      setMessage(null);
      await flashcardAPI.generateFlashcards({
        documentId,
        setName: `${document.title} - Study Set`,
        count: 10
      });
      setMessage({ type: 'success', text: '✅ Flashcards generated successfully! Check your flashcards page.' });
    } catch (error) {
      const errorMsg = error.response?.data?.message || error.message || 'Error generating flashcards';
      setMessage({ type: 'error', text: `⚠️ ${errorMsg}` });
    } finally {
      setGeneratingFlashcards(false);
    }
  };

  const handleGenerateQuiz = async () => {
    try {
      setGeneratingQuiz(true);
      setMessage(null);
      await quizAPI.generateQuiz({
        documentId,
        title: `${document.title} - Quiz`,
        questionCount: 5
      });
      setMessage({ type: 'success', text: '✅ Quiz generated successfully! Check your quizzes page.' });
    } catch (error) {
      const errorMsg = error.response?.data?.message || error.message || 'Error generating quiz';
      setMessage({ type: 'error', text: `⚠️ ${errorMsg}` });
    } finally {
      setGeneratingQuiz(false);
    }
  };

  const handleExplainConcept = async () => {
    if (!concept) {
      alert('Please enter a concept');
      return;
    }
    try {
      const response = await dashboardAPI.explainConcept(documentId, { concept });
      alert(`Explanation: ${response.data.explanation}`);
    } catch (error) {
      alert('Error explaining concept');
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  if (!document) {
    return <div className="flex items-center justify-center h-screen">Document not found</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <button
            onClick={() => navigate('/documents')}
            className="text-blue-600 hover:text-blue-700 mb-2"
          >
            ← Back to Documents
          </button>
          <h1 className="text-3xl font-bold">{document.title}</h1>
          <p className="text-gray-600">{document.fileName}</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Message Alert */}
        {message && (
          <div className={`mb-6 p-4 rounded-lg ${
            message.type === 'success' 
              ? 'bg-green-50 border border-green-200 text-green-800' 
              : 'bg-red-50 border border-red-200 text-red-800'
          }`}>
            <div className="flex justify-between items-center">
              <span>{message.text}</span>
              <button 
                onClick={() => setMessage(null)}
                className="text-xl font-bold"
              >
                ×
              </button>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="mb-6 border-b border-gray-200">
          <div className="flex space-x-4">
            <TabButton
              label="Overview"
              isActive={activeTab === 'overview'}
              onClick={() => setActiveTab('overview')}
            />
            <TabButton
              label="AI Tools"
              isActive={activeTab === 'ai'}
              onClick={() => setActiveTab('ai')}
            />
            <TabButton
              label="Generate Content"
              isActive={activeTab === 'generate'}
              onClick={() => setActiveTab('generate')}
            />
          </div>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <OverviewTab document={document} onViewPDF={() => setShowPDFViewer(true)} />
        )}

        {/* AI Tools Tab */}
        {activeTab === 'ai' && (
          <AIToolsTab
            documentId={documentId}
            summary={summary}
            onGenerateSummary={handleGenerateSummary}
            concept={concept}
            setConcept={setConcept}
            onExplainConcept={handleExplainConcept}
          />
        )}

        {/* Generate Content Tab */}
        {activeTab === 'generate' && (
          <GenerateContentTab
            onGenerateFlashcards={handleGenerateFlashcards}
            onGenerateQuiz={handleGenerateQuiz}
            generatingFlashcards={generatingFlashcards}
            generatingQuiz={generatingQuiz}
          />
        )}
      </main>

      {/* PDF Viewer Modal */}
      {showPDFViewer && document?.filePath && (
        <PDFViewer
          filePath={`${SERVER_URL}${document.filePath}`}
          fileName={document.fileName}
          onClose={() => setShowPDFViewer(false)}
        />
      )}
    </div>
  );
};

const TabButton = ({ label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 font-medium border-b-2 transition ${
      isActive
        ? 'border-blue-600 text-blue-600'
        : 'border-transparent text-gray-600 hover:text-gray-900'
    }`}
  >
    {label}
  </button>
);

const OverviewTab = ({ document, onViewPDF }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold mb-4">Document Information</h3>
      <div className="space-y-3">
        <div>
          <p className="text-gray-600 text-sm">Title</p>
          <p className="font-medium">{document.title}</p>
        </div>
        <div>
          <p className="text-gray-600 text-sm">File Name</p>
          <p className="font-medium">{document.fileName}</p>
        </div>
        <div>
          <p className="text-gray-600 text-sm">File Size</p>
          <p className="font-medium">{(document.fileSize / 1024 / 1024).toFixed(2)} MB</p>
        </div>
        <div>
          <p className="text-gray-600 text-sm">Upload Date</p>
          <p className="font-medium">
            {new Date(document.uploadedAt).toLocaleDateString()}
          </p>
        </div>
      </div>
    </div>

    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
      <div className="space-y-2">
        <button 
          onClick={onViewPDF}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          📄 View PDF
        </button>
        <button className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition">
          💬 Chat with Document
        </button>
      </div>
    </div>
  </div>
);

const AIToolsTab = ({
  documentId,
  summary,
  onGenerateSummary,
  concept,
  setConcept,
  onExplainConcept
}) => (
  <div className="space-y-6">
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold mb-4">📝 Document Summary</h3>
      {summary ? (
        <div className="bg-blue-50 p-4 rounded">
          <p>{summary}</p>
        </div>
      ) : (
        <button
          onClick={onGenerateSummary}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Generate Summary
        </button>
      )}
    </div>

    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold mb-4">🎓 Explain Concept</h3>
      <div className="space-y-3">
        <input
          type="text"
          placeholder="Enter a concept to explain..."
          value={concept}
          onChange={(e) => setConcept(e.target.value)}
          className="w-full p-3 border rounded-lg"
        />
        <button
          onClick={onExplainConcept}
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
        >
          Get Explanation
        </button>
      </div>
    </div>
  </div>
);

const GenerateContentTab = ({
  onGenerateFlashcards,
  onGenerateQuiz,
  generatingFlashcards,
  generatingQuiz
}) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold mb-4">🎯 Generate Flashcards</h3>
      <p className="text-gray-600 mb-4">
        Create flashcards automatically from this document content for better retention.
      </p>
      <button
        onClick={onGenerateFlashcards}
        disabled={generatingFlashcards}
        className="w-full bg-purple-600 text-white py-2 rounded hover:bg-purple-700 disabled:bg-gray-400"
      >
        {generatingFlashcards ? 'Generating...' : 'Generate Flashcards'}
      </button>
    </div>

    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold mb-4">❓ Generate Quiz</h3>
      <p className="text-gray-600 mb-4">
        Auto-generate a multiple-choice quiz to test your knowledge of this document.
      </p>
      <button
        onClick={onGenerateQuiz}
        disabled={generatingQuiz}
        className="w-full bg-orange-600 text-white py-2 rounded hover:bg-orange-700 disabled:bg-gray-400"
      >
        {generatingQuiz ? 'Generating...' : 'Generate Quiz'}
      </button>
    </div>
  </div>
);
