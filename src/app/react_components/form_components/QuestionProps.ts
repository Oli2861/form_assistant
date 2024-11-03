import Question from "@/app/model/form_models/Question";

export interface QuestionProps {
    question: Question
    isTopLevelQuestion: boolean
    handleStateChange: (question: Question) => void
    onDismiss: (question: Question) => void
}
