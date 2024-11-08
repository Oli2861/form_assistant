import { Checkbox, Stack, Typography } from '@mui/material';
import { QuestionProps } from './QuestionProps';
import { isBooleanQuestion } from '@/app/model/form_models/BooleanQuestion';

export default function BooleanQuestionComponent(props: QuestionProps) {
    const { question, handleStateChange } = props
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
            onChange={() => handleStateChange(question.getUpdatedCopy(!question.state))}
        />
        <Typography>
            {question.text}
        </Typography>
    </Stack>
}
