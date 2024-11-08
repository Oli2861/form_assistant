import Question from "@/app/model/form_models/Question";

export default interface QuestionEditorProps {
    question: Question
    onComplete: (question: Question) => void
    onQuestionUpdate: (question: Question) => void
    onDismiss: () => void
    isTopLevelEdit: boolean
}
