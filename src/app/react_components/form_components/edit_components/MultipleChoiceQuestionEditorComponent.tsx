import BooleanQuestion from "@/app/model/form_models/BooleanQuestion";
import AddIcon from "@mui/icons-material/Add";
import { Grid2, Stack, IconButton } from "@mui/material";
import { isMultipleChoiceQuestion } from "@/app/model/form_models/MultipleChoiceQuestion";
import QuestionEditorProps from "./QuestionEditorProps";
import QuestionEditor from "./QuestionEditor";

export default function MultipleChoiceQuestionEditorComponent(props: QuestionEditorProps) {
    const { question, onChildAdd } = props
    if (!isMultipleChoiceQuestion(question)) {
        throw TypeError()
    }

    return <Stack>
        <Grid2 container spacing={2}>
            {
                question.state.map((choice: BooleanQuestion, index: number) => {
                    return (
                        <Grid2 size={4} key={index + choice.text}>
                            <QuestionEditor {...props} question={choice} />
                        </Grid2>
                    )
                })
            }
        </Grid2>
        <IconButton
            onClick={() => onChildAdd()}
            sx={{ color: "primary.main" }}
        >
            <AddIcon />
        </IconButton>
    </Stack>
}
