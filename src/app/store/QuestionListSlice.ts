import Question from '../model/form/Question'
import { sendProposalResponse } from '../network/form'
import { QuestionState } from './store'


export const createQuestionListSlice = (set: any) => {
    const updateList = (newArr: Array<Question>) => set(
        (state: QuestionState) => ({
            questions: newArr
        })
    )
    return {
        questions: new Array(),
        updateList,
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
        ),
        proposedStateResponse: async (question: Question, accept: boolean) => {
            const response = await sendProposalResponse(question, accept)
            updateList(response.questions)
        }
    }
}
