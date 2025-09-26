import { Grid, Select, MenuItem } from "@mui/material";
import { QuestionProps } from "./QuestionProps";
import { isChooserQuestion } from "@/app/model/form/ChooserQuestion";
import { useQuestionStore } from "@/app/store";
import ProposalComponent from "./ProposalComponent";


export default function ChooserQuestionComponent(props: QuestionProps) {
    const { question, questionChildProps } = props
    const questionStore = useQuestionStore()
    if (!isChooserQuestion(question)) {
        throw TypeError()
    }

    return <Grid>
        <Grid >
            <Select
                value={question.state}
                onChange={(e) => {
                    const newState = e.target.value as string
                    const newQuestion = question.getUpdatedCopy(newState)
                    if (questionChildProps === null)
                        questionStore.updateQuestion(newQuestion)
                    else
                        questionChildProps.handleStateChange(newQuestion)
                }}
            >
                {
                    question.options.map((curr: string, index: number) => <MenuItem key={index} value={curr}>{curr}</MenuItem>)
                }
            </Select>
        </Grid>
        <Grid>
            {question.proposedState !== null &&
                <ProposalComponent question={question}>
                    <Select
                        value={question.proposedState}
                    >
                        {
                            question.options.map((curr: string, index: number) => <MenuItem key={index} value={curr}>{curr}</MenuItem>)
                        }
                    </Select>
                </ProposalComponent >
            }
        </Grid>
    </Grid >
}
