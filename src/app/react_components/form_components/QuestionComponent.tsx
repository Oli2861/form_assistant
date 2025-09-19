import react from 'react';
import { IconButton, Paper, Stack, Typography } from "@mui/material";
import { QuestionProps } from './QuestionProps';
import CloseIcon from "@mui/icons-material/Close";
import Settings from "@mui/icons-material/Settings";
import BooleanQuestionComponent from './BooleanComponent';
import MultipleChoiceQuestionComponent from './MultipleChoiceComponent';
import ChooserQuestionComponent from './ChooserQuestionComponent';
import FreeTextQuestionComponent from './FreeTextComponent';
import { resolveQuestionType } from '@/app/model/form_models/utility';
import { useEditQuestionStore, useQuestionsStore } from '@/app/store';

const componentMap = new Map<string, any>([
    ["BooleanQuestion", BooleanQuestionComponent],
    ["MultipleChoiceQuestion", MultipleChoiceQuestionComponent],
    ["ChooserQuestion", ChooserQuestionComponent],
    ["FreeTextQuestion", FreeTextQuestionComponent],
])

interface QuestionComponentProps extends QuestionProps {
    children: react.ReactNode
}

function QuestionHeader(
    { question, questionChildProps }: QuestionComponentProps
) {
    const questionStore = useQuestionsStore()
    const editQuestionStore = useEditQuestionStore()
    return <Stack
        sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
        }}
    >
        <Typography
            variant="body1"
            fontWeight="bold"
        >
            {question.text}
        </Typography>

        <Stack
            sx={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
            }}
        >
            <IconButton
                onClick={() => {
                    if(questionChildProps === null)
                        editQuestionStore.updateEditQuestion(question)
                    else
                        questionChildProps.handleStateChange(question)
                }}
                sx={{ color: "secondary.main" }}
            >
                <Settings />
            </IconButton>
            <IconButton
                onClick={() => {
                    if(questionChildProps === null)
                        questionStore.remove(question)
                    else
                        questionChildProps.onDismiss(question)
                }}
                sx={{ color: "secondary.main" }}
            >
                <CloseIcon />
            </IconButton>
        </Stack >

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

    const questionType = resolveQuestionType(question).name
    const Component = componentMap.get(questionType)

    return <QuestionWrapper {...props}>
        <Component {...props} />
    </QuestionWrapper>
}
