import Conversation from '../model/conversation/Conversation'
import Question from '../model/form/Question'
import { sendProposalResponse, updateQuestionOfForm } from '../network/form'
import { QuestionState } from '../store'


export const createQuestionListSlice = (set: any) => {
    const updateList = (newArr: Array<Question>) => set(
        (state: QuestionState) => ({
            questions: newArr.sort((a, b) => a.position - b.position)
        })
    )
    const updateQuestion = (updatedQuestion: Question) => set(
        (state: QuestionState) => {
            return {
                questions: state
                    .questions
                    .map((question => question.id === updatedQuestion.id ? updatedQuestion : question))
                    .sort((a, b) => a.position - b.position)
            }
        }
    )
    return {
        questions: new Array(),
        updateList,
        updateQuestion,
        remove: (toBeRemoved: Question) => set(
            (state: QuestionState) => ({
                questions: state
                    .questions
                    .filter((question => question.id !== toBeRemoved.id))
            })
        ),
        proposedStateResponse: async (conversation: Conversation, question: Question, accept: boolean) => {
            if (conversation.id === null)
                throw Error("No conversation id present")
            const response = await sendProposalResponse(conversation.id, question, accept)
            updateList(response.questions)
        },
        propagateQuestionUpdate: async (conversation: Conversation, question: Question) => {
            if (conversation.id === null)
                throw Error("No conversation id present")
            const response = await updateQuestionOfForm(conversation.id, question)
            updateList(response.questions)
        }
    }
}
