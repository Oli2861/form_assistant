import BooleanQuestion from "@/app/model/form/BooleanQuestion";
import AddIcon from "@mui/icons-material/Add";
import { Grid, Stack, IconButton } from "@mui/material";
import { isMultipleChoiceQuestion } from "@/app/model/form/MultipleChoiceQuestion";
import QuestionEditorProps from "./QuestionEditorProps";
import QuestionEditor from "./QuestionEditor";

export default function MultipleChoiceQuestionEditorComponent(props: QuestionEditorProps) {
    const { question, onChildAdd } = props
    if (!isMultipleChoiceQuestion(question)) {
        throw TypeError()
    }

    return <Stack>
        <Grid container spacing={2}>
            {
                question.state.map((choice: BooleanQuestion, index: number) => {
                    const onQuestionUpdate = (updatedChoice: BooleanQuestion | string) => {
                        props.onQuestionUpdate(updatedChoice, index)
                    }

                    return (
                        <Grid size={4} key={index + choice.text}>
                            <QuestionEditor {...props} question={choice} onQuestionUpdate={onQuestionUpdate} />
                        </Grid>
                    )
                })
            }
        </Grid>
        <IconButton
            onClick={() => onChildAdd()}
            sx={{ color: "primary.main" }}
        >
            <AddIcon />
        </IconButton>
    </Stack>
}
