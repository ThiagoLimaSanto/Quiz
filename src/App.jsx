import { useEffect } from 'react'
import { QuizContext } from './context/Quiz'

import { useContext } from 'react'

import GameOver from './Components/gameOver/GameOver'
import Questions from './Components/questions/Questions'
import Welcome from './Components/welcome/Welcome'
import PickCategory from './Components/category/PickCategory'

import './App.css'

function App() {
  const [quizState, dispatch] = useContext(QuizContext)
  // useEffect(() => {
  //   dispatch({ type: "REORDER_QUESTIONS" })
  // }, [])
  return (
    <div className="App">
      <h1>Quiz de Programação</h1>
      {quizState.gameStage === "Start" && <Welcome />}
      {quizState.gameStage === "Category" && <PickCategory />}
      {quizState.gameStage === "Playing" && <Questions />}
      {quizState.gameStage === "End" && <GameOver />}
    </div>
  )
}

export default App
