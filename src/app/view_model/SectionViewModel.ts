import react, { Dispatch, SetStateAction } from "react"
import BooleanQuestion from "../model/form/BooleanQuestion";
import ChooserQuestion from "../model/form/ChooserQuestion";
import FreeTextQuestion from "../model/form/FreeTextQuestion";
import MultipleChoiceQuestion from "../model/form/MultipleChoiceQuestion";
import Question from "../model/form/Question";

export default class SectionViewModel {
    private setQuestions: Dispatch<SetStateAction<Array<Question>>>
    public readonly questions: Array<Question>

    constructor() {
        const [questionState, setQuestionsState] = react.useState([
            new BooleanQuestion("2", "Is the sky grey?", 1, false),
            new ChooserQuestion("1", "Is the sky blue?", 2, "A", ["A", "B", "C"]),
            new MultipleChoiceQuestion("3", "Is the sky black?", 3, [new BooleanQuestion("3.1", "Frage 1", 1, false), new BooleanQuestion("3.2", "Frage 2", 2, true), new BooleanQuestion("3.3", "Lorem impsum ......................", 3, false)]),
            new FreeTextQuestion("4", "Is the sky purple?", 4, "")
        ])
        this.questions = questionState
        this.setQuestions = setQuestionsState.bind(this)

    }


    public removeQuestion(dismissedQuestion: Question) {
        this.setQuestions((currentState: Array<Question>) =>
            currentState.filter((question => question.id !== dismissedQuestion.id))
        )
    }

    public updateQuestion(updatedQuestion: Question) {
        this.setQuestions((currentState: Array<Question>) =>
            currentState.map((question => question.id === updatedQuestion.id ? updatedQuestion : question))
        )
    }
}

export function useSectionViewModel() {
    const [questionState, setQuestionsState] = react.useState([
        new BooleanQuestion("2", "Is the sky grey?", 1, false),
        new ChooserQuestion("1", "Is the sky blue?", 2, "A", ["A", "B", "C"]),
        new MultipleChoiceQuestion("3", "Is the sky black?", 3, [new BooleanQuestion("3.1", "Frage 1", 1, false), new BooleanQuestion("3.2", "Frage 2", 2, true), new BooleanQuestion("3.3", "Lorem impsum ......................", 3, false)]),
        new FreeTextQuestion("4", "Is the sky purple?", 3, "")
    ])

    const removeQuestion = (dismissedQuestion: Question) => {
        setQuestionsState((currentState: Array<Question>) => {
            return currentState.filter((q) => {
                !q.equals(dismissedQuestion)
            })
        })
    }

    const updateQuestion = (updatedQuestion: Question) => {
        setQuestionsState((currentState: Array<Question>) => {
            return currentState.map((question => question.id === updatedQuestion.id ? updatedQuestion : question))
        })
    }

    return { questionState, removeQuestion, updateQuestion }
}
