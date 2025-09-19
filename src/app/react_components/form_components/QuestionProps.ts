import Question from "@/app/model/form_models/Question";

export interface QuestionChildProps{
    handleStateChange: (question: Question) => void
    onDismiss: (question: Question) => void
}

export interface QuestionProps {
    question: Question
    isTopLevelQuestion: boolean
    questionChildProps: QuestionChildProps | null
}

export const defaultProps = {
    isTopLevelQuestion: true,
    handleStateChange: () => {},
    onDismiss: (_: Question) => {},
    onSettingsRequest: (_: Question) => {},
}
