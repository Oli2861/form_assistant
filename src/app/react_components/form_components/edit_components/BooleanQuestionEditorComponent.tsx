import { isBooleanQuestion } from '@/app/model/form_models/BooleanQuestion';
import QuestionEditorProps from './QuestionEditorProps';

export default function BooleanQuestionEditorComponent(props: QuestionEditorProps) {
    const { question } = props
    if (!isBooleanQuestion(question)) {
        throw TypeError()
    }
    return null
}
