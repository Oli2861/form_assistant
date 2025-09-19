import { Grid2, Select, MenuItem } from "@mui/material";
import { QuestionProps } from "./QuestionProps";
import { isChooserQuestion } from "@/app/model/form_models/ChooserQuestion";
import { useQuestionsStore } from "@/app/store";

export default function ChooserQuestionComponent(props: QuestionProps) {
    const { question, questionChildProps } = props
    const questionStore = useQuestionsStore()
    if (!isChooserQuestion(question)) {
        throw TypeError()
    }

    return <Grid2>
        <Grid2 size={4}>
            <Select
                value={question.state}
                onChange={(e) => {
                    const newState = e.target.value as string
                    const newQuestion = question.getUpdatedCopy(newState)
                    if (questionChildProps === null)
                        questionStore.update(newQuestion)
                    else
                        questionChildProps.handleStateChange(newQuestion)
                }}
            >
                {
                    question.options.map((curr: string, index: number) => <MenuItem key={index} value={curr}>{curr}</MenuItem>)
                }
            </Select>
        </Grid2>
    </Grid2 >
}
