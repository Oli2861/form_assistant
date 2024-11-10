"use client"
import react from "react"
import Question from "./model/form_models/Question";
import { Stack } from "@mui/material";
import QuestionComponent from "./react_components/form_components/QuestionComponent";
import QuestionEditor from "./react_components/form_components/edit_components/QuestionEditor";
import SectionViewModel from "./view_model/SectionViewModel";

export default function Home() {
    const viewModel = new SectionViewModel()


    const [editQuestion, setEditQuestion]: [Question | null, any] = react.useState(null)

    const onEditComplete = (updatedCopy: Question) => {
        viewModel.updateQuestion(updatedCopy)
        setEditQuestion(null)
    }
    const onEditDismiss = () => { setEditQuestion(null) }


    return <Stack>
        {
            editQuestion !== null && <QuestionEditor
                question={editQuestion}
                onComplete={onEditComplete}
                onDismiss={onEditDismiss}
                isTopLevelEdit={true}
                onQuestionUpdate={(_: Question) => { }}
            />
        }
        {editQuestion === null &&
            viewModel.questions.map((question, index) => <QuestionComponent
                key={`questionList_${index}`}
                question={question}
                handleStateChange={(q: Question) => viewModel.updateQuestion(q)}
                isTopLevelQuestion={true}
                onDismiss={(q: Question) => viewModel.removeQuestion(q)}
                onSettingsRequest={setEditQuestion}
            />)
        }
    </Stack>
}
