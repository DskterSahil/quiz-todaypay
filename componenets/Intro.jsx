import React from 'react'
import {QuizContext} from '/index.jsx'

export default function Intro(){
    const {handleStartQuiz}= React.useContext(QuizContext)
    
    
    return(
        <div className="intro-container"> 
            <h1 className="intro-title">Quiz App</h1>
            <p className="intro-subtitle">TodayPay Assessment</p>
            <button className='intro-btn' onClick={handleStartQuiz}>Start Quiz</button>
        </div>
    )
}