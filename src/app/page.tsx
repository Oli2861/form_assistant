"use client"
import React from "react";
import Question from "./model/form_models/Question";
import { Stack } from "@mui/material";
import QuestionComponent from "./react_components/form_components/QuestionComponent";
import QuestionEditor from "./react_components/form_components/edit_components/QuestionEditor";
import {useQuestionStore} from "./store";

export default function Home() {


    const questionStore = useQuestionStore()
    React.useEffect(() => {
        questionStore.createConv()
    }, [])

    return <Stack>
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
            questionStore.questions.map((question, index) => <QuestionComponent
                key={`questionList_${index}`}
                question={question}
                isTopLevelQuestion={true}
                questionChildProps={null}
            />)
        }
    </Stack>
}
