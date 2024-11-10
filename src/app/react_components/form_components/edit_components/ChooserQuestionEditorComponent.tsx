import CloseIcon from "@mui/icons-material/Close";
import AddIcon from "@mui/icons-material/Add";
import { IconButton, Stack, TextField } from "@mui/material";
import { isChooserQuestion } from "@/app/model/form_models/ChooserQuestion";
import QuestionEditorProps from "./QuestionEditorProps";

function OptionEditorComponent(
    { option, index, handleChange, handleRemoval }:
        {
            option: string,
            index: number,
            handleChange: (option: string) => void,
            handleRemoval: () => void
        }
) {
    return <Stack
        sx={{
            display: "flex",
            flexDirection: "row",
        }}
    >
        <TextField
            fullWidth
            label={"Option " + index}
            name={"Option " + index}
            margin="normal"
            value={option}
            onChange={(e) => { handleChange(e.target.value) }}
        />
        <IconButton
            onClick={() => handleRemoval()}
            sx={{ color: "secondary.main" }}
        >
            <CloseIcon />
        </IconButton>
    </Stack>
}

export default function ChooserQuestionEditorComponent(props: QuestionEditorProps) {
    const { question, onQuestionUpdate, onChildRemoval, onChildAdd } = props
    if (!isChooserQuestion(question)) {
        throw TypeError()
    }

    return <Stack>
        {question.options.map((option: string, index: number) => <OptionEditorComponent
            key={"option_" + index}
            index={index + 1}
            option={option}
            handleChange={(option: string) => onQuestionUpdate(option, index)}
            handleRemoval={() => onChildRemoval(option, index)}
        />)
        }
        <IconButton
            onClick={() => onChildAdd()}
            sx={{ color: "primary.main" }}
        >
            <AddIcon />
        </IconButton>
    </Stack >
}
