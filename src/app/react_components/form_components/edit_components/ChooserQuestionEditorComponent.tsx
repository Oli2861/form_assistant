import { Grid2, Select, MenuItem } from "@mui/material";
import { isChooserQuestion } from "@/app/model/form_models/ChooserQuestion";
import QuestionEditorProps from "./QuestionEditorProps";

export default function ChooserQuestionEditorComponent(props: QuestionEditorProps) {
    const { question } = props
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
                }}
            >
                {
                    question.options.map((curr: string, index: number) => <MenuItem key={index} value={curr}>{curr}</MenuItem>)
                }
            </Select>
        </Grid2>
    </Grid2 >
}
