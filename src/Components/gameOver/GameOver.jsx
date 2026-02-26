import { useContext } from "react"

import { QuizContext } from "../../context/Quiz"

import WellDone from "../../img/welldone.svg"

import "./GameOver.css"

const GameOver = () => {
    const [quizState, dispatch] = useContext(QuizContext)
    return (
        <div id="game-over">
            <h2>FIm de jogo!</h2>
            <p>Pontuação: {quizState.score}</p>
            <p>Você acertou {quizState.hits} de {quizState.questions.length} perguntas</p>
            <img src={WellDone} alt="FIm do quiz" />
            <button onClick={() => dispatch({type: "NEW_GAME"})}>Reiniciar</button>
        </div>
    )
}

export default GameOver