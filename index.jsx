import React from 'react';
import ReactDOM from 'react-dom/client';
import Intro from './componenets/Intro'
import Quiz from './componenets/Quiz'


const QuizContext = React.createContext()

function App() {
  // Initial state for quiz data
  let quizStats = {
    questionDetails : '',
    showAnswer: false,
    isCompleted: false
  } 
  
  const [quizStarted, setQuizStart] = React.useState(false)
  const [quizData, setQuizData] = React.useState(quizStats)
  const [selectedAnswers, setSelectedAnswers] = React.useState({})
  const [score, setScore] = React.useState(0)
  
  function shuffleArray(array) {
      for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
      }
      return array;
    }

  // Fetch quiz data when quiz starts and added retry logic
React.useEffect(() => {
  async function fetchQuizData(retries = 3, delay = 2000) {
    try {
      const res = await fetch(
        "https://opentdb.com/api.php?amount=5&category=12&difficulty=easy&type=multiple"
      );
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);

      const data = await res.json();

      // 🔑 Retry if API returned no results
      if (!data.results || data.results.length === 0) {
        throw new Error("No questions returned from API");
      }

      setQuizData((prevData) => ({
        ...prevData,
        questionDetails: data.results.map((obj) => {
          const answerArray = [obj.correct_answer, ...obj.incorrect_answers];
          return {
            question: obj.question,
            options: shuffleArray(answerArray),
            correctAnswer: obj.correct_answer,
            userAnswer: undefined,
          };
        }),
      }));
    } catch (error) {
      console.error(`Fetch failed (retries left: ${retries}):`, error);

      if (retries > 0) {
        setTimeout(() => {
          fetchQuizData(retries - 1, delay); // retry after delay
        }, delay);
      } else {
        console.error("All retries failed. Could not fetch quiz data.");
        // 🔑 Optional: set error flag in state so UI can show a message
        setQuizData((prevData) => ({
          ...prevData,
          questionDetails: [],
          
        }));
      }
    }
  }

  fetchQuizData();
}, [quizStarted]);



  function handleAnswerClick(questionIdx, optionSelected){
    
      setSelectedAnswers(prevState => (
        {
          ...prevState,
          [questionIdx]: optionSelected
        }
      ))
  }
  //show results and calculate score
  function showResults() {
        let correctCount = 0;
        quizData.questionDetails.forEach((question, idx) => {
            if (selectedAnswers[idx] === question.correctAnswer) {
                correctCount++
            }
        });

        setScore(correctCount)

        setQuizData((prevState) => ({
            ...prevState,
            showAnswer: true,
            isCompleted: true,
        }))
    }
    
    console.log(quizData.showAnswer)
  
  function handleStartQuiz(){
    setQuizStart(prevState=> !prevState)

  }

  //restart quiz
    function restartQuiz() {
        setQuizStart(false)
        setQuizData(quizStats)
        setSelectedAnswers({})
        setScore(0)
    }
  return (
    <QuizContext.Provider value={
       {
        handleStartQuiz,
         quizData,
         handleAnswerClick,
         selectedAnswers,
         showResults,
         restartQuiz,
         score
         
         
          }
           }>
      {quizStarted ? <Quiz/> : <Intro/>}
    </QuizContext.Provider>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />); 

export {QuizContext}