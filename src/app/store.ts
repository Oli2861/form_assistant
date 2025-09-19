import { create } from 'zustand'
import Question from './model/form_models/Question'
import { createEditQuestionSlice } from './store/EditQuestionSlice'
import { createQuestionListSlice } from './store/QuestionListSlice'

export interface QuestionState {
    questions: Array<Question>
    remove: (toBeRemoved: Question) => void
    update: (updatedQuestion: Question) => void
    editQuestion: Question | null
    updateEditQuestion: (newEditQuestion: Question | null) => void
    saveAndDismiss: (updatedCopy: Question) => void
}

export const useQuestionStore = create<QuestionState>((set) => {
    const questionListSlice = createQuestionListSlice(set)
    const editQuestionSlice = createEditQuestionSlice(set)

    return {
        ...questionListSlice,
        ...editQuestionSlice,
        saveAndDismiss: (updatedCopy: Question) => {
            questionListSlice.update(updatedCopy)
            editQuestionSlice.updateEditQuestion(null)
        }
    }
})
