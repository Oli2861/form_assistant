import Question from "../model/form/Question";
import { QuestionState } from './store'

export const createEditQuestionSlice = (set: any) => ({
    editQuestion: null,
    updateEditQuestion: (newEditQuestion: Question | null) => set(
        (state: QuestionState) => ({
            editQuestion: newEditQuestion
        })
    ),
})

