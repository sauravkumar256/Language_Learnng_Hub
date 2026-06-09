import React, { useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/esm/Page/AnnotationLayer.css';
import 'react-pdf/dist/esm/Page/TextLayer.css';

// Set up the worker for PDF.js
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

export const PDFViewer = ({ filePath, fileName, onClose }) => {
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
    setIsLoading(false);
  };

  const onDocumentLoadError = (err) => {
    setError(err);
    setIsLoading(false);
  };

  const goToPrevPage = () => {
    if (pageNumber > 1) {
      setPageNumber(pageNumber - 1);
    }
  };

  const goToNextPage = () => {
    if (pageNumber < numPages) {
      setPageNumber(pageNumber + 1);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-screen flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b border-gray-200">
          <h2 className="text-xl font-bold truncate">{fileName}</h2>
          <button
            onClick={onClose}
            className="text-gray-600 hover:text-gray-900 text-2xl font-bold"
          >
            ×
          </button>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex items-center justify-center p-8">
            <p className="text-gray-600">Loading PDF...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="flex items-center justify-center p-8 bg-red-50">
            <div className="text-center">
              <p className="text-red-600 font-semibold">Error loading PDF</p>
              <p className="text-red-500 text-sm mt-1">{error.message}</p>
            </div>
          </div>
        )}

        {/* PDF Content */}
        {!error && (
          <>
            <div className="flex-1 overflow-auto bg-gray-100 flex justify-center items-start p-4">
              <Document
                file={filePath}
                onLoadSuccess={onDocumentLoadSuccess}
                onLoadError={onDocumentLoadError}
                loading={<div className="text-gray-600">Loading...</div>}
              >
                <Page pageNumber={pageNumber} scale={1.5} />
              </Document>
            </div>

            {/* Navigation */}
            {numPages && (
              <div className="flex justify-between items-center p-4 border-t border-gray-200 bg-gray-50">
                <button
                  onClick={goToPrevPage}
                  disabled={pageNumber === 1}
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:bg-gray-400 transition"
                >
                  ← Previous
                </button>

                <div className="text-center">
                  <p className="text-gray-700 font-semibold">
                    Page {pageNumber} of {numPages}
                  </p>
                  <input
                    type="number"
                    min="1"
                    max={numPages}
                    value={pageNumber}
                    onChange={(e) => {
                      const page = parseInt(e.target.value) || 1;
                      if (page >= 1 && page <= numPages) {
                        setPageNumber(page);
                      }
                    }}
                    className="mt-2 w-16 px-2 py-1 border border-gray-300 rounded text-center"
                  />
                </div>

                <button
                  onClick={goToNextPage}
                  disabled={pageNumber === numPages}
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:bg-gray-400 transition"
                >
                  Next →
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default PDFViewer;
