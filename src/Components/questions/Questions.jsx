import { useContext } from 'react'
import { QuizContext } from '../../context/Quiz'
import Option from '../option/Option'

import "./Questions.css"

const Questions = () => {
    const [quizState, dispatch] = useContext(QuizContext)

    const currentQuestion = quizState.questions[quizState.currentQuestion]

    const selectOption = (option) => {
        dispatch({
            type: "CHECK_ANSWER",
            payload: { answer: currentQuestion.answer, option }
        })
    }
    return (
        <div id='questions'>
            <p>Pergunta {quizState.currentQuestion + 1} de {quizState.questions.length}</p>
            <h2>{currentQuestion.question}</h2>
            <div id="options-container">
                {currentQuestion.options.map((op) => (
                    <Option option={op} key={op} answer={currentQuestion.answer} selectOption={() => selectOption(op)} hide={quizState.optionToHide === op ? "hide" : null} />
                ))}
            </div>
            {!quizState.answerSelected && !quizState.help && quizState.quantityHelp < 3 && (
                <>
                    {currentQuestion.tip &&
                        <button onClick={() => dispatch({ type: "SHOW_TIP" })}>Dica</button>}

                    <button onClick={() => dispatch({ type: "REMOVE_OPTION" })}>Excluir uma</button>
                </>
            )}
            {!quizState.answerSelected && quizState.help === "tip" && (
                <p>{currentQuestion.tip}</p>
            )}

            {!quizState.answerSelected && quizState.quantityHelp > 2 && (
                <p id='noHelp'>Ajudas esgotadas</p>
            )}
            {quizState.answerSelected && (<button onClick={() => dispatch({ type: "CHANGE_QUESTION" })}>Continuar</button>)}
        </div>
    )
}

export default Questions