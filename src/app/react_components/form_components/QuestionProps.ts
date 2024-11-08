import Question from "@/app/model/form_models/Question";

export interface QuestionProps {
    question: Question
    isTopLevelQuestion: boolean
    handleStateChange: (question: Question) => void
    onDismiss: (question: Question) => void
    onSettingsRequest: (question: Question) => void
}

export const defaultProps = {
    isTopLevelQuestion: true,
    handleStateChange: () => {},
    onDismiss: (_: Question) => {},
    onSettingsRequest: (_: Question) => {},
}
