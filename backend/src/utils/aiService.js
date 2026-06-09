const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const generateSummary = async (content) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    const result = await model.generateContent(
      `Please provide a concise summary of the following content:\n\n${content}`
    );
    const response = await result.response;
    return response.text();
  } catch (error) {
    throw new Error(`Error generating summary: ${error.message}`);
  }
};

const generateFlashcards = async (content, count = 10) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    const prompt = `Generate exactly ${count} flashcards from the following content. 
    Format each flashcard as:
    Front: [question/concept]
    Back: [answer/explanation]
    
    Content:\n${content}`;
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    throw new Error(`Error generating flashcards: ${error.message}`);
  }
};

const generateQuiz = async (content, questionCount = 5) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    const prompt = `Generate exactly ${questionCount} multiple-choice quiz questions from the following content.
    Format each question as:
    Question: [question text]
    A) [option A]
    B) [option B]
    C) [option C]
    D) [option D]
    Correct Answer: [A/B/C/D]
    Explanation: [brief explanation]
    
    Content:\n${content}`;
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    throw new Error(`Error generating quiz: ${error.message}`);
  }
};

const explainConcept = async (concept, context) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    const result = await model.generateContent(
      `Explain the concept "${concept}" in detail. Context: ${context}`
    );
    const response = await result.response;
    return response.text();
  } catch (error) {
    throw new Error(`Error explaining concept: ${error.message}`);
  }
};

const chatWithDocument = async (question, context) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    const result = await model.generateContent(
      `Based on the following context, answer this question: ${question}\n\nContext: ${context}`
    );
    const response = await result.response;
    return response.text();
  } catch (error) {
    throw new Error(`Error in chat: ${error.message}`);
  }
};

module.exports = {
  generateSummary,
  generateFlashcards,
  generateQuiz,
  explainConcept,
  chatWithDocument
};
