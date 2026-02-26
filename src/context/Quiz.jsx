import { createContext, useReducer } from "react";
import questions from "../data/questions_complete"

const stages = ["Start", "Category", "Playing", "End"]

const initialState = {
    gameStage: stages[0],
    questions,
    currentQuestion: 0,
    score: 0,
    hits: 0,
    answerSelected: false,
    help: false,
    optionToHide: null,
    quantityHelp: 1
}

const quizReducer = (state, action) => {
    switch (action.type) {
        case "NEW_GAME":
            return initialState


        case "CHANGE_STATE":
            return {
                ...state,
                gameStage: stages[1],
            }

        case "START_GAME":
            let quizQuestions = null

            state.questions.forEach((q) => {
                if (q.category === action.payload) {
                    quizQuestions = q.questions
                }
            })
            return {
                ...state,
                questions: quizQuestions,
                gameStage: stages[2]
            }

        case "REORDER_QUESTIONS":
            const reorderQuestions = state.questions.sort(() => {
                return Math.random() - 0.5
            })
            return {
                ...state,
                questions: reorderQuestions
            }

        case "CHANGE_QUESTION":
            const nextQuestion = state.currentQuestion + 1;
            let endGame = false

            if (!state.questions[nextQuestion]) {
                endGame = true
            }

            return {
                ...state,
                currentQuestion: nextQuestion,
                gameStage: endGame ? stages[3] : state.gameStage,
                answerSelected: false,
                help: false
            }

        case "CHECK_ANSWER":
            if (state.answerSelected) return state

            const answer = action.payload.answer
            const option = action.payload.option
            let currentAnswer = 0
            let currentAnswerHits = 0

            if (answer === option) {
                currentAnswerHits = 1
                if (state.questions[state.currentQuestion].difficulty === "low") {
                    currentAnswer = 1
                } else if (state.questions[state.currentQuestion].difficulty === "medium") {
                    currentAnswer = 2
                } else if (state.questions[state.currentQuestion].difficulty === "hard") {
                    currentAnswer = 3
                }
            }

            console.log(currentAnswer)

            return {
                ...state,
                score: state.score + currentAnswer,
                hits: state.hits + currentAnswerHits,
                answerSelected: option
            }

        case "SHOW_TIP":
            return {
                ...state,
                help: "tip",
                quantityHelp: state.quantityHelp + 1
            }

        case "REMOVE_OPTION":
            const questionWithOutOption = state.questions[state.currentQuestion]

            let repeat = true
            let optionToHide

            questionWithOutOption.options.forEach((op) => {
                if (op !== questionWithOutOption.answer && repeat) {
                    optionToHide = op
                    repeat = false
                }
            })

            return {
                ...state,
                optionToHide,
                help: true,
                quantityHelp: state.quantityHelp + 1
            }

        default:
            return state
    }
}

export const QuizContext = createContext()

export const QuizProvider = ({ children }) => {
    const value = useReducer(quizReducer, initialState)
    return <QuizContext.Provider value={value}>{children}</QuizContext.Provider>
}