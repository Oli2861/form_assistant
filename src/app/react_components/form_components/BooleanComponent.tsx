import { Checkbox, Stack, Typography } from '@mui/material';
import { QuestionProps } from './QuestionProps';
import { isBooleanQuestion } from '@/app/model/form_models/BooleanQuestion';
import { useQuestionsStore } from '@/app/store';

export default function BooleanQuestionComponent(props: QuestionProps) {
    const { question, questionChildProps } = props
    const questionStore = useQuestionsStore()
    if (!isBooleanQuestion(question)) {
        throw TypeError()
    }
    return <Stack
        direction="row"
        spacing={2}
        sx={{
            alignItems: "center"
        }}>
        <Checkbox
            checked={question.state}
            onChange={() => {
                const newState = question.getUpdatedCopy(!question.state)
                if (questionChildProps == null)
                    questionStore.update(newState)
                else
                    questionChildProps.handleStateChange(newState)
            }
            }
        />
        <Typography>
            {question.text}
        </Typography>
    </Stack>
}
