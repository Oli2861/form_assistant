import { Grid2, TextField } from "@mui/material";
import { QuestionProps } from "./QuestionProps";
import { isFreeTextQuestion } from "@/app/model/form_models/FreeTextQuestion";
import { useQuestionsStore } from "@/app/store";

export default function FreeTextQuestionComponent(props: QuestionProps) {
    const { question, questionChildProps } = props
    const questionStore = useQuestionsStore()
    if (!isFreeTextQuestion(question)) {
        throw TypeError()
    }
    return <Grid2>
        <Grid2 size={4}>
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
        </Grid2>
    </Grid2>
}
