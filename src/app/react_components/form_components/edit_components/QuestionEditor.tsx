import react from "react";
import { Button, IconButton, MenuItem, Select, Stack, TextField, Typography } from "@mui/material";
import QuestionEditorProps from "./QuestionEditorProps";
import CloseIcon from "@mui/icons-material/Close";
import CheckIcon from "@mui/icons-material/Check";
import Question from "@/app/model/form/Question";
import { resolveQuestionType } from "@/app/model/form/utility";
import BooleanQuestionEditorComponent from "./BooleanQuestionEditorComponent";
import MultipleChoiceQuestionEditorComponent from "./MultipleChoiceQuestionEditorComponent";
import ChooserQuestionEditorComponent from "./ChooserQuestionEditorComponent";
import FreeTextQuestionEditorComponent from "./FreeTextQuestionEditorComponent";
import BooleanQuestion from "@/app/model/form/BooleanQuestion";
import MultipleChoiceQuestion, { isMultipleChoiceQuestion } from "@/app/model/form/MultipleChoiceQuestion";
import ChooserQuestion, { isChooserQuestion } from "@/app/model/form/ChooserQuestion";
import FreeTextQuestion from "@/app/model/form/FreeTextQuestion";
import QuestionComponent from "../QuestionComponent";
import { useQuestionStore } from "@/app/store";

const editorComponentMap = new Map<string, any>([
    ["BooleanQuestion", BooleanQuestionEditorComponent],
    ["MultipleChoiceQuestion", MultipleChoiceQuestionEditorComponent],
    ["ChooserQuestion", ChooserQuestionEditorComponent],
    ["FreeTextQuestion", FreeTextQuestionEditorComponent],
])
const questionTypeMap = new Map<string, any>([
    ["BooleanQuestion", BooleanQuestion],
    ["MultipleChoiceQuestion", MultipleChoiceQuestion],
    ["ChooserQuestion", ChooserQuestion],
    ["FreeTextQuestion", FreeTextQuestion],
])

function QuestionTextEditor({ text, onChange, onBlur }: { text: string, onChange: (text: string) => void, onBlur: () => void }) {
    return <Stack>
        <TextField
            fullWidth
            label={"Question"}
            name={"Question"}
            margin="normal"
            value={text}
            onBlur={() => onBlur()}
            onChange={(e) => {
                onChange(e.target.value)
            }}
        />
    </Stack>
}

function EditQuestionHeader({ question }: { question: Question }) {
    const questionState = useQuestionStore()
    return <Stack
        sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
        }}
    >
        <Typography>Editing "{question.text}" with id "{question.id}"</Typography>

        <IconButton
            onClick={() => questionState.updateEditQuestion(null)}
            sx={{ color: "secondary.main" }}
        >
            <CloseIcon />
        </IconButton>

    </Stack >
}

export default function QuestionEditor(props: QuestionEditorProps) {

    const [question, setQuestion] = react.useState(props.question)
    const questionState = useQuestionStore()

    // Only update the current question
    const onQuestionUpdate = (question: Question) => {
        setQuestion(question)
    }
    // Also propagates the changes to potential parent questions
    const onQuestionUpdateCommit = (question: Question) => {
        onQuestionUpdate(question)
        props.onQuestionUpdate(question)
    }
    const saveAndDismiss = () => {
        questionState.saveAndDismiss(questionState.conversation!, question)
    }

    const questionType = resolveQuestionType(question).name
    const EditorComponent = editorComponentMap.get(questionType)

    const onChildUpdate = (child: Question | string, index?: Number) => {
        if (index === undefined || typeof index !== 'number') {
            console.warn("Index is undefined or not a number:", index)
            throw Error("Index is required for updating child question")
        }

        if (isMultipleChoiceQuestion(question)) {
            console.log(`updating multiple choice child at index ${index}:`, child)
            onQuestionUpdateCommit(question.getUpdatedCopy(child as Question, index as number))
            console.log("updated multiple choice question:", question)
        } else if (isChooserQuestion(question)) {
            if (index === undefined)
                throw Error("Index is required for updating chooser question child")
            console.log(`updating chooser child at index ${index}:`, child)
            onQuestionUpdateCommit(question.getUpdatedCopyChildChange(child as string, index as number))
            console.log("updated chooser question:", question)
        }
    }

    const onChildRemoval = (index: number) => {
        if (isMultipleChoiceQuestion(question)) {
            onQuestionUpdateCommit(question.getUpdatedCopyChildRemoval(index))
        } else if (isChooserQuestion(question)) {
            onQuestionUpdateCommit(question.getUpdatedCopyChildRemoval(index))
        }
    }

    const onChildAdd = () => {
        if (isMultipleChoiceQuestion(question)) {
            onQuestionUpdateCommit(question.getUpdatedCopyChildAdd())
        } else if (isChooserQuestion(question)) {
            onQuestionUpdateCommit(question.getUpdatedCopyChildAdd())
        }
    }

    const providedProps: QuestionEditorProps = {
        question: question,
        isTopLevelEdit: false,
        onQuestionUpdate: onChildUpdate,
        onChildRemoval: onChildRemoval,
        onChildAdd: onChildAdd

    }

    return <Stack
        margin="2vw"
    >
        {props.isTopLevelEdit && <Stack>
            <EditQuestionHeader
                question={props.question}
            />
            <Select
                value={questionType}
                onChange={(e) => {
                    const selection = e.target.value
                    const newQuestionType = questionTypeMap.get(selection)
                    const newQuestion = newQuestionType.fromQuestion(question)
                    onQuestionUpdate(newQuestion)
                }}
            >
                {editorComponentMap.keys().toArray().map((curr: string, index: number) => <MenuItem key={index} value={curr}>{curr}</MenuItem>)}
            </Select>
        </Stack>
        }

        <QuestionTextEditor
            text={question.text}
            onBlur={() => onQuestionUpdateCommit(question)}
            onChange={(text: string) =>
                onQuestionUpdate(question.getUpdatedCopyTextChange(text))
            }
        />
        <EditorComponent {...providedProps} />

        {props.isTopLevelEdit && <Stack>
            <Typography>Preview:</Typography>
            <QuestionComponent
                isTopLevelQuestion={true}
                question={question}
                questionChildProps={
                    {
                        onDismiss: () => { },
                        handleStateChange: () => { }
                    }
                }
            />
            <Button
                onClick={saveAndDismiss}
                startIcon={<CheckIcon />}
                variant="contained"
            >
                <Typography variant="button">Update question</Typography>
            </Button>
        </Stack>}

    </Stack>
}

