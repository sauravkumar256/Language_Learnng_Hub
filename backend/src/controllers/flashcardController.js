const Flashcard = require('../models/Flashcard');
const Document = require('../models/Document');
const { generateFlashcards } = require('../utils/aiService');

const generateFlashcardsFromDocument = async (req, res) => {
  try {
    const { documentId, setName, count = 10 } = req.body;

    // Verify document exists
    const document = await Document.findOne({ _id: documentId, userId: req.userId });
    if (!document) {
      return res.status(404).json({ message: 'Document not found' });
    }

    let cards = generateDefaultFlashcards();
    
    // Try to generate with AI if available
    if (process.env.GEMINI_API_KEY) {
      try {
        const content = document.summary || document.title || 'Generate flashcards from the document';
        const aiResponse = await generateFlashcards(content, count);
        const parsedCards = parseFlashcards(aiResponse);
        if (parsedCards.length > 0) {
          cards = parsedCards;
        }
      } catch (aiError) {
        console.warn('AI service unavailable, using default flashcards:', aiError.message);
        // Continue with default flashcards
      }
    }

    // Create flashcard set
    const flashcard = new Flashcard({
      userId: req.userId,
      documentId,
      setName: setName || `${document.title} - Flashcards`,
      cards
    });

    await flashcard.save();
    res.status(201).json({ 
      message: 'Flashcards generated successfully',
      flashcard 
    });
  } catch (error) {
    console.error('Flashcard generation error:', error);
    res.status(500).json({ message: 'Error creating flashcards: ' + error.message });
  }
};

const parseFlashcards = (text) => {
  const cards = [];
  const frontBackPairs = text.split(/(?:^|\n)Front:|Back:/);
  
  for (let i = 1; i < frontBackPairs.length; i += 2) {
    if (frontBackPairs[i] && frontBackPairs[i + 1]) {
      cards.push({
        front: frontBackPairs[i].trim(),
        back: frontBackPairs[i + 1].trim()
      });
    }
  }
  
  return cards.length > 0 ? cards : generateDefaultFlashcards();
};

const generateDefaultFlashcards = () => {
  return [
    { front: 'What is the main topic?', back: 'Please view the document for details' },
    { front: 'Key concepts', back: 'Review the document for key information' }
  ];
};

const getFlashcards = async (req, res) => {
  try {
    const flashcards = await Flashcard.find({ userId: req.userId })
      .populate('documentId')
      .sort({ createdAt: -1 });
    res.status(200).json(flashcards);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getFlashcard = async (req, res) => {
  try {
    const flashcard = await Flashcard.findById(req.params.id)
      .populate('documentId');
    
    if (!flashcard) {
      return res.status(404).json({ message: 'Flashcard not found' });
    }

    if (flashcard.userId.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    res.status(200).json(flashcard);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateFlashcard = async (req, res) => {
  try {
    const { setName, cards, isFavorite } = req.body;
    let flashcard = await Flashcard.findById(req.params.id);

    if (!flashcard) {
      return res.status(404).json({ message: 'Flashcard not found' });
    }

    if (flashcard.userId.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    if (setName) flashcard.setName = setName;
    if (cards) flashcard.cards = cards;
    if (isFavorite !== undefined) flashcard.isFavorite = isFavorite;
    flashcard.updatedAt = Date.now();

    await flashcard.save();
    res.status(200).json({ message: 'Flashcard updated', flashcard });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteFlashcard = async (req, res) => {
  try {
    const flashcard = await Flashcard.findById(req.params.id);

    if (!flashcard) {
      return res.status(404).json({ message: 'Flashcard not found' });
    }

    if (flashcard.userId.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await Flashcard.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Flashcard deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  generateFlashcardsFromDocument,
  getFlashcards,
  getFlashcard,
  updateFlashcard,
  deleteFlashcard
};
