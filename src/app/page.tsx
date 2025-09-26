"use client"
import React from "react";
import Question from "./model/form/Question";
import { Stack } from "@mui/material";
import QuestionComponent from "./react_components/form_components/QuestionComponent";
import QuestionEditor from "./react_components/form_components/edit_components/QuestionEditor";
import { useQuestionStore } from "./store";
import Grid from '@mui/material/Grid'
import Chat from "./react_components/chat_components/Chat";
import { AddQuestionComponent } from "./react_components/form_components/AddQuestionComponent";

export default function Home() {

    const questionStore = useQuestionStore()
    React.useEffect(() => {
        questionStore.createConv()
    }, [])

    return <Grid
        container
        padding="1vh"
    >
        <Grid
            size={{ xs: 12, md: 5 }}
        >
            <Chat
                style={{
                    height: "98vh"
                }}
            />
        </Grid>
        <Grid
            size={{ xs: 12, md: 7 }}
        >
            <Stack
                style={{
                    height: "98vh",
                    overflow: "auto"
                }}
            >
                {
                    questionStore.editQuestion !== null && <QuestionEditor
                        question={questionStore.editQuestion}
                        isTopLevelEdit={true}
                        onQuestionUpdate={(_: Question | string) => { }}
                        onChildAdd={() => { }}
                        onChildRemoval={() => { }}
                    />
                }
                {questionStore.editQuestion === null &&
                    <Stack>
                        {questionStore.questions.map((question, index) => <QuestionComponent
                            key={`questionList_${index}`}
                            question={question}
                            isTopLevelQuestion={true}
                            questionChildProps={null}
                        />)
                        }
                        <AddQuestionComponent />
                    </Stack>
                }
            </Stack>
        </Grid>
    </Grid>
}
