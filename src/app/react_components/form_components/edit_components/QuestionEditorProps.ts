import Question from "@/app/model/form_models/Question";

export default interface QuestionEditorProps {
    question: Question
    onComplete: (question: Question) => void
    onQuestionUpdate: (question: Question | string, index?: number) => void
    onDismiss: () => void
    isTopLevelEdit: boolean
    onChildRemoval: (child: Question | string, index?: Number) => void
    onChildAdd: () => void
}
