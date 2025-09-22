import { Grid, TextField } from "@mui/material";
import { QuestionProps } from "./QuestionProps";
import { isFreeTextQuestion } from "@/app/model/form_models/FreeTextQuestion";
import { useQuestionStore } from "@/app/store";

export default function FreeTextQuestionComponent(props: QuestionProps) {
    const { question, questionChildProps } = props
    const questionStore = useQuestionStore()
    if (!isFreeTextQuestion(question)) {
        throw TypeError()
    }
    return (
        <TextField
            fullWidth
            multiline
            minRows={4}
            label={question.text}
            name={question.text}
            margin="normal"
            value={question.state}
            onChange={(e) => {
                const newState = e.target.value
                const newQuestion = question.getUpdatedCopy(newState)
                if (questionChildProps === null)
                    questionStore.update(newQuestion)
                else
                    questionChildProps.handleStateChange(newQuestion)
            }}
        />
    )
}
