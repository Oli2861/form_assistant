import { create } from 'zustand'
import Question from './model/form_models/Question'
import { createEditQuestionSlice } from './store/EditQuestionSlice'
import { createQuestionListSlice } from './store/QuestionListSlice'
import { fetchForm } from './network/form'
import { createConversation } from './network/conversation'
import { createConversationSlice } from './store/ConversationSlice'
import Conversation from './model/conversationModels/Conversation'
import { Message } from "../model/conversationModels/Message";

export interface QuestionState {
    loadForm: (conversation: Conversation) => void
    questions: Array<Question>
    remove: (toBeRemoved: Question) => void
    update: (updatedQuestion: Question) => void

    editQuestion: Question | null
    updateEditQuestion: (newEditQuestion: Question | null) => void
    saveAndDismiss: (updatedCopy: Question) => void

    conversation: Conversation | null
    createConv: () => void
    updateConversation: (conversation: null | Conversation) => void

    inputAllowed: boolean

    messageArr: Array<Message>
    addMessage: (message: Message) => void
    addUserMessage: (message: Message) => void
}

export const useQuestionStore = create<QuestionState>((set) => {
    const questionListSlice = createQuestionListSlice(set)
    const editQuestionSlice = createEditQuestionSlice(set)
    const conversationSlice = createConversationSlice(set)

    const createConv = async () => {
        const result = await createConversation()
        conversationSlice.updateConversation(result)
        loadForm(result)
    }

    const loadForm = async (conversation: Conversation) => {
        const result = await fetchForm(conversation.conversationId)
        questionListSlice.updateList(result.questions)
    }

    return {
        form: null,
        loadForm: loadForm,
        createConv,
        ...questionListSlice,
        ...editQuestionSlice,
        ...conversationSlice,
        saveAndDismiss: (updatedCopy: Question) => {
            questionListSlice.update(updatedCopy)
            editQuestionSlice.updateEditQuestion(null)
        },
    }
})
