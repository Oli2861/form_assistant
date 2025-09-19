import { create } from 'zustand'
import Question from './model/form_models/Question'
import BooleanQuestion from './model/form_models/BooleanQuestion'
import ChooserQuestion from './model/form_models/ChooserQuestion'
import MultipleChoiceQuestion from './model/form_models/MultipleChoiceQuestion'
import FreeTextQuestion from './model/form_models/FreeTextQuestion'

interface QuestionsState {
    questions: Array<Question>
    remove: (toBeRemoved: Question) => void
    update: (updatedQuestion: Question) => void
}

const defaultQuestions: Array<Question> = [
    new BooleanQuestion("2", "Is the sky grey?", false),
    new ChooserQuestion("1", "Is the sky blue?", "A", ["A", "B", "C"]),
    new MultipleChoiceQuestion("3", "Is the sky black?", [new BooleanQuestion("3.1", "Frage 1", false), new BooleanQuestion("3.2", "Frage 2", true), new BooleanQuestion("3.3", "Lorem impsum ......................", false)]),
    new FreeTextQuestion("4", "Is the sky purple?", "")
]

export const useQuestionsStore = create<QuestionsState>((set) => ({
    questions: defaultQuestions,
    remove: (toBeRemoved: Question) => set(
        (state) => ({
            questions: state
                .questions
                .filter((question => question.id !== toBeRemoved.id))
        })
    ),
    update: (updatedQuestion: Question) => set(
        (state) => ({
            questions: state
                .questions
                .map((question => question.id === updatedQuestion.id ? updatedQuestion : question))
        })
    )
}))

interface EditQuestionState {
    editQuestion: Question | null
    updateEditQuestion: (newEditQuestion: Question | null) => void
}

export const useEditQuestionStore = create<EditQuestionState>((set) => ({
    editQuestion: null,
    updateEditQuestion: (newEditQuestion: Question | null) => set(
        (state) => ({
            editQuestion: newEditQuestion
        })
    )
}))
