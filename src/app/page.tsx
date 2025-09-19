"use client"
import Question from "./model/form_models/Question";
import { Stack } from "@mui/material";
import QuestionComponent from "./react_components/form_components/QuestionComponent";
import QuestionEditor from "./react_components/form_components/edit_components/QuestionEditor";
import { useEditQuestionStore, useQuestionsStore } from "./store";

export default function Home() {


    const questionStore = useQuestionsStore()
    const editQuestionStore = useEditQuestionStore()

    const onEditComplete = (updatedCopy: Question) => {
        questionStore.update(updatedCopy)
        editQuestionStore.updateEditQuestion(null)
    }
    const onEditDismiss = () => { editQuestionStore.updateEditQuestion(null) }


    return <Stack>
        {
            editQuestionStore.editQuestion !== null && <QuestionEditor
                question={editQuestionStore.editQuestion}
                onComplete={onEditComplete}
                onDismiss={onEditDismiss}
                isTopLevelEdit={true}
                onQuestionUpdate={(_: Question | string) => { }}
                onChildAdd={() => { }}
                onChildRemoval={() => { }}
            />
        }
        {editQuestionStore.editQuestion === null &&
            questionStore.questions.map((question, index) => <QuestionComponent
                key={`questionList_${index}`}
                question={question}
                isTopLevelQuestion={true}
                questionChildProps={null}
            />)
        }
    </Stack>
}
