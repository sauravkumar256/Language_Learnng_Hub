const Quiz = require('../models/Quiz');
const QuizResult = require('../models/QuizResult');
const Document = require('../models/Document');
const { generateQuiz } = require('../utils/aiService');

const generateQuizFromDocument = async (req, res) => {
  try {
    const { documentId, title, questionCount = 5 } = req.body;

    // Verify document exists
    const document = await Document.findOne({ _id: documentId, userId: req.userId });
    if (!document) {
      return res.status(404).json({ message: 'Document not found' });
    }

    let questions = generateDefaultQuestions();
    
    // Try to generate with AI if available
    if (process.env.GEMINI_API_KEY) {
      try {
        const content = document.summary || document.title || 'Generate quiz questions from the document';
        const aiResponse = await generateQuiz(content, questionCount);
        const parsedQuestions = parseQuestions(aiResponse);
        if (parsedQuestions.length > 0) {
          questions = parsedQuestions;
        }
      } catch (aiError) {
        console.warn('AI service unavailable, using default quiz:', aiError.message);
        // Continue with default questions
      }
    }

    // Create quiz
    const quiz = new Quiz({
      userId: req.userId,
      documentId,
      title: title || `${document.title} - Quiz`,
      questions,
      totalQuestions: questions.length
    });

    await quiz.save();
    res.status(201).json({ 
      message: 'Quiz generated successfully',
      quiz 
    });
  } catch (error) {
    console.error('Quiz generation error:', error);
    res.status(500).json({ message: 'Error creating quiz: ' + error.message });
  }
};

const parseQuestions = (text) => {
  const questions = [];
  const questionBlocks = text.split(/(?:^|\n)Question:/);

  for (let i = 1; i < questionBlocks.length; i++) {
    const block = questionBlocks[i];
    const lines = block.split('\n').filter(line => line.trim());
    
    if (lines.length >= 5) {
      const question = lines[0].trim();
      const options = [];
      let correctAnswer = '';
      let explanation = '';

      for (let j = 1; j < lines.length; j++) {
        const line = lines[j];
        if (line.match(/^[A-D]\)/)) {
          options.push(line.substring(3).trim());
        } else if (line.includes('Correct Answer:')) {
          correctAnswer = line.split(':')[1].trim();
        } else if (line.includes('Explanation:')) {
          explanation = line.split(':')[1].trim();
        }
      }

      if (question && options.length === 4) {
        questions.push({
          question,
          options,
          correctAnswer: correctAnswer || options[0],
          explanation
        });
      }
    }
  }

  return questions.length > 0 ? questions : generateDefaultQuestions();
};

const generateDefaultQuestions = () => {
  return [{
    question: 'What is the main topic of this document?',
    options: ['Topic 1', 'Topic 2', 'Topic 3', 'Topic 4'],
    correctAnswer: 'Topic 1',
    explanation: 'Review the document to find the correct answer'
  }];
};

const getQuizzes = async (req, res) => {
  try {
    const quizzes = await Quiz.find({ userId: req.userId })
      .populate('documentId')
      .sort({ createdAt: -1 });
    res.status(200).json(quizzes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    
    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' });
    }

    if (quiz.userId.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    res.status(200).json(quiz);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const submitQuiz = async (req, res) => {
  try {
    const { quizId, answers } = req.body;

    const quiz = await Quiz.findById(quizId);
    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' });
    }

    if (quiz.userId.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    // Calculate score
    let score = 0;
    const processedAnswers = answers.map((answer, index) => {
      const question = quiz.questions[index];
      const isCorrect = answer === question.correctAnswer;
      if (isCorrect) score++;

      return {
        questionIndex: index,
        selectedAnswer: answer,
        isCorrect,
        explanation: question.explanation
      };
    });

    const percentage = Math.round((score / quiz.questions.length) * 100);

    // Save result
    const result = new QuizResult({
      userId: req.userId,
      quizId,
      documentId: quiz.documentId,
      answers: processedAnswers,
      score,
      totalQuestions: quiz.questions.length,
      percentage
    });

    await result.save();

    res.status(201).json({
      message: 'Quiz submitted successfully',
      result: {
        score,
        totalQuestions: quiz.questions.length,
        percentage,
        answers: processedAnswers
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getQuizResults = async (req, res) => {
  try {
    const results = await QuizResult.find({ userId: req.userId })
      .populate('quizId')
      .populate('documentId')
      .sort({ completedAt: -1 });
    res.status(200).json(results);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getQuizResult = async (req, res) => {
  try {
    const result = await QuizResult.findById(req.params.id)
      .populate('quizId')
      .populate('documentId');
    
    if (!result) {
      return res.status(404).json({ message: 'Result not found' });
    }

    if (result.userId.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Generate multiple quizzes from a document
const generateMultipleQuizzesFromDocument = async (req, res) => {
  try {
    const { documentId, numberOfQuizzes = 3, questionsPerQuiz = 5 } = req.body;

    // Verify document exists
    const document = await Document.findOne({ _id: documentId, userId: req.userId });
    if (!document) {
      return res.status(404).json({ message: 'Document not found' });
    }

    const createdQuizzes = [];
    const content = document.summary || document.title || 'Generate quiz questions from the document';

    // Generate multiple quiz sets
    for (let i = 0; i < numberOfQuizzes; i++) {
      let questions = generateDefaultQuestions();
      
      // Try to generate with AI if available
      if (process.env.GEMINI_API_KEY) {
        try {
          const prompt = `Generate ${questionsPerQuiz} multiple-choice quiz questions (Set ${i + 1}). Make sure these questions are different from previous sets.
          Format each question as:
          Question: [question text]
          A) [option A]
          B) [option B]
          C) [option C]
          D) [option D]
          Correct Answer: [A/B/C/D]
          Explanation: [brief explanation]
          
          Content:\n${content}`;
          
          const { GoogleGenerativeAI } = require("@google/generative-ai");
          const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
          const model = genAI.getGenerativeModel({ model: "gemini-pro" });
          const result = await model.generateContent(prompt);
          const aiResponse = await result.response;
          const parsedQuestions = parseQuestions(aiResponse.text());
          if (parsedQuestions.length > 0) {
            questions = parsedQuestions;
          }
        } catch (aiError) {
          console.warn(`AI service unavailable for quiz set ${i + 1}:`, aiError.message);
          // Continue with default or generated questions
        }
      }

      // Create quiz
      const quiz = new Quiz({
        userId: req.userId,
        documentId,
        title: `${document.title} - Quiz Set ${i + 1}`,
        questions,
        totalQuestions: questions.length
      });

      await quiz.save();
      createdQuizzes.push(quiz);
    }

    res.status(201).json({
      message: `${createdQuizzes.length} quizzes generated successfully`,
      quizzes: createdQuizzes
    });
  } catch (error) {
    console.error('Multiple quiz generation error:', error);
    res.status(500).json({ message: 'Error creating quizzes: ' + error.message });
  }
};

module.exports = {
  generateQuizFromDocument,
  generateMultipleQuizzesFromDocument,
  getQuizzes,
  getQuiz,
  submitQuiz,
  getQuizResults,
  getQuizResult
};
