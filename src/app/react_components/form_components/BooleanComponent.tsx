import { Checkbox, Grid, Stack, Typography } from '@mui/material';
import { QuestionProps } from './QuestionProps';
import { isBooleanQuestion } from '@/app/model/form/BooleanQuestion';
import { useQuestionStore } from '@/app/store';
import ProposalComponent from "./ProposalComponent";

export default function BooleanQuestionComponent(props: QuestionProps) {
    const { question, questionChildProps } = props
    const questionStore = useQuestionStore()
    if (!isBooleanQuestion(question)) {
        throw TypeError()
    }
    return <Grid>
        <Grid>
            <Stack
                direction="row"
                spacing={2}
                sx={{
                    alignItems: "center",
                }}
            >
                <Checkbox
                    checked={question.state}
                    onChange={() => {
                        const newState = question.getUpdatedCopy(!question.state)
                        if (questionChildProps == null)
                            questionStore.updateQuestion(newState)
                        else
                            questionChildProps.handleStateChange(newState)
                    }
                    }
                />
                <Typography>
                    {question.text}
                </Typography>
            </Stack >
        </Grid>
        <Grid>
            {question.proposedState !== null &&
                <ProposalComponent question={question}>
                    <Checkbox
                        color="info"
                        checked={question.proposedState!}
                    />
                </ProposalComponent >
            }
        </Grid>
    </Grid>
}
