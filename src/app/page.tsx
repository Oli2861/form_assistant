"use client"
import react from "react"
import BooleanQuestion from "./model/form_models/BooleanQuestion";
import FreeTextQuestion from "./model/form_models/FreeTextQuestion";
import MultipleChoiceQuestion from "./model/form_models/MultipleChoiceQuestion";
import ChooserQuestion from "./model/form_models/ChooserQuestion";
import Question from "./model/form_models/Question";
import { Stack } from "@mui/material";
import QuestionComponent from "./react_components/form_components/QuestionComponent";


export default function Home() {

    const [questions, setQuestions]: [Array<Question>, any] = react.useState([
        new ChooserQuestion("1", "Is the sky blue?", "A", ["A", "B", "C"]),
        new BooleanQuestion("2", "Is the sky blue?", false),
        new MultipleChoiceQuestion("3", "Is the sky blue?", [new BooleanQuestion("3.1", "Frage 1", false), new BooleanQuestion("3.2", "Frage 2", true), new BooleanQuestion("3.3", "Lorem impsum ......................", false)]),
        new FreeTextQuestion("4", "Is the sky blue?", "")
    ])

    const onDismissQuestion = (dismissedQuestion: Question) => {
        setQuestions((currentState: Array<Question>) => {
            return currentState.filter((q) => q.text !== dismissedQuestion.text)
        })
    }

    const onStateChange = (updatedCopy: Question) => {
        setQuestions((currentState: Array<Question>) => {
            return currentState.map((question => question.equals(updatedCopy) ? updatedCopy : question))
        })
    }

    return <Stack>
        {
            questions.map((question, index) => <QuestionComponent
                key={`questionList_${index}`}
                question={question}
                handleStateChange={onStateChange}
                isTopLevelQuestion={true}
                onDismiss={onDismissQuestion}
            />)
        }
    </Stack>
}
