import React, { useState, useEffect } from 'react';
import { flashcardAPI } from '../utils/api';

export const Flashcards = () => {
  const [flashcards, setFlashcards] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedFlashcard, setSelectedFlashcard] = useState(null);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => {
    fetchFlashcards();
  }, []);

  const fetchFlashcards = async () => {
    try {
      setLoading(true);
      const response = await flashcardAPI.getFlashcards();
      setFlashcards(response.data);
    } catch (error) {
      console.error('Error fetching flashcards:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectSet = (flashcard) => {
    setSelectedFlashcard(flashcard);
    setCurrentCardIndex(0);
    setIsFlipped(false);
  };

  const handleNextCard = () => {
    if (currentCardIndex < selectedFlashcard.cards.length - 1) {
      setCurrentCardIndex(currentCardIndex + 1);
      setIsFlipped(false);
    }
  };

  const handlePreviousCard = () => {
    if (currentCardIndex > 0) {
      setCurrentCardIndex(currentCardIndex - 1);
      setIsFlipped(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-3xl font-bold">Flashcards</h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {selectedFlashcard ? (
          <FlashcardViewer
            flashcard={selectedFlashcard}
            currentCardIndex={currentCardIndex}
            isFlipped={isFlipped}
            onFlip={() => setIsFlipped(!isFlipped)}
            onNext={handleNextCard}
            onPrevious={handlePreviousCard}
            onBack={() => setSelectedFlashcard(null)}
          />
        ) : (
          <FlashcardGrid
            flashcards={flashcards}
            onSelect={handleSelectSet}
          />
        )}
      </main>
    </div>
  );
};

const FlashcardViewer = ({
  flashcard,
  currentCardIndex,
  isFlipped,
  onFlip,
  onNext,
  onPrevious,
  onBack
}) => {
  const card = flashcard.cards[currentCardIndex];
  const progress = ((currentCardIndex + 1) / flashcard.cards.length) * 100;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">{flashcard.setName}</h2>
        <button
          onClick={onBack}
          className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
        >
          Back
        </button>
      </div>

      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-blue-600 h-2 rounded-full"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="text-center text-gray-600">
        Card {currentCardIndex + 1} of {flashcard.cards.length}
      </p>

      <div
        className="h-64 bg-white rounded-lg shadow p-8 flex flex-col items-center justify-center cursor-pointer hover:shadow-lg transition transform hover:scale-105"
        onClick={onFlip}
      >
        <p className="text-gray-600 text-sm mb-4">
          {isFlipped ? 'Answer' : 'Question'}
        </p>
        <p className="text-2xl text-center font-semibold">
          {isFlipped ? card.back : card.front}
        </p>
        <p className="text-gray-400 text-xs mt-4">Click to flip</p>
      </div>

      <div className="flex justify-between">
        <button
          onClick={onPrevious}
          disabled={currentCardIndex === 0}
          className="bg-gray-600 text-white px-6 py-3 rounded disabled:bg-gray-400"
        >
          Previous
        </button>
        <button
          onClick={onNext}
          disabled={currentCardIndex === flashcard.cards.length - 1}
          className="bg-blue-600 text-white px-6 py-3 rounded disabled:bg-gray-400"
        >
          Next
        </button>
      </div>
    </div>
  );
};

const FlashcardGrid = ({ flashcards, onSelect }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {flashcards.map((flashcard) => (
      <div
        key={flashcard._id}
        onClick={() => onSelect(flashcard)}
        className="bg-white rounded-lg shadow p-6 cursor-pointer hover:shadow-lg transition"
      >
        <h3 className="text-lg font-semibold mb-2">{flashcard.setName}</h3>
        <p className="text-gray-600 mb-4">
          {flashcard.cards.length} cards
        </p>
        {flashcard.isFavorite && <span className="text-yellow-500">⭐</span>}
        <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
          Start Review
        </button>
      </div>
    ))}
  </div>
);
