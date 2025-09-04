import React, { useState, useContext } from 'react';
import { QuizContext } from '/index.jsx';
import he from "he";

export default function Quiz() {
  const { quizData, selectedAnswers, handleAnswerClick, showResults, score, restartQuiz } = useContext(QuizContext);

  // Track which question is currently active
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  if (!quizData.questionDetails || quizData.questionDetails.length === 0) {
    return <p>No question right now!!</p>;
  }

  // Function to render all questions (used after completion)
  const renderAllQuestions = () => {
    return quizData.questionDetails.map((item, questionIndex) => {
      const selectedOption = selectedAnswers[questionIndex];
      return (
        <div className="item-container" key={questionIndex}>
          <p>{he.decode(item.question)}</p>
          {item.options.map((option, answerIndex) => (
            <button
              key={answerIndex}
              className={`option-btn ${
                option === item.correctAnswer
                  ? 'correct'
                  : selectedOption === option
                  ? 'incorrect'
                  : ''
              }`}
              disabled
            >
              {he.decode(option)}
            </button>
          ))}
        </div>
      );
    });
  };

  const handleNext = () => {
    if (currentQuestionIndex < quizData.questionDetails.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      // Last question → show results
      showResults();
    }
  };

  const currentQuestion = quizData.questionDetails[currentQuestionIndex];
  const selectedOption = selectedAnswers[currentQuestionIndex];

  console.log("Current Question Index:", currentQuestionIndex);
  console.log("Current Question:", currentQuestion);
  console.log("Selected Option:", selectedOption);

  return (
    <>
      {!quizData.isCompleted ? (
        // Show one question at a time
        <div className="item-container active">
          <p>{he.decode(currentQuestion.question)}</p>
          <div className='options-container'>
          {currentQuestion.options.map((option, answerIndex) => (
            <button
              key={answerIndex}
              className={`option-btn ${
                selectedOption === option ? 'selected' : ''
              }`}
              onClick={() => handleAnswerClick(currentQuestionIndex, option)}
            >
              {he.decode(option)}
            </button>
          ))}   
          </div>

          <div className="chk_btn-container">
            <button
              className="chk-btn"
              onClick={handleNext}
              disabled={!selectedOption} // Force user to choose before next
            >
              {currentQuestionIndex === quizData.questionDetails.length - 1
                ? 'Finish Quiz'
                : 'Next Question'}
            </button>
          </div>
        </div>
      ) : (
        // After quiz is completed → show all questions with answers
        <>
          {renderAllQuestions()}
          <div className="score-container">
            <p className="score-para">Your Score: {score}/{quizData.questionDetails.length}</p>
          </div>
          <div className="chk_btn-container">
            <button className="chk-btn" onClick={restartQuiz}>
              Play Again
            </button>
          </div>
        </>
      )}
    </>
  );
}
