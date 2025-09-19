import BooleanQuestion from '../model/form_models/BooleanQuestion'
import ChooserQuestion from '../model/form_models/ChooserQuestion'
import MultipleChoiceQuestion from '../model/form_models/MultipleChoiceQuestion'
import FreeTextQuestion from '../model/form_models/FreeTextQuestion'
import Question from '../model/form_models/Question'
import { QuestionState } from './store'

const defaultQuestions: Array<Question> = [
    new BooleanQuestion("2", "Is the sky grey?", false),
    new ChooserQuestion("1", "Is the sky blue?", "A", ["A", "B", "C"]),
    new MultipleChoiceQuestion("3", "Is the sky black?", [new BooleanQuestion("3.1", "Frage 1", false), new BooleanQuestion("3.2", "Frage 2", true), new BooleanQuestion("3.3", "Lorem impsum ......................", false)]),
    new FreeTextQuestion("4", "Is the sky purple?", "")
]

export const createQuestionListSlice = (set: any) => ({
    questions: defaultQuestions,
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
