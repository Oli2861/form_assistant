import Question from '../model/form_models/Question'
import { QuestionState } from './store'


export const createQuestionListSlice = (set: any) => ({
    questions: new Array(),
    updateList: (newArr: Array<Question>) => set(
        (state: QuestionState) => ({
            questions: newArr
        })
    ),
    remove: (toBeRemoved: Question) => set(
        (state: QuestionState) => ({
            questions: state
                .questions
                .filter((question => question.id !== toBeRemoved.id))
        })
    ),
    update: (updatedQuestion: Question) => set(
        (state: QuestionState) => ({
            questions: state
                .questions
                .map((question => question.id === updatedQuestion.id ? updatedQuestion : question))
        })
    )
})
