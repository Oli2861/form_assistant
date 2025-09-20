import { create } from 'zustand'
import Question from '../model/form_models/Question'
import { createQuestionListSlice } from './QuestionListSlice'
import { createEditQuestionSlice } from './EditQuestionSlice'
import { createConversationSlice } from './ConversationSlice'
import Conversation from '../model/conversationModels/Conversation'

export interface QuestionState {
    questions: Array<Question>
    remove: (toBeRemoved: Question) => void
    update: (updatedQuestion: Question) => void

    editQuestion: Question | null
    updateEditQuestion: (newEditQuestion: Question | null) => void
    saveAndDismiss: (updatedCopy: Question) => void

    conversation: Conversation | null,
    updateConversation: (conversation: null | Conversation) => void
}

export const useQuestionStore = create<QuestionState>((set) => {
    const questionListSlice = createQuestionListSlice(set)
    const editQuestionSlice = createEditQuestionSlice(set)
    const conversationSlice = createConversationSlice(set)

    return {
        ...questionListSlice,
        ...editQuestionSlice,
        ...conversationSlice,
        saveAndDismiss: (updatedCopy: Question) => {
            questionListSlice.update(updatedCopy)
            editQuestionSlice.updateEditQuestion(null)
        }
    }
})
