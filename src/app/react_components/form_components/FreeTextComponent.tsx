import { Grid, TextField } from "@mui/material";
import { QuestionProps } from "./QuestionProps";
import { isFreeTextQuestion } from "@/app/model/form/FreeTextQuestion";
import { useQuestionStore } from "@/app/store";
import ProposalComponent from "./ProposalComponent";

export default function FreeTextQuestionComponent(props: QuestionProps) {
    const { question, questionChildProps } = props
    const questionStore = useQuestionStore()
    if (!isFreeTextQuestion(question)) {
        throw TypeError()
    }
    return (
        <Grid>
            <Grid>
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
                            questionStore.updateQuestion(newQuestion)
                        else
                            questionChildProps.handleStateChange(newQuestion)
                    }}
                />
            </Grid>
            <Grid>
                {question.proposedState !== null &&
                    <ProposalComponent question={question}>
                        <TextField
                            fullWidth
                            multiline
                            minRows={4}
                            label={question.text}
                            name={question.text}
                            margin="normal"
                            value={question.proposedState}
                        />

                    </ProposalComponent >
                }
            </Grid>
        </Grid>
    )
}
