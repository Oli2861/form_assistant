import { useQuestionStore } from '@/app/store';
import { PropsWithChildren } from 'react';
import { IconButton, Stack, Typography } from "@mui/material";
import Question from '@/app/model/form/Question';
import CheckIcon from '@mui/icons-material/Check';
import ClearIcon from '@mui/icons-material/Clear';

export default function ProposalComponent(
    { children, question }: PropsWithChildren<{ question: Question }>
) {
    const questionStore = useQuestionStore()

    return <Stack
        direction="row"
        sx={{
            alignItems: "center"
        }}
    >
        <Typography
            color="info"
        >
            Assistant proposes a change:
        </Typography>
        {/*
            <ArrowForwardIcon color="info" />
            */}
        {children}
        <Stack
            direction="row"
        >
            <IconButton
                aria-label="Accept"
                onClick={() => questionStore.proposedStateResponse(question, true)}
            >
                <CheckIcon />
            </IconButton>
            <IconButton
                aria-label="Discard"
                onClick={() => questionStore.proposedStateResponse(question, false)}
            >
                <ClearIcon />
            </IconButton>
        </Stack>
    </Stack>
}
