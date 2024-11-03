import react from 'react';
import { IconButton, Paper, Stack, Typography } from "@mui/material";
import { QuestionProps } from './QuestionProps';
import CloseIcon from "@mui/icons-material/Close";
import { isBooleanQuestion } from '@/app/model/form_models/BooleanQuestion';
import BooleanComponent from './BooleanComponent';
import { isMultipleChoiceQuestion } from '@/app/model/form_models/MultipleChoiceQuestion';
import MultipleChoiceComponent from './MultipleChoiceComponent';
import ChooserQuestionComponent from './ChooserQuestionComponent';
import { isChooserQuestion } from '@/app/model/form_models/ChooserQuestion';
import { isFreeTextQuestion } from '@/app/model/form_models/FreeTextQuestion';
import FreeTextComponent from './FreeTextComponent';

interface QuestionComponentProps extends QuestionProps {
    children: react.ReactNode
}

function QuestionHeader({ question, onDismiss }: QuestionComponentProps) {
    return <Stack
        sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
        }}
    >
        <Typography>{question.text}</Typography>
        <IconButton
            onClick={() => onDismiss(question)}
            sx={{ color: "secondary.main" }}
        >
            <CloseIcon />
        </IconButton>
    </Stack >
}

function QuestionWrapper(props: QuestionComponentProps) {
    const { isTopLevelQuestion, children } = props
    return <Paper
        elevation={6}
        sx={{
            margin: "1vw",
            padding: "1vw",
        }}
    >
        <Stack>
            {isTopLevelQuestion && <QuestionHeader {...props} />}
            {children}
        </Stack>
    </Paper >
}


export default function QuestionComponent(props: QuestionProps) {
    const { question } = props
    var content = null
    if (isBooleanQuestion(question))
        content = <BooleanComponent {...props} />
    else if (isMultipleChoiceQuestion(question))
        content = <MultipleChoiceComponent {...props} />
    else if (isChooserQuestion(question))
        content = <ChooserQuestionComponent {...props} />
    else if (isFreeTextQuestion(question))
        content = <FreeTextComponent  {...props} />
    else
        throw TypeError("Unconsidered question type.")

    return <QuestionWrapper {...props}> {content} </QuestionWrapper>
}
