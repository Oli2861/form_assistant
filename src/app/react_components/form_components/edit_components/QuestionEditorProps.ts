import Question from "@/app/model/form/Question";

export default interface QuestionEditorProps {
    question: Question
    onQuestionUpdate: (question: Question | string, index?: number) => void
    isTopLevelEdit: boolean
    onChildRemoval: (index: number) => void
    onChildAdd: () => void
}
