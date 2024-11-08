import { isFreeTextQuestion } from "@/app/model/form_models/FreeTextQuestion";
import QuestionEditorProps from "./QuestionEditorProps";

export default function FreeTextQuestionEditorComponent(props: QuestionEditorProps) {
    const { question } = props
    if (!isFreeTextQuestion(question)) {
        throw TypeError()
    }

    return null
}
