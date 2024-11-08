import Question from "@/app/model/form_models/Question";

export default interface QuestionEditorProps {
    question: Question
    onComplete: (question: Question) => void
    onDismiss: () => void
    showQuestionTypeChooser: boolean
}
