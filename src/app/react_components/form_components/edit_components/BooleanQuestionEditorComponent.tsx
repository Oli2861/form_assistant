import { isBooleanQuestion } from '@/app/model/form/BooleanQuestion';
import QuestionEditorProps from './QuestionEditorProps';

export default function BooleanQuestionEditorComponent(props: QuestionEditorProps) {
    const { question } = props
    if (!isBooleanQuestion(question)) {
        throw TypeError()
    }
    return null
}
