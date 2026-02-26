import { useContext } from "react"
import { QuizContext } from "../../context/Quiz"

import Quiz from "../../img/quiz.svg"

import "./welcome.css"

const Welcome = () => {
  const [quizState, dispatch] = useContext(QuizContext)
  return (
    <div id="welcome">
      <h2>Seja ben-vindo</h2>
      <p>Clique no botão abaixo para começar:</p>
      <button onClick={() => dispatch({type: "CHANGE_STATE"})}>Iniciar</button>
      <img src={Quiz} alt="Início do Quiz" />
    </div>
  )
}

export default Welcome
